window.SCANNER_DATA = {
 "generatedAt": "2026-12-01T02:07:51Z",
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
   "price": 152.55,
   "sma50": 200.88,
   "sma200": 202.5,
   "rsi": 39.3,
   "adx": 46.5,
   "bar": "2026-11-30",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 84.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 130.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": -0.17,
    "mid": 2.82,
    "roc": 25.5,
    "capital": 13000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.3 too high for a put"
   ],
   "call": {
    "strike": 180.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.18,
    "mid": 2.15,
    "roc": 16.6,
    "capital": 15255
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 427.78,
   "sma50": 543.3,
   "sma200": 435.12,
   "rsi": 41.3,
   "adx": 21.7,
   "bar": "2026-11-30",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 77.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 345.0,
    "exp": "2027-01-08",
    "dte": 39,
    "delta": -0.15,
    "mid": 9.32,
    "roc": 25.3,
    "capital": 34500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25",
    "RSI 41.3 too high for a put"
   ],
   "call": {
    "strike": 535.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.15,
    "mid": 6.05,
    "roc": 16.7,
    "capital": 42778
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 487.2,
   "sma50": 519.32,
   "sma200": 445.75,
   "rsi": 38.3,
   "adx": 19.4,
   "bar": "2026-11-30",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 450.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": -0.2,
    "mid": 6.2,
    "roc": 16.2,
    "capital": 45000
   },
   "putFails": [
    "ADX 19.4 not above 25",
    "RSI 38.3 too high for a put"
   ],
   "call": {
    "strike": 520.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.27,
    "mid": 6.2,
    "roc": 15.0,
    "capital": 48720
   },
   "callFails": [
    "ADX 19.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 50.3,
   "adx": 25.8,
   "bar": "2026-11-30",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "ivr": 61.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "option chain unavailable",
    "RSI 50.3 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 295.16,
   "sma50": 315.71,
   "sma200": 336.07,
   "rsi": 51.1,
   "adx": 20.8,
   "bar": "2026-11-30",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 62.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 270.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": -0.21,
    "mid": 4.25,
    "roc": 18.5,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 20.8 not above 25",
    "RSI 51.1 too high for a put"
   ],
   "call": {
    "strike": 320.0,
    "exp": "2027-01-08",
    "dte": 39,
    "delta": 0.28,
    "mid": 4.8,
    "roc": 15.2,
    "capital": 29516
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 20.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 258.74,
   "sma50": 255.27,
   "sma200": 246.33,
   "rsi": 51.5,
   "adx": 9.3,
   "bar": "2026-11-30",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 240.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": -0.22,
    "mid": 3.9,
    "roc": 19.1,
    "capital": 24000
   },
   "putFails": [
    "ADX 9.3 not above 25",
    "RSI 51.5 too high for a put"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.24,
    "mid": 3.1,
    "roc": 14.1,
    "capital": 25874
   },
   "callFails": [
    "ADX 9.3 not above 25",
    "best ROC 14.1% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 413.73,
   "sma50": 378.83,
   "sma200": 380.99,
   "rsi": 60.0,
   "adx": 10.5,
   "bar": "2026-11-30",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 365.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": -0.17,
    "mid": 6.05,
    "roc": 19.5,
    "capital": 36500
   },
   "putFails": [
    "ADX 10.5 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "RSI 60.0 too high for a put"
   ],
   "call": {
    "strike": 465.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.21,
    "mid": 5.38,
    "roc": 15.3,
    "capital": 41373
   },
   "callFails": [
    "ADX 10.5 not above 25",
    "PEG 4.50 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 51.5,
   "adx": 25.0,
   "bar": "2026-11-30",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "ivr": 45.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "ADX 25.0 not above 25",
    "option chain unavailable",
    "RSI 51.5 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "ADX 25.0 not above 25",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 43.1,
   "adx": 19.0,
   "bar": "2026-11-30",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "ivr": 50.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "ADX 19.0 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "option chain unavailable",
    "RSI 43.1 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "ADX 19.0 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 32.0,
   "adx": 47.4,
   "bar": "2026-11-30",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "ivr": 61.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "option chain unavailable"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 79.55,
   "sma50": 133.39,
   "sma200": 130.5,
   "rsi": 27.8,
   "adx": 38.5,
   "bar": "2026-11-30",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-08",
    "dte": 39,
    "delta": -0.16,
    "mid": 2.64,
    "roc": 41.2,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 105.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.18,
    "mid": 1.77,
    "roc": 26.3,
    "capital": 7955
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 37.1,
   "adx": 32.7,
   "bar": "2026-11-30",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "ivr": 58.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "PEG unavailable",
    "option chain unavailable"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "PEG unavailable",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 34.3,
   "adx": 35.1,
   "bar": "2026-11-30",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "ivr": 51.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "option chain unavailable"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "option chain unavailable"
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
