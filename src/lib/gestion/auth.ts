import 'server-only';
import { cookies } from 'next/headers';

const SESSION_COOKIE = 'gestion_session';

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const cookie = store.get(SESSION_COOKIE);
  return cookie?.value === process.env.GESTION_SESSION_TOKEN;
}

export async function setSession(): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, process.env.GESTION_SESSION_TOKEN!, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/gestion',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}
