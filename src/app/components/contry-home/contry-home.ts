import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ContryService } from '../../services/contry.service';

@Component({
  selector: 'app-contry-home',
  imports: [RouterLink],
  templateUrl: './contry-home.html',
  styleUrl: './contry-home.css',
})
export class ContryHome {
  private readonly contryService = inject(ContryService);

  countries = toSignal(this.contryService.getCountries(), { initialValue: [] });
}