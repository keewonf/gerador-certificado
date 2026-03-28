import { Component, OnInit } from '@angular/core';
import { SecondaryButton } from '../../_components/secondary-button/secondary-button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CertificateService } from '../../_services/certificate-service';
import { Certificate as CertificateInterface } from '../../interfaces/certificate.interface';

@Component({
  selector: 'app-certificate',
  imports: [SecondaryButton, RouterLink],
  templateUrl: './certificate.html',
  styleUrl: './certificate.css',
})
export class Certificate implements OnInit {
  id: string | null = null;
  certificate: CertificateInterface | undefined;
  constructor(
    private certificateService: CertificateService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.id = params.get('id');
      this.certificate = this.certificateService.certificates.find((item) => item.id == this.id);
    });

    console.log(this.certificateService.certificates);
  }
}
