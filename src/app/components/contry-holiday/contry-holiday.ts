import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { ContryService } from '../../services/contry.service';

@Component({
  selector: 'app-contry-holidays',
  imports: [RouterLink],
  templateUrl: './contry-holiday.html',
  styleUrl: './contry-holiday.css',
})
export class ContryHolidays {
  private readonly route = inject(ActivatedRoute);
  private readonly contryService = inject(ContryService);

  country = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('countrySlug')!),
      switchMap((slug) => this.contryService.getCountry(slug)),
    ),
  );
}