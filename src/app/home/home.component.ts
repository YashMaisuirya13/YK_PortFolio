import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectsService, Project } from '../projects.service';
import { trigger, state, style, transition, animate } from '@angular/animations';

interface Stat {
  value: string;
  label: string;
}

interface SkillCategory {
  title: string;
  skills: string[];
}

interface ContactDetail {
  icon: string;
  value: string;
}

interface SocialLink {
  name: string;
  url: string;
}

interface Experience {
  company: string;
  position: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  animations: [
    trigger('fadeInUp', [
      state('in', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('void => *', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('600ms ease-out')
      ])
    ]),
    trigger('slideInLeft', [
      state('in', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('void => *', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('800ms ease-out')
      ])
    ]),
    trigger('slideInRight', [
      state('in', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('void => *', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('800ms ease-out')
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {
  resumeUrl = '/Yash-k-Maisuriya.pdf';
  isMenuOpen = false;

  // Navigation data
  navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' }
  ];

  // Hero section data
  heroData = {
    greeting: 'Hi, I\'m',
    name: 'Yash Maisuriya',
    subtitle: 'Full Stack .NET Developer',
    description: 'Dynamic and detail-oriented Full Stack Developer with hands-on experience in the .NET ecosystem and Angular. I specialize in building robust web, desktop, and cross-platform applications.',
    buttons: [
      { href: '#projects', label: 'View My Work', class: 'btn-primary' },
      { href: '#contact', label: 'Get In Touch', class: 'btn-secondary' }
    ]
  };

  // About section data
  aboutData = {
    title: 'About Me',
    paragraphs: [
      'I am a results-driven Full Stack Developer with a strong academic foundation, holding both a Master\'s and Bachelor\'s degree in Computer Applications. My professional journey is defined by a deep commitment to building efficient, scalable software solutions that solve real-world business challenges.',
      'In my professional experience within dynamic development environments, I have specialized in the .NET ecosystem and Angular. I have successfully contributed to the development and maintenance of diverse applications, ranging from comprehensive ERP systems and POS solutions to membership management platforms.',
      'I thrive on the challenge of bridging the gap between complex backend logic and intuitive frontend experiences. Whether it\'s architecting databases in MSSQL or building cross-platform apps with .NET MAUI, I am dedicated to writing clean, maintainable code and delivering high-performance applications.'
    ],
    stats: [
      { value: '2+', label: 'Year Experience' },
      { value: '5+', label: 'Major Projects' },
      { value: 'MCA', label: '8.46 CGPA' }
    ]
  };

  // Skills section data
  skillsData = {
    title: 'Skills & Technologies',
    categories: [
      {
        title: 'Frontend',
        skills: ['Angular', 'TypeScript', 'WinUI', 'WPF', 'Razor Pages', 'HTML5/CSS3']
      },
      {
        title: 'Backend & DB',
        skills: ['C#', '.NET MVC Core', '.NET Web API', 'Entity Framework', 'MSSQL', 'SQLite']
      },
      {
        title: 'Tools & Others',
        skills: ['Git/GitHub', 'GitLab', 'IIS Hosting', 'Plesk', 'MailerLite', 'Paddle Payment', 'API Integrations']
      }
    ]
  };

  // Experience section data
  experienceData = {
    title: 'Professional Experience',
    experiences: [
      {
        company: 'CodeX Lancers',
        position: 'SDE 1',
        duration: '2025 Jul – 2026 Jul',
        location: 'Surat, Gujarat, India',
        responsibilities: [
          'Spearheaded the development and maintenance of Enterprise ERP & POS systems, implementing real-time inventory and sales tracking.',
          'Engineered and managed end-to-end features for the Songwriting & Audio Management platform across desktop and web applications.',
          'Designed scalable RESTful APIs using .NET Web API and built dynamic, responsive user interfaces with Angular.',
          'Optimized SQL database schemas and Entity Framework queries, improving overall application stability and query performance.'
        ],
        technologies: ['.NET Core', '.NET Web API', 'Angular', 'WinUI', 'WPF', 'MS SQL Server', 'Entity Framework']
      },
      {
        company: 'CodeX Lancers',
        position: 'Junior .Net Developer',
        duration: '2024 Jul – 2025 Jul',
        location: 'Surat, Gujarat, India',
        responsibilities: [
          'Contributing to the development and maintenance of diverse enterprise software solutions using the .NET ecosystem.',
          'Building and optimizing web applications using .NET Framework, .NET Web API, and Angular.',
          'Developing high-performance desktop applications utilizing WPF (Windows Presentation Foundation).',
          'Designing and managing database architectures with MS SQL Server and SQLite.',
          'Implementing best practices with Entity Framework for efficient data access and management.'
        ],
        technologies: ['.NET Framework', '.NET Web API', 'Angular', 'WPF', 'MS SQL Server', 'SQLite', 'Entity Framework']
      },
      {
        company: 'CodeX Lancers',
        position: '.Net Developer Intern',
        duration: '2024 Jan – 2024 Jun',
        location: 'Surat, Gujarat, India',
        responsibilities: [
          'Gained hands-on experience in full-stack development, contributing to both frontend and backend project modules.',
          'Explored cross-platform development using .NET MAUI for mobile and desktop applications.',
          'Developed responsive user interfaces with Angular and integrated them with .NET Web APIs.',
          'Managed database operations using MS SQL and handled application hosting and deployment on IIS servers.',
          'Collaborated with the senior development team to implement robust features and debug complex issues.'
        ],
        technologies: ['.NET MAUI', '.NET Web API', 'Angular', 'MSSQL', 'IIS Hosting', 'Entity Framework']
      }
    ]
  };

  // Projects section data
  projectsData = {
    title: 'Featured Projects',
    projects: [] as Project[],
    showViewMore: false
  };

  // Contact section data
  contactData = {
    title: 'Get In Touch',
    description: 'I\'m currently open to new opportunities and collaborations in the .NET ecosystem. Let\'s build something great!',
    email: 'yash.k.maisuriya@gmail.com',
    details: [
      { icon: 'fas fa-envelope', value: 'yash.k.maisuriya@gmail.com' },
      { icon: 'fas fa-phone', value: '+91 9727852143' },
      { icon: 'fas fa-location-dot', value: 'Surat, Gujarat, India' }
    ],
    socialLinks: [
      { name: 'LinkedIn', icon: 'fab fa-linkedin', url: 'https://linkedin.com/in/yash-maisuriya' },
      { name: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/YashMaisuirya13' },
    ],
    form: {
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Your Email',
      messagePlaceholder: 'Your Message',
      submitButtonText: 'Send Message'
    }
  };

  // Footer data
  footerData = {
    copyright: '© 2024 Yash. All rights reserved.'
  };

  constructor(private projectsService: ProjectsService) {}

  ngOnInit() {
    const allProjects = this.projectsService.getAllProjects();
    this.projectsData.projects = this.projectsService.getFeaturedProjects(4);
    this.projectsData.showViewMore = allProjects.length > 4;
  }

  // Get Gmail compose link (works in browser without desktop email client)
  getGmailComposeLink(): string {
    const subject = encodeURIComponent('Portfolio Contact - Let\'s Connect');
    const body = encodeURIComponent('Hi Yash,\n\nI would like to connect with you regarding...\n\nBest regards,');
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.contactData.email}&su=${subject}&body=${body}`;
  }

  // Send email handler - opens Gmail compose in new tab
  sendEmail(): void {
    const gmailLink = this.getGmailComposeLink();
    window.open(gmailLink, '_blank', 'noopener,noreferrer');
  }

  // Smooth scroll to section
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      // Close mobile menu after clicking a link
      this.isMenuOpen = false;
    }
  }

  // Toggle mobile menu
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
