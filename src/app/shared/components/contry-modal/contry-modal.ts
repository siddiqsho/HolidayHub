import { Component, inject } from '@angular/core';
import { ContryService } from '../../services/contry.service';

@Component({
  selector: 'app-contry-modal',
  imports: [],
  templateUrl: './contry-modal.html',
  styleUrl: './contry-modal.css',
})
export class ContryModal {
  contryService = inject(ContryService);
}