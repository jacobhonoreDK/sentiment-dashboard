window.SCANNER_DATA = {
 "generatedAt": "2026-12-14T15:40:21Z",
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
   "price": 128.02,
   "sma50": 182.72,
   "sma200": 199.99,
   "rsi": 33.0,
   "adx": 44.5,
   "bar": "2026-12-14",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 72.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 110.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.17,
    "mid": 2.46,
    "roc": 25.6,
    "capital": 11000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 150.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.19,
    "mid": 2.1,
    "roc": 18.8,
    "capital": 12802
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 435.38,
   "sma50": 507.72,
   "sma200": 446.99,
   "rsi": 45.8,
   "adx": 18.9,
   "bar": "2026-12-14",
   "peg": 11.87,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 59.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 360.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.16,
    "mid": 9.7,
    "roc": 30.7,
    "capital": 36000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "PEG 11.87 outside 0 to 2.5",
    "RSI 45.8 too high for a put"
   ],
   "call": {
    "strike": 540.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.16,
    "mid": 6.43,
    "roc": 16.8,
    "capital": 43538
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "PEG 11.87 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 437.18,
   "sma50": 509.43,
   "sma200": 448.85,
   "rsi": 31.1,
   "adx": 28.0,
   "bar": "2026-12-14",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 62.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 405.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.21,
    "mid": 6.15,
    "roc": 17.3,
    "capital": 40500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 475.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": 0.26,
    "mid": 7.03,
    "roc": 15.0,
    "capital": 43718
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 682.64,
   "sma50": 653.59,
   "sma200": 627.61,
   "rsi": 61.0,
   "adx": 16.3,
   "bar": "2026-12-14",
   "peg": 1.47,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 610.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.16,
    "mid": 8.4,
    "roc": 15.7,
    "capital": 61000
   },
   "putFails": [
    "ADX 16.3 not above 25",
    "RSI 61.0 too high for a put"
   ],
   "call": {
    "strike": 755.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.22,
    "mid": 9.45,
    "roc": 15.8,
    "capital": 68264
   },
   "callFails": [
    "ADX 16.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 272.32,
   "sma50": 303.65,
   "sma200": 334.83,
   "rsi": 39.8,
   "adx": 17.4,
   "bar": "2026-12-14",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 250.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.2,
    "mid": 3.9,
    "roc": 17.8,
    "capital": 25000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.4 not above 25",
    "RSI 39.8 too high for a put"
   ],
   "call": {
    "strike": 295.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.26,
    "mid": 4.42,
    "roc": 18.5,
    "capital": 27232
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 255.21,
   "sma50": 256.57,
   "sma200": 248.86,
   "rsi": 49.1,
   "adx": 9.0,
   "bar": "2026-12-14",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.2,
    "mid": 3.4,
    "roc": 16.5,
    "capital": 23500
   },
   "putFails": [
    "ADX 9.0 not above 25",
    "RSI 49.1 too high for a put"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": 0.29,
    "mid": 4.38,
    "roc": 16.0,
    "capital": 25521
   },
   "callFails": [
    "ADX 9.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 364.29,
   "sma50": 381.9,
   "sma200": 379.62,
   "rsi": 44.6,
   "adx": 15.9,
   "bar": "2026-12-14",
   "peg": 34.42,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 315.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": -0.16,
    "mid": 6.0,
    "roc": 17.8,
    "capital": 31500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25",
    "PEG 34.42 outside 0 to 2.5",
    "RSI 44.6 too high for a put"
   ],
   "call": {
    "strike": 415.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.2,
    "mid": 5.05,
    "roc": 15.8,
    "capital": 36429
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25",
    "PEG 34.42 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 181.73,
   "sma50": 180.96,
   "sma200": 157.08,
   "rsi": 54.7,
   "adx": 15.5,
   "bar": "2026-12-14",
   "peg": 1.22,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": -0.16,
    "mid": 3.4,
    "roc": 20.5,
    "capital": 15500
   },
   "putFails": [
    "ADX 15.5 not above 25",
    "RSI 54.7 too high for a put"
   ],
   "call": {
    "strike": 205.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": 0.26,
    "mid": 3.97,
    "roc": 20.5,
    "capital": 18173
   },
   "callFails": [
    "ADX 15.5 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 236.26,
   "sma50": 241.94,
   "sma200": 186.5,
   "rsi": 49.2,
   "adx": 13.7,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 200.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.16,
    "mid": 4.3,
    "roc": 24.5,
    "capital": 20000
   },
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable",
    "RSI 49.2 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.15,
    "mid": 3.23,
    "roc": 15.6,
    "capital": 23626
   },
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.5,
   "sma50": 137.81,
   "sma200": 167.69,
   "rsi": 37.0,
   "adx": 45.3,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.16,
    "mid": 2.41,
    "roc": 34.3,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": 0.18,
    "mid": 2.0,
    "roc": 19.1,
    "capital": 9750
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 62.08,
   "sma50": 115.14,
   "sma200": 127.48,
   "rsi": 29.4,
   "adx": 45.9,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.19,
    "mid": 2.56,
    "roc": 58.4,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.15,
    "mid": 1.24,
    "roc": 22.8,
    "capital": 6208
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.57,
   "sma50": 6.94,
   "sma200": 10.36,
   "rsi": 36.0,
   "adx": 28.4,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 67.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 3.5,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": -0.18,
    "mid": 0.21,
    "roc": 57.5,
    "capital": 350
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": 0.16,
    "mid": 0.12,
    "roc": 24.6,
    "capital": 457
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 67.83,
   "sma50": 84.59,
   "sma200": 90.39,
   "rsi": 40.3,
   "adx": 26.8,
   "bar": "2026-12-14",
   "peg": 0.36,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.23,
    "mid": 2.12,
    "roc": 40.4,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 40.3 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-22",
    "dte": 39,
    "delta": 0.17,
    "mid": 1.14,
    "roc": 15.7,
    "capital": 6783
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
