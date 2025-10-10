import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from './logInRequest';
import { LoginResponse } from './logInResponse';
import { send } from 'node:process';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  token!: string;

  private loggedIn = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.loggedIn.asObservable();

  private apiUrl = 'http://localhost:8081/api/auth'; 

  constructor(private http: HttpClient) {}

 login(log: LoginRequest): Observable<LoginResponse> {
  return this.http.post<LoginResponse>(this.apiUrl + '/login', log);
}


  logout(): void {
    this.loggedIn.next(false);
    localStorage.removeItem('token');
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    if (token) {
      this.loggedIn.next(true);
      return true;
    }
    return false;
  }
}
