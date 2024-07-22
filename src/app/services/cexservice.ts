import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CexioService {
  private baseUrl = 'https://cex.io/api';
  private apiUrl = 'https://cex.io/api/ohlcv/hd';

  constructor(private http: HttpClient) {}

  getPriceData(pair: string, date: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${date}/${pair}`);
  }
  getVolumeData(pair: string, date: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ohlcv/hd/${date}/${pair}`);
  }
}
