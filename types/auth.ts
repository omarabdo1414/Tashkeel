export type UserType = 'student' | 'teacher';

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  userType: UserType;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface SignInPayload {
  email: string;
  password: string;
  rememberMe: boolean;
  userType: UserType;
}
