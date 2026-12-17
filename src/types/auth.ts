export type AuthProvider = 'google' | 'magic_link';

export type AuthStatus =
  | 'idle'
  | 'submitting'
  | 'magic_link_sent'
  | 'redirecting'
  | 'error';

export interface AuthSessionUser {
  id: string;
  email: string | null;
  fullName: string | null;
  avatarUrl: string | null;
}

export interface AuthErrorState {
  message: string;
  code?: string;
}
