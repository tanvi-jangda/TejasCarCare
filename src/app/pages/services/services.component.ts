import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Settings,
  Activity,
  Disc,
  Wind,
  ChevronRight,
  Droplets,
  Sparkles,
  ShieldCheck
} from 'lucide-angular';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  readonly ChevronRight = ChevronRight;
  readonly ShieldCheck = ShieldCheck;
  readonly Settings = Settings;
  readonly Activity = Activity;

  services = [
    {
      title: 'General Servicing',
      icon: Settings,
      description: 'Comprehensive car check-up, oil change, and filter replacement to keep your vehicle running smoothly.',
      price: 'Starting from ₹1,999'
    },
    {
      title: 'Engine Diagnostics',
      icon: Activity,
      description: 'Advanced computer diagnostics to identify and resolve complex engine performance issues.',
      price: 'Starting from ₹999'
    },
    {
      title: 'Brake & Clutch Repair',
      icon: Disc,
      description: 'Expert repair and replacement of brake pads, discs, and clutch systems for maximum safety.',
      price: 'Starting from ₹1,499'
    },
    {
      title: 'AC Servicing',
      icon: Wind,
      description: 'AC gas charging, filter cleaning, and leak detection to ensure optimal cooling performance.',
      price: 'Starting from ₹1,299'
    },
    {
      title: 'Wheel Alignment & Balancing',
      icon: Droplets,
      description: 'Precision alignment and balancing to increase tyre life and improve driving comfort.',
      price: 'Starting from ₹499'
    },
    {
      title: 'Detailing & Polishing',
      icon: Sparkles,
      description: 'Interior deep cleaning and exterior ceramic polishing to restore your car\'s original shine.',
      price: 'Starting from ₹2,499'
    }
  ];
}
