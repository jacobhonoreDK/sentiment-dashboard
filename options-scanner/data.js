window.SCANNER_DATA = {
 "generatedAt": "2026-12-31T18:47:12Z",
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
   "price": 134.28,
   "sma50": 160.97,
   "sma200": 197.19,
   "rsi": 42.2,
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
    "delta": -0.16,
    "mid": 2.24,
    "roc": 19.7,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 42.2 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.21,
    "mid": 2.23,
    "roc": 16.8,
    "capital": 13428
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 461.7,
   "sma50": 480.09,
   "sma200": 463.64,
   "rsi": 48.0,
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
    "below 200-day SMA",
    "ADX 12.6 not above 25",
    "PEG 13.36 outside 0 to 2.5",
    "RSI 48.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 12.6 not above 25",
    "PEG 13.36 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 455.4,
   "sma50": 489.84,
   "sma200": 451.7,
   "rsi": 44.3,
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
    "delta": -0.18,
    "mid": 6.75,
    "roc": 16.9,
    "capital": 40500
   },
   "putFails": [
    "ADX 18.1 not above 25",
    "RSI 44.3 too high for a put"
   ],
   "call": {
    "strike": 500.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.25,
    "mid": 7.53,
    "roc": 16.8,
    "capital": 45540
   },
   "callFails": [
    "ADX 18.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 696.36,
   "sma50": 649.04,
   "sma200": 631.42,
   "rsi": 54.1,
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
    "RSI 54.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 790.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.21,
    "mid": 10.57,
    "roc": 15.4,
    "capital": 69636
   },
   "callFails": [
    "ADX 23.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 278.9,
   "sma50": 287.87,
   "sma200": 333.47,
   "rsi": 45.0,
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
    "RSI 45.0 too high for a put",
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
   "price": 268.64,
   "sma50": 258.87,
   "sma200": 252.11,
   "rsi": 56.2,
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
    "RSI 56.2 too high for a put",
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
   "price": 386.02,
   "sma50": 384.66,
   "sma200": 378.73,
   "rsi": 51.5,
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
    "delta": -0.19,
    "mid": 7.72,
    "roc": 23.0,
    "capital": 34000
   },
   "putFails": [
    "ADX 9.4 not above 25",
    "PEG 38.20 outside 0 to 2.5",
    "RSI 51.5 too high for a put"
   ],
   "call": {
    "strike": 440.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.22,
    "mid": 6.47,
    "roc": 17.0,
    "capital": 38602
   },
   "callFails": [
    "ADX 9.4 not above 25",
    "PEG 38.20 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 209.03,
   "sma50": 181.86,
   "sma200": 160.04,
   "rsi": 65.8,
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
    "RSI 65.8 too high for a put",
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
   "price": 267.98,
   "sma50": 241.68,
   "sma200": 195.35,
   "rsi": 61.2,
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
    "strike": 225.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.15,
    "mid": 4.8,
    "roc": 21.6,
    "capital": 22500
   },
   "putFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable",
    "RSI 61.2 too high for a put"
   ],
   "call": {
    "strike": 325.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.17,
    "mid": 4.05,
    "roc": 15.3,
    "capital": 26798
   },
   "callFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 93.51,
   "sma50": 117.83,
   "sma200": 161.49,
   "rsi": 39.8,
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
    "delta": -0.21,
    "mid": 3.15,
    "roc": 39.9,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.8 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.17,
    "mid": 1.73,
    "roc": 18.7,
    "capital": 9351
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 63.45,
   "sma50": 93.56,
   "sma200": 122.69,
   "rsi": 39.4,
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
    "RSI 39.4 too high for a put",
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
   "price": 4.36,
   "sma50": 5.86,
   "sma200": 10.11,
   "rsi": 38.5,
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
    "delta": -0.19,
    "mid": 0.18,
    "roc": 53.6,
    "capital": 350
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.2 not above 25",
    "PEG unavailable",
    "RSI 38.5 too high for a put"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.21,
    "mid": 0.15,
    "roc": 36.0,
    "capital": 436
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
   "price": 69.3,
   "sma50": 76.42,
   "sma200": 90.03,
   "rsi": 43.2,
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
    "delta": -0.3,
    "mid": 2.92,
    "roc": 46.3,
    "capital": 6400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.3 not above 25",
    "IV rank 25.2 not above 30",
    "RSI 43.2 too high for a put"
   ],
   "call": {
    "strike": 86.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.16,
    "mid": 1.06,
    "roc": 15.6,
    "capital": 6930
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
