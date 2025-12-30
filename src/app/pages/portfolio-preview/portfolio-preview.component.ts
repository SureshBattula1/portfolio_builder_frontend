import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

interface PortfolioSection {
  id: string;
  type: 'hero' | 'about' | 'experience' | 'projects' | 'contact';
  title: string;
  content: string;
  order: number;
}

interface Portfolio {
  id: string;
  sections: PortfolioSection[];
  createdAt: string;
}

@Component({
  selector: 'app-portfolio-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio-preview.component.html',
  styleUrls: ['./portfolio-preview.component.scss']
})
export class PortfolioPreviewComponent implements OnInit {
  portfolio = signal<Portfolio | null>(null);
  isLoading = signal(true);

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.params.subscribe((params: any) => {
      const portfolioId = params['portfolioId'];
      this.loadPortfolio(portfolioId);
    });
  }

  loadPortfolio(portfolioId: string) {
    // Try to load from preview first, then from saved
    let portfolioData = localStorage.getItem('preview_portfolio');
    if (!portfolioData) {
      portfolioData = localStorage.getItem('saved_portfolio');
    }

    if (portfolioData) {
      try {
        const portfolio = JSON.parse(portfolioData);
        this.portfolio.set(portfolio);
      } catch (error) {
        console.error('Error parsing portfolio data:', error);
      }
    }

    this.isLoading.set(false);
  }

  goBackToBuilder() {
    this.router.navigate(['/builder']);
  }

  getSortedSections(): PortfolioSection[] {
    const portfolio = this.portfolio();
    if (!portfolio) return [];
    
    return [...portfolio.sections].sort((a, b) => a.order - b.order);
  }
}
