'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { saveAnswer } from '../server/answers';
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
