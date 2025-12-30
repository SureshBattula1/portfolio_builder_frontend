import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Theme {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  isPremium: boolean;
}

@Component({
  selector: 'app-theme-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './theme-gallery.component.html',
  styleUrls: ['./theme-gallery.component.scss']
})
export class ThemeGalleryComponent {
  themes = signal<Theme[]>([
    {
      id: 'modern-minimal',
      name: 'Modern Minimal',
      description: 'Clean and professional design with focus on content',
      image: 'https://via.placeholder.com/400x300/667eea/ffffff?text=Modern+Minimal',
      category: 'Professional',
      isPremium: false
    },
    {
      id: 'creative-portfolio',
      name: 'Creative Portfolio',
      description: 'Bold and artistic design for creative professionals',
      image: 'https://via.placeholder.com/400x300/764ba2/ffffff?text=Creative+Portfolio',
      category: 'Creative',
      isPremium: true
    },
    {
      id: 'business-corporate',
      name: 'Business Corporate',
      description: 'Traditional corporate style for business professionals',
      image: 'https://via.placeholder.com/400x300/f093fb/ffffff?text=Business+Corporate',
      category: 'Business',
      isPremium: false
    },
    {
      id: 'tech-startup',
      name: 'Tech Startup',
      description: 'Modern tech-focused design for startups and developers',
      image: 'https://via.placeholder.com/400x300/4facfe/ffffff?text=Tech+Startup',
      category: 'Technology',
      isPremium: true
    },
    {
      id: 'freelancer',
      name: 'Freelancer',
      description: 'Versatile design perfect for freelancers and consultants',
      image: 'https://via.placeholder.com/400x300/43e97b/ffffff?text=Freelancer',
      category: 'Freelance',
      isPremium: false
    },
    {
      id: 'photographer',
      name: 'Photographer',
      description: 'Image-focused design for photographers and visual artists',
      image: 'https://via.placeholder.com/400x300/fa709a/ffffff?text=Photographer',
      category: 'Creative',
      isPremium: true
    }
  ]);

  categories = signal(['All', 'Professional', 'Creative', 'Business', 'Technology', 'Freelance']);
  selectedCategory = signal('All');

  filteredThemes() {
    if (this.selectedCategory() === 'All') {
      return this.themes();
    }
    return this.themes().filter(theme => theme.category === this.selectedCategory());
  }

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
