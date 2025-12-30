import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface PortfolioSection {
  id: string;
  type: 'hero' | 'about' | 'experience' | 'projects' | 'contact';
  title: string;
  content: string;
  order: number;
}

@Component({
  selector: 'app-portfolio-builder',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './portfolio-builder.component.html',
  styleUrls: ['./portfolio-builder.component.scss']
})
export class PortfolioBuilderComponent implements OnInit {
  portfolioSections = signal<PortfolioSection[]>([
    {
      id: '1',
      type: 'hero',
      title: 'Hero Section',
      content: 'Welcome to my portfolio! I am a passionate professional dedicated to creating amazing experiences.',
      order: 1
    },
    {
      id: '2',
      type: 'about',
      title: 'About Me',
      content: 'I have over 5 years of experience in the industry, specializing in creative solutions and innovative approaches.',
      order: 2
    },
    {
      id: '3',
      type: 'experience',
      title: 'Work Experience',
      content: 'Senior Developer at TechCorp (2020-2023)\nLead Designer at CreativeStudio (2018-2020)',
      order: 3
    },
    {
      id: '4',
      type: 'projects',
      title: 'Featured Projects',
      content: 'E-commerce Platform - A full-stack web application\nMobile App Design - iOS and Android interfaces',
      order: 4
    },
    {
      id: '5',
      type: 'contact',
      title: 'Get In Touch',
      content: 'Email: hello@example.com\nPhone: +1 (555) 123-4567\nLocation: San Francisco, CA',
      order: 5
    }
  ]);

  selectedSection = signal<PortfolioSection | null>(null);
  isSaving = signal(false);

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    // Get theme ID from route if available
    this.route.params.subscribe((params: any) => {
      const themeId = params['themeId'];
      if (themeId) {
        console.log('Building portfolio with theme:', themeId);
      }
    });
    
    // Select first section by default
    if (this.portfolioSections().length > 0) {
      this.selectSection(this.portfolioSections()[0]);
    }
  }

  selectSection(section: PortfolioSection) {
    this.selectedSection.set(section);
  }

  addNewSection() {
    const newSection: PortfolioSection = {
      id: Date.now().toString(),
      type: 'about',
      title: 'New Section',
      content: 'Add your content here...',
      order: this.portfolioSections().length + 1
    };
    
    this.portfolioSections.update((sections: PortfolioSection[]) => [...sections, newSection]);
    this.selectSection(newSection);
  }

  deleteSection() {
    if (this.selectedSection()) {
      this.portfolioSections.update((sections: PortfolioSection[]) => 
        sections.filter(s => s.id !== this.selectedSection()!.id)
      );
      this.selectedSection.set(null);
    }
  }

  duplicateSection() {
    if (this.selectedSection()) {
      const original = this.selectedSection()!;
      const duplicate: PortfolioSection = {
        ...original,
        id: Date.now().toString(),
        title: `${original.title} (Copy)`,
        order: this.portfolioSections().length + 1
      };
      
      this.portfolioSections.update((sections: PortfolioSection[]) => [...sections, duplicate]);
      this.selectSection(duplicate);
    }
  }

  moveSection(section: PortfolioSection, direction: 'up' | 'down') {
    const sections = [...this.portfolioSections()];
    const currentIndex = sections.findIndex(s => s.id === section.id);
    
    if (direction === 'up' && currentIndex > 0) {
      [sections[currentIndex], sections[currentIndex - 1]] = [sections[currentIndex - 1], sections[currentIndex]];
      sections[currentIndex].order = currentIndex + 1;
      sections[currentIndex - 1].order = currentIndex;
    } else if (direction === 'down' && currentIndex < sections.length - 1) {
      [sections[currentIndex], sections[currentIndex + 1]] = [sections[currentIndex + 1], sections[currentIndex]];
      sections[currentIndex].order = currentIndex + 1;
      sections[currentIndex + 1].order = currentIndex + 2;
    }
    
    this.portfolioSections.set(sections);
  }

  previewPortfolio() {
    // Save portfolio data to localStorage for preview
    const portfolioData = {
      id: Date.now().toString(),
      sections: this.portfolioSections(),
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('preview_portfolio', JSON.stringify(portfolioData));
    
    // Navigate to preview page
    this.router.navigate(['/preview', portfolioData.id]);
  }

  savePortfolio() {
    this.isSaving.set(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Saving portfolio:', this.portfolioSections());
      this.isSaving.set(false);
      
      // Save to localStorage for demo purposes
      const portfolioData = {
        id: Date.now().toString(),
        sections: this.portfolioSections(),
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('saved_portfolio', JSON.stringify(portfolioData));
      
      // Show success message (you can implement a proper toast service)
      alert('Portfolio saved successfully!');
    }, 2000);
  }
}
