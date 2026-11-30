window.SCANNER_DATA = {
 "generatedAt": "2026-11-30T13:52:47Z",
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
   "price": 150.49,
   "sma50": 202.28,
   "sma200": 202.68,
   "rsi": 38.1,
   "adx": 47.2,
   "bar": "2026-11-27",
   "peg": 0.15,
   "earnings": [],
   "chainSource": "Yahoo",
   "ivr": 84.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 125.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": -0.17,
    "mid": 3.5,
    "roc": 32.9,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "next earnings date unavailable",
    "RSI 38.1 too high for a put"
   ],
   "call": {
    "strike": 180.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.17,
    "mid": 2.17,
    "roc": 17.0,
    "capital": 15049
   },
   "callFails": [
    "below 200-day SMA",
    "next earnings date unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 424.54,
   "sma50": 545.94,
   "sma200": 434.01,
   "rsi": 40.8,
   "adx": 21.4,
   "bar": "2026-11-27",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 77.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 21.4 not above 25",
    "RSI 40.8 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 21.4 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 492.85,
   "sma50": 519.45,
   "sma200": 445.33,
   "rsi": 40.4,
   "adx": 19.2,
   "bar": "2026-11-27",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "ADX 19.2 not above 25",
    "RSI 40.4 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 19.2 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 628.96,
   "sma50": 671.35,
   "sma200": 627.33,
   "rsi": 50.3,
   "adx": 26.6,
   "bar": "2026-11-27",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "RSI 50.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 274.96,
   "sma50": 316.79,
   "sma200": 336.14,
   "rsi": 38.3,
   "adx": 22.1,
   "bar": "2026-11-27",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 62.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 22.1 not above 25",
    "RSI 38.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.26,
    "mid": 4.38,
    "roc": 18.7,
    "capital": 27496
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 22.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 254.12,
   "sma50": 255.17,
   "sma200": 246.03,
   "rsi": 48.6,
   "adx": 9.9,
   "bar": "2026-11-27",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "ADX 9.9 not above 25",
    "RSI 48.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.28,
    "mid": 4.28,
    "roc": 19.8,
    "capital": 25412
   },
   "callFails": [
    "ADX 9.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 400.0,
   "sma50": 377.84,
   "sma200": 381.0,
   "rsi": 56.4,
   "adx": 10.8,
   "bar": "2026-11-27",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": {
    "strike": 350.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": -0.16,
    "mid": 5.35,
    "roc": 18.0,
    "capital": 35000
   },
   "putFails": [
    "ADX 10.8 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "RSI 56.4 too high for a put"
   ],
   "call": {
    "strike": 475.0,
    "exp": "2026-12-31",
    "dte": 31,
    "delta": 0.16,
    "mid": 5.15,
    "roc": 15.2,
    "capital": 40000
   },
   "callFails": [
    "ADX 10.8 not above 25",
    "PEG 4.50 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 172.17,
   "sma50": 182.46,
   "sma200": 154.48,
   "rsi": 51.5,
   "adx": 26.4,
   "bar": "2026-11-27",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "RSI 51.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 217.2,
   "sma50": 244.67,
   "sma200": 178.38,
   "rsi": 43.1,
   "adx": 20.0,
   "bar": "2026-11-27",
   "peg": 5.92,
   "earnings": [],
   "chainSource": "Yahoo",
   "ivr": 50.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "ADX 20.0 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "next earnings date unavailable",
    "RSI 43.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 20.0 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "next earnings date unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 107.04,
   "sma50": 158.19,
   "sma200": 171.32,
   "rsi": 32.0,
   "adx": 46.6,
   "bar": "2026-11-27",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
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
   "price": 81.62,
   "sma50": 134.88,
   "sma200": 130.71,
   "rsi": 28.7,
   "adx": 37.3,
   "bar": "2026-11-27",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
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
   "price": 5.59,
   "sma50": 8.5,
   "sma200": 10.51,
   "rsi": 37.1,
   "adx": 33.1,
   "bar": "2026-11-27",
   "peg": null,
   "earnings": [],
   "chainSource": "Yahoo",
   "ivr": 58.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "next earnings date unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "next earnings date unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 67.92,
   "sma50": 95.02,
   "sma200": 90.64,
   "rsi": 34.3,
   "adx": 35.1,
   "bar": "2026-11-27",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-27",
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
