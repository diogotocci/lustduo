'use client';
import { useActionState, useState } from 'react';
import { signInAction } from '../actions';
import { InstallHint } from '../install-hint';
import { Eye } from '../eye';
import { Mark } from '../mark';

export default function LoginPage() {
  const [error, action, pending] = useActionState(signInAction, null);
  const [visible, setVisible] = useState(false);

  return (
    <>
      <div className="top">
        <h1>LustDuo</h1>
      </div>
      <div className="rule" />
      <div className="middle">
        <div className="stack">
          <Mark />
          <form action={action}>
            {error ? <p className="error">{error}</p> : null}
            <label className="field">
              <span>Usuário</span>
              <input name="username" autoCapitalize="none" autoComplete="username" required />
            </label>
            <label className="field">
              <span>Senha</span>
              <span className="pw">
                <input name="password" type={visible ? 'text' : 'password'} autoComplete="current-password" required />
                <button
                  type="button"
                  className="eye"
                  onClick={() => setVisible(!visible)}
                  aria-pressed={visible}
                  aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
                  title={visible ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  <Eye crossed={visible} />
                </button>
              </span>
            </label>
            <button className="btn btn-want" type="submit" disabled={pending}>
              {pending ? 'Entrando' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
      <InstallHint />
      <p className="note">Cada um entra na própria conta.</p>
    </>
  );
}
