import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContryService } from '../../services/contry.service';
import { ContryModal } from '../contry-modal/contry-modal';

@Component({
  selector: 'app-contry-home',
  imports: [ContryModal],
  templateUrl: './contry-home.html',
  styleUrl: './contry-home.css',
})
export class ContryHome {
  private readonly contryService = inject(ContryService);

  countries = toSignal(this.contryService.getCountries(), { initialValue: [] });

  openContry(slug: string) {
    this.contryService.getCountry(slug).subscribe((country) => {
      this.contryService.selectContry.set(country);
    });
  }
}
