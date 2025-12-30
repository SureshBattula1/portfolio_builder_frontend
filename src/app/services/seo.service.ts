import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SEOMetaData {
  title: string;
  description: string;
  keywords: string[];
  author?: string;
  robots?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  twitterCreator?: string;
  twitterSite?: string;
}

export interface StructuredData {
  '@context': string;
  '@type': string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class SEOService {
  private meta = inject(Meta);
  private title = inject(Title);

  /**
   * Set comprehensive SEO meta tags for a page
   */
  setMetaTags(data: SEOMetaData): void {
    // Basic meta tags
    this.title.setTitle(data.title);
    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ name: 'keywords', content: data.keywords.join(', ') });
    
    if (data.author) {
      this.meta.updateTag({ name: 'author', content: data.author });
    }
    
    if (data.robots) {
      this.meta.updateTag({ name: 'robots', content: data.robots });
    }

    // Canonical URL
    if (data.canonical) {
      this.meta.updateTag({ rel: 'canonical', href: data.canonical });
    }

    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: data.ogTitle || data.title });
    this.meta.updateTag({ property: 'og:description', content: data.ogDescription || data.description });
    this.meta.updateTag({ property: 'og:type', content: data.ogType || 'website' });
    
    if (data.ogImage) {
      this.meta.updateTag({ property: 'og:image', content: data.ogImage });
    }
    
    if (data.ogUrl) {
      this.meta.updateTag({ property: 'og:url', content: data.ogUrl });
    }

    // Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: data.twitterCard || 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: data.twitterTitle || data.title });
    this.meta.updateTag({ name: 'twitter:description', content: data.twitterDescription || data.description });
    
    if (data.twitterImage) {
      this.meta.updateTag({ name: 'twitter:image', content: data.twitterImage });
    }
    
    if (data.twitterCreator) {
      this.meta.updateTag({ name: 'twitter:creator', content: data.twitterCreator });
    }
    
    if (data.twitterSite) {
      this.meta.updateTag({ name: 'twitter:site', content: data.twitterSite });
    }
  }

  /**
   * Set structured data (JSON-LD) for search engines
   */
  setStructuredData(data: StructuredData): void {
    // Remove existing structured data
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
  }

  /**
   * Set Person structured data for portfolio pages
   */
  setPersonStructuredData(personData: {
    name: string;
    jobTitle: string;
    description: string;
    image?: string;
    url: string;
    sameAs: string[];
    worksFor?: string;
    alumniOf?: string;
    knowsAbout: string[];
  }): void {
    const structuredData: StructuredData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: personData.name,
      jobTitle: personData.jobTitle,
      description: personData.description,
      url: personData.url,
      sameAs: personData.sameAs,
      knowsAbout: personData.knowsAbout
    };

    if (personData.image) {
      structuredData.image = personData.image;
    }

    if (personData.worksFor) {
      structuredData.worksFor = {
        '@type': 'Organization',
        name: personData.worksFor
      };
    }

    if (personData.alumniOf) {
      structuredData.alumniOf = {
        '@type': 'Organization',
        name: personData.alumniOf
      };
    }

    this.setStructuredData(structuredData);
  }

  /**
   * Set Portfolio structured data
   */
  setPortfolioStructuredData(portfolioData: {
    name: string;
    description: string;
    url: string;
    author: string;
    datePublished: string;
    dateModified: string;
    image?: string;
    keywords: string[];
  }): void {
    const structuredData: StructuredData = {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: portfolioData.name,
      description: portfolioData.description,
      url: portfolioData.url,
      author: {
        '@type': 'Person',
        name: portfolioData.author
      },
      datePublished: portfolioData.datePublished,
      dateModified: portfolioData.dateModified,
      keywords: portfolioData.keywords.join(', ')
    };

    if (portfolioData.image) {
      structuredData.image = portfolioData.image;
    }

    this.setStructuredData(structuredData);
  }

  /**
   * Set Organization structured data
   */
  setOrganizationStructuredData(orgData: {
    name: string;
    description: string;
    url: string;
    logo?: string;
    address?: {
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
    contactPoint?: {
      telephone: string;
      contactType: string;
      email?: string;
    };
  }): void {
    const structuredData: StructuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: orgData.name,
      description: orgData.description,
      url: orgData.url
    };

    if (orgData.logo) {
      structuredData.logo = orgData.logo;
    }

    if (orgData.address) {
      structuredData.address = {
        '@type': 'PostalAddress',
        ...orgData.address
      };
    }

    if (orgData.contactPoint) {
      structuredData.contactPoint = {
        '@type': 'ContactPoint',
        ...orgData.contactPoint
      };
    }

    this.setStructuredData(structuredData);
  }

  /**
   * Generate sitemap XML content
   */
  generateSitemap(urls: Array<{ url: string; lastmod?: string; changefreq?: string; priority?: number }>): string {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.url}</loc>
    ${url.lastmod ? `    <lastmod>${url.lastmod}</lastmod>` : ''}
    ${url.changefreq ? `    <changefreq>${url.changefreq}</changefreq>` : ''}
    ${url.priority ? `    <priority>${url.priority}</priority>` : ''}
  </url>`).join('\n')}
</urlset>`;

    return sitemap;
  }

  /**
   * Generate robots.txt content
   */
  generateRobotsTxt(domain: string, sitemapUrl?: string): string {
    let robots = `User-agent: *
Allow: /

# Sitemap
${sitemapUrl ? `Sitemap: ${sitemapUrl}` : `Sitemap: ${domain}/sitemap.xml`}

# Crawl-delay
Crawl-delay: 1`;

    return robots;
  }

  /**
   * Track page view for analytics
   */
  trackPageView(pageData: {
    title: string;
    url: string;
    referrer?: string;
    customDimensions?: { [key: string]: any };
  }): void {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('config', 'GA_MEASUREMENT_ID', {
        page_title: pageData.title,
        page_location: pageData.url,
        page_referrer: pageData.referrer,
        custom_map: pageData.customDimensions
      });
    }

    // Google Tag Manager
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        event: 'page_view',
        page_title: pageData.title,
        page_url: pageData.url,
        page_referrer: pageData.referrer,
        ...pageData.customDimensions
      });
    }

    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
      fbq('track', 'PageView', {
        page_title: pageData.title,
        page_url: pageData.url
      });
    }
  }

  /**
   * Track custom events
   */
  trackEvent(eventData: {
    event: string;
    category: string;
    action: string;
    label?: string;
    value?: number;
    customParameters?: { [key: string]: any };
  }): void {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', eventData.event, {
        event_category: eventData.category,
        event_label: eventData.label,
        value: eventData.value,
        ...eventData.customParameters
      });
    }

    // Google Tag Manager
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        event: eventData.event,
        event_category: eventData.category,
        event_action: eventData.action,
        event_label: eventData.label,
        event_value: eventData.value,
        ...eventData.customParameters
      });
    }
  }

  /**
   * Clear all meta tags
   */
  clearMetaTags(): void {
    this.meta.removeTag('name="description"');
    this.meta.removeTag('name="keywords"');
    this.meta.removeTag('name="author"');
    this.meta.removeTag('name="robots"');
    this.meta.removeTag('property="og:title"');
    this.meta.removeTag('property="og:description"');
    this.meta.removeTag('property="og:type"');
    this.meta.removeTag('property="og:image"');
    this.meta.removeTag('property="og:url"');
    this.meta.removeTag('name="twitter:card"');
    this.meta.removeTag('name="twitter:title"');
    this.meta.removeTag('name="twitter:description"');
    this.meta.removeTag('name="twitter:image"');
    this.meta.removeTag('name="twitter:creator"');
    this.meta.removeTag('name="twitter:site"');
  }
}
