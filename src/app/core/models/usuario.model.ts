export interface Usuario {
  id?: string;
  nome: string;
  email: string;
  senha?: string;
  perfil: 'ADMIN' | 'USUARIO';
}
