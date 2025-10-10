import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { log } from 'console';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}


    async onLogin() {
 
    let send = {email: this.email, password: this.password}
 
 
    try {
      let result = await lastValueFrom (this.authService.login(send));
      if(result){

        localStorage.setItem('token', result.token);
        localStorage.setItem('email', this.email);
        this.authService.token = localStorage.getItem('token')!;

        this.router.navigate(['/cani']);
      
      }


      } catch (error: any) {
      
   }
 }
}
