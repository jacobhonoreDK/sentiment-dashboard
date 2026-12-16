window.SCANNER_DATA = {
 "generatedAt": "2026-12-16T17:58:30Z",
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
   "price": 120.04,
   "sma50": 177.85,
   "sma200": 199.35,
   "rsi": 30.2,
   "adx": 45.2,
   "bar": "2026-12-16",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 76.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 100.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.15,
    "mid": 2.25,
    "roc": 27.4,
    "capital": 10000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 145.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 1.66,
    "roc": 16.8,
    "capital": 12004
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 439.12,
   "sma50": 498.66,
   "sma200": 449.18,
   "rsi": 47.2,
   "adx": 17.8,
   "bar": "2026-12-16",
   "peg": 11.54,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 360.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.15,
    "mid": 9.5,
    "roc": 32.1,
    "capital": 36000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.8 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "RSI 47.2 too high for a put"
   ],
   "call": {
    "strike": 540.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 6.8,
    "roc": 18.8,
    "capital": 43912
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.8 not above 25",
    "PEG 11.54 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 425.0,
   "sma50": 505.11,
   "sma200": 449.03,
   "rsi": 29.3,
   "adx": 30.8,
   "bar": "2026-12-16",
   "peg": 1.36,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 67.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 385.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.17,
    "mid": 5.22,
    "roc": 16.5,
    "capital": 38500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 460.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.24,
    "mid": 5.78,
    "roc": 16.5,
    "capital": 42500
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 667.38,
   "sma50": 650.01,
   "sma200": 627.57,
   "rsi": 56.3,
   "adx": 16.1,
   "bar": "2026-12-16",
   "peg": 1.41,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 590.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.15,
    "mid": 8.23,
    "roc": 17.0,
    "capital": 59000
   },
   "putFails": [
    "ADX 16.1 not above 25",
    "RSI 56.3 too high for a put"
   ],
   "call": {
    "strike": 745.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.2,
    "mid": 8.52,
    "roc": 15.5,
    "capital": 66738
   },
   "callFails": [
    "ADX 16.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 263.3,
   "sma50": 300.17,
   "sma200": 334.38,
   "rsi": 34.8,
   "adx": 18.9,
   "bar": "2026-12-16",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 69.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.16,
    "mid": 3.23,
    "roc": 16.7,
    "capital": 23500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": 0.24,
    "mid": 4.0,
    "roc": 15.0,
    "capital": 26330
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 249.16,
   "sma50": 256.37,
   "sma200": 249.26,
   "rsi": 44.2,
   "adx": 9.2,
   "bar": "2026-12-16",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 225.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.17,
    "mid": 3.03,
    "roc": 16.4,
    "capital": 22500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 9.2 not above 25",
    "RSI 44.2 too high for a put"
   ],
   "call": {
    "strike": 270.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": 0.26,
    "mid": 3.8,
    "roc": 15.0,
    "capital": 24916
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 9.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 361.57,
   "sma50": 381.24,
   "sma200": 379.27,
   "rsi": 43.9,
   "adx": 15.2,
   "bar": "2026-12-16",
   "peg": 35.74,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 43.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 310.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": -0.15,
    "mid": 5.58,
    "roc": 17.7,
    "capital": 31000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.2 not above 25",
    "PEG 35.74 outside 0 to 2.5",
    "RSI 43.9 too high for a put"
   ],
   "call": {
    "strike": 410.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.19,
    "mid": 4.72,
    "roc": 15.9,
    "capital": 36157
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.2 not above 25",
    "PEG 35.74 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 180.51,
   "sma50": 180.38,
   "sma200": 157.38,
   "rsi": 53.8,
   "adx": 14.0,
   "bar": "2026-12-16",
   "peg": 1.19,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.16,
    "mid": 3.15,
    "roc": 24.7,
    "capital": 15500
   },
   "putFails": [
    "ADX 14.0 not above 25",
    "RSI 53.8 too high for a put"
   ],
   "call": {
    "strike": 210.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": 0.2,
    "mid": 2.87,
    "roc": 15.7,
    "capital": 18051
   },
   "callFails": [
    "ADX 14.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 233.6,
   "sma50": 240.04,
   "sma200": 187.81,
   "rsi": 48.5,
   "adx": 13.8,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 195.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.15,
    "mid": 4.32,
    "roc": 27.0,
    "capital": 19500
   },
   "putFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable",
    "RSI 48.5 too high for a put"
   ],
   "call": {
    "strike": 282.5,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 3.13,
    "roc": 16.3,
    "capital": 23360
   },
   "callFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 85.33,
   "sma50": 133.79,
   "sma200": 166.72,
   "rsi": 30.9,
   "adx": 45.4,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 70.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 70.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.18,
    "mid": 2.45,
    "roc": 42.5,
    "capital": 7000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 110.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 1.55,
    "roc": 22.1,
    "capital": 8533
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 52.38,
   "sma50": 110.68,
   "sma200": 126.65,
   "rsi": 24.0,
   "adx": 47.6,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 40.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.17,
    "mid": 2.21,
    "roc": 67.2,
    "capital": 4000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-29",
    "dte": 44,
    "delta": 0.16,
    "mid": 1.31,
    "roc": 20.8,
    "capital": 5238
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.16,
   "sma50": 6.66,
   "sma200": 10.31,
   "rsi": 33.2,
   "adx": 29.2,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 79.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 3.0,
    "exp": "2027-01-29",
    "dte": 44,
    "delta": -0.16,
    "mid": 0.2,
    "roc": 55.3,
    "capital": 300
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.17,
    "mid": 0.11,
    "roc": 33.6,
    "capital": 416
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 63.49,
   "sma50": 82.6,
   "sma200": 90.25,
   "rsi": 35.3,
   "adx": 27.0,
   "bar": "2026-12-16",
   "peg": 0.36,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 55.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.21,
    "mid": 1.89,
    "roc": 41.7,
    "capital": 5500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 81.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": 0.16,
    "mid": 1.02,
    "roc": 15.9,
    "capital": 6349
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
