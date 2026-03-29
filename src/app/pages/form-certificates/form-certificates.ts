import { Component, ViewChild } from '@angular/core';
import { PrimaryButton } from '../../_components/primary-button/primary-button';
import { SecondaryButton } from '../../_components/secondary-button/secondary-button';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Certificate } from '../../interfaces/certificate.interface';
import { CertificateService } from '../../_services/certificate-service';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-form-certificates',
  imports: [PrimaryButton, SecondaryButton, FormsModule, CommonModule],
  templateUrl: './form-certificates.html',
  styleUrl: './form-certificates.css',
})
export class FormCertificates {
  constructor(
    private certificateService: CertificateService,
    private route: Router,
  ) {}
  @ViewChild('form') form!: NgForm;

  certificate: Certificate = {
    id: '',
    activities: [],
    name: '',
    issueDate: '',
  };
  activity: string = '';

  validateField(control: NgModel) {
    return control.invalid && control.touched;
  }

  validateForm() {
    return this.certificate.activities.length > 0 && this.certificate.name.length > 0;
  }

  isActivityValid() {
    return !this.activity || this.activity.trim().length >= 3;
  }

  handleAddActivity() {
    const value = this.activity.trim();

    if (!value) return;

    this.certificate.activities.push(value);
    this.activity = '';
  }

  handleRemoveActivity(index: number) {
    this.certificate.activities.splice(index, 1);
  }

  handleSubmit() {
    const newCertificate = {
      ...this.certificate,
      activities: [...this.certificate.activities],
      id: uuidv4(),
      issueDate: this.currentDate(),
    };

    this.certificateService.addCertificate(newCertificate);

    this.route.navigate(['certificates', newCertificate.id]);

    //this.certificate = this.resetFormState();
    //this.form.resetForm();
  }

  currentDate() {
    const currentDate = new Date();
    const day = String(currentDate.getDate()).padStart(2, '0');
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const year = currentDate.getFullYear();

    const formattedDate = `${day}/${month}/${year}`;

    return formattedDate;
  }

  resetFormState() {
    return {
      id: '',
      activities: [],
      name: '',
      issueDate: '',
    };
  }
}
