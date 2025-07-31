// integration.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginResponse } from '../models/login-reponse';
import { LoginRequest } from '../models/login-request';

@Injectable({
  providedIn: 'root'
})
export class IntegrationService {
  private baseUrl = 'http://localhost:8080/api/auth'; // adapte selon ton backend

  constructor(private http: HttpClient) {}

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, data);
  }

  // tu peux ajouter d'autres méthodes d'intégration ici (ex: register, reset password...)
}

