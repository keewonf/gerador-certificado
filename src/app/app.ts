import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './_components/navbar/navbar';
import { PrimaryButton } from './_components/primary-button/primary-button';
import { SecondaryButton } from './_components/secondary-button/secondary-button';
import { BaseUi } from './_components/base-ui/base-ui';
import { CertificateItem } from './_components/certificate-item/certificate-item';
import { Certificates } from "./pages/certificates/certificates";
import { FormCertificates } from "./pages/form-certificates/form-certificates";
import { Certificate } from "./pages/certificate/certificate";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, PrimaryButton, SecondaryButton, BaseUi, CertificateItem, Certificates, FormCertificates, Certificate],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('gerador-certificado');
}
