import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ToasterService } from '../services/toaster/toaster.service';

@Component({
  selector: 'app-toaster',
  imports: [CommonModule],
  templateUrl: './toaster.html',
  styleUrl: './toaster.css',
})
export class Toaster {
  public toaster = inject(ToasterService);
}
