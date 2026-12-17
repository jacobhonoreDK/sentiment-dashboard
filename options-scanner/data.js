window.SCANNER_DATA = {
 "generatedAt": "2026-12-17T18:27:01Z",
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
   "price": 137.91,
   "sma50": 175.93,
   "sma200": 199.14,
   "rsi": 43.9,
   "adx": 43.3,
   "bar": "2026-12-17",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 77.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 115.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": -0.16,
    "mid": 2.98,
    "roc": 22.0,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 43.9 too high for a put"
   ],
   "call": {
    "strike": 165.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": 0.2,
    "mid": 2.55,
    "roc": 15.7,
    "capital": 13791
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 501.2,
   "sma50": 496.07,
   "sma200": 450.75,
   "rsi": 56.2,
   "adx": 17.2,
   "bar": "2026-12-17",
   "peg": 11.54,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 405.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": -0.15,
    "mid": 11.72,
    "roc": 24.6,
    "capital": 40500
   },
   "putFails": [
    "ADX 17.2 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "RSI 56.2 too high for a put"
   ],
   "call": {
    "strike": 615.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.16,
    "mid": 7.52,
    "roc": 15.2,
    "capital": 50120
   },
   "callFails": [
    "ADX 17.2 not above 25",
    "PEG 11.54 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 440.65,
   "sma50": 503.27,
   "sma200": 449.19,
   "rsi": 37.8,
   "adx": 30.6,
   "bar": "2026-12-17",
   "peg": 1.36,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 67.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 405.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.2,
    "mid": 6.28,
    "roc": 15.7,
    "capital": 40500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 475.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.28,
    "mid": 6.97,
    "roc": 16.0,
    "capital": 44065
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 707.69,
   "sma50": 649.95,
   "sma200": 627.82,
   "rsi": 64.0,
   "adx": 17.4,
   "bar": "2026-12-17",
   "peg": 1.41,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 635.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.18,
    "mid": 9.93,
    "roc": 15.8,
    "capital": 63500
   },
   "putFails": [
    "ADX 17.4 not above 25",
    "RSI 64.0 too high for a put"
   ],
   "call": {
    "strike": 780.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.25,
    "mid": 11.4,
    "roc": 16.3,
    "capital": 70769
   },
   "callFails": [
    "ADX 17.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 278.54,
   "sma50": 298.78,
   "sma200": 334.27,
   "rsi": 46.8,
   "adx": 18.3,
   "bar": "2026-12-17",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 72.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 255.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.2,
    "mid": 4.05,
    "roc": 16.1,
    "capital": 25500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.3 not above 25",
    "RSI 46.8 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.28,
    "mid": 4.83,
    "roc": 17.6,
    "capital": 27854
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 259.03,
   "sma50": 256.38,
   "sma200": 249.48,
   "rsi": 53.0,
   "adx": 8.6,
   "bar": "2026-12-17",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 240.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.21,
    "mid": 3.83,
    "roc": 16.2,
    "capital": 24000
   },
   "putFails": [
    "ADX 8.6 not above 25",
    "RSI 53.0 too high for a put"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": 0.29,
    "mid": 4.8,
    "roc": 15.7,
    "capital": 25903
   },
   "callFails": [
    "ADX 8.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 377.12,
   "sma50": 381.26,
   "sma200": 379.14,
   "rsi": 49.8,
   "adx": 14.5,
   "bar": "2026-12-17",
   "peg": 35.74,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 330.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.16,
    "mid": 5.28,
    "roc": 16.2,
    "capital": 33000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 14.5 not above 25",
    "PEG 35.74 outside 0 to 2.5",
    "RSI 49.8 too high for a put"
   ],
   "call": {
    "strike": 420.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.24,
    "mid": 6.12,
    "roc": 16.5,
    "capital": 37712
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 14.5 not above 25",
    "PEG 35.74 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 193.19,
   "sma50": 180.42,
   "sma200": 157.59,
   "rsi": 62.1,
   "adx": 14.7,
   "bar": "2026-12-17",
   "peg": 1.19,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 165.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": -0.16,
    "mid": 3.6,
    "roc": 18.5,
    "capital": 16500
   },
   "putFails": [
    "ADX 14.7 not above 25",
    "RSI 62.1 too high for a put"
   ],
   "call": {
    "strike": 220.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": 0.24,
    "mid": 3.75,
    "roc": 16.5,
    "capital": 19319
   },
   "callFails": [
    "ADX 14.7 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 241.42,
   "sma50": 239.59,
   "sma200": 188.51,
   "rsi": 51.8,
   "adx": 13.5,
   "bar": "2026-12-17",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 200.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": -0.15,
    "mid": 4.88,
    "roc": 20.7,
    "capital": 20000
   },
   "putFails": [
    "ADX 13.5 not above 25",
    "PEG unavailable",
    "RSI 51.8 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.18,
    "mid": 3.85,
    "roc": 16.2,
    "capital": 24142
   },
   "callFails": [
    "ADX 13.5 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 92.46,
   "sma50": 132.1,
   "sma200": 166.14,
   "rsi": 37.2,
   "adx": 44.8,
   "bar": "2026-12-17",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 76.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 75.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.17,
    "mid": 2.54,
    "roc": 34.4,
    "capital": 7500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": 0.16,
    "mid": 1.77,
    "roc": 16.3,
    "capital": 9246
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 59.21,
   "sma50": 108.82,
   "sma200": 126.22,
   "rsi": 31.3,
   "adx": 47.8,
   "bar": "2026-12-17",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 69.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 45.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.17,
    "mid": 2.28,
    "roc": 51.4,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": 0.17,
    "mid": 1.48,
    "roc": 21.1,
    "capital": 5921
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.66,
   "sma50": 6.55,
   "sma200": 10.29,
   "rsi": 39.1,
   "adx": 28.5,
   "bar": "2026-12-17",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 80.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.27,
    "mid": 0.34,
    "roc": 86.2,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.1 too high for a put"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.16,
    "mid": 0.12,
    "roc": 26.1,
    "capital": 466
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 70.99,
   "sma50": 81.85,
   "sma200": 90.19,
   "rsi": 47.4,
   "adx": 25.6,
   "bar": "2026-12-17",
   "peg": 0.36,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.18,
    "mid": 1.76,
    "roc": 29.7,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 47.4 too high for a put"
   ],
   "call": {
    "strike": 87.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.18,
    "mid": 1.29,
    "roc": 18.4,
    "capital": 7099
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
