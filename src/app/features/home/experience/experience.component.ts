import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FirestoreService } from '../../../core/services/firestore.service';
import { Experience } from '../../../core/models/experience.model';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {

  readonly experiences = signal<Experience[]>([]);

  constructor(private firestoreService: FirestoreService) { }

  ngOnInit() {
    this.getExperiences();
  }

  async getExperiences(): Promise<void> {
    try {
      
      const experiences = await lastValueFrom(this.firestoreService.getCollection<Experience>('Experiencias'));
      this.experiences.set([...experiences].sort((a, b) => b.id - a.id));

    } catch (error) {
      console.error('Error al obtener las experiences: ', error);
    }
  }

}
