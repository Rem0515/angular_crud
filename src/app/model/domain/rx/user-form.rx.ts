import { FormControl } from "@angular/forms";

export interface UserForm {
  firstName: FormControl<string>;
  lastName: FormControl<string>;
  dateOfBirth: FormControl<string>;
  password: FormControl<string>;
  gender: FormControl<string>;
  role: FormControl<string>;
}