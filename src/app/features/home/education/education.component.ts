import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Education } from '../../../core/models/education.model';
import { FirestoreService } from '../../../core/services/firestore.service';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent implements OnInit {

  private readonly firestoreService = inject(FirestoreService);

  readonly education = signal<Education[]>([]);

  ngOnInit(): void {
    this.getEducation();
  }

  async getEducation(): Promise<void> {
    try {
      const items = await lastValueFrom(this.firestoreService.getCollection<Education>('Formaciones'));
      this.education.set([...items].sort((a, b) => b.id - a.id));
    } catch (error) {
      console.error('Error al obtener las formaciones: ', error);
    }
  }

}
