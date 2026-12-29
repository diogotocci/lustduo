'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { saveAnswer } from '../server/answers';
import { loadBoard } from '../server/board';
import { markDone, unmarkDone } from '../server/completions';
import { saveOrder } from '../server/priorities';
import { clearRepeats, markRepeat, unmarkRepeat } from '../server/repeats';
import { getViewer, signIn, signOut } from '../server/session';

export async function answerCard(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const cardId = String(formData.get('cardId') ?? '');
  const want = formData.get('want') === 'true';
  if (!cardId) return;

  await saveAnswer(viewer.me.id, cardId, want);
  revalidatePath('/');
  revalidatePath('/matches');
}

export async function signInAction(_state: string | null, formData: FormData): Promise<string | null> {
  const username = String(formData.get('username') ?? '');
  const password = String(formData.get('password') ?? '');

  if (!(await signIn(username, password))) return 'Usuário ou senha não conferem.';
  redirect('/');
}

export async function signOutAction() {
  await signOut();
  redirect('/login');
}

/** A mark changes every screen that reads the board, not only the one it was made on. */
function revalidateBoard() {
  for (const path of ['/matches', '/feitos', '/ordenar', '/mais']) revalidatePath(path);
}

export async function toggleDone(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const cardId = String(formData.get('cardId') ?? '');
  if (!cardId) return;

  if (formData.get('done') === 'true') {
    await unmarkDone(cardId);
    await clearRepeats(cardId);
  } else {
    await markDone(cardId, viewer.me.id);
    await clearRepeats(cardId);
  }

  revalidateBoard();
}

export async function toggleRepeat(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const cardId = String(formData.get('cardId') ?? '');
  if (!cardId) return;

  if (formData.get('wanted') === 'true') await unmarkRepeat(cardId, viewer.me.id);
  else await markRepeat(cardId, viewer.me.id);

  revalidateBoard();
}

export async function reorderMatches(cardIds: string[]) {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  // Trust only ids that really are pending matches: the queue is rebuilt, never patched blindly.
  const pending = (await loadBoard(viewer)).pending.map((card) => card.id);
  const allowed = new Set(pending);
  const seen = new Set<string>();
  const order: string[] = [];
  for (const cardId of cardIds) {
    if (allowed.has(cardId) && !seen.has(cardId)) {
      seen.add(cardId);
      order.push(cardId);
    }
  }
  for (const cardId of pending) if (!seen.has(cardId)) order.push(cardId);

  await saveOrder(viewer.me.id, order);
  revalidateBoard();
}

export async function moveToTop(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const cardId = String(formData.get('cardId') ?? '');
  const pending = (await loadBoard(viewer)).pending.map((card) => card.id);
  if (!pending.includes(cardId)) return;

  await saveOrder(viewer.me.id, [cardId, ...pending.filter((id) => id !== cardId)]);
  revalidateBoard();
}
