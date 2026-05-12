import { Component } from '@angular/core';
import { Lessons } from '../../core/lessons';
import { CommonModule } from "@angular/common";
import { LessonCardComponent } from '../lesson-card/lesson-card.component';


@Component({
  selector: 'app-lessons-list',
  standalone: true,
  imports: [CommonModule, LessonCardComponent],
  templateUrl: './lessons-list.component.html',
  styleUrls: ['./lessons-list.component.css']
})
export class LessonsListComponent {


    lessons_: any[] = [];

  constructor(private lessons: Lessons) {}

  ngOnInit(): void {
    this.lessons_ = this.lessons.lessons;
  }
  
}
