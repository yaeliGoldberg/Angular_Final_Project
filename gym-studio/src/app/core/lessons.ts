import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Lessons {
  lessons = [
    {
      id: 1,
      name: 'Zumba',
      teacher: 'Dana',
      day: 'Thursday',
      hour: '10:00',
      price: 120,
      startDate: '01/01/2027'
    },
    {
      id: 2,
      name: 'Yoga',
      teacher: 'Sara',
      day: 'Monday',
      hour: '18:00',
      price: 120,
      startDate: '01/09/2026'
    },
    {
      id: 3,
      name: 'Filatis',
      teacher: 'Mali',
      day: 'Sunday',
      hour: '08:00',
      price: 150,
      startDate: '01/01/2026'
    },
    {
      id: 4,
      name: 'Qigong',
      teacher: 'Maya',
      day: 'Tuesday',
      hour: '19:00',
      price: 150,
      startDate: '05/11/2026'
    },
     {
      id: 5,
      name: 'Ultra Fit',
      teacher: 'Maya',
      day: 'Tuesday',
      hour: '19:00',
      price: 150,
      startDate: '05/11/2026'
    },
     {
      id: 6,
      name: 'Strength Training',
      teacher: 'Yael',
      day: 'Tuesday',
      hour: '19:00',
      price: 150,
      startDate: '05/11/2026'
    },
     {
      id: 7,
      name: 'Dance',
      teacher: 'Pnini',
      day: 'Tuesday',
      hour: '19:00',
      price: 150,
      startDate: '05/11/2026'
    }
  ];

}
