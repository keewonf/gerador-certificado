import { Component } from '@angular/core';

import { CertificateItem } from '../../_components/certificate-item/certificate-item';
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-certificates',
  imports: [CertificateItem, SecondaryButton, RouterLink],
  templateUrl: './certificates.html',
  styleUrl: './certificates.css',
})
export class Certificates {}
