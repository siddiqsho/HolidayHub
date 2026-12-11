import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContryService } from '../../services/contry.service';
import { ICountry } from '../../interfaces/contry.interfaces';

@Component({
  selector: 'app-contry-holidays',
  imports: [RouterLink],
  templateUrl: './contry-holiday.html',
  styleUrl: './contry-holiday.css',
})
export class ContryHolidays implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly contryService = inject(ContryService);

  country = signal<ICountry | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('countrySlug')!;

    this.contryService.getCountry(slug).subscribe((country) => {
      this.country.set(country);
      this.loading.set(false);
    });
  }
}