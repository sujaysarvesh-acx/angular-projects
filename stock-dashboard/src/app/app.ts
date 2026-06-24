import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService } from './services/stock.services';

import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale
);

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  searchText = '';

  suggestions: any[] = [];

  selectedSymbol = '';

  quote: any = null;

  watchlist: string[] = [];

  watchlistQuotes: any = {};

  pollingInterval: any;

  priceHistory: number[] = [];

  chartLabels:string[]=[];

  chart: any;

  selectedChartType='1D';

  constructor(
    private stockService: StockService
  ) {

    const savedWatchlist =
      localStorage.getItem('watchlist');

    if (savedWatchlist) {

      this.watchlist =
        JSON.parse(savedWatchlist);

      this.refreshWatchlist();
    }

    setInterval(() => {

      this.refreshWatchlist();

    }, 5000);

  }

  search() {

    if (!this.searchText.trim()) {
      return;
    }

    this.stockService
      .searchStocks(this.searchText)
      .subscribe((response: any) => {

        this.suggestions =
          response.result;

      });

  }

  selectStock(symbol: string) {

    this.selectedSymbol = symbol;

    this.priceHistory = [];

    this.chartLabels=[];

    
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
    }
    
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }


    this.loadIntradayChart();

    this.loadQuote(symbol);

    this.pollingInterval = setInterval(() => {

      this.loadQuote(symbol);

    }, 5000);

  }

  loadQuote(symbol: string) {

    this.stockService
      .getQuote(symbol)
      .subscribe((response: any) => {

        this.quote = response;


      });

  }

  updateChart() {

    const labels =this.chartLabels;

    if (!this.chart) {

      this.chart = new Chart('priceChart', {

        type: 'line',

        data: {

          labels,

          datasets: [
            {
              label: this.selectedSymbol,
              data: this.priceHistory,
              borderColor: '#2563eb',
              backgroundColor: 'rgba(37,99,235,0.2)',
              tension: 0.4,
              fill: false
            }
          ]

        },

        options: {

          responsive: true,

          maintainAspectRatio: false

        }

      });

    } else {

      this.chart.data.labels = labels;

      (this.chart.data.datasets[0] as any).data =
        this.priceHistory;

      this.chart.update();

    }

  }

  saveWatchlist() {

    localStorage.setItem(
      'watchlist',
      JSON.stringify(this.watchlist)
    );

  }

  isInWatchlist(symbol: string): boolean {

    return this.watchlist.includes(symbol);

  }

  toggleWatchlist(symbol: string) {

    const index =
      this.watchlist.indexOf(symbol);

    if (index === -1) {

      if (this.watchlist.length >= 10) {

        alert(
          'Maximum 10 stocks allowed in watchlist'
        );

        return;
      }

      this.watchlist.push(symbol);

      this.saveWatchlist();

      this.stockService
        .getQuote(symbol)
        .subscribe((quote: any) => {

          this.watchlistQuotes[symbol] =
            quote;

        });

    } else {

      this.watchlist.splice(index, 1);

      delete this.watchlistQuotes[symbol];

      this.saveWatchlist();

    }

  }

  refreshWatchlist() {

    for (const symbol of this.watchlist) {

      this.stockService
        .getQuote(symbol)
        .subscribe((quote: any) => {

          this.watchlistQuotes[symbol] =
            quote;

        });

    }

  }
  loadIntradayChart() {

  console.log(
    'Loading Intraday Chart for:',
    this.selectedSymbol
  );

  this.selectedChartType = '1D';

  this.stockService
    .getIntradayChart(this.selectedSymbol)
    .subscribe((response: any) => {

      console.log(
        'Twelve Data Response:',
        response
      );

      if (!response.values) {

        console.error(
          'No values returned:',
          response
        );

        return;
      }

      this.chartLabels =
        response.values
          .slice()
          .reverse()
          .map((x: any) =>
            x.datetime.substring(11, 16)
          );

      this.priceHistory =
        response.values
          .slice()
          .reverse()
          .map((x: any) =>
            Number(x.close)
          );

      console.log(
        'Chart Labels:',
        this.chartLabels
      );

      console.log(
        'Price History:',
        this.priceHistory
      );

      this.updateChart();

    });

}

 

loadMonthlyChart() {

  this.selectedChartType = '1M';

  this.stockService
    .getMonthlyChart(this.selectedSymbol)
    .subscribe((response: any) => {

      this.chartLabels =
        response.values
          .reverse()
          .map((x: any) =>
            x.datetime
          );

      this.priceHistory =
        response.values
          .reverse()
          .map((x: any) =>
            Number(x.close)
          );

      this.updateChart();

    });

}

}