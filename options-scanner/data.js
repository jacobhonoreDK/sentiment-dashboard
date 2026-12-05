window.SCANNER_DATA = {
 "generatedAt": "2026-12-05T10:43:40Z",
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
   "price": 138.81,
   "sma50": 194.71,
   "sma200": 201.77,
   "rsi": 34.6,
   "adx": 43.5,
   "bar": "2026-12-04",
   "peg": 0.17,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 115.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": -0.16,
    "mid": 3.03,
    "roc": 23.4,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 170.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.16,
    "mid": 1.98,
    "roc": 15.3,
    "capital": 13881
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 451.14,
   "sma50": 530.9,
   "sma200": 440.37,
   "rsi": 45.6,
   "adx": 19.0,
   "bar": "2026-12-04",
   "peg": 13.85,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 370.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": -0.16,
    "mid": 10.22,
    "roc": 29.7,
    "capital": 37000
   },
   "putFails": [
    "ADX 19.0 not above 25",
    "PEG 13.85 outside 0 to 2.5",
    "RSI 45.6 too high for a put"
   ],
   "call": {
    "strike": 565.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.15,
    "mid": 6.67,
    "roc": 15.9,
    "capital": 45114
   },
   "callFails": [
    "ADX 19.0 not above 25",
    "PEG 13.85 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 450.0,
   "sma50": 516.74,
   "sma200": 447.12,
   "rsi": 27.1,
   "adx": 24.1,
   "bar": "2026-12-04",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 410.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": -0.2,
    "mid": 6.12,
    "roc": 16.0,
    "capital": 41000
   },
   "putFails": [
    "ADX 24.1 not above 25"
   ],
   "call": {
    "strike": 485.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": 0.29,
    "mid": 8.0,
    "roc": 15.8,
    "capital": 45000
   },
   "callFails": [
    "ADX 24.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 625.7,
   "sma50": 661.66,
   "sma200": 627.15,
   "rsi": 48.8,
   "adx": 21.4,
   "bar": "2026-12-04",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 555.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": -0.16,
    "mid": 7.9,
    "roc": 15.3,
    "capital": 55500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.4 not above 25",
    "RSI 48.8 too high for a put"
   ],
   "call": {
    "strike": 695.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.22,
    "mid": 8.75,
    "roc": 15.0,
    "capital": 62570
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 285.39,
   "sma50": 311.35,
   "sma200": 335.84,
   "rsi": 45.6,
   "adx": 16.8,
   "bar": "2026-12-04",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": -0.19,
    "mid": 3.85,
    "roc": 15.9,
    "capital": 26000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.8 not above 25",
    "RSI 45.6 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": 0.28,
    "mid": 5.17,
    "roc": 16.1,
    "capital": 28539
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 254.52,
   "sma50": 255.8,
   "sma200": 247.47,
   "rsi": 48.0,
   "adx": 8.4,
   "bar": "2026-12-04",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": -0.21,
    "mid": 3.52,
    "roc": 16.1,
    "capital": 23500
   },
   "putFails": [
    "ADX 8.4 not above 25",
    "RSI 48.0 too high for a put"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.26,
    "mid": 3.6,
    "roc": 15.2,
    "capital": 25452
   },
   "callFails": [
    "ADX 8.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 410.65,
   "sma50": 382.28,
   "sma200": 381.15,
   "rsi": 56.6,
   "adx": 10.8,
   "bar": "2026-12-04",
   "peg": 41.87,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 355.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": -0.16,
    "mid": 7.05,
    "roc": 17.7,
    "capital": 35500
   },
   "putFails": [
    "ADX 10.8 not above 25",
    "PEG 41.87 outside 0 to 2.5",
    "RSI 56.6 too high for a put"
   ],
   "call": {
    "strike": 465.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.22,
    "mid": 6.4,
    "roc": 16.7,
    "capital": 41065
   },
   "callFails": [
    "ADX 10.8 not above 25",
    "PEG 41.87 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 177.92,
   "sma50": 181.7,
   "sma200": 155.62,
   "rsi": 53.9,
   "adx": 20.2,
   "bar": "2026-12-04",
   "peg": 1.23,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": -0.17,
    "mid": 3.24,
    "roc": 22.4,
    "capital": 15500
   },
   "putFails": [
    "ADX 20.2 not above 25",
    "IV rank 27.7 not above 30",
    "RSI 53.9 too high for a put"
   ],
   "call": {
    "strike": 205.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.2,
    "mid": 2.61,
    "roc": 15.7,
    "capital": 17792
   },
   "callFails": [
    "ADX 20.2 not above 25",
    "IV rank 27.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 267.31,
   "sma50": 244.42,
   "sma200": 182.0,
   "rsi": 63.1,
   "adx": 17.5,
   "bar": "2026-12-04",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 220.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": -0.15,
    "mid": 5.65,
    "roc": 22.9,
    "capital": 22000
   },
   "putFails": [
    "ADX 17.5 not above 25",
    "PEG unavailable",
    "RSI 63.1 too high for a put"
   ],
   "call": {
    "strike": 340.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": 0.16,
    "mid": 4.6,
    "roc": 15.3,
    "capital": 26731
   },
   "callFails": [
    "ADX 17.5 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 91.32,
   "sma50": 148.52,
   "sma200": 169.86,
   "rsi": 27.7,
   "adx": 48.9,
   "bar": "2026-12-04",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 84.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 70.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": -0.16,
    "mid": 2.92,
    "roc": 44.9,
    "capital": 7000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": 0.17,
    "mid": 2.07,
    "roc": 20.2,
    "capital": 9132
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 64.4,
   "sma50": 126.29,
   "sma200": 129.43,
   "rsi": 25.0,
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
    "dte": 34,
    "delta": -0.16,
    "mid": 3.55,
    "roc": 84.7,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 95.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.16,
    "mid": 1.64,
    "roc": 27.3,
    "capital": 6440
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 5.08,
   "sma50": 7.76,
   "sma200": 10.46,
   "rsi": 35.9,
   "adx": 29.4,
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
    "exp": "2027-01-15",
    "dte": 41,
    "delta": -0.2,
    "mid": 0.28,
    "roc": 61.2,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": 0.24,
    "mid": 0.23,
    "roc": 39.4,
    "capital": 508
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 69.06,
   "sma50": 90.02,
   "sma200": 90.57,
   "rsi": 38.9,
   "adx": 30.6,
   "bar": "2026-12-04",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-03",
   "put": {
    "strike": 55.0,
    "exp": "2027-01-15",
    "dte": 41,
    "delta": -0.15,
    "mid": 1.7,
    "roc": 27.5,
    "capital": 5500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 38.9 too high for a put"
   ],
   "call": {
    "strike": 87.0,
    "exp": "2027-01-08",
    "dte": 34,
    "delta": 0.16,
    "mid": 1.16,
    "roc": 18.0,
    "capital": 6906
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
