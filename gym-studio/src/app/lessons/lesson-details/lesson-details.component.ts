import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Lessons } from '../../core/lessons';
@Component({
  selector: 'app-lesson-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lesson-details.component.html',
  styleUrls: ['./lesson-details.component.css']
  
})
export class LessonDetailsComponent {
  lessonId: number = 0;
  lesson: any;

  
  constructor(private route: ActivatedRoute , private lessons: Lessons) {

    this.lessonId = Number(this.route.snapshot.paramMap.get('id'));

    this.lesson = this.lessons.lessons.find(l => l.id === this.lessonId);
  }
}
