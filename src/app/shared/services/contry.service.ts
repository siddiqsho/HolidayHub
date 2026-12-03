import { inject, Inject, Injectable, Service, signal } from '@angular/core';
import { ICountry } from '../interfaces/contry.interfaces';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn:'root'})
export class ContryService {
    httpClient=inject(HttpClient)
    apiURL='https://countdownshq.com/api/v1/countries'

    selectContry=signal<ICountry | null>(null)
    countries=signal<ICountry[]>([])
    openContry(slug:string){
       this.httpClient
       .get<{data:ICountry}>(`${this.apiURL}/${slug}`)
       .subscribe((res)=>{
        this.selectContry.set(res.data)
       })
    }

    closeContry(){
        this.selectContry.set(null)
    }

    getCountries(){
        this.httpClient.get<{data:{countries:ICountry[]}}>
        (this.apiURL)
        .subscribe((res)=>{this.countries.set(res.data.countries)})
    }
}
