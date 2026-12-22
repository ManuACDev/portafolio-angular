import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../core/models/project.model';
import { FirestoreService } from '../../../core/services/firestore.service';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {

  readonly projects = signal<Project[]>([]);

  constructor(private firestoreService: FirestoreService) { }

  ngOnInit() {
    this.getProjects();
  }

  async getProjects(): Promise<void> {
    try {
      
      const projects = await lastValueFrom(this.firestoreService.getCollection<Project>('Proyectos'));
      this.projects.set([...projects].sort((a, b) => b.id - a.id));

    } catch (error) {
      console.error('Error al obtener los projects: ', error);
    }
  }

}
