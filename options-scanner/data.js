window.SCANNER_DATA = {
 "generatedAt": "2026-12-04T19:05:20Z",
 "rules": {
  "dte_min": 30,
  "dte_max": 45,
  "delta_min": 0.15,
  "delta_max": 0.3,
  "ivr_min": 30.0,
  "adx_min": 25.0,
  "rsi_max_csp": 38.0,
  "peg_max": 2.5,
  "roc_min": 15.0,
  "risk_free": 0.04,
  "max_spread": 0.35
 },
 "tickers": [
  "NVDA",
  "AMD",
  "MSFT",
  "META",
  "GOOGL",
  "AMZN",
  "TSLA",
  "PLTR",
  "CRWD",
  "COIN",
  "MSTR",
  "MARA",
  "HOOD"
 ],
 "screen": [
  {
   "ticker": "NVDA",
   "price": 138.95,
   "sma50": 194.71,
   "sma200": 201.78,
   "rsi": 34.6,
   "adx": 43.5,
   "bar": "2026-12-04",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 115.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": -0.15,
    "mid": 2.79,
    "roc": 21.1,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 170.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": 0.16,
    "mid": 2.01,
    "roc": 15.1,
    "capital": 13895
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 450.8,
   "sma50": 530.89,
   "sma200": 440.37,
   "rsi": 45.5,
   "adx": 19.0,
   "bar": "2026-12-04",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 370.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.16,
    "mid": 9.98,
    "roc": 28.1,
    "capital": 37000
   },
   "putFails": [
    "ADX 19.0 not above 25",
    "RSI 45.5 too high for a put"
   ],
   "call": {
    "strike": 560.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": 0.16,
    "mid": 6.53,
    "roc": 15.1,
    "capital": 45080
   },
   "callFails": [
    "ADX 19.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 448.23,
   "sma50": 516.71,
   "sma200": 447.11,
   "rsi": 26.6,
   "adx": 24.0,
   "bar": "2026-12-04",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 415.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.21,
    "mid": 6.78,
    "roc": 17.0,
    "capital": 41500
   },
   "putFails": [
    "ADX 24.0 not above 25"
   ],
   "call": {
    "strike": 480.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": 0.28,
    "mid": 7.2,
    "roc": 16.8,
    "capital": 44823
   },
   "callFails": [
    "ADX 24.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 627.7,
   "sma50": 661.7,
   "sma200": 627.16,
   "rsi": 49.3,
   "adx": 21.4,
   "bar": "2026-12-04",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 560.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.17,
    "mid": 8.18,
    "roc": 15.2,
    "capital": 56000
   },
   "putFails": [
    "ADX 21.4 not above 25",
    "RSI 49.3 too high for a put"
   ],
   "call": {
    "strike": 695.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": 0.23,
    "mid": 9.2,
    "roc": 15.3,
    "capital": 62770
   },
   "callFails": [
    "ADX 21.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 285.24,
   "sma50": 311.35,
   "sma200": 335.84,
   "rsi": 45.5,
   "adx": 16.7,
   "bar": "2026-12-04",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.19,
    "mid": 3.83,
    "roc": 15.3,
    "capital": 26000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.7 not above 25",
    "RSI 45.5 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": 0.28,
    "mid": 5.15,
    "roc": 15.7,
    "capital": 28524
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.7 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 254.07,
   "sma50": 255.79,
   "sma200": 247.47,
   "rsi": 47.7,
   "adx": 8.4,
   "bar": "2026-12-04",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.22,
    "mid": 3.85,
    "roc": 17.1,
    "capital": 23500
   },
   "putFails": [
    "ADX 8.4 not above 25",
    "RSI 47.7 too high for a put"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": 0.27,
    "mid": 4.25,
    "roc": 14.5,
    "capital": 25407
   },
   "callFails": [
    "ADX 8.4 not above 25",
    "best ROC 14.5% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 412.41,
   "sma50": 382.31,
   "sma200": 381.16,
   "rsi": 57.3,
   "adx": 10.9,
   "bar": "2026-12-04",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 360.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.16,
    "mid": 6.3,
    "roc": 18.2,
    "capital": 36000
   },
   "putFails": [
    "ADX 10.9 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "RSI 57.3 too high for a put"
   ],
   "call": {
    "strike": 465.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": 0.22,
    "mid": 6.8,
    "roc": 17.2,
    "capital": 41241
   },
   "callFails": [
    "ADX 10.9 not above 25",
    "PEG 4.50 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 178.95,
   "sma50": 181.73,
   "sma200": 155.63,
   "rsi": 54.7,
   "adx": 20.2,
   "bar": "2026-12-04",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.16,
    "mid": 2.98,
    "roc": 20.1,
    "capital": 15500
   },
   "putFails": [
    "ADX 20.2 not above 25",
    "IV rank 27.7 not above 30",
    "RSI 54.7 too high for a put"
   ],
   "call": {
    "strike": 205.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": 0.21,
    "mid": 2.74,
    "roc": 16.0,
    "capital": 17895
   },
   "callFails": [
    "ADX 20.2 not above 25",
    "IV rank 27.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 265.1,
   "sma50": 244.37,
   "sma200": 181.99,
   "rsi": 62.0,
   "adx": 17.5,
   "bar": "2026-12-04",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 220.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": -0.15,
    "mid": 5.28,
    "roc": 20.8,
    "capital": 22000
   },
   "putFails": [
    "ADX 17.5 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 62.0 too high for a put"
   ],
   "call": {
    "strike": 320.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": 0.21,
    "mid": 5.78,
    "roc": 18.9,
    "capital": 26510
   },
   "callFails": [
    "ADX 17.5 not above 25",
    "PEG 5.92 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 91.9,
   "sma50": 148.53,
   "sma200": 169.86,
   "rsi": 27.9,
   "adx": 48.9,
   "bar": "2026-12-04",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 84.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 70.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": -0.15,
    "mid": 2.98,
    "roc": 37.0,
    "capital": 7000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": 0.17,
    "mid": 1.95,
    "roc": 18.5,
    "capital": 9190
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 64.04,
   "sma50": 126.29,
   "sma200": 129.43,
   "rsi": 24.9,
   "adx": 41.6,
   "bar": "2026-12-04",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 82.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 45.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.15,
    "mid": 3.06,
    "roc": 70.8,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 95.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": 0.17,
    "mid": 1.74,
    "roc": 23.6,
    "capital": 6404
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 5.27,
   "sma50": 7.76,
   "sma200": 10.47,
   "rsi": 37.2,
   "adx": 29.2,
   "bar": "2026-12-04",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.15,
    "mid": 0.17,
    "roc": 44.3,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 8.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": 0.16,
    "mid": 0.14,
    "roc": 22.3,
    "capital": 527
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 69.76,
   "sma50": 90.03,
   "sma200": 90.58,
   "rsi": 39.6,
   "adx": 30.5,
   "bar": "2026-12-04",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 57.0,
    "exp": "2027-01-08",
    "dte": 35,
    "delta": -0.15,
    "mid": 1.52,
    "roc": 27.8,
    "capital": 5700
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.6 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-15",
    "dte": 42,
    "delta": 0.16,
    "mid": 1.23,
    "roc": 15.3,
    "capital": 6976
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  }
 ],
 "trades": [],
 "errors": [
  "NVDA: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/NVDA.json)",
  "AMD: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/AMD.json)",
  "MSFT: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/MSFT.json)",
  "META: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/META.json)",
  "GOOGL: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/GOOGL.json)",
  "AMZN: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/AMZN.json)",
  "TSLA: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/TSLA.json)",
  "PLTR: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/PLTR.json)",
  "CRWD: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/CRWD.json)",
  "COIN: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/COIN.json)",
  "MSTR: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/MSTR.json)",
  "MARA: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/MARA.json)",
  "HOOD: CBOE chain (403 Client Error: Forbidden for url: https://cdn-api.cboe.com/api/global/delayed_quotes/options/HOOD.json)"
 ]
};
