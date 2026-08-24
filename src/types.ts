export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'IoT & Embedded' | 'Robotics' | 'Electrical & Automation';
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  circuitDetails?: {
    microcontroller: string;
    sensorsAndModules: string[];
    powerSupply: string;
    communication: string;
    workingPrinciple: string;
    pinConnections?: string[];
  };
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  category: 'electrical' | 'electronics' | 'iot' | 'programming' | 'tools';
  iconName: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: 'Work Experience' | 'Industrial Training / Internship' | 'Apprenticeship';
  period: string;
  location: string;
  department: string;
  responsibilities: string[];
  skillsLearned: string[];
  industrialExposure: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  highlights: string[];
  keyCourses: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category: 'Academic' | 'Technical' | 'Industrial Training' | 'Workshop' | 'Competition';
  description: string;
  verificationLink?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Projects' | 'Robotics' | 'Electronics' | 'Electrical Work' | 'College' | 'Industrial Training';
  imageUrl: string;
  caption: string;
  date?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  timestamp: string;
}
