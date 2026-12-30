window.SCANNER_DATA = {
 "generatedAt": "2026-12-30T16:07:22Z",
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
   "price": 137.57,
   "sma50": 162.63,
   "sma200": 197.43,
   "rsi": 44.4,
   "adx": 28.5,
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
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.17,
    "mid": 2.41,
    "roc": 19.8,
    "capital": 12000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 44.4 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.22,
    "mid": 2.25,
    "roc": 19.9,
    "capital": 13757
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 478.29,
   "sma50": 481.65,
   "sma200": 462.34,
   "rsi": 51.4,
   "adx": 13.7,
   "bar": "2026-12-30",
   "peg": 13.67,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 410.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.16,
    "mid": 8.45,
    "roc": 25.1,
    "capital": 41000
   },
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG 13.67 outside 0 to 2.5",
    "RSI 51.4 too high for a put"
   ],
   "call": {
    "strike": 570.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.17,
    "mid": 6.78,
    "roc": 17.2,
    "capital": 47829
   },
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG 13.67 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 464.19,
   "sma50": 491.41,
   "sma200": 451.43,
   "rsi": 48.8,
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
    "strike": 420.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.19,
    "mid": 6.47,
    "roc": 15.2,
    "capital": 42000
   },
   "putFails": [
    "ADX 19.0 not above 25",
    "RSI 48.8 too high for a put"
   ],
   "call": {
    "strike": 510.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.25,
    "mid": 7.28,
    "roc": 15.5,
    "capital": 46419
   },
   "callFails": [
    "ADX 19.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 708.99,
   "sma50": 649.07,
   "sma200": 631.07,
   "rsi": 58.2,
   "adx": 25.5,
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
    "delta": -0.27,
    "mid": 18.98,
    "roc": 28.4,
    "capital": 66000
   },
   "putFails": [
    "RSI 58.2 too high for a put"
   ],
   "call": {
    "strike": 800.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.23,
    "mid": 11.45,
    "roc": 15.9,
    "capital": 70899
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "GOOGL",
   "price": 281.74,
   "sma50": 289.09,
   "sma200": 333.63,
   "rsi": 47.1,
   "adx": 13.1,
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
    "mid": 4.2,
    "roc": 19.3,
    "capital": 26500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 13.1 not above 25",
    "RSI 47.1 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.28,
    "mid": 4.28,
    "roc": 18.5,
    "capital": 28174
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 13.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 273.66,
   "sma50": 258.79,
   "sma200": 251.85,
   "rsi": 62.9,
   "adx": 13.5,
   "bar": "2026-12-30",
   "peg": 0.6,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 17.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.25,
    "mid": 3.9,
    "roc": 18.2,
    "capital": 26000
   },
   "putFails": [
    "ADX 13.5 not above 25",
    "IV rank 17.0 not above 30",
    "RSI 62.9 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.27,
    "mid": 3.53,
    "roc": 15.7,
    "capital": 27366
   },
   "callFails": [
    "ADX 13.5 not above 25",
    "IV rank 17.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 385.6,
   "sma50": 384.38,
   "sma200": 378.79,
   "rsi": 51.4,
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
    "mid": 6.58,
    "roc": 19.1,
    "capital": 34000
   },
   "putFails": [
    "ADX 10.0 not above 25",
    "PEG 38.03 outside 0 to 2.5",
    "RSI 51.4 too high for a put"
   ],
   "call": {
    "strike": 435.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.23,
    "mid": 6.55,
    "roc": 16.8,
    "capital": 38560
   },
   "callFails": [
    "ADX 10.0 not above 25",
    "PEG 38.03 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 213.9,
   "sma50": 181.55,
   "sma200": 159.78,
   "rsi": 71.1,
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
    "delta": -0.16,
    "mid": 2.68,
    "roc": 17.2,
    "capital": 19000
   },
   "putFails": [
    "ADX 24.4 not above 25",
    "IV rank 11.7 not above 30",
    "RSI 71.1 too high for a put"
   ],
   "call": {
    "strike": 240.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.21,
    "mid": 2.91,
    "roc": 16.5,
    "capital": 21390
   },
   "callFails": [
    "ADX 24.4 not above 25",
    "IV rank 11.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 278.33,
   "sma50": 240.99,
   "sma200": 194.58,
   "rsi": 66.4,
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
    "strike": 240.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.15,
    "mid": 4.03,
    "roc": 20.4,
    "capital": 24000
   },
   "putFails": [
    "ADX 13.3 not above 25",
    "PEG unavailable",
    "RSI 66.4 too high for a put"
   ],
   "call": {
    "strike": 335.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.15,
    "mid": 3.48,
    "roc": 15.2,
    "capital": 27833
   },
   "callFails": [
    "ADX 13.3 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 95.44,
   "sma50": 119.42,
   "sma200": 162.08,
   "rsi": 41.2,
   "adx": 33.9,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.17,
    "mid": 2.09,
    "roc": 31.9,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 41.2 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": 0.18,
    "mid": 1.96,
    "roc": 20.3,
    "capital": 9544
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 63.41,
   "sma50": 95.16,
   "sma200": 123.13,
   "rsi": 39.2,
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
    "delta": -0.15,
    "mid": 1.7,
    "roc": 41.4,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.2 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.16,
    "mid": 1.24,
    "roc": 23.8,
    "capital": 6341
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.61,
   "sma50": 5.92,
   "sma200": 10.13,
   "rsi": 41.1,
   "adx": 21.5,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.26,
    "mid": 0.26,
    "roc": 77.6,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.5 not above 25",
    "PEG unavailable",
    "RSI 41.1 too high for a put"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.22,
    "mid": 0.15,
    "roc": 40.9,
    "capital": 461
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.5 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 70.87,
   "sma50": 77.01,
   "sma200": 90.07,
   "rsi": 45.5,
   "adx": 17.0,
   "bar": "2026-12-30",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 20.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 61.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.16,
    "mid": 1.21,
    "roc": 24.0,
    "capital": 6100
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.0 not above 25",
    "IV rank 20.0 not above 30",
    "RSI 45.5 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.16,
    "mid": 0.93,
    "roc": 16.0,
    "capital": 7087
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.0 not above 25",
    "IV rank 20.0 not above 30"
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
   "dte": 37,
   "delta": 0.23,
   "mid": 11.45,
   "roc": 15.9,
   "capital": 70899,
   "ivr": 52.7,
   "rsi": 58.2,
   "adx": 25.5,
   "price": 708.99,
   "sma50": 649.07,
   "sma200": 631.07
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
