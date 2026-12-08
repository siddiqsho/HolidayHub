import { inject, Injectable, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ICountry } from '../interfaces/contry.interfaces';
import { environment } from '../../environments/environment';

@Service()
export class ContryService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  selectContry = signal<ICountry | null>(null);

  getCountries(): Observable<ICountry[]> {
    return this.httpClient
      .get<{ data: { countries: ICountry[] } }>(this.apiUrl)
      .pipe(map((res) => res.data.countries));
  }

  getCountry(slug: string): Observable<ICountry> {
    return this.httpClient
      .get<{ data: ICountry }>(`${this.apiUrl}/${slug}`)
      .pipe(map((res) => res.data));
  }

  closeContry() {
    this.selectContry.set(null);
  }
}