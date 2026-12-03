window.SCANNER_DATA = {
 "generatedAt": "2026-12-03T13:52:08Z",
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
   "price": 151.72,
   "sma50": 197.93,
   "sma200": 202.21,
   "rsi": 39.7,
   "adx": 44.3,
   "bar": "2026-12-02",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 130.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.18,
    "mid": 3.4,
    "roc": 26.5,
    "capital": 13000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.7 too high for a put"
   ],
   "call": {
    "strike": 175.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.2,
    "mid": 2.37,
    "roc": 15.8,
    "capital": 15172
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 457.75,
   "sma50": 536.94,
   "sma200": 437.68,
   "rsi": 46.0,
   "adx": 20.6,
   "bar": "2026-12-02",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 370.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": -0.16,
    "mid": 10.82,
    "roc": 24.8,
    "capital": 37000
   },
   "putFails": [
    "ADX 20.6 not above 25",
    "RSI 46.0 too high for a put"
   ],
   "call": {
    "strike": 580.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.18,
    "mid": 8.65,
    "roc": 16.0,
    "capital": 45775
   },
   "callFails": [
    "ADX 20.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 476.54,
   "sma50": 518.37,
   "sma200": 446.52,
   "rsi": 34.9,
   "adx": 21.3,
   "bar": "2026-12-02",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 445.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": -0.27,
    "mid": 10.9,
    "roc": 20.8,
    "capital": 44500
   },
   "putFails": [
    "ADX 21.3 not above 25"
   ],
   "call": {
    "strike": 515.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.24,
    "mid": 5.58,
    "roc": 9.9,
    "capital": 47654
   },
   "callFails": [
    "ADX 21.3 not above 25",
    "best ROC 9.9% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 646.3,
   "sma50": 667.03,
   "sma200": 627.33,
   "rsi": 54.3,
   "adx": 23.4,
   "bar": "2026-12-02",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 570.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": -0.18,
    "mid": 10.95,
    "roc": 16.3,
    "capital": 57000
   },
   "putFails": [
    "ADX 23.4 not above 25",
    "RSI 54.3 too high for a put"
   ],
   "call": {
    "strike": 700.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.29,
    "mid": 11.75,
    "roc": 15.4,
    "capital": 64630
   },
   "callFails": [
    "ADX 23.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 291.63,
   "sma50": 313.42,
   "sma200": 335.99,
   "rsi": 49.0,
   "adx": 18.9,
   "bar": "2026-12-02",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "RSI 49.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 320.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.23,
    "mid": 3.7,
    "roc": 10.8,
    "capital": 29163
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "best ROC 10.8% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 262.47,
   "sma50": 255.51,
   "sma200": 246.95,
   "rsi": 53.7,
   "adx": 8.4,
   "bar": "2026-12-02",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 240.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": -0.23,
    "mid": 5.25,
    "roc": 18.6,
    "capital": 24000
   },
   "putFails": [
    "ADX 8.4 not above 25",
    "RSI 53.7 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.25,
    "mid": 3.33,
    "roc": 10.8,
    "capital": 26247
   },
   "callFails": [
    "ADX 8.4 not above 25",
    "best ROC 10.8% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 424.59,
   "sma50": 380.73,
   "sma200": 381.09,
   "rsi": 62.7,
   "adx": 10.8,
   "bar": "2026-12-02",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 365.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": -0.16,
    "mid": 6.88,
    "roc": 16.0,
    "capital": 36500
   },
   "putFails": [
    "ADX 10.8 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 25.3 not above 30",
    "RSI 62.7 too high for a put"
   ],
   "call": {
    "strike": 470.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.25,
    "mid": 6.88,
    "roc": 16.4,
    "capital": 42459
   },
   "callFails": [
    "ADX 10.8 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 25.3 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 183.84,
   "sma50": 182.2,
   "sma200": 155.18,
   "rsi": 58.6,
   "adx": 22.5,
   "bar": "2026-12-02",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": -0.15,
    "mid": 3.21,
    "roc": 17.6,
    "capital": 15500
   },
   "putFails": [
    "ADX 22.5 not above 25",
    "IV rank 27.0 not above 30",
    "RSI 58.6 too high for a put"
   ],
   "call": {
    "strike": 210.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.23,
    "mid": 3.31,
    "roc": 15.3,
    "capital": 18384
   },
   "callFails": [
    "ADX 22.5 not above 25",
    "IV rank 27.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 239.25,
   "sma50": 244.08,
   "sma200": 180.35,
   "rsi": 53.9,
   "adx": 17.4,
   "bar": "2026-12-02",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 53.9 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 108.1,
   "sma50": 152.69,
   "sma200": 170.57,
   "rsi": 35.4,
   "adx": 47.3,
   "bar": "2026-12-02",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 83.97,
   "sma50": 130.06,
   "sma200": 130.03,
   "rsi": 33.1,
   "adx": 39.2,
   "bar": "2026-12-02",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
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
   "price": 6.39,
   "sma50": 8.07,
   "sma200": 10.49,
   "rsi": 46.8,
   "adx": 30.1,
   "bar": "2026-12-02",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 34.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 46.8 too high for a put",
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
   "ticker": "HOOD",
   "price": 75.42,
   "sma50": 92.04,
   "sma200": 90.62,
   "rsi": 46.1,
   "adx": 32.2,
   "bar": "2026-12-02",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 46.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "no liquid contract in the delta and DTE window"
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
