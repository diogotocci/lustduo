'use client';
import { useActionState } from 'react';
import { signInAction } from '../actions';

export default function LoginPage() {
  const [error, action, pending] = useActionState(signInAction, null);

  return (
    <>
      <div className="top">
        <h1>LustDuo</h1>
      </div>
      <div className="rule" />
      <div className="middle">
        <form action={action} style={{ width: '100%' }}>
          {error ? <p className="error">{error}</p> : null}
          <label className="field">
            <span>Usuário</span>
            <input name="username" autoCapitalize="none" autoComplete="username" required />
          </label>
          <label className="field">
            <span>Senha</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <button className="btn btn-want" type="submit" disabled={pending}>
            {pending ? 'Entrando' : 'Entrar'}
          </button>
        </form>
      </div>
      <p className="note">Cada um entra na própria conta.</p>
    </>
  );
}
