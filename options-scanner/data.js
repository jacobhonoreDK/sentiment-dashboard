window.SCANNER_DATA = {
 "generatedAt": "2026-12-30T00:39:48Z",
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
   "price": 140.11,
   "sma50": 164.22,
   "sma200": 197.66,
   "rsi": 46.2,
   "adx": 29.8,
   "bar": "2026-12-29",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.19,
    "mid": 2.35,
    "roc": 22.1,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.2 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.2,
    "mid": 1.88,
    "roc": 15.8,
    "capital": 14011
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 476.95,
   "sma50": 482.85,
   "sma200": 460.93,
   "rsi": 51.1,
   "adx": 14.2,
   "bar": "2026-12-29",
   "peg": 13.59,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 405.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.15,
    "mid": 7.78,
    "roc": 22.6,
    "capital": 40500
   },
   "putFails": [
    "ADX 14.2 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "RSI 51.1 too high for a put"
   ],
   "call": {
    "strike": 570.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.17,
    "mid": 6.43,
    "roc": 15.9,
    "capital": 47695
   },
   "callFails": [
    "ADX 14.2 not above 25",
    "PEG 13.59 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 461.84,
   "sma50": 492.8,
   "sma200": 451.11,
   "rsi": 47.5,
   "adx": 20.3,
   "bar": "2026-12-29",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 420.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": -0.2,
    "mid": 7.08,
    "roc": 16.2,
    "capital": 42000
   },
   "putFails": [
    "ADX 20.3 not above 25",
    "RSI 47.5 too high for a put"
   ],
   "call": {
    "strike": 505.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.27,
    "mid": 7.72,
    "roc": 16.1,
    "capital": 46184
   },
   "callFails": [
    "ADX 20.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 722.07,
   "sma50": 649.0,
   "sma200": 630.66,
   "rsi": 63.0,
   "adx": 25.8,
   "bar": "2026-12-29",
   "peg": 1.56,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 660.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": -0.24,
    "mid": 16.43,
    "roc": 23.9,
    "capital": 66000
   },
   "putFails": [
    "RSI 63.0 too high for a put"
   ],
   "call": {
    "strike": 800.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.27,
    "mid": 13.55,
    "roc": 18.0,
    "capital": 72207
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "GOOGL",
   "price": 285.55,
   "sma50": 290.34,
   "sma200": 333.75,
   "rsi": 50.0,
   "adx": 13.9,
   "bar": "2026-12-29",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.25,
    "mid": 4.25,
    "roc": 18.5,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 13.9 not above 25",
    "RSI 50.0 too high for a put"
   ],
   "call": {
    "strike": 305.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.28,
    "mid": 4.22,
    "roc": 17.4,
    "capital": 28555
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 13.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 273.99,
   "sma50": 258.56,
   "sma200": 251.54,
   "rsi": 63.4,
   "adx": 12.9,
   "bar": "2026-12-29",
   "peg": 0.6,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 16.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.24,
    "mid": 3.7,
    "roc": 16.8,
    "capital": 26000
   },
   "putFails": [
    "ADX 12.9 not above 25",
    "IV rank 16.8 not above 30",
    "RSI 63.4 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.28,
    "mid": 3.35,
    "roc": 14.4,
    "capital": 27399
   },
   "callFails": [
    "ADX 12.9 not above 25",
    "IV rank 16.8 not above 30",
    "best ROC 14.4% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 384.24,
   "sma50": 384.03,
   "sma200": 378.84,
   "rsi": 50.8,
   "adx": 10.8,
   "bar": "2026-12-29",
   "peg": 38.79,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 340.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": -0.19,
    "mid": 6.62,
    "roc": 18.7,
    "capital": 34000
   },
   "putFails": [
    "ADX 10.8 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 28.1 not above 30",
    "RSI 50.8 too high for a put"
   ],
   "call": {
    "strike": 435.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.23,
    "mid": 6.6,
    "roc": 16.5,
    "capital": 38424
   },
   "callFails": [
    "ADX 10.8 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 28.1 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 208.53,
   "sma50": 181.16,
   "sma200": 159.47,
   "rsi": 68.2,
   "adx": 23.2,
   "bar": "2026-12-29",
   "peg": 1.4,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 11.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 185.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.17,
    "mid": 2.74,
    "roc": 17.4,
    "capital": 18500
   },
   "putFails": [
    "ADX 23.2 not above 25",
    "IV rank 11.8 not above 30",
    "RSI 68.2 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.24,
    "mid": 3.04,
    "roc": 17.1,
    "capital": 20853
   },
   "callFails": [
    "ADX 23.2 not above 25",
    "IV rank 11.8 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 263.13,
   "sma50": 239.99,
   "sma200": 193.72,
   "rsi": 60.3,
   "adx": 12.3,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 38.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 225.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": -0.17,
    "mid": 4.93,
    "roc": 21.0,
    "capital": 22500
   },
   "putFails": [
    "ADX 12.3 not above 25",
    "PEG unavailable",
    "RSI 60.3 too high for a put"
   ],
   "call": {
    "strike": 305.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.2,
    "mid": 4.0,
    "roc": 17.9,
    "capital": 26313
   },
   "callFails": [
    "ADX 12.3 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 96.4,
   "sma50": 120.88,
   "sma200": 162.62,
   "rsi": 42.0,
   "adx": 35.0,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.16,
    "mid": 1.92,
    "roc": 28.3,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.0 too high for a put"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.16,
    "mid": 1.67,
    "roc": 16.6,
    "capital": 9640
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 62.61,
   "sma50": 96.62,
   "sma200": 123.55,
   "rsi": 38.0,
   "adx": 43.6,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.17,
    "mid": 1.79,
    "roc": 42.3,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.21,
    "mid": 1.61,
    "roc": 30.4,
    "capital": 6261
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.74,
   "sma50": 5.98,
   "sma200": 10.16,
   "rsi": 42.6,
   "adx": 22.4,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.23,
    "mid": 0.21,
    "roc": 61.8,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 22.4 not above 25",
    "PEG unavailable",
    "RSI 42.6 too high for a put"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.16,
    "mid": 0.11,
    "roc": 23.3,
    "capital": 474
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 22.4 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 72.07,
   "sma50": 77.52,
   "sma200": 90.09,
   "rsi": 47.4,
   "adx": 18.3,
   "bar": "2026-12-29",
   "peg": 0.41,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 19.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 62.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.17,
    "mid": 1.26,
    "roc": 23.9,
    "capital": 6200
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.3 not above 25",
    "IV rank 19.9 not above 30",
    "RSI 47.4 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.19,
    "mid": 1.14,
    "roc": 18.6,
    "capital": 7207
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.3 not above 25",
    "IV rank 19.9 not above 30"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "META",
   "strategy": "Covered Call",
   "strike": 800.0,
   "exp": "2027-02-05",
   "dte": 38,
   "delta": 0.27,
   "mid": 13.55,
   "roc": 18.0,
   "capital": 72207,
   "ivr": 54.8,
   "rsi": 63.0,
   "adx": 25.8,
   "price": 722.07,
   "sma50": 649.0,
   "sma200": 630.66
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
