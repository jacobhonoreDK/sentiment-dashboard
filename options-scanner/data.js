window.SCANNER_DATA = {
 "generatedAt": "2026-12-17T00:06:37Z",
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
   "price": 123.28,
   "sma50": 177.92,
   "sma200": 199.37,
   "rsi": 33.0,
   "adx": 45.0,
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
    "exp": "2027-01-29",
    "dte": 44,
    "delta": -0.16,
    "mid": 2.8,
    "roc": 23.3,
    "capital": 10000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 150.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 1.62,
    "roc": 16.0,
    "capital": 12328
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 454.45,
   "sma50": 498.96,
   "sma200": 449.25,
   "rsi": 49.6,
   "adx": 17.3,
   "bar": "2026-12-16",
   "peg": 11.54,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 370.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": -0.16,
    "mid": 10.35,
    "roc": 27.6,
    "capital": 37000
   },
   "putFails": [
    "ADX 17.3 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "RSI 49.6 too high for a put"
   ],
   "call": {
    "strike": 570.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.15,
    "mid": 6.45,
    "roc": 17.3,
    "capital": 45445
   },
   "callFails": [
    "ADX 17.3 not above 25",
    "PEG 11.54 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 422.29,
   "sma50": 505.05,
   "sma200": 449.02,
   "rsi": 27.8,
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
    "delta": -0.19,
    "mid": 5.5,
    "roc": 17.4,
    "capital": 38500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 460.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.23,
    "mid": 5.2,
    "roc": 15.0,
    "capital": 42229
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 677.91,
   "sma50": 650.22,
   "sma200": 627.62,
   "rsi": 58.5,
   "adx": 16.2,
   "bar": "2026-12-16",
   "peg": 1.41,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 600.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.16,
    "mid": 7.88,
    "roc": 16.0,
    "capital": 60000
   },
   "putFails": [
    "ADX 16.2 not above 25",
    "RSI 58.5 too high for a put"
   ],
   "call": {
    "strike": 755.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.21,
    "mid": 8.45,
    "roc": 15.2,
    "capital": 67791
   },
   "callFails": [
    "ADX 16.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 266.0,
   "sma50": 300.22,
   "sma200": 334.4,
   "rsi": 37.1,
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
    "strike": 240.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.18,
    "mid": 3.58,
    "roc": 18.1,
    "capital": 24000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.24,
    "mid": 3.65,
    "roc": 16.7,
    "capital": 26600
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 250.29,
   "sma50": 256.4,
   "sma200": 249.27,
   "rsi": 45.1,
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
    "exp": "2027-01-22",
    "dte": 37,
    "delta": -0.19,
    "mid": 3.45,
    "roc": 15.1,
    "capital": 22500
   },
   "putFails": [
    "ADX 9.2 not above 25",
    "RSI 45.1 too high for a put"
   ],
   "call": {
    "strike": 270.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.25,
    "mid": 3.4,
    "roc": 16.5,
    "capital": 25029
   },
   "callFails": [
    "ADX 9.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 363.56,
   "sma50": 381.28,
   "sma200": 379.28,
   "rsi": 44.5,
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
    "strike": 315.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": -0.16,
    "mid": 5.83,
    "roc": 18.2,
    "capital": 31500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.2 not above 25",
    "PEG 35.74 outside 0 to 2.5",
    "RSI 44.5 too high for a put"
   ],
   "call": {
    "strike": 410.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.21,
    "mid": 4.95,
    "roc": 16.6,
    "capital": 36356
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
   "price": 182.96,
   "sma50": 180.43,
   "sma200": 157.39,
   "rsi": 55.6,
   "adx": 14.1,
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
    "exp": "2027-01-22",
    "dte": 37,
    "delta": -0.16,
    "mid": 3.24,
    "roc": 20.6,
    "capital": 15500
   },
   "putFails": [
    "ADX 14.1 not above 25",
    "RSI 55.6 too high for a put"
   ],
   "call": {
    "strike": 210.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.19,
    "mid": 2.49,
    "roc": 16.6,
    "capital": 18296
   },
   "callFails": [
    "ADX 14.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 235.13,
   "sma50": 240.07,
   "sma200": 187.82,
   "rsi": 49.1,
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
    "strike": 197.5,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.15,
    "mid": 4.05,
    "roc": 24.9,
    "capital": 19750
   },
   "putFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable",
    "RSI 49.1 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 3.13,
    "roc": 16.2,
    "capital": 23513
   },
   "callFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 86.57,
   "sma50": 133.82,
   "sma200": 166.72,
   "rsi": 31.5,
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
    "delta": -0.17,
    "mid": 2.24,
    "roc": 38.9,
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
    "delta": 0.18,
    "mid": 1.65,
    "roc": 23.2,
    "capital": 8657
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 53.63,
   "sma50": 110.7,
   "sma200": 126.66,
   "rsi": 24.5,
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
    "delta": -0.16,
    "mid": 1.9,
    "roc": 57.6,
    "capital": 4000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 75.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 1.17,
    "roc": 26.7,
    "capital": 5363
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.35,
   "sma50": 6.66,
   "sma200": 10.31,
   "rsi": 34.8,
   "adx": 29.2,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 79.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.2,
    "mid": 0.13,
    "roc": 36.4,
    "capital": 435
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 64.6,
   "sma50": 82.62,
   "sma200": 90.25,
   "rsi": 37.0,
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
    "delta": -0.19,
    "mid": 1.67,
    "roc": 36.9,
    "capital": 5500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.16,
    "mid": 0.97,
    "roc": 18.3,
    "capital": 6460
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
