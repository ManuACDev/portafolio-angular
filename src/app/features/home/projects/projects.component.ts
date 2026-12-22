import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Project } from '../../../core/models/project.model';
import { FirestoreService } from '../../../core/services/firestore.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent implements OnInit {

  private readonly firestoreService = inject(FirestoreService);

  readonly projects = signal<Project[]>([]);

  ngOnInit(): void {
    this.getProjects();
  }

  async getProjects(): Promise<void> {
    try {
      const items = await lastValueFrom(this.firestoreService.getCollection<Project>('Proyectos'));
      this.projects.set([...items].sort((a, b) => b.id - a.id));
    } catch (error) {
      console.error('Error al obtener los proyectos: ', error);
    }
  }

}
