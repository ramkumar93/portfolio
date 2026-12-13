import { Injectable } from '@angular/core';
import portfolioData from '../data/portfolio.json';

export interface Profile {
  name: string;
  title: string;
  currentCompany: string;
  statusText: string;
  location: string;
  locationFull: string;
  experienceYears: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
  photoPath: string;
  resumePdfPath: string;
  pageTitle: string;
  metaDescription: string;
}

export interface HeroContent {
  rotatingTitles: string[];
  description: string;
}

export interface AboutContent {
  sectionLabel: string;
  sectionSubtitle: string;
  summary: string;
  stats: Stat[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  bullets: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  gpa: string;
  year: string;
}

export interface Certification {
  name: string;
  issuer: string;
  icon: string;
  color: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface PortfolioData {
  profile: Profile;
  hero: HeroContent;
  about: AboutContent;
  skillCategories: SkillCategory[];
  experiences: Experience[];
  education: Education;
  certifications: Certification[];
}

@Injectable({
  providedIn: 'root'
})
export class ResumeDataService {
  private readonly data: PortfolioData = portfolioData;

  readonly profile: Profile = this.data.profile;
  readonly hero: HeroContent = this.data.hero;
  readonly about: AboutContent = this.data.about;

  readonly name = this.profile.name;
  readonly firstName = this.profile.name.split(' ')[0];
  readonly title = this.profile.title;
  readonly location = this.profile.location;
  readonly email = this.profile.email;
  readonly linkedin = this.profile.linkedin;
  readonly linkedinUrl = this.profile.linkedinUrl;
  readonly summary = this.about.summary;
  readonly stats: Stat[] = this.about.stats;
  readonly skillCategories: SkillCategory[] = this.data.skillCategories;
  readonly experiences: Experience[] = this.data.experiences;
  readonly education: Education = this.data.education;
  readonly certifications: Certification[] = this.data.certifications;
}
