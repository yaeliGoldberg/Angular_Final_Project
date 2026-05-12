import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RegistrationsService {
  
   registrations = [
    {
      id: 1,
      firstName: 'Sara',
      lastName: 'Levi',
      phone: '0556745169',
      idNumber: '123456789',
      lesson: 'Yoga',
      price: 120,
      paid: true
    },
    {
      id: 2,
      firstName: 'Rivka',
      lastName: 'Cohen',
      phone: '0529876543',
      idNumber: '978654321',
      lesson: 'Ultra Fit',
      price: 150,
      paid: false
    },
    {
      id: 3,
      firstName: 'Chana',
      lastName: 'Gold',
      phone: '0529876543',
      idNumber: '987650000',
      lesson: 'Pilates',
      price: 150,
      paid: false
    },{
      id: 4,
      firstName: 'Rivki',
      lastName: 'Katz',
      phone: '052123543',
      idNumber: '447654321',
      lesson: 'Strength Training',
      price: 160,
      paid: true
    },{
      id: 5,
      firstName: 'Moriya',
      lastName: 'David',
      phone: '0529876543',
      idNumber: '987658741',
      lesson: 'Pilates',
      price: 160,
      paid: false
    },{
      id: 6,
      firstName: 'Dasi',
      lastName: 'Shalom',
      phone: '0529876543',
      idNumber: '987654321',
      lesson: 'Dance',
      price: 145,
      paid: false
    },{
      id: 7,
      firstName: 'Tamar',
      lastName: 'Fish',
      phone: '0536876543',
      idNumber: '987654321',
      lesson: 'Strength Training',
      price: 150,
      paid: true
    }
  ];
  getRegistrations() {
    return this.registrations;
  }
}
