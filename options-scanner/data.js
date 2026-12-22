window.SCANNER_DATA = {
 "generatedAt": "2026-12-22T21:59:02Z",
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
   "price": 134.93,
   "sma50": 170.55,
   "sma200": 198.51,
   "rsi": 42.5,
   "adx": 37.4,
   "bar": "2026-12-22",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 120.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.19,
    "mid": 2.39,
    "roc": 23.5,
    "capital": 12000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 42.5 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.19,
    "mid": 1.87,
    "roc": 16.3,
    "capital": 13493
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 475.64,
   "sma50": 489.6,
   "sma200": 455.27,
   "rsi": 51.3,
   "adx": 16.7,
   "bar": "2026-12-22",
   "peg": 14.32,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 395.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.15,
    "mid": 9.2,
    "roc": 22.4,
    "capital": 39500
   },
   "putFails": [
    "ADX 16.7 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "IV rank 28.7 not above 30",
    "RSI 51.3 too high for a put"
   ],
   "call": {
    "strike": 565.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.17,
    "mid": 6.3,
    "roc": 15.6,
    "capital": 47564
   },
   "callFails": [
    "ADX 16.7 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "IV rank 28.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 458.91,
   "sma50": 498.66,
   "sma200": 449.89,
   "rsi": 46.1,
   "adx": 26.2,
   "bar": "2026-12-22",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 435.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.25,
    "mid": 6.6,
    "roc": 17.9,
    "capital": 43500
   },
   "putFails": [
    "RSI 46.1 too high for a put"
   ],
   "call": {
    "strike": 485.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.3,
    "mid": 6.45,
    "roc": 16.5,
    "capital": 45891
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 732.04,
   "sma50": 649.56,
   "sma200": 628.87,
   "rsi": 68.1,
   "adx": 21.8,
   "bar": "2026-12-22",
   "peg": 1.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 675.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.2,
    "mid": 9.4,
    "roc": 16.4,
    "capital": 67500
   },
   "putFails": [
    "ADX 21.8 not above 25",
    "RSI 68.1 too high for a put"
   ],
   "call": {
    "strike": 790.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.25,
    "mid": 9.93,
    "roc": 16.0,
    "capital": 73204
   },
   "callFails": [
    "ADX 21.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 289.92,
   "sma50": 295.01,
   "sma200": 334.07,
   "rsi": 54.0,
   "adx": 16.2,
   "bar": "2026-12-22",
   "peg": 0.49,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.22,
    "mid": 3.78,
    "roc": 16.5,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25",
    "RSI 54.0 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.27,
    "mid": 3.85,
    "roc": 15.6,
    "capital": 28992
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 272.83,
   "sma50": 257.0,
   "sma200": 250.29,
   "rsi": 62.8,
   "adx": 10.0,
   "bar": "2026-12-22",
   "peg": 0.57,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 18.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.26,
    "mid": 4.05,
    "roc": 18.3,
    "capital": 26000
   },
   "putFails": [
    "ADX 10.0 not above 25",
    "IV rank 18.9 not above 30",
    "RSI 62.8 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.29,
    "mid": 4.03,
    "roc": 14.2,
    "capital": 27283
   },
   "callFails": [
    "ADX 10.0 not above 25",
    "IV rank 18.9 not above 30",
    "best ROC 14.2% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 392.16,
   "sma50": 382.07,
   "sma200": 379.02,
   "rsi": 54.8,
   "adx": 13.0,
   "bar": "2026-12-22",
   "peg": 37.07,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 7.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 350.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.16,
    "mid": 4.53,
    "roc": 15.2,
    "capital": 35000
   },
   "putFails": [
    "ADX 13.0 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 7.6 not above 30",
    "RSI 54.8 too high for a put"
   ],
   "call": {
    "strike": 430.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.23,
    "mid": 5.55,
    "roc": 16.7,
    "capital": 39216
   },
   "callFails": [
    "ADX 13.0 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 7.6 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 205.75,
   "sma50": 180.45,
   "sma200": 158.35,
   "rsi": 67.5,
   "adx": 19.4,
   "bar": "2026-12-22",
   "peg": 1.32,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 11.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 180.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.17,
    "mid": 3.35,
    "roc": 17.9,
    "capital": 18000
   },
   "putFails": [
    "ADX 19.4 not above 25",
    "IV rank 11.1 not above 30",
    "RSI 67.5 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.25,
    "mid": 3.7,
    "roc": 17.3,
    "capital": 20575
   },
   "callFails": [
    "ADX 19.4 not above 25",
    "IV rank 11.1 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 253.46,
   "sma50": 238.86,
   "sma200": 190.72,
   "rsi": 56.2,
   "adx": 12.6,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 215.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.16,
    "mid": 4.67,
    "roc": 20.9,
    "capital": 21500
   },
   "putFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable",
    "RSI 56.2 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.16,
    "mid": 3.25,
    "roc": 15.1,
    "capital": 25346
   },
   "callFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.08,
   "sma50": 127.22,
   "sma200": 164.57,
   "rsi": 41.6,
   "adx": 41.4,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.16,
    "mid": 2.08,
    "roc": 30.5,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 41.6 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.23,
    "mid": 2.7,
    "roc": 26.7,
    "capital": 9708
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 61.51,
   "sma50": 103.22,
   "sma200": 125.05,
   "rsi": 35.1,
   "adx": 47.7,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.19,
    "mid": 2.29,
    "roc": 54.0,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.15,
    "mid": 1.21,
    "roc": 23.3,
    "capital": 6151
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.55,
   "sma50": 6.25,
   "sma200": 10.23,
   "rsi": 39.5,
   "adx": 26.6,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 3.5,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.15,
    "mid": 0.13,
    "roc": 43.7,
    "capital": 350
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.5 too high for a put"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.26,
    "mid": 0.21,
    "roc": 44.3,
    "capital": 455
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 75.31,
   "sma50": 79.84,
   "sma200": 90.13,
   "rsi": 53.2,
   "adx": 21.1,
   "bar": "2026-12-22",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 22.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 64.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.16,
    "mid": 1.32,
    "roc": 24.3,
    "capital": 6400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.1 not above 25",
    "IV rank 22.3 not above 30",
    "RSI 53.2 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.18,
    "mid": 1.21,
    "roc": 18.8,
    "capital": 7531
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.1 not above 25",
    "IV rank 22.3 not above 30"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "MSFT",
   "strategy": "Covered Call",
   "strike": 485.0,
   "exp": "2027-01-22",
   "dte": 31,
   "delta": 0.3,
   "mid": 6.45,
   "roc": 16.5,
   "capital": 45891,
   "ivr": 40.8,
   "rsi": 46.1,
   "adx": 26.2,
   "price": 458.91,
   "sma50": 498.66,
   "sma200": 449.89
  }
 ],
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
