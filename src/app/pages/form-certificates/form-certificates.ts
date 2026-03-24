import { Component } from '@angular/core';
import { PrimaryButton } from "../../_components/primary-button/primary-button";
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";

@Component({
  selector: 'app-form-certificates',
  imports: [PrimaryButton, SecondaryButton],
  templateUrl: './form-certificates.html',
  styleUrl: './form-certificates.css',
})
export class FormCertificates {}
