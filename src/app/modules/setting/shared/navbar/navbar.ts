import { Component, HostListener } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
 isOpen = false;

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  handleClick(event: Event) {
    event.preventDefault();
    this.isOpen = false;
    // هنا تقدر تضيف الـ logic بتاعك
    console.log('Item clicked');
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.profile-dropdown-container')) {
      this.isOpen = false;
    }
  }
}
