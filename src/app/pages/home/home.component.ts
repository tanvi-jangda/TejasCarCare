import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Calendar,
  PhoneCall,
  Map,
  ShieldCheck,
  Trophy,
  Users,
  Clock,
  ArrowRight,
  TrendingUp,
  Settings
} from 'lucide-angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  readonly Calendar = Calendar;
  readonly PhoneCall = PhoneCall;
  readonly Map = Map;
  readonly ShieldCheck = ShieldCheck;
  readonly Trophy = Trophy;
  readonly Users = Users;
  readonly Clock = Clock;
  readonly ArrowRight = ArrowRight;
  readonly TrendingUp = TrendingUp;
  readonly Settings = Settings;

  trustStats = [
    { icon: Trophy, count: '10+', label: 'Years Experience' },
    { icon: Users, count: '5000+', label: 'Happy Customers' },
    { icon: Settings, count: '100%', label: 'Quality Parts' },
    { icon: ShieldCheck, count: 'Pune\'s', label: 'Trusted Garage' }
  ];

  processSteps = [
    { icon: Calendar, title: 'Book Service', desc: 'Schedule an appointment online or via phone.' },
    { icon: Settings, title: 'Expert Inspection', desc: 'Our technicians perform a thorough diagnostic.' },
    { icon: Trophy, title: 'Quality Repair', desc: 'We fix your car using genuine parts and expert hands.' },
    { icon: ShieldCheck, title: 'Safe Delivery', desc: 'Your car is delivered back in peak condition.' }
  ];
}
