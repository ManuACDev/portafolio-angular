import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Experience } from '../../../core/models/experience.model';
import { ExperienceService } from '../../../core/services/experience.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent implements OnInit {

  private readonly experienceService = inject(ExperienceService);

  readonly experiences = signal<Experience[]>([]);

  ngOnInit(): void {
    this.getExperiences();
  }

  async getExperiences(): Promise<void> {
    try {
      this.experiences.set(await lastValueFrom(this.experienceService.getExperiences()));
    } catch (error) {
      console.error('Error al obtener las experiencias: ', error);
    }
  }

}
