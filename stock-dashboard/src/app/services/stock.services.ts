import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  private http = inject(HttpClient);

  searchStocks(query: string) {
    return this.http.get(
      `https://finnhub.io/api/v1/search?q=${query}&token=${environment.finnhubApiKey}`
    );
  }


  getQuote(symbol: string) {
    return this.http.get(
      `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${environment.finnhubApiKey}`
    );
  }

  getIntradayChart(symbol: string) {

  return this.http.get(
    `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=5min&outputsize=100&apikey=${environment.twelveApiKey}`
  );

}

getMonthlyChart(symbol: string) {

  return this.http.get(
    `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=1day&outputsize=30&apikey=${environment.twelveApiKey}`
  );

}


}