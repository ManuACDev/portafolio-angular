import { Component, OnInit, signal } from '@angular/core';
import { Education } from '../../../core/models/education.model';
import { FirestoreService } from '../../../core/services/firestore.service';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss'
})
export class EducationComponent implements OnInit {

  readonly education = signal<Education[]>([]);

  constructor(private firestoreService: FirestoreService) { }

  ngOnInit() {
    this.getEducation();
  }

  async getEducation(): Promise<void> {
    try {
      
      const education = await lastValueFrom(this.firestoreService.getCollection<Education>('Formaciones'));
      this.education.set([...education].sort((a, b) => b.id - a.id));

    } catch (error) {
      console.error('Error al obtener las education: ', error);
    }
  }

}
