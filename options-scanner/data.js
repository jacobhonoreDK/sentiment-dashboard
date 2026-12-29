window.SCANNER_DATA = {
 "generatedAt": "2026-12-29T18:50:40Z",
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
   "price": 139.68,
   "sma50": 164.21,
   "sma200": 197.66,
   "rsi": 45.9,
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
    "mid": 2.48,
    "roc": 23.3,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 45.9 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.19,
    "mid": 1.83,
    "roc": 15.4,
    "capital": 13968
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 476.3,
   "sma50": 482.83,
   "sma200": 460.92,
   "rsi": 51.0,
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
    "mid": 7.9,
    "roc": 23.0,
    "capital": 40500
   },
   "putFails": [
    "ADX 14.2 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "RSI 51.0 too high for a put"
   ],
   "call": {
    "strike": 570.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.16,
    "mid": 6.5,
    "roc": 16.1,
    "capital": 47630
   },
   "callFails": [
    "ADX 14.2 not above 25",
    "PEG 13.59 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 460.29,
   "sma50": 492.77,
   "sma200": 451.1,
   "rsi": 46.8,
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
    "delta": -0.21,
    "mid": 7.45,
    "roc": 17.0,
    "capital": 42000
   },
   "putFails": [
    "ADX 20.3 not above 25",
    "RSI 46.8 too high for a put"
   ],
   "call": {
    "strike": 500.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.27,
    "mid": 8.03,
    "roc": 16.7,
    "capital": 46029
   },
   "callFails": [
    "ADX 20.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 721.7,
   "sma50": 648.99,
   "sma200": 630.66,
   "rsi": 62.8,
   "adx": 25.9,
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
    "delta": -0.23,
    "mid": 15.48,
    "roc": 22.5,
    "capital": 66000
   },
   "putFails": [
    "RSI 62.8 too high for a put"
   ],
   "call": {
    "strike": 800.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.27,
    "mid": 14.45,
    "roc": 19.2,
    "capital": 72170
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "GOOGL",
   "price": 285.18,
   "sma50": 290.33,
   "sma200": 333.75,
   "rsi": 49.7,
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
    "mid": 4.4,
    "roc": 19.2,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 13.9 not above 25",
    "RSI 49.7 too high for a put"
   ],
   "call": {
    "strike": 305.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.27,
    "mid": 4.0,
    "roc": 16.5,
    "capital": 28518
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 13.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 272.77,
   "sma50": 258.54,
   "sma200": 251.54,
   "rsi": 61.8,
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
    "delta": -0.26,
    "mid": 4.1,
    "roc": 18.6,
    "capital": 26000
   },
   "putFails": [
    "ADX 12.9 not above 25",
    "IV rank 16.8 not above 30",
    "RSI 61.8 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.25,
    "mid": 3.01,
    "roc": 13.0,
    "capital": 27277
   },
   "callFails": [
    "ADX 12.9 not above 25",
    "IV rank 16.8 not above 30",
    "best ROC 13.0% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 383.95,
   "sma50": 384.02,
   "sma200": 378.84,
   "rsi": 50.6,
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
    "delta": -0.18,
    "mid": 6.5,
    "roc": 18.4,
    "capital": 34000
   },
   "putFails": [
    "ADX 10.8 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 28.1 not above 30",
    "RSI 50.6 too high for a put"
   ],
   "call": {
    "strike": 435.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.22,
    "mid": 6.15,
    "roc": 15.4,
    "capital": 38395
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
   "price": 207.96,
   "sma50": 181.14,
   "sma200": 159.47,
   "rsi": 67.8,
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
    "mid": 2.73,
    "roc": 17.4,
    "capital": 18500
   },
   "putFails": [
    "ADX 23.2 not above 25",
    "IV rank 11.8 not above 30",
    "RSI 67.8 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.23,
    "mid": 2.98,
    "roc": 16.9,
    "capital": 20796
   },
   "callFails": [
    "ADX 23.2 not above 25",
    "IV rank 11.8 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 263.42,
   "sma50": 240.0,
   "sma200": 193.72,
   "rsi": 60.4,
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
    "delta": -0.15,
    "mid": 4.35,
    "roc": 18.6,
    "capital": 22500
   },
   "putFails": [
    "ADX 12.3 not above 25",
    "PEG unavailable",
    "RSI 60.4 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.17,
    "mid": 3.4,
    "roc": 15.2,
    "capital": 26342
   },
   "callFails": [
    "ADX 12.3 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 95.58,
   "sma50": 120.86,
   "sma200": 162.62,
   "rsi": 41.4,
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
    "mid": 1.96,
    "roc": 28.8,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 41.4 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.15,
    "mid": 1.44,
    "roc": 17.7,
    "capital": 9558
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 62.03,
   "sma50": 96.6,
   "sma200": 123.55,
   "rsi": 37.6,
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
    "mid": 1.75,
    "roc": 41.1,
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
    "delta": 0.19,
    "mid": 1.46,
    "roc": 27.7,
    "capital": 6203
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.77,
   "sma50": 5.98,
   "sma200": 10.16,
   "rsi": 42.9,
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
    "delta": -0.22,
    "mid": 0.2,
    "roc": 58.9,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 22.4 not above 25",
    "PEG unavailable",
    "RSI 42.9 too high for a put"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-02-05",
    "dte": 38,
    "delta": 0.17,
    "mid": 0.12,
    "roc": 25.2,
    "capital": 477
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
   "price": 71.96,
   "sma50": 77.52,
   "sma200": 90.09,
   "rsi": 47.3,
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
    "delta": -0.16,
    "mid": 1.17,
    "roc": 22.2,
    "capital": 6200
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.3 not above 25",
    "IV rank 19.9 not above 30",
    "RSI 47.3 too high for a put"
   ],
   "call": {
    "strike": 86.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.17,
    "mid": 1.04,
    "roc": 17.0,
    "capital": 7196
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
   "mid": 14.45,
   "roc": 19.2,
   "capital": 72170,
   "ivr": 54.8,
   "rsi": 62.8,
   "adx": 25.9,
   "price": 721.7,
   "sma50": 648.99,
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
