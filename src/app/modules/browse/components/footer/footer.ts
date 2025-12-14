import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
footerLinks = [
    { text: 'Audio Description', url: '#' },
    { text: 'Help Center', url: '#' },
    { text: 'Gift Cards', url: '#' },
    { text: 'Media Center', url: '#' },
    { text: 'Investor Relations', url: '#' },
    { text: 'Terms of Use', url: '#' },
    { text: 'Privacy', url: '#' },
    { text: 'Legal Notices', url: '#' },
    { text: 'Cookie Preferences', url: '#' },
    { text: 'Corporate Information', url: '#' },
    { text: 'Contact Us', url: '#' }
  ];
}
