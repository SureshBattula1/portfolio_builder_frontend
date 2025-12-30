import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface ProfileData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
    bio: string;
    avatar: string;
  };
  socialLinks: {
    linkedin: string;
    twitter: string;
    github: string;
    website: string;
    behance: string;
    dribbble: string;
  };
  skills: string[];
  experience: {
    id: string;
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }[];
  education: {
    id: string;
    degree: string;
    institution: string;
    field: string;
    startDate: string;
    endDate: string;
    gpa: string;
    description: string;
  }[];
  certifications: {
    id: string;
    name: string;
    issuer: string;
    issueDate: string;
    expiryDate: string;
    credentialId: string;
    url: string;
  }[];
  seoSettings: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    customUrl: string;
    ogImage: string;
  };
}

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.scss']
})
export class ProfilePageComponent implements OnInit {
  profileForm: FormGroup;
  socialForm: FormGroup;
  seoForm: FormGroup;
  
  isEditing = signal(false);
  isSaving = signal(false);
  activeTab = signal('personal');
  
  profileData = signal<ProfileData>({
    personalInfo: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud technologies.',
      avatar: ''
    },
    socialLinks: {
      linkedin: 'https://linkedin.com/in/johndoe',
      twitter: 'https://twitter.com/johndoe',
      github: 'https://github.com/johndoe',
      website: 'https://johndoe.dev',
      behance: 'https://behance.net/johndoe',
      dribbble: 'https://dribbble.com/johndoe'
    },
    skills: ['JavaScript', 'TypeScript', 'React', 'Angular', 'Node.js', 'Python', 'AWS', 'Docker'],
    experience: [
      {
        id: '1',
        title: 'Senior Full-Stack Developer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        startDate: '2020-01',
        endDate: '2023-12',
        current: false,
        description: 'Led development of enterprise web applications using React and Node.js. Managed team of 5 developers and implemented CI/CD pipelines.'
      },
      {
        id: '2',
        title: 'Full-Stack Developer',
        company: 'StartupXYZ',
        location: 'Remote',
        startDate: '2018-03',
        endDate: '2020-01',
        current: false,
        description: 'Built and maintained multiple web applications. Worked with modern technologies and agile methodologies.'
      }
    ],
    education: [
      {
        id: '1',
        degree: 'Bachelor of Science',
        institution: 'University of Technology',
        field: 'Computer Science',
        startDate: '2014-09',
        endDate: '2018-05',
        gpa: '3.8/4.0',
        description: 'Graduated with honors. Completed capstone project on machine learning algorithms.'
      }
    ],
    certifications: [
      {
        id: '1',
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        issueDate: '2022-06',
        expiryDate: '2025-06',
        credentialId: 'AWS-12345',
        url: 'https://aws.amazon.com/certification/'
      }
    ],
    seoSettings: {
      metaTitle: 'John Doe - Full-Stack Developer | San Francisco',
      metaDescription: 'Experienced full-stack developer specializing in React, Node.js, and cloud technologies. View portfolio and professional experience.',
      keywords: ['full-stack developer', 'React developer', 'Node.js developer', 'San Francisco developer', 'web development'],
      customUrl: 'johndoe',
      ogImage: ''
    }
  });

  constructor(private fb: FormBuilder) {
    this.initializeForms();
  }

  ngOnInit() {
    this.loadProfileData();
  }

  initializeForms() {
    this.profileForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      location: ['', [Validators.required]],
      bio: ['', [Validators.required, Validators.minLength(50)]]
    });

    this.socialForm = this.fb.group({
      linkedin: [''],
      twitter: [''],
      github: [''],
      website: [''],
      behance: [''],
      dribbble: ['']
    });

    this.seoForm = this.fb.group({
      metaTitle: ['', [Validators.required, Validators.maxLength(60)]],
      metaDescription: ['', [Validators.required, Validators.maxLength(160)]],
      keywords: ['', [Validators.required]],
      customUrl: ['', [Validators.required, Validators.pattern(/^[a-z0-9-]+$/)]],
      ogImage: ['']
    });
  }

  loadProfileData() {
    const data = this.profileData();
    this.profileForm.patchValue(data.personalInfo);
    this.socialForm.patchValue(data.socialLinks);
    this.seoForm.patchValue(data.seoSettings);
  }

  setActiveTab(tab: string) {
    this.activeTab.set(tab);
  }

  toggleEdit() {
    this.isEditing.update(edit => !edit);
    if (!this.isEditing()) {
      this.loadProfileData(); // Reset form
    }
  }

  addSkill(skill: string) {
    if (skill.trim() && !this.profileData().skills.includes(skill.trim())) {
      this.profileData.update(data => ({
        ...data,
        skills: [...data.skills, skill.trim()]
      }));
    }
  }

  removeSkill(skill: string) {
    this.profileData.update(data => ({
      ...data,
      skills: data.skills.filter(s => s !== skill)
    }));
  }

  addExperience() {
    const newExperience = {
      id: Date.now().toString(),
      title: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };

    this.profileData.update(data => ({
      ...data,
      experience: [...data.experience, newExperience]
    }));
  }

  removeExperience(id: string) {
    this.profileData.update(data => ({
      ...data,
      experience: data.experience.filter(exp => exp.id !== id)
    }));
  }

  addEducation() {
    const newEducation = {
      id: Date.now().toString(),
      degree: '',
      institution: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: ''
    };

    this.profileData.update(data => ({
      ...data,
      education: [...data.education, newEducation]
    }));
  }

  removeEducation(id: string) {
    this.profileData.update(data => ({
      ...data,
      education: data.education.filter(edu => edu.id !== id)
    }));
  }

  addCertification() {
    const newCertification = {
      id: Date.now().toString(),
      name: '',
      issuer: '',
      issueDate: '',
      expiryDate: '',
      credentialId: '',
      url: ''
    };

    this.profileData.update(data => ({
      ...data,
      certifications: [...data.certifications, newCertification]
    }));
  }

  removeCertification(id: string) {
    this.profileData.update(data => ({
      ...data,
      certifications: data.certifications.filter(cert => cert.id !== id)
    }));
  }

  saveProfile() {
    if (this.profileForm.valid && this.socialForm.valid && this.seoForm.valid) {
      this.isSaving.set(true);
      
      // Simulate API call
      setTimeout(() => {
        const updatedData = {
          ...this.profileData(),
          personalInfo: { ...this.profileData().personalInfo, ...this.profileForm.value },
          socialLinks: { ...this.profileData().socialLinks, ...this.socialForm.value },
          seoSettings: { ...this.profileData().seoSettings, ...this.seoForm.value }
        };
        
        this.profileData.set(updatedData);
        this.isSaving.set(false);
        this.isEditing.set(false);
        
        // Show success message
        alert('Profile updated successfully!');
      }, 2000);
    }
  }

  onFileSelected(event: any, type: 'avatar' | 'ogImage') {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        if (type === 'avatar') {
          this.profileData.update(data => ({
            ...data,
            personalInfo: { ...data.personalInfo, avatar: e.target.result }
          }));
        } else {
          this.seoForm.patchValue({ ogImage: e.target.result });
        }
      };
      reader.readAsDataURL(file);
    }
  }

  getSeoScore(): number {
    const data = this.profileData().seoSettings;
    let score = 0;
    
    if (data.metaTitle && data.metaTitle.length <= 60) score += 25;
    if (data.metaDescription && data.metaDescription.length <= 160) score += 25;
    if (data.keywords && data.keywords.length > 0) score += 25;
    if (data.customUrl) score += 25;
    
    return score;
  }
}
