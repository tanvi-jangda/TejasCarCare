import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Phone,
  Mail,
  MapPin,
  Send,
  MessageSquare
} from 'lucide-angular';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly MapPin = MapPin;
  readonly Send = Send;
  readonly MessageSquare = MessageSquare;

  contactInfo = [
    {
      icon: MapPin,
      label: 'Our Address',
      value: 'Plot No. 45, Sector 2, PCMC, Pune, Maharashtra 411033',
      link: 'https://maps.google.com'
    },
    {
      icon: Phone,
      label: 'Phone Number',
      value: '+91 1234567890',
      link: 'tel:+911234567890'
    },
    {
      icon: MessageSquare,
      label: 'WhatsApp',
      value: '+91 1234567890',
      link: 'https://wa.me/911234567890'
    },
    {
      icon: Mail,
      label: 'Email Address',
      value: 'info@tejascarcare.com',
      link: 'mailto:info@tejascarcare.com'
    }
  ];

  onSubmit(event: Event) {
    event.preventDefault();
    alert('Thank you for your message! Our team will get back to you shortly.');
  }
}
