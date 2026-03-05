import { Component } from '@angular/core';
import { 
  LucideAngularModule, 
  Car, 
  Phone, 
  MapPin, 
  Menu, 
  X, 
  Clock 
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  readonly Car = Car;
  readonly Phone = Phone;
  readonly MapPin = MapPin;
  readonly Menu = Menu;
  readonly X = X;
  readonly Clock = Clock;

  isMenuOpen = false;

  navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' }
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
