window.SCANNER_DATA = {
 "generatedAt": "2026-12-01T19:19:34Z",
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
   "price": 156.62,
   "sma50": 199.47,
   "sma200": 202.37,
   "rsi": 41.7,
   "adx": 45.2,
   "bar": "2026-12-01",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 70.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 135.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.16,
    "mid": 2.47,
    "roc": 22.3,
    "capital": 13500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 41.7 too high for a put"
   ],
   "call": {
    "strike": 185.0,
    "exp": "2027-01-08",
    "dte": 38,
    "delta": 0.19,
    "mid": 2.45,
    "roc": 15.0,
    "capital": 15662
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 464.2,
   "sma50": 540.27,
   "sma200": 436.41,
   "rsi": 46.8,
   "adx": 21.3,
   "bar": "2026-12-01",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 385.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.15,
    "mid": 8.85,
    "roc": 28.0,
    "capital": 38500
   },
   "putFails": [
    "ADX 21.3 not above 25",
    "RSI 46.8 too high for a put"
   ],
   "call": {
    "strike": 565.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.16,
    "mid": 6.33,
    "roc": 16.6,
    "capital": 46420
   },
   "callFails": [
    "ADX 21.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 477.35,
   "sma50": 518.84,
   "sma200": 446.13,
   "rsi": 34.8,
   "adx": 20.3,
   "bar": "2026-12-01",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 440.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.18,
    "mid": 5.42,
    "roc": 15.0,
    "capital": 44000
   },
   "putFails": [
    "ADX 20.3 not above 25"
   ],
   "call": {
    "strike": 505.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.29,
    "mid": 6.65,
    "roc": 16.9,
    "capital": 47735
   },
   "callFails": [
    "ADX 20.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 650.39,
   "sma50": 668.89,
   "sma200": 627.3,
   "rsi": 55.2,
   "adx": 24.6,
   "bar": "2026-12-01",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 585.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.16,
    "mid": 7.38,
    "roc": 15.3,
    "capital": 58500
   },
   "putFails": [
    "ADX 24.6 not above 25",
    "RSI 55.2 too high for a put"
   ],
   "call": {
    "strike": 710.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.24,
    "mid": 9.03,
    "roc": 16.9,
    "capital": 65039
   },
   "callFails": [
    "ADX 24.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 299.98,
   "sma50": 314.61,
   "sma200": 336.04,
   "rsi": 53.6,
   "adx": 20.0,
   "bar": "2026-12-01",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 280.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.22,
    "mid": 4.15,
    "roc": 18.0,
    "capital": 28000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 20.0 not above 25",
    "RSI 53.6 too high for a put"
   ],
   "call": {
    "strike": 320.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.28,
    "mid": 4.72,
    "roc": 19.2,
    "capital": 29998
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 20.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 260.24,
   "sma50": 255.31,
   "sma200": 246.63,
   "rsi": 52.4,
   "adx": 9.0,
   "bar": "2026-12-01",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 240.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.2,
    "mid": 3.25,
    "roc": 16.5,
    "capital": 24000
   },
   "putFails": [
    "ADX 9.0 not above 25",
    "RSI 52.4 too high for a put"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.25,
    "mid": 3.27,
    "roc": 15.3,
    "capital": 26024
   },
   "callFails": [
    "ADX 9.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 422.01,
   "sma50": 379.77,
   "sma200": 381.01,
   "rsi": 62.1,
   "adx": 10.6,
   "bar": "2026-12-01",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 375.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.16,
    "mid": 5.47,
    "roc": 17.8,
    "capital": 37500
   },
   "putFails": [
    "ADX 10.6 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "RSI 62.1 too high for a put"
   ],
   "call": {
    "strike": 470.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.21,
    "mid": 5.7,
    "roc": 16.4,
    "capital": 42201
   },
   "callFails": [
    "ADX 10.6 not above 25",
    "PEG 4.50 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 180.74,
   "sma50": 182.23,
   "sma200": 154.92,
   "rsi": 56.8,
   "adx": 23.4,
   "bar": "2026-12-01",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-08",
    "dte": 38,
    "delta": -0.15,
    "mid": 2.81,
    "roc": 17.4,
    "capital": 15500
   },
   "putFails": [
    "ADX 23.4 not above 25",
    "RSI 56.8 too high for a put"
   ],
   "call": {
    "strike": 205.0,
    "exp": "2027-01-08",
    "dte": 38,
    "delta": 0.23,
    "mid": 3.19,
    "roc": 16.9,
    "capital": 18074
   },
   "callFails": [
    "ADX 23.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 233.66,
   "sma50": 244.31,
   "sma200": 179.68,
   "rsi": 51.3,
   "adx": 17.9,
   "bar": "2026-12-01",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 200.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.16,
    "mid": 3.85,
    "roc": 23.4,
    "capital": 20000
   },
   "putFails": [
    "ADX 17.9 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 51.3 too high for a put"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.16,
    "mid": 2.88,
    "roc": 15.0,
    "capital": 23366
   },
   "callFails": [
    "ADX 17.9 not above 25",
    "PEG 5.92 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 111.4,
   "sma50": 154.59,
   "sma200": 170.87,
   "rsi": 37.8,
   "adx": 47.3,
   "bar": "2026-12-01",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 90.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.16,
    "mid": 2.92,
    "roc": 26.3,
    "capital": 9000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 140.0,
    "exp": "2027-01-08",
    "dte": 38,
    "delta": 0.17,
    "mid": 1.94,
    "roc": 16.7,
    "capital": 11140
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 86.21,
   "sma50": 131.75,
   "sma200": 130.26,
   "rsi": 34.6,
   "adx": 38.8,
   "bar": "2026-12-01",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 70.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.17,
    "mid": 2.54,
    "roc": 44.1,
    "capital": 7000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": 0.17,
    "mid": 2.04,
    "roc": 19.2,
    "capital": 8621
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 6.35,
   "sma50": 8.22,
   "sma200": 10.49,
   "rsi": 46.2,
   "adx": 31.3,
   "bar": "2026-12-01",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 41.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 5.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.16,
    "mid": 0.18,
    "roc": 45.0,
    "capital": 500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 46.2 too high for a put"
   ],
   "call": {
    "strike": 9.0,
    "exp": "2027-01-08",
    "dte": 38,
    "delta": 0.17,
    "mid": 0.16,
    "roc": 23.4,
    "capital": 635
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 74.93,
   "sma50": 93.04,
   "sma200": 90.62,
   "rsi": 45.3,
   "adx": 33.6,
   "bar": "2026-12-01",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 41.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 62.0,
    "exp": "2027-01-08",
    "dte": 38,
    "delta": -0.15,
    "mid": 1.5,
    "roc": 23.2,
    "capital": 6200
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 45.3 too high for a put"
   ],
   "call": {
    "strike": 91.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.16,
    "mid": 1.04,
    "roc": 17.0,
    "capital": 7493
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
