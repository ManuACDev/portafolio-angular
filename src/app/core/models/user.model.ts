export type Profile = 'admin' | 'usuario';

// Usuario con sesión iniciada; `perfil` sale del custom claim `admin` del token
export interface User {
  uid: string;
  email: string | null;
  perfil: Profile;
}
