window.SCANNER_DATA = {
 "generatedAt": "2027-01-01T00:38:39Z",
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
   "price": 134.85,
   "sma50": 160.98,
   "sma200": 197.19,
   "rsi": 42.5,
   "adx": 27.7,
   "bar": "2026-12-31",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 115.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.15,
    "mid": 2.08,
    "roc": 18.3,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 42.5 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.22,
    "mid": 2.31,
    "roc": 17.3,
    "capital": 13485
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 466.37,
   "sma50": 480.18,
   "sma200": 463.66,
   "rsi": 48.9,
   "adx": 12.6,
   "bar": "2026-12-31",
   "peg": 13.36,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 12.6 not above 25",
    "PEG 13.36 outside 0 to 2.5",
    "RSI 48.9 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.6 not above 25",
    "PEG 13.36 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 457.31,
   "sma50": 489.88,
   "sma200": 451.71,
   "rsi": 45.2,
   "adx": 18.1,
   "bar": "2026-12-31",
   "peg": 1.46,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 73.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 405.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.17,
    "mid": 6.03,
    "roc": 15.1,
    "capital": 40500
   },
   "putFails": [
    "ADX 18.1 not above 25",
    "RSI 45.2 too high for a put"
   ],
   "call": {
    "strike": 505.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.25,
    "mid": 7.32,
    "roc": 16.2,
    "capital": 45731
   },
   "callFails": [
    "ADX 18.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 703.13,
   "sma50": 649.17,
   "sma200": 631.45,
   "rsi": 56.3,
   "adx": 23.8,
   "bar": "2026-12-31",
   "peg": 1.51,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 23.8 not above 25",
    "RSI 56.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 800.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.21,
    "mid": 10.5,
    "roc": 15.1,
    "capital": 70313
   },
   "callFails": [
    "ADX 23.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 281.25,
   "sma50": 287.92,
   "sma200": 333.48,
   "rsi": 46.7,
   "adx": 12.7,
   "bar": "2026-12-31",
   "peg": 0.49,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 12.7 not above 25",
    "RSI 46.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 12.7 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 270.02,
   "sma50": 258.9,
   "sma200": 252.12,
   "rsi": 57.9,
   "adx": 12.7,
   "bar": "2026-12-31",
   "peg": 0.59,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 23.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 12.7 not above 25",
    "IV rank 23.8 not above 30",
    "RSI 57.9 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.7 not above 25",
    "IV rank 23.8 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 389.99,
   "sma50": 384.74,
   "sma200": 378.75,
   "rsi": 53.5,
   "adx": 9.4,
   "bar": "2026-12-31",
   "peg": 38.2,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 340.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.17,
    "mid": 6.7,
    "roc": 20.0,
    "capital": 34000
   },
   "putFails": [
    "ADX 9.4 not above 25",
    "PEG 38.20 outside 0 to 2.5",
    "RSI 53.5 too high for a put"
   ],
   "call": {
    "strike": 445.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.22,
    "mid": 6.38,
    "roc": 16.6,
    "capital": 38999
   },
   "callFails": [
    "ADX 9.4 not above 25",
    "PEG 38.20 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 210.54,
   "sma50": 181.89,
   "sma200": 160.05,
   "rsi": 67.6,
   "adx": 25.3,
   "bar": "2026-12-31",
   "peg": 1.44,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 19.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "IV rank 19.9 not above 30",
    "RSI 67.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "IV rank 19.9 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 269.57,
   "sma50": 241.71,
   "sma200": 195.36,
   "rsi": 62.3,
   "adx": 13.8,
   "bar": "2026-12-31",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 230.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.17,
    "mid": 5.3,
    "roc": 23.4,
    "capital": 23000
   },
   "putFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable",
    "RSI 62.3 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 94.46,
   "sma50": 117.85,
   "sma200": 161.49,
   "rsi": 40.9,
   "adx": 33.3,
   "bar": "2026-12-31",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 80.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.2,
    "mid": 2.82,
    "roc": 35.7,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 40.9 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.18,
    "mid": 1.8,
    "roc": 19.3,
    "capital": 9446
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 64.1,
   "sma50": 93.57,
   "sma200": 122.7,
   "rsi": 40.3,
   "adx": 40.7,
   "bar": "2026-12-31",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 40.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.46,
   "sma50": 5.86,
   "sma200": 10.11,
   "rsi": 39.5,
   "adx": 21.2,
   "bar": "2026-12-31",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 3.5,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.18,
    "mid": 0.18,
    "roc": 53.6,
    "capital": 350
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.2 not above 25",
    "PEG unavailable",
    "RSI 39.5 too high for a put"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.23,
    "mid": 0.16,
    "roc": 37.5,
    "capital": 446
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.2 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 69.96,
   "sma50": 76.43,
   "sma200": 90.03,
   "rsi": 44.2,
   "adx": 16.3,
   "bar": "2026-12-31",
   "peg": 0.37,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 64.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.28,
    "mid": 2.74,
    "roc": 43.4,
    "capital": 6400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.3 not above 25",
    "IV rank 25.2 not above 30",
    "RSI 44.2 too high for a put"
   ],
   "call": {
    "strike": 86.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.17,
    "mid": 1.06,
    "roc": 15.4,
    "capital": 6996
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.3 not above 25",
    "IV rank 25.2 not above 30"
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
