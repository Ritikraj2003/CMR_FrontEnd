import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl: string = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  // Master Data API ==============================================
  getMasterData(): Observable<any> {
    return this.http.get(`${this.baseUrl}/MasterLead`);
  }

  createMasterData(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/MasterLead`, data);
  }

  updateMasterData(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/MasterLead/${id}`, data);
  }

  deleteMasterData(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/MasterLead/${id}`);
  }

  getMasterDataById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/MasterLead/${id}`);
  }

}
