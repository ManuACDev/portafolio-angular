import { Component, OnInit, signal } from '@angular/core';
import { Skill } from '../../../core/models/skill.model';
import { FirestoreService } from '../../../core/services/firestore.service';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements OnInit {

  readonly skills = signal<Skill[]>([]);

  constructor(private firestoreService: FirestoreService) { }

  ngOnInit() {
    this.getSkills();
  }

  async getSkills() {
    try {

      const skills = await lastValueFrom(this.firestoreService.getCollection<Skill>('Tecnologias'));
      this.skills.set([...skills].sort((a, b) => a.id - b.id));

    } catch (error) {
      console.error('Error al obtener las tecnologías: ', error);
    }
  }

}
