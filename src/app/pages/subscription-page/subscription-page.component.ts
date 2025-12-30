import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isPopular: boolean;
}

@Component({
  selector: 'app-subscription-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './subscription-page.component.html',
  styleUrls: ['./subscription-page.component.scss']
})
export class SubscriptionPageComponent {
  plans = signal<Plan[]>([
    {
      id: 'basic',
      name: 'Basic',
      price: 9,
      features: [
        'Up to 3 portfolios',
        'Basic themes',
        'Email support',
        'Standard analytics'
      ],
      isPopular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 19,
      features: [
        'Unlimited portfolios',
        'Premium themes',
        'Priority support',
        'Advanced analytics',
        'Custom domain',
        'SEO optimization'
      ],
      isPopular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 49,
      features: [
        'Everything in Pro',
        'White-label solution',
        'API access',
        'Dedicated support',
        'Custom integrations',
        'Team collaboration'
      ],
      isPopular: false
    }
  ]);

  selectedPlan = signal<string>('pro');

  selectPlan(planId: string) {
    this.selectedPlan.set(planId);
  }

  subscribe() {
    console.log('Subscribing to plan:', this.selectedPlan());
    // Handle subscription logic
  }
}
