import { Injectable } from '@angular/core';

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  liveDemoUrl: string;
  githubUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {
  private projects: Project[] = [
    {
      title: 'Link ERP & POS System',
      description: 'An Enterprise Resource Planning system supporting inventory, finance, and sales, featuring a fully integrated WinUI Windows application for real-time POS updates.',
      technologies: ['.NET (C#)', 'Angular', 'WinUI', 'SQL Server'],
      liveDemoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'SongWriterDB',
      description: 'A comprehensive creative platform for songwriters. Developed a WPF desktop app for audio recording and a Razor Pages web app for global access.',
      technologies: ['.NET', 'WPF', 'Minimal APIs', 'SQLite', 'Entity Framework'],
      liveDemoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'ISAweb',
      description: 'A web-based automation platform for membership management for the Indian Society of Anesthesiology, featuring responsive UI and RESTful services.',
      technologies: ['Angular', '.NET Web API', 'MSSQL', 'Entity Framework'],
      liveDemoUrl: '#',
      githubUrl: '#'
    }
  ];

  getAllProjects(): Project[] {
    return this.projects;
  }

  getFeaturedProjects(limit: number = 4): Project[] {
    return this.projects.slice(0, limit);
  }
}

