import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContryService } from '../../services/contry.service';
import { ICountry } from '../../interfaces/contry.interfaces';

@Component({
  selector: 'app-contry-home',
  imports: [RouterLink],
  templateUrl: './contry-home.html',
  styleUrl: './contry-home.css',
})
export class ContryHome implements OnInit {
  private readonly contryService = inject(ContryService);

  countries = signal<ICountry[]>([]);
  loading = signal(true);

  ngOnInit(): void {
    this.contryService.getCountries().subscribe((countries) => {
      this.countries.set(countries);
      this.loading.set(false);
    });
  }
}