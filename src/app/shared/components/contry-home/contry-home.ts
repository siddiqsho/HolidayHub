import { Component, inject, OnInit } from '@angular/core';
import { ContryService } from '../../services/contry.service';
import { ContryModal } from '../contry-modal/contry-modal';

@Component({
  selector: 'app-contry-home',
  imports: [ContryModal],
  templateUrl: './contry-home.html',
  styleUrl: './contry-home.css',
})
export class ContryHome implements OnInit {
  contryService = inject(ContryService);

  ngOnInit(): void {
    this.contryService.getCountries();
  }
}
