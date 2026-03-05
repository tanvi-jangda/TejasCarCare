import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Target,
  Heart,
  Award,
  Users,
  CheckCircle,
  ThumbsUp,
  Settings
} from 'lucide-angular';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  readonly Target = Target;
  readonly Heart = Heart;
  readonly Award = Award;
  readonly Users = Users;
  readonly ThumbsUp = ThumbsUp;
  readonly Settings = Settings;
  readonly CheckCircle = CheckCircle;

  values = [
    {
      icon: Award,
      title: 'Quality Service',
      desc: 'We never compromise on the quality of parts or workmanship.'
    },
    {
      icon: Heart,
      title: 'Customer First',
      desc: 'Our relationship with customers is built on trust and transparency.'
    },
    {
      icon: ThumbsUp,
      title: 'Fair Pricing',
      desc: 'Affordable rates with no hidden costs or unnecessary repairs.'
    },
    {
      icon: Users,
      title: 'Skilled Team',
      desc: 'Expert mechanics trained in the latest automotive technologies.'
    }
  ];

  certifications = [
    'ISO 9001:2015 Certified',
    'Certified Bosch Diagnostic Partner',
    'Licensed Pollution Testing Center',
    'Best Garage Award 2023 - Pune Auto Expo'
  ];
}
