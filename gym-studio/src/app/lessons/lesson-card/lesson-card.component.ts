import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lesson-card',
  standalone: true,
  templateUrl: './lesson-card.component.html',
  styleUrls: ['./lesson-card.component.css']
})
export class LessonCardComponent {
//Input זה אומר שזה מקבל נתונים מבחוץ
   @Input() lesson: any;
constructor(private router: Router) {}

  openDetails() {
    this.router.navigate(['/lessons', this.lesson.id]);
  }

  hasStarted(): boolean {

  const today = new Date();

  const startDate = new Date(this.lesson.startDate);

  return startDate <= today;
}
}
