export enum Gender {
  FEMALE = 'female',
  MALE = 'male',
}

export enum Role {
  USER = 'user',
  ADMIN = 'admin',
  DENTIST = 'dentist',
}

export interface UserDto {
  id?: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  password?: string;
  gender: Gender;
  role: Role;
}
