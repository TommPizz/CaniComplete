import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 
  private loggedIn = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor() {}

 
  login(username: string, password: string): boolean {
    
    if (username === 'admin' && password === 'admin') {
      this.loggedIn.next(true);
      localStorage.setItem('isLoggedIn', 'true');
      return true;
    }
    return false;
  }

  
  logout(): void {
    this.loggedIn.next(false);
    localStorage.removeItem('isLoggedIn');
  }

  
  isAuthenticated(): boolean {
    
    const stored = localStorage.getItem('isLoggedIn');
    if (stored === 'true') {
      this.loggedIn.next(true);
      return true;
    }
    return this.loggedIn.value;
  }
}
