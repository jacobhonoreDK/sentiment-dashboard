window.SCANNER_DATA = {
 "generatedAt": "2026-12-18T16:15:42Z",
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
   "price": 137.43,
   "sma50": 174.06,
   "sma200": 198.91,
   "rsi": 43.7,
   "adx": 41.7,
   "bar": "2026-12-18",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 115.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": -0.15,
    "mid": 2.46,
    "roc": 18.6,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 43.7 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.19,
    "mid": 2.12,
    "roc": 16.1,
    "capital": 13743
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 503.58,
   "sma50": 493.85,
   "sma200": 452.3,
   "rsi": 56.3,
   "adx": 17.3,
   "bar": "2026-12-18",
   "peg": 12.84,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 43.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 420.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.15,
    "mid": 9.4,
    "roc": 23.3,
    "capital": 42000
   },
   "putFails": [
    "ADX 17.3 not above 25",
    "PEG 12.84 outside 0 to 2.5",
    "RSI 56.3 too high for a put"
   ],
   "call": {
    "strike": 605.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.18,
    "mid": 7.85,
    "roc": 16.3,
    "capital": 50358
   },
   "callFails": [
    "ADX 17.3 not above 25",
    "PEG 12.84 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 450.47,
   "sma50": 501.8,
   "sma200": 449.38,
   "rsi": 42.4,
   "adx": 29.7,
   "bar": "2026-12-18",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 420.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.23,
    "mid": 6.93,
    "roc": 17.2,
    "capital": 42000
   },
   "putFails": [
    "RSI 42.4 too high for a put"
   ],
   "call": {
    "strike": 480.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.28,
    "mid": 6.75,
    "roc": 15.6,
    "capital": 45047
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 712.95,
   "sma50": 649.71,
   "sma200": 628.07,
   "rsi": 64.9,
   "adx": 18.6,
   "bar": "2026-12-18",
   "peg": 1.45,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 645.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.18,
    "mid": 9.62,
    "roc": 15.6,
    "capital": 64500
   },
   "putFails": [
    "ADX 18.6 not above 25",
    "RSI 64.9 too high for a put"
   ],
   "call": {
    "strike": 780.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.25,
    "mid": 11.15,
    "roc": 16.3,
    "capital": 71295
   },
   "callFails": [
    "ADX 18.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 281.93,
   "sma50": 297.48,
   "sma200": 334.19,
   "rsi": 49.0,
   "adx": 17.3,
   "bar": "2026-12-18",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 52.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.21,
    "mid": 3.9,
    "roc": 15.6,
    "capital": 26000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.3 not above 25",
    "RSI 49.0 too high for a put"
   ],
   "call": {
    "strike": 305.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.28,
    "mid": 4.93,
    "roc": 15.2,
    "capital": 28193
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 265.42,
   "sma50": 256.61,
   "sma200": 249.71,
   "rsi": 57.8,
   "adx": 8.7,
   "bar": "2026-12-18",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 250.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.25,
    "mid": 4.62,
    "roc": 19.3,
    "capital": 25000
   },
   "putFails": [
    "ADX 8.7 not above 25",
    "RSI 57.8 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.28,
    "mid": 4.28,
    "roc": 14.0,
    "capital": 26542
   },
   "callFails": [
    "ADX 8.7 not above 25",
    "best ROC 14.0% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 392.29,
   "sma50": 381.59,
   "sma200": 379.07,
   "rsi": 55.0,
   "adx": 13.7,
   "bar": "2026-12-18",
   "peg": 35.84,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 345.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.16,
    "mid": 5.53,
    "roc": 16.7,
    "capital": 34500
   },
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG 35.84 outside 0 to 2.5",
    "IV rank 27.9 not above 30",
    "RSI 55.0 too high for a put"
   ],
   "call": {
    "strike": 430.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.24,
    "mid": 6.0,
    "roc": 16.0,
    "capital": 39229
   },
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG 35.84 outside 0 to 2.5",
    "IV rank 27.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 205.32,
   "sma50": 180.58,
   "sma200": 157.86,
   "rsi": 68.0,
   "adx": 16.5,
   "bar": "2026-12-18",
   "peg": 1.24,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 175.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": -0.15,
    "mid": 3.45,
    "roc": 17.1,
    "capital": 17500
   },
   "putFails": [
    "ADX 16.5 not above 25",
    "IV rank 28.0 not above 30",
    "RSI 68.0 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.23,
    "mid": 3.3,
    "roc": 16.8,
    "capital": 20532
   },
   "callFails": [
    "ADX 16.5 not above 25",
    "IV rank 28.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 261.96,
   "sma50": 239.56,
   "sma200": 189.29,
   "rsi": 59.5,
   "adx": 13.2,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 220.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": -0.16,
    "mid": 5.5,
    "roc": 21.7,
    "capital": 22000
   },
   "putFails": [
    "ADX 13.2 not above 25",
    "PEG unavailable",
    "RSI 59.5 too high for a put"
   ],
   "call": {
    "strike": 320.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.18,
    "mid": 4.65,
    "roc": 15.4,
    "capital": 26196
   },
   "callFails": [
    "ADX 13.2 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 92.89,
   "sma50": 130.52,
   "sma200": 165.58,
   "rsi": 37.6,
   "adx": 44.2,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 75.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.16,
    "mid": 2.25,
    "roc": 31.4,
    "capital": 7500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.15,
    "mid": 1.54,
    "roc": 17.3,
    "capital": 9289
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 56.91,
   "sma50": 106.92,
   "sma200": 125.81,
   "rsi": 29.8,
   "adx": 48.0,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 45.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.18,
    "mid": 2.21,
    "roc": 51.2,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.15,
    "mid": 1.19,
    "roc": 21.7,
    "capital": 5691
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.79,
   "sma50": 6.45,
   "sma200": 10.27,
   "rsi": 40.8,
   "adx": 28.0,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 65.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.24,
    "mid": 0.3,
    "roc": 78.2,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 40.8 too high for a put"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.19,
    "mid": 0.16,
    "roc": 28.1,
    "capital": 479
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 72.57,
   "sma50": 81.19,
   "sma200": 90.16,
   "rsi": 49.5,
   "adx": 23.6,
   "bar": "2026-12-18",
   "peg": 0.34,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 39.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 61.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.16,
    "mid": 1.42,
    "roc": 24.3,
    "capital": 6100
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 23.6 not above 25",
    "RSI 49.5 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.18,
    "mid": 1.28,
    "roc": 15.3,
    "capital": 7257
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 23.6 not above 25"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "MSFT",
   "strategy": "Covered Call",
   "strike": 480.0,
   "exp": "2027-01-22",
   "dte": 35,
   "delta": 0.28,
   "mid": 6.75,
   "roc": 15.6,
   "capital": 45047,
   "ivr": 60.1,
   "rsi": 42.4,
   "adx": 29.7,
   "price": 450.47,
   "sma50": 501.8,
   "sma200": 449.38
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
