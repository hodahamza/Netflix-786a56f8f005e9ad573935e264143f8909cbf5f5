import { Component } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-feature-testing',
  imports: [Navbar, RouterLink],
  templateUrl: './feature-testing.html',
  styleUrl: './feature-testing.css',
})
export class FeatureTesting {}
