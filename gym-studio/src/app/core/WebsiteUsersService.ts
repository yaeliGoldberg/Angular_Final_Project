import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WebsiteUsersService {

  users = [
    { username: 'Sara', password: '123', role: 'teacher' },
    { username: 'Pnini', password: '123', role: 'secretary' },
    { username: 'Yael', password: '123', role: 'secretary' },
    { username: 'Mali', password: '123', role: 'teacher' },
    { username: 'Ayala', password: '123', role: 'teacher' },
    { username: 'Dina', password: '123', role: 'teacher' }
  ];
  login(username: string, password: string) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if(user!=undefined || user!=null)
      return user;
    return null;
  }
}