// Mock data for portfolio platform

export const portfolioThemes = [
  // Creative Themes
  {
    id: 1,
    name: "Creative Studio",
    category: "creative",
    description: "Perfect for designers, artists, and creative professionals",
    color: "#8B5CF6",
    accent: "#EC4899",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    features: ["Portfolio Gallery", "Client Testimonials", "Creative Showcase"],
    premium: false
  },
  {
    id: 2,
    name: "Photographer Pro",
    category: "creative", 
    description: "Stunning galleries for photographers and visual artists",
    color: "#06D6A0",
    accent: "#FF6B6B",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=300&fit=crop",
    features: ["Image Galleries", "Client Booking", "Print Store"],
    premium: true
  },
  {
    id: 3,
    name: "Artist Showcase", 
    category: "creative",
    description: "Elegant display for fine artists and illustrators",
    color: "#FF6B6B",
    accent: "#8B5CF6",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
    features: ["Artwork Gallery", "Exhibition History", "Commission Info"],
    premium: true
  },

  // Professional Themes  
  {
    id: 4,
    name: "Legal Expert",
    category: "professional",
    description: "Professional presence for lawyers and legal professionals", 
    color: "#1E3A8A",
    accent: "#F59E0B",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
    features: ["Case Studies", "Professional Bio", "Contact Forms"],
    premium: false
  },
  {
    id: 5,
    name: "Medical Professional",
    category: "professional",
    description: "Clean, trustworthy design for healthcare professionals",
    color: "#059669", 
    accent: "#1E3A8A",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
    features: ["Credentials Display", "Patient Testimonials", "Appointment Booking"],
    premium: true
  },
  {
    id: 6,
    name: "Consultant Elite",
    category: "professional",
    description: "Sophisticated layout for business consultants",
    color: "#374151",
    accent: "#3B82F6", 
    image: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=400&h=300&fit=crop",
    features: ["Service Packages", "Success Stories", "Strategy Blog"],
    premium: true
  },

  // Business Themes
  {
    id: 7,
    name: "Executive Profile",
    category: "business", 
    description: "Premium design for C-level executives and entrepreneurs",
    color: "#3B82F6",
    accent: "#F59E0B",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    features: ["Leadership Bio", "Company Portfolio", "Media Coverage"],
    premium: true
  },
  {
    id: 8,
    name: "Startup Founder",
    category: "business",
    description: "Dynamic showcase for startup founders and innovators", 
    color: "#059669",
    accent: "#EC4899",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=300&fit=crop",
    features: ["Startup Journey", "Investor Relations", "Team Showcase"],
    premium: false
  },
  {
    id: 9,
    name: "Corporate Leader",
    category: "business",
    description: "Formal presentation for corporate professionals",
    color: "#1E40AF",
    accent: "#6B7280",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop", 
    features: ["Professional Timeline", "Board Positions", "Industry Recognition"],
    premium: true
  },

  // Technical Themes
  {
    id: 10,
    name: "Developer Hub",
    category: "technical",
    description: "Code-focused portfolio for software developers",
    color: "#1E40AF",
    accent: "#0891B2",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
    features: ["Code Repositories", "Technical Blog", "Project Demos"],
    premium: false
  },
  {
    id: 11,
    name: "Engineer Pro",
    category: "technical", 
    description: "Technical showcase for engineers and architects",
    color: "#0891B2",
    accent: "#EA580C",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop",
    features: ["Project Portfolio", "Technical Skills", "Certifications"],
    premium: true
  },
  {
    id: 12,
    name: "Data Scientist",
    category: "technical",
    description: "Analytics-focused design for data professionals",
    color: "#EA580C", 
    accent: "#1E40AF",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    features: ["Data Visualizations", "Research Papers", "ML Models"],
    premium: true
  },

  // Entertainment Themes  
  {
    id: 13,
    name: "Actor Spotlight",
    category: "entertainment",
    description: "Dramatic presentation for actors and performers",
    color: "#EC4899",
    accent: "#3B82F6",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    features: ["Headshot Gallery", "Performance Reel", "Casting Info"],
    premium: true
  },
  {
    id: 14,
    name: "Musician Stage", 
    category: "entertainment",
    description: "Audio-visual showcase for musicians and artists",
    color: "#3B82F6",
    accent: "#84CC16",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
    features: ["Music Player", "Concert Schedule", "Merchandise Store"],
    premium: false
  },
  {
    id: 15,
    name: "Influencer Hub",
    category: "entertainment", 
    description: "Social media focused design for content creators",
    color: "#84CC16",
    accent: "#EC4899",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
    features: ["Social Feeds", "Brand Partnerships", "Content Calendar"],
    premium: true
  }
];

export const subscriptionPlans = [
  {
    id: 'free',
    name: 'Free Trial',
    price: 0,
    duration: '3 days',
    features: [
      'Access to basic themes',
      'Portfolio customization',
      'Basic templates',
      'Limited features'
    ],
    popular: false
  },
  {
    id: 'monthly', 
    name: 'Monthly Plan',
    price: 150,
    duration: '1 month',
    features: [
      'All premium themes',
      'Advanced customization',
      'Custom domain',
      'Analytics dashboard',
      'Priority support'
    ],
    popular: false
  },
  {
    id: 'sixmonth',
    name: 'Six Month Plan', 
    price: 600,
    duration: '6 months',
    originalPrice: 900,
    features: [
      'All premium themes',
      'Advanced customization',
      'Custom domain',
      'Analytics dashboard', 
      'Priority support',
      'Save ₹300'
    ],
    popular: true
  },
  {
    id: 'yearly',
    name: 'Yearly Plan',
    price: 999,
    duration: '1 year', 
    originalPrice: 1800,
    features: [
      'All premium themes',
      'Advanced customization', 
      'Custom domain',
      'Analytics dashboard',
      'Priority support',
      'Save ₹801',
      'Free theme updates'
    ],
    popular: false
  }
];

export const mockUser = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com", 
  subscription: {
    plan: 'free',
    expiresAt: '2025-01-20T00:00:00Z',
    trialUsed: false
  },
  portfolio: {
    id: 'user-123-portfolio',
    themeId: 1,
    customizations: {},
    published: false
  }
};

export const mockPortfolioData = {
  personal: {
    name: "Alex Johnson",
    title: "Creative Director & Visual Designer", 
    bio: "Passionate creative professional with 8+ years of experience in brand design, digital marketing, and visual storytelling.",
    email: "alex@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  sections: {
    about: {
      title: "About Me",
      content: "I'm a creative director with a passion for transforming ideas into compelling visual experiences. My expertise spans brand identity, digital design, and strategic creative direction."
    },
    experience: [
      {
        title: "Senior Creative Director",
        company: "Design Studio Pro",
        period: "2022 - Present", 
        description: "Leading creative strategy for Fortune 500 clients"
      },
      {
        title: "Art Director",
        company: "Creative Agency Inc", 
        period: "2019 - 2022",
        description: "Managed design teams and brand campaigns"
      }
    ],
    projects: [
      {
        title: "Brand Redesign Project",
        category: "Branding",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
        description: "Complete brand identity redesign for tech startup"
      },
      {
        title: "Mobile App Design", 
        category: "UI/UX",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
        description: "User interface design for fitness mobile application"
      }
    ],
    skills: ["Adobe Creative Suite", "Figma", "Brand Strategy", "UI/UX Design", "Project Management"],
    testimonials: [
      {
        name: "Sarah Mitchell",
        role: "CEO, TechStart",
        content: "Alex transformed our brand completely. The results exceeded our expectations.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616c179a200?w=60&h=60&fit=crop&crop=face"
      }
    ]
  }
};