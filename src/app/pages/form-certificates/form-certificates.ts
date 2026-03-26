import { Component } from '@angular/core';
import { PrimaryButton } from '../../_components/primary-button/primary-button';
import { SecondaryButton } from '../../_components/secondary-button/secondary-button';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-certificates',
  imports: [PrimaryButton, SecondaryButton, FormsModule, CommonModule],
  templateUrl: './form-certificates.html',
  styleUrl: './form-certificates.css',
})
export class FormCertificates {
  name: string = '';
  activity: string = '';
  activities: string[] = ['1ac', '2sc'];
}
