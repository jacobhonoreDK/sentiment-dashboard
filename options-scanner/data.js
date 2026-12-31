window.SCANNER_DATA = {
 "generatedAt": "2026-12-31T02:44:18Z",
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
   "price": 136.67,
   "sma50": 162.61,
   "sma200": 197.43,
   "rsi": 43.8,
   "adx": 28.7,
   "bar": "2026-12-30",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 120.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.17,
    "mid": 2.07,
    "roc": 21.0,
    "capital": 12000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 43.8 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.21,
    "mid": 2.05,
    "roc": 18.2,
    "capital": 13667
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 473.05,
   "sma50": 481.55,
   "sma200": 462.31,
   "rsi": 50.3,
   "adx": 13.4,
   "bar": "2026-12-30",
   "peg": 13.67,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 400.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.15,
    "mid": 7.75,
    "roc": 23.6,
    "capital": 40000
   },
   "putFails": [
    "ADX 13.4 not above 25",
    "PEG 13.67 outside 0 to 2.5",
    "RSI 50.3 too high for a put"
   ],
   "call": {
    "strike": 565.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.17,
    "mid": 6.62,
    "roc": 17.0,
    "capital": 47305
   },
   "callFails": [
    "ADX 13.4 not above 25",
    "PEG 13.67 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 462.17,
   "sma50": 491.37,
   "sma200": 451.42,
   "rsi": 47.7,
   "adx": 19.0,
   "bar": "2026-12-30",
   "peg": 1.47,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 425.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.24,
    "mid": 8.9,
    "roc": 20.7,
    "capital": 42500
   },
   "putFails": [
    "ADX 19.0 not above 25",
    "RSI 47.7 too high for a put"
   ],
   "call": {
    "strike": 505.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.27,
    "mid": 7.8,
    "roc": 16.6,
    "capital": 46217
   },
   "callFails": [
    "ADX 19.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 705.19,
   "sma50": 649.0,
   "sma200": 631.05,
   "rsi": 57.0,
   "adx": 24.9,
   "bar": "2026-12-30",
   "peg": 1.56,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 52.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 660.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.29,
    "mid": 21.1,
    "roc": 31.5,
    "capital": 66000
   },
   "putFails": [
    "ADX 24.9 not above 25",
    "RSI 57.0 too high for a put"
   ],
   "call": {
    "strike": 800.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.23,
    "mid": 11.15,
    "roc": 15.6,
    "capital": 70519
   },
   "callFails": [
    "ADX 24.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 282.05,
   "sma50": 289.1,
   "sma200": 333.63,
   "rsi": 47.3,
   "adx": 13.2,
   "bar": "2026-12-30",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 32.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 265.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.24,
    "mid": 4.12,
    "roc": 18.9,
    "capital": 26500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 13.2 not above 25",
    "RSI 47.3 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.29,
    "mid": 4.33,
    "roc": 18.7,
    "capital": 28205
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 13.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 271.84,
   "sma50": 258.75,
   "sma200": 251.84,
   "rsi": 60.4,
   "adx": 13.0,
   "bar": "2026-12-30",
   "peg": 0.6,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 17.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 255.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.22,
    "mid": 3.3,
    "roc": 15.7,
    "capital": 25500
   },
   "putFails": [
    "ADX 13.0 not above 25",
    "IV rank 17.0 not above 30",
    "RSI 60.4 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.25,
    "mid": 2.98,
    "roc": 13.3,
    "capital": 27184
   },
   "callFails": [
    "ADX 13.0 not above 25",
    "IV rank 17.0 not above 30",
    "best ROC 13.3% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 387.54,
   "sma50": 384.42,
   "sma200": 378.8,
   "rsi": 52.4,
   "adx": 10.0,
   "bar": "2026-12-30",
   "peg": 38.03,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 340.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.18,
    "mid": 6.68,
    "roc": 19.4,
    "capital": 34000
   },
   "putFails": [
    "ADX 10.0 not above 25",
    "PEG 38.03 outside 0 to 2.5",
    "RSI 52.4 too high for a put"
   ],
   "call": {
    "strike": 440.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.23,
    "mid": 6.53,
    "roc": 16.6,
    "capital": 38754
   },
   "callFails": [
    "ADX 10.0 not above 25",
    "PEG 38.03 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 212.92,
   "sma50": 181.53,
   "sma200": 159.77,
   "rsi": 70.6,
   "adx": 24.4,
   "bar": "2026-12-30",
   "peg": 1.4,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 11.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 190.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.18,
    "mid": 3.15,
    "roc": 20.2,
    "capital": 19000
   },
   "putFails": [
    "ADX 24.4 not above 25",
    "IV rank 11.7 not above 30",
    "RSI 70.6 too high for a put"
   ],
   "call": {
    "strike": 235.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.25,
    "mid": 3.55,
    "roc": 20.3,
    "capital": 21292
   },
   "callFails": [
    "ADX 24.4 not above 25",
    "IV rank 11.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 272.1,
   "sma50": 240.87,
   "sma200": 194.55,
   "rsi": 64.1,
   "adx": 13.3,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 230.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.15,
    "mid": 4.55,
    "roc": 19.5,
    "capital": 23000
   },
   "putFails": [
    "ADX 13.3 not above 25",
    "PEG unavailable",
    "RSI 64.1 too high for a put"
   ],
   "call": {
    "strike": 325.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.17,
    "mid": 3.58,
    "roc": 16.0,
    "capital": 27210
   },
   "callFails": [
    "ADX 13.3 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 93.3,
   "sma50": 119.37,
   "sma200": 162.07,
   "rsi": 39.5,
   "adx": 34.1,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 75.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.15,
    "mid": 2.05,
    "roc": 27.0,
    "capital": 7500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.5 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.17,
    "mid": 1.75,
    "roc": 18.5,
    "capital": 9330
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 62.42,
   "sma50": 95.14,
   "sma200": 123.13,
   "rsi": 37.9,
   "adx": 42.4,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.17,
    "mid": 1.89,
    "roc": 46.0,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.15,
    "mid": 1.14,
    "roc": 22.1,
    "capital": 6242
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.47,
   "sma50": 5.92,
   "sma200": 10.13,
   "rsi": 39.6,
   "adx": 21.7,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 3.5,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.18,
    "mid": 0.18,
    "roc": 50.7,
    "capital": 350
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25",
    "PEG unavailable",
    "RSI 39.6 too high for a put"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.24,
    "mid": 0.18,
    "roc": 39.7,
    "capital": 447
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 70.28,
   "sma50": 77.0,
   "sma200": 90.07,
   "rsi": 44.7,
   "adx": 17.2,
   "bar": "2026-12-30",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 20.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.16,
    "mid": 1.14,
    "roc": 23.1,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25",
    "IV rank 20.0 not above 30",
    "RSI 44.7 too high for a put"
   ],
   "call": {
    "strike": 84.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.17,
    "mid": 1.01,
    "roc": 17.5,
    "capital": 7028
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25",
    "IV rank 20.0 not above 30"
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
