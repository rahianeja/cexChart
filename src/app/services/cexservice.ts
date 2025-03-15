import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CexioService {
  private baseUrl = 'https://cex.io/api';
  private postBaseUrl = 'https://trade.cex.io/api/spot/rest-public';

  constructor(private http: HttpClient) {}

  getPriceData(pair: string, date: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ohlcv/hd/${date}/${pair}`);
  }

  getVolumeData(pair: string, date: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/ohlcv/hd/${date}/${pair}`);
  }

  getOrderBook(symbol: string = 'BTC/USD'): Observable<any> {
    // Convert symbol format from BTC/USD to BTC-USD
    const pair = symbol.replace('/', '-');
    return this.http.post(`${this.postBaseUrl}/get_order_book`, { pair });
  }
}
