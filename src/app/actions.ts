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

  revalidatePath('/matches');
}

export async function toggleRepeat(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const cardId = String(formData.get('cardId') ?? '');
  if (!cardId) return;

  if (formData.get('wanted') === 'true') await unmarkRepeat(cardId, viewer.me.id);
  else await markRepeat(cardId, viewer.me.id);

  revalidatePath('/matches');
}

export async function moveMatch(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) redirect('/login');

  const cardId = String(formData.get('cardId') ?? '');
  const up = formData.get('up') === 'true';
  if (!cardId) return;

  const order = (await loadBoard(viewer)).pending.map((card) => card.id);
  const from = order.indexOf(cardId);
  const to = up ? from - 1 : from + 1;
  if (from < 0 || to < 0 || to >= order.length) return;

  [order[from], order[to]] = [order[to], order[from]];
  await saveOrder(viewer.me.id, order);
  revalidatePath('/matches');
}
