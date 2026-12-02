window.SCANNER_DATA = {
 "generatedAt": "2026-12-02T16:08:09Z",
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
   "price": 151.31,
   "sma50": 197.92,
   "sma200": 202.21,
   "rsi": 39.5,
   "adx": 44.3,
   "bar": "2026-12-02",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 130.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.17,
    "mid": 2.79,
    "roc": 21.2,
    "capital": 13000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.5 too high for a put"
   ],
   "call": {
    "strike": 180.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.2,
    "mid": 2.77,
    "roc": 15.2,
    "capital": 15131
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 460.0,
   "sma50": 536.99,
   "sma200": 437.69,
   "rsi": 46.3,
   "adx": 20.6,
   "bar": "2026-12-02",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 380.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.16,
    "mid": 10.53,
    "roc": 27.3,
    "capital": 38000
   },
   "putFails": [
    "ADX 20.6 not above 25",
    "RSI 46.3 too high for a put"
   ],
   "call": {
    "strike": 570.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.16,
    "mid": 7.08,
    "roc": 15.2,
    "capital": 46000
   },
   "callFails": [
    "ADX 20.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 471.95,
   "sma50": 518.28,
   "sma200": 446.5,
   "rsi": 33.1,
   "adx": 21.3,
   "bar": "2026-12-02",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 440.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.22,
    "mid": 7.05,
    "roc": 15.8,
    "capital": 44000
   },
   "putFails": [
    "ADX 21.3 not above 25"
   ],
   "call": {
    "strike": 505.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.29,
    "mid": 8.0,
    "roc": 14.1,
    "capital": 47195
   },
   "callFails": [
    "ADX 21.3 not above 25",
    "best ROC 14.1% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 640.93,
   "sma50": 666.93,
   "sma200": 627.3,
   "rsi": 52.8,
   "adx": 23.4,
   "bar": "2026-12-02",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 575.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.18,
    "mid": 9.15,
    "roc": 15.7,
    "capital": 57500
   },
   "putFails": [
    "ADX 23.4 not above 25",
    "RSI 52.8 too high for a put"
   ],
   "call": {
    "strike": 700.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.26,
    "mid": 10.65,
    "roc": 16.4,
    "capital": 64093
   },
   "callFails": [
    "ADX 23.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 293.36,
   "sma50": 313.45,
   "sma200": 335.99,
   "rsi": 49.8,
   "adx": 18.9,
   "bar": "2026-12-02",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.21,
    "mid": 4.3,
    "roc": 15.7,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "RSI 49.8 too high for a put"
   ],
   "call": {
    "strike": 315.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.28,
    "mid": 4.67,
    "roc": 15.7,
    "capital": 29336
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 263.02,
   "sma50": 255.52,
   "sma200": 246.95,
   "rsi": 54.1,
   "adx": 8.4,
   "bar": "2026-12-02",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 41.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 245.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.23,
    "mid": 4.25,
    "roc": 17.1,
    "capital": 24500
   },
   "putFails": [
    "ADX 8.4 not above 25",
    "RSI 54.1 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.26,
    "mid": 3.6,
    "roc": 13.5,
    "capital": 26302
   },
   "callFails": [
    "ADX 8.4 not above 25",
    "best ROC 13.5% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 423.14,
   "sma50": 380.7,
   "sma200": 381.09,
   "rsi": 62.1,
   "adx": 10.7,
   "bar": "2026-12-02",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 24.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 370.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.16,
    "mid": 5.82,
    "roc": 15.5,
    "capital": 37000
   },
   "putFails": [
    "ADX 10.7 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 24.7 not above 30",
    "RSI 62.1 too high for a put"
   ],
   "call": {
    "strike": 475.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.23,
    "mid": 6.9,
    "roc": 16.1,
    "capital": 42314
   },
   "callFails": [
    "ADX 10.7 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 24.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 182.12,
   "sma50": 182.16,
   "sma200": 155.17,
   "rsi": 57.6,
   "adx": 22.5,
   "bar": "2026-12-02",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.16,
    "mid": 3.27,
    "roc": 17.5,
    "capital": 15500
   },
   "putFails": [
    "ADX 22.5 not above 25",
    "IV rank 28.4 not above 30",
    "RSI 57.6 too high for a put"
   ],
   "call": {
    "strike": 205.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.25,
    "mid": 3.4,
    "roc": 18.4,
    "capital": 18212
   },
   "callFails": [
    "ADX 22.5 not above 25",
    "IV rank 28.4 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 228.81,
   "sma50": 243.87,
   "sma200": 180.3,
   "rsi": 49.0,
   "adx": 17.4,
   "bar": "2026-12-02",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 190.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.15,
    "mid": 4.5,
    "roc": 19.6,
    "capital": 19000
   },
   "putFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 49.0 too high for a put"
   ],
   "call": {
    "strike": 272.5,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.2,
    "mid": 4.22,
    "roc": 15.3,
    "capital": 22881
   },
   "callFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 109.14,
   "sma50": 152.72,
   "sma200": 170.57,
   "rsi": 35.9,
   "adx": 47.3,
   "bar": "2026-12-02",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 90.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.17,
    "mid": 2.88,
    "roc": 31.6,
    "capital": 9000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 140.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.17,
    "mid": 2.06,
    "roc": 15.7,
    "capital": 10914
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 85.36,
   "sma50": 130.09,
   "sma200": 130.04,
   "rsi": 33.8,
   "adx": 39.2,
   "bar": "2026-12-02",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 65.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.15,
    "mid": 2.71,
    "roc": 34.6,
    "capital": 6500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 115.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.15,
    "mid": 1.58,
    "roc": 18.3,
    "capital": 8536
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 6.36,
   "sma50": 8.07,
   "sma200": 10.49,
   "rsi": 46.4,
   "adx": 30.1,
   "bar": "2026-12-02",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 39.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 5.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.19,
    "mid": 0.29,
    "roc": 48.1,
    "capital": 500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 46.4 too high for a put"
   ],
   "call": {
    "strike": 9.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.15,
    "mid": 0.14,
    "roc": 20.9,
    "capital": 636
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 75.34,
   "sma50": 92.04,
   "sma200": 90.62,
   "rsi": 46.0,
   "adx": 32.2,
   "bar": "2026-12-02",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 62.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.15,
    "mid": 1.56,
    "roc": 24.9,
    "capital": 6200
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.0 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.2,
    "mid": 1.48,
    "roc": 19.3,
    "capital": 7534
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
