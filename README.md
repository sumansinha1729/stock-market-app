# Stock Market Dashboard

A clean, responsive React app that displays real-time stock market data.

## About This Project

This app was built as part of an internship assignment to demonstrate API integration, responsive design, and modern React development practices.

**Note about stocks**: The assignment originally asked for Indian stocks (Nifty 50, Bank Nifty, Reliance, TCS, HDFC Bank), but Finnhub's free tier doesn't support Indian markets. So I used global stocks instead (Apple, Google, Microsoft, Amazon, Tesla) to demonstrate the same functionality with real API data.

## Features

- Real-time stock prices and 24-hour changes
- Search bar to filter stocks
- Refresh button to update prices
- Responsive design (works on mobile, tablet, desktop)
- Color-coded price changes (green = up, red = down)

## Tech Stack

- React 19.2.0
- Vite 7.2.4
- Axios 1.13.2
- Tailwind CSS 4.1.18
- Finnhub API

## How to Run

1. **Clone and install**
   ```bash
   git clone <your-repo-url>
   cd stock-market-app
   npm install
   ```

2. **Set up API key**

   Get a free API key from [Finnhub](https://finnhub.io/register), then create a `.env` file:
   ```
   VITE_FINNHUB_API_KEY=your_api_key_here
   ```

3. **Start the app**
   ```bash
   npm run dev
   ```

4. **Open** `http://localhost:5173` in your browser

## My Approach

I built this with a clean component structure - separating UI components from API logic. The app uses React hooks for state management and Tailwind CSS for styling. The API service layer handles all the data fetching with proper error handling, and environment variables keep the API key secure.

## What's Included

- ✅ Real-time stock data
- ✅ Search functionality
- ✅ Refresh button
- ✅ Responsive design
- ✅ Color-coded price changes
- ✅ Clean, modern UI

---

**Built by**: [suman sinha]
**Contact**: [sumansinha437@gmail.com]
