window.SCANNER_DATA = {
 "generatedAt": "2026-12-28T19:02:52Z",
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
   "price": 140.42,
   "sma50": 165.67,
   "sma200": 197.85,
   "rsi": 46.5,
   "adx": 31.6,
   "bar": "2026-12-28",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.19,
    "mid": 2.42,
    "roc": 22.0,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.5 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.21,
    "mid": 2.14,
    "roc": 17.4,
    "capital": 14042
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 474.61,
   "sma50": 483.69,
   "sma200": 459.46,
   "rsi": 50.8,
   "adx": 14.9,
   "bar": "2026-12-28",
   "peg": 13.59,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 405.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.16,
    "mid": 8.2,
    "roc": 23.1,
    "capital": 40500
   },
   "putFails": [
    "ADX 14.9 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "IV rank 25.8 not above 30",
    "RSI 50.8 too high for a put"
   ],
   "call": {
    "strike": 565.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.17,
    "mid": 6.35,
    "roc": 15.3,
    "capital": 47461
   },
   "callFails": [
    "ADX 14.9 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "IV rank 25.8 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 464.91,
   "sma50": 494.16,
   "sma200": 450.79,
   "rsi": 48.9,
   "adx": 21.6,
   "bar": "2026-12-28",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 38.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 425.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": -0.21,
    "mid": 7.42,
    "roc": 16.4,
    "capital": 42500
   },
   "putFails": [
    "ADX 21.6 not above 25",
    "RSI 48.9 too high for a put"
   ],
   "call": {
    "strike": 505.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": 0.28,
    "mid": 8.5,
    "roc": 17.1,
    "capital": 46491
   },
   "callFails": [
    "ADX 21.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 730.69,
   "sma50": 648.78,
   "sma200": 630.13,
   "rsi": 66.2,
   "adx": 25.3,
   "bar": "2026-12-28",
   "peg": 1.58,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 29.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 660.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": -0.21,
    "mid": 14.07,
    "roc": 20.0,
    "capital": 66000
   },
   "putFails": [
    "IV rank 29.4 not above 30",
    "RSI 66.2 too high for a put"
   ],
   "call": {
    "strike": 800.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": 0.3,
    "mid": 17.6,
    "roc": 22.5,
    "capital": 73069
   },
   "callFails": [
    "IV rank 29.4 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 290.43,
   "sma50": 291.45,
   "sma200": 333.83,
   "rsi": 53.9,
   "adx": 14.8,
   "bar": "2026-12-28",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 26.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 275.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.25,
    "mid": 4.55,
    "roc": 18.9,
    "capital": 27500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 14.8 not above 25",
    "IV rank 26.4 not above 30",
    "RSI 53.9 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.28,
    "mid": 4.22,
    "roc": 16.6,
    "capital": 29043
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 14.8 not above 25",
    "IV rank 26.4 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 273.99,
   "sma50": 258.08,
   "sma200": 251.21,
   "rsi": 63.4,
   "adx": 12.3,
   "bar": "2026-12-28",
   "peg": 0.6,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 8.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.24,
    "mid": 3.7,
    "roc": 16.2,
    "capital": 26000
   },
   "putFails": [
    "ADX 12.3 not above 25",
    "IV rank 8.0 not above 30",
    "RSI 63.4 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.28,
    "mid": 3.65,
    "roc": 15.2,
    "capital": 27399
   },
   "callFails": [
    "ADX 12.3 not above 25",
    "IV rank 8.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 384.46,
   "sma50": 383.41,
   "sma200": 378.86,
   "rsi": 50.9,
   "adx": 11.5,
   "bar": "2026-12-28",
   "peg": 38.79,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 0.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 340.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": -0.18,
    "mid": 6.47,
    "roc": 17.8,
    "capital": 34000
   },
   "putFails": [
    "ADX 11.5 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 0.0 not above 30",
    "RSI 50.9 too high for a put"
   ],
   "call": {
    "strike": 435.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": 0.23,
    "mid": 6.17,
    "roc": 15.0,
    "capital": 38446
   },
   "callFails": [
    "ADX 11.5 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 0.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 207.12,
   "sma50": 180.71,
   "sma200": 159.19,
   "rsi": 67.5,
   "adx": 22.5,
   "bar": "2026-12-28",
   "peg": 1.41,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 2.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 185.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.18,
    "mid": 2.96,
    "roc": 18.2,
    "capital": 18500
   },
   "putFails": [
    "ADX 22.5 not above 25",
    "IV rank 2.9 not above 30",
    "RSI 67.5 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.22,
    "mid": 2.9,
    "roc": 16.0,
    "capital": 20712
   },
   "callFails": [
    "ADX 22.5 not above 25",
    "IV rank 2.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 258.63,
   "sma50": 239.26,
   "sma200": 192.95,
   "rsi": 58.1,
   "adx": 12.1,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 220.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": -0.16,
    "mid": 4.62,
    "roc": 19.7,
    "capital": 22000
   },
   "putFails": [
    "ADX 12.1 not above 25",
    "PEG unavailable",
    "RSI 58.1 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.19,
    "mid": 3.9,
    "roc": 17.2,
    "capital": 25863
   },
   "callFails": [
    "ADX 12.1 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.89,
   "sma50": 122.41,
   "sma200": 163.11,
   "rsi": 43.2,
   "adx": 36.3,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 80.0,
    "exp": "2027-02-05",
    "dte": 39,
    "delta": -0.15,
    "mid": 2.15,
    "roc": 25.2,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 43.2 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.18,
    "mid": 1.82,
    "roc": 21.2,
    "capital": 9789
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 63.24,
   "sma50": 98.09,
   "sma200": 123.94,
   "rsi": 38.6,
   "adx": 45.0,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 38.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.15,
    "mid": 1.64,
    "roc": 37.3,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 38.6 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.16,
    "mid": 1.3,
    "roc": 23.4,
    "capital": 6324
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.8,
   "sma50": 6.03,
   "sma200": 10.18,
   "rsi": 43.2,
   "adx": 23.7,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.22,
    "mid": 0.21,
    "roc": 59.9,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 23.7 not above 25",
    "PEG unavailable",
    "RSI 43.2 too high for a put"
   ],
   "call": {
    "strike": 6.5,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.19,
    "mid": 0.13,
    "roc": 30.9,
    "capital": 480
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 23.7 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 73.91,
   "sma50": 78.06,
   "sma200": 90.1,
   "rsi": 50.4,
   "adx": 19.4,
   "bar": "2026-12-28",
   "peg": 0.41,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 15.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 63.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": -0.15,
    "mid": 1.21,
    "roc": 21.8,
    "capital": 6300
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 19.4 not above 25",
    "IV rank 15.5 not above 30",
    "RSI 50.4 too high for a put"
   ],
   "call": {
    "strike": 88.0,
    "exp": "2027-01-29",
    "dte": 32,
    "delta": 0.18,
    "mid": 1.11,
    "roc": 17.1,
    "capital": 7391
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 19.4 not above 25",
    "IV rank 15.5 not above 30"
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
