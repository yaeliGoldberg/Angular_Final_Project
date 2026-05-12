import { Routes } from '@angular/router';
import { LoginComponent } from './insert/login/login.component';
import { LessonsListComponent } from './lessons/lessons-list/lessons-list.component';
import { RegistrationsTableComponent } from './registrations/registrations-table/registrations-table.component';
import { LessonDetailsComponent } from './lessons/lesson-details/lesson-details.component';

export const routes: Routes = [
{path:'', redirectTo:'login', pathMatch:'full'},
{path:'login', component: LoginComponent},
{ path: 'lessons', component: LessonsListComponent},
{path: 'registrations', component: RegistrationsTableComponent },
{ path: 'lessons/:id', component: LessonDetailsComponent }
];
