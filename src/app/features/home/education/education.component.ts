import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Education } from '../../../core/models/education.model';
import { EducationService } from '../../../core/services/education.service';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent implements OnInit {

  private readonly educationService = inject(EducationService);

  readonly education = signal<Education[]>([]);

  ngOnInit(): void {
    this.getEducation();
  }

  async getEducation(): Promise<void> {
    try {
      this.education.set(await lastValueFrom(this.educationService.getEducation()));
    } catch (error) {
      console.error('Error al obtener las formaciones: ', error);
    }
  }

}
