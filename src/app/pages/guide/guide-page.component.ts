import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TEACHER_GUIDE_SECTIONS } from './guide-content';

@Component({ selector: 'app-guide-page', standalone: true, imports: [CommonModule, FormsModule, RouterLink], templateUrl: './guide-page.component.html', styleUrl: './guide-page.component.scss' })
export class GuidePageComponent {
  readonly portal = 'Teacher';
  readonly sections = TEACHER_GUIDE_SECTIONS;
  query = '';
  get visibleSections() {
    const query = this.query.trim().toLocaleLowerCase();
    return query ? this.sections.filter(section => [section.title, section.intro, ...section.steps, section.note].join(' ').toLocaleLowerCase().includes(query)) : this.sections;
  }
  get stepCount(): number { return this.sections.reduce((total, section) => total + section.steps.length, 0); }
}
