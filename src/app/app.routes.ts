import { Routes } from '@angular/router';
import { ContryHome } from './components/contry-home/contry-home';
import { ContryHolidays } from './components/contry-holiday/contry-holiday';
export const routes: Routes = [
    {path: '' , component: ContryHome},
    {path: 'country/:countrySlug' , component: ContryHolidays }
];
