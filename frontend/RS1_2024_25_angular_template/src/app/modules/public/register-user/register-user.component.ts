import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { CooperatorService } from '../../../endpoints/cooperator-endpoints/cooperator.service';
import { SupplierService } from '../../../endpoints/supplier-endpoints/supplier.service';
import { CustomerService } from '../../../endpoints/customer-endpoints/customer.service';
import { UserService } from '../../../endpoints/user-endpoints/user.service';
import { CreateUserDto } from '../../../models/CreateUserDto';
import { CreateCustomerDto } from '../../../models/CreateUserDto';
import { CreateCooperatorDto } from '../../../models/CreateUserDto';
import { CreateSupplierDto } from '../../../models/CreateUserDto';
import {LocationService} from '../../../endpoints/location-endpoints/location.service';
import { HttpClient } from '@angular/common/http';
import {Router} from '@angular/router';
import {LocationDto} from '../../../models/LocationDto';
import {CreateWorkerDto, WorkerService} from '../../../endpoints/worker-endpoint/worker-endpoint.service';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import {NgClass, NgForOf, NgIf} from '@angular/common';

export function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const isValid = control.value && control.value.trim().length >= 2;
  return isValid ? null : { whitespace: true };
}

@Component({
  selector: 'app-register-user',
  templateUrl: './register-user.component.html',
  imports: [
    NgClass,
    NgForOf,
    NgIf,
    ReactiveFormsModule
  ],
  styleUrls: ['./register-user.component.css']
})
export class RegisterUserComponent implements OnInit {
  registerForm!: FormGroup;
  roles: string[] = ['Worker', 'Supplier', 'Cooperator', 'Customer'];
  currentStep = 1;
  submitted = false;


  locationId: number = 0;

  isSupplier = false;
  isCooperator = false;
  isCustomer = false;
  isWorker = false;

  constructor(
    private fb: FormBuilder,
    private cooperatorService: CooperatorService,
    private supplierService: SupplierService,
    private customerService: CustomerService,
    private workerService:WorkerService,
    private userService: UserService,
    private httpClient:HttpClient,
    private locationService : LocationService,
    private router: Router


  ) {}




  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, noWhitespaceValidator]],
      lastName: ['', [Validators.required, noWhitespaceValidator]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      location: ['', [Validators.required, noWhitespaceValidator]],
      role: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      // Step 2 fields
      country: ['', [Validators.required, noWhitespaceValidator]],
      city: ['', [Validators.required, noWhitespaceValidator]],
      postalCode: ['', Validators.required],
      stateOrProvince: ['', Validators.required],
      address: ['', [Validators.required, noWhitespaceValidator]],
      // Additional fields based on role
      position: ['', [Validators.required, noWhitespaceValidator]],
      companyName: ['', [Validators.required, noWhitespaceValidator]],
      supplierIdNumber: ['', Validators.required],
      cooperatorName: ['', [Validators.required, noWhitespaceValidator]],
      cooperatorIdNumber: ['', Validators.required],
      customerIdNumber: ['', Validators.required],
      companyNamee: ['', [Validators.required, noWhitespaceValidator]]
    });

  }


  onRoleChange(): void {
    const role = this.registerForm.get('role')?.value;
    this.isWorker = role === 'Worker';
    this.isSupplier = role === 'Supplier';
    this.isCooperator = role === 'Cooperator';
    this.isCustomer = role === 'Customer';
  }

  goToNextStep() {
    if (this.currentStep === 1 && this.validateStepOneFields()) {
      this.currentStep = 2;
      this.submitted = false; // Reset validation state for step 2
    } else {
      this.submitted = true;
    }
  }

  validateStepOneFields(): boolean {
    return (
      !!this.registerForm.get('firstName')?.valid &&
      !!this.registerForm.get('lastName')?.valid &&
      !!this.registerForm.get('email')?.valid &&
      !!this.registerForm.get('password')?.valid &&
      !!this.registerForm.get('phoneNumber')?.valid &&
      !!this.registerForm.get('role')?.valid
    );
  }

  validateStepTwoFields(): boolean {
    return (
      !!this.registerForm.get('country')?.valid &&
      !!this.registerForm.get('city')?.valid &&
      !!this.registerForm.get('postalCode')?.valid &&
      !!this.registerForm.get('stateOrProvince')?.valid &&
      !!this.registerForm.get('address')?.valid
    );
  }


  goBack() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
    else if(this.currentStep == 1)
    {
      this.router.navigate(['/landing-page']);
    }
  }

  onSubmit(): void {
    console.log('Registracija..')
    this.submitted = true;

    if(this.validateStepOneFields())
    {
      console.log('Validan unos lokacije..')

      const locationData: LocationDto = {
        locationID: 0,
        country: this.registerForm.get('country')?.value,
        city: this.registerForm.get('city')?.value,
        postalCode: this.registerForm.get('postalCode')?.value,
        stateOrProvince: this.registerForm.get('stateOrProvince')?.value,
        address: this.registerForm.get('address')?.value
      };

      // Create location first
      this.locationService.createLocation(locationData).subscribe({
        next: (response: LocationDto) => {
          console.log('Location created:', response);
          this.locationId = response.locationID;

          // Now create the user based on the role
          this.createUser();
        },
        error: (error) => {
          console.error('Error creating Location:', error);
        }
      });

    }}

  private createUser(): void {
    const role = this.registerForm.get('role')?.value;
    console.log('Submitting form with role:', role);

    if (role === 'Worker') {
      const workerData: CreateWorkerDto = {
        firstName: this.registerForm.get('firstName')?.value,
        lastName: this.registerForm.get('lastName')?.value,
        email: this.registerForm.get('email')?.value,
        password: this.registerForm.get('password')?.value,
        roleID: 2,
        phoneNumber: this.registerForm.get('phoneNumber')?.value,
        status: true,
        locationID: this.locationId,
        position: this.registerForm.get('position')?.value
      };
      this.workerService.createWorker(workerData).subscribe({
        next: (response) => {
          console.log('Worker created:', response);
          this.router.navigateByUrl('/dashboard-worker');
        },
        error: (error) => {
          console.error('Error creating Worker:', error);
        }
      });
    } else if (role === 'Supplier') {
      const supplierData: CreateSupplierDto = {
        firstName: this.registerForm.get('firstName')?.value,
        lastName: this.registerForm.get('lastName')?.value,
        email: this.registerForm.get('email')?.value,
        password: this.registerForm.get('password')?.value,
        roleID: 5,
        phoneNumber: this.registerForm.get('phoneNumber')?.value,
        status: true,
        locationID: this.locationId,
        supplierName: this.registerForm.get('companyName')?.value,
        supplierIdNumber: this.registerForm.get('supplierIdNumber')?.value
      };
      this.supplierService.createSupplier(supplierData).subscribe({
        next: (response) => {
          console.log('Supplier created:', response);
          this.router.navigateByUrl('/dashboard-supplier');
        },
        error: (error) => {
          console.error('Error creating Supplier:', error);
        }
      });
    } else if (role === 'Customer') {
      const customerData: CreateCustomerDto = {
        firstName: this.registerForm.get('firstName')?.value,
        lastName: this.registerForm.get('lastName')?.value,
        email: this.registerForm.get('email')?.value,
        password: this.registerForm.get('password')?.value,
        roleID: 4,
        phoneNumber: this.registerForm.get('phoneNumber')?.value,
        status: true,
        locationID: this.locationId,
        companyName: this.registerForm.get('companyNamee')?.value,
        customerIdNumber: this.registerForm.get('customerIdNumber')?.value
      };
      this.customerService.createCustomer(customerData).subscribe({
        next: (response) => {
          console.log('Customer created:', response);
          this.router.navigateByUrl('/dashboard-customer');
        },
        error: (error) => {
          console.error('Error creating Customer:', error);
        }
      });
    } else if (role === 'Cooperator') {
      const cooperatorData: CreateCooperatorDto = {
        firstName: this.registerForm.get('firstName')?.value,
        lastName: this.registerForm.get('lastName')?.value,
        email: this.registerForm.get('email')?.value,
        password: this.registerForm.get('password')?.value,
        roleID: 3,
        phoneNumber: this.registerForm.get('phoneNumber')?.value,
        status: true,
        locationID: this.locationId,
        companyName: this.registerForm.get('companyName')?.value,
        cooperatorIdNumber: this.registerForm.get('cooperatorIdNumber')?.value
      };
      this.cooperatorService.createCooperator(cooperatorData).subscribe({
        next: (response) => {
          console.log('Cooperator created:', response);
          this.router.navigateByUrl('/dashboard-cooperator');
        },
        error: (error) => {
          console.error('Error creating Cooperator:', error);
        }
      });
    }
  }




}
