import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UserForm } from '../../model/domain/rx/user-form.rx';

@Component({
  selector: 'app-user-create-component',
  imports: [ReactiveFormsModule],
  templateUrl: './user-create-component.html',
  styleUrl: './user-create-component.css',
})
export class UserCreateComponent implements OnInit {
  rxForm!: FormGroup<UserForm>;

  constructor(private readonly fb: FormBuilder) {}

  ngOnInit(): void {
    this.rxForm = this.fb.nonNullable.group({
      firstName: [''],
      lastName: [''],
      dateOfBirth: [''],
      password: [''],
      gender: [''],
      role: [''],
    });
  }
  
  onSubmit() {
    console.log(this.rxForm.value, 'output')
  }
}
