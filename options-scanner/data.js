window.SCANNER_DATA = {
 "generatedAt": "2026-12-16T13:51:59Z",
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
   "price": 119.22,
   "sma50": 180.24,
   "sma200": 199.65,
   "rsi": 29.4,
   "adx": 44.8,
   "bar": "2026-12-15",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 76.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 100.0,
    "exp": "2027-01-22",
    "dte": 37,
    "delta": -0.16,
    "mid": 2.39,
    "roc": 23.6,
    "capital": 10000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 145.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.17,
    "mid": 1.79,
    "roc": 18.3,
    "capital": 11922
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 415.79,
   "sma50": 502.86,
   "sma200": 447.94,
   "rsi": 43.0,
   "adx": 18.7,
   "bar": "2026-12-15",
   "peg": 11.54,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 360.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.18,
    "mid": 8.2,
    "roc": 27.7,
    "capital": 36000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.7 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "RSI 43.0 too high for a put"
   ],
   "call": {
    "strike": 530.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.18,
    "mid": 8.77,
    "roc": 25.7,
    "capital": 41579
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.7 not above 25",
    "PEG 11.54 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 422.28,
   "sma50": 507.19,
   "sma200": 448.92,
   "rsi": 27.8,
   "adx": 29.6,
   "bar": "2026-12-15",
   "peg": 1.36,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 67.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 400.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.29,
    "mid": 8.32,
    "roc": 25.3,
    "capital": 40000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 657.72,
   "sma50": 651.44,
   "sma200": 627.51,
   "rsi": 54.1,
   "adx": 16.2,
   "bar": "2026-12-15",
   "peg": 1.41,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 590.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.16,
    "mid": 7.45,
    "roc": 15.4,
    "capital": 59000
   },
   "putFails": [
    "ADX 16.2 not above 25",
    "RSI 54.1 too high for a put"
   ],
   "call": {
    "strike": 745.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.2,
    "mid": 8.1,
    "roc": 15.0,
    "capital": 65772
   },
   "callFails": [
    "ADX 16.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 262.57,
   "sma50": 301.85,
   "sma200": 334.59,
   "rsi": 34.1,
   "adx": 18.0,
   "bar": "2026-12-15",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 69.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 240.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.2,
    "mid": 3.95,
    "roc": 20.0,
    "capital": 24000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.0 not above 25"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.23,
    "mid": 3.45,
    "roc": 16.0,
    "capital": 26257
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 250.87,
   "sma50": 256.52,
   "sma200": 249.06,
   "rsi": 45.5,
   "adx": 8.8,
   "bar": "2026-12-15",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.25,
    "mid": 4.33,
    "roc": 22.4,
    "capital": 23500
   },
   "putFails": [
    "ADX 8.8 not above 25",
    "RSI 45.5 too high for a put"
   ],
   "call": {
    "strike": 270.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.28,
    "mid": 3.95,
    "roc": 19.2,
    "capital": 25087
   },
   "callFails": [
    "ADX 8.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 366.18,
   "sma50": 381.62,
   "sma200": 379.43,
   "rsi": 45.4,
   "adx": 15.4,
   "bar": "2026-12-15",
   "peg": 35.74,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 43.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 320.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.15,
    "mid": 4.47,
    "roc": 17.0,
    "capital": 32000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.4 not above 25",
    "PEG 35.74 outside 0 to 2.5",
    "RSI 45.4 too high for a put"
   ],
   "call": {
    "strike": 420.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.19,
    "mid": 4.58,
    "roc": 15.2,
    "capital": 36618
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.4 not above 25",
    "PEG 35.74 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 177.96,
   "sma50": 180.62,
   "sma200": 157.21,
   "rsi": 51.8,
   "adx": 14.6,
   "bar": "2026-12-15",
   "peg": 1.19,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": -0.17,
    "mid": 2.96,
    "roc": 23.2,
    "capital": 15500
   },
   "putFails": [
    "ADX 14.6 not above 25",
    "RSI 51.8 too high for a put"
   ],
   "call": {
    "strike": 200.0,
    "exp": "2027-01-15",
    "dte": 30,
    "delta": 0.24,
    "mid": 3.48,
    "roc": 23.8,
    "capital": 17796
   },
   "callFails": [
    "ADX 14.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 231.75,
   "sma50": 240.95,
   "sma200": 187.13,
   "rsi": 47.6,
   "adx": 13.8,
   "bar": "2026-12-15",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
   "put": null,
   "putFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable",
    "RSI 47.6 too high for a put",
    "no liquid contract in the delta and DTE window"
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
   "price": 90.3,
   "sma50": 135.8,
   "sma200": 167.2,
   "rsi": 33.3,
   "adx": 45.3,
   "bar": "2026-12-15",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 70.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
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
   "ticker": "MSTR",
   "price": 56.76,
   "sma50": 112.92,
   "sma200": 127.06,
   "rsi": 25.8,
   "adx": 46.7,
   "bar": "2026-12-15",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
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
   "price": 4.31,
   "sma50": 6.8,
   "sma200": 10.34,
   "rsi": 34.3,
   "adx": 28.9,
   "bar": "2026-12-15",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 79.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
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
   "ticker": "HOOD",
   "price": 63.93,
   "sma50": 83.57,
   "sma200": 90.31,
   "rsi": 35.8,
   "adx": 26.8,
   "bar": "2026-12-15",
   "peg": 0.36,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-15",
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
