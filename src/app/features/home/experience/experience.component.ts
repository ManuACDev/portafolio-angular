import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Experience } from '../../../core/models/experience.model';
import { FirestoreService } from '../../../core/services/firestore.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent implements OnInit {

  private readonly firestoreService = inject(FirestoreService);

  readonly experiences = signal<Experience[]>([]);

  ngOnInit(): void {
    this.getExperiences();
  }

  async getExperiences(): Promise<void> {
    try {
      const items = await lastValueFrom(this.firestoreService.getCollection<Experience>('Experiencias'));
      this.experiences.set([...items].sort((a, b) => b.id - a.id));
    } catch (error) {
      console.error('Error al obtener las experiencias: ', error);
    }
  }

}
