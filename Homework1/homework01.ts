type UserRole = 'admin' | 'user' | 'guest';

type User = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
};

type PublicUser = Omit<User, 'email'>;

type UserUpdatePayload = Partial<Omit<User, 'id'>> & {
  id: number;
};

type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

type NullableUser = Nullable<User>;
