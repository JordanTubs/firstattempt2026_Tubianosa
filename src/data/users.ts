export type UserRole = 'alumni' | 'staff';

export interface User {
  name: string;
  email: string;
  studentId?: string;
  accountType: string;
  role: UserRole;
  badgeLabel: string;
}

export const alumniUser: User = {
  name: 'Ruvic Santos',
  email: 'rvsantos@gmail.com',
  studentId: '2022-012345',
  accountType: 'Alumni Account',
  role: 'alumni',
  badgeLabel: 'Alumni',
};

export const staffUser: User = {
  name: 'Admin Staff',
  email: 'asdas@addu.edu.ph',
  accountType: 'Staff Account',
  role: 'staff',
  badgeLabel: 'Registrar Staff',
};
