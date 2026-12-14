window.SCANNER_DATA = {
 "generatedAt": "2026-12-14T13:51:48Z",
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
   "price": 127.53,
   "sma50": 184.84,
   "sma200": 200.23,
   "rsi": 32.6,
   "adx": 44.4,
   "bar": "2026-12-11",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 72.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 110.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.19,
    "mid": 2.98,
    "roc": 30.8,
    "capital": 11000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 150.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.2,
    "mid": 2.31,
    "roc": 20.7,
    "capital": 12753
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 420.28,
   "sma50": 511.69,
   "sma200": 445.81,
   "rsi": 43.2,
   "adx": 19.3,
   "bar": "2026-12-11",
   "peg": 11.87,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 59.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 19.3 not above 25",
    "PEG 11.87 outside 0 to 2.5",
    "RSI 43.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 500.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.23,
    "mid": 10.18,
    "roc": 27.6,
    "capital": 42028
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 19.3 not above 25",
    "PEG 11.87 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 439.91,
   "sma50": 511.04,
   "sma200": 448.63,
   "rsi": 31.8,
   "adx": 27.2,
   "bar": "2026-12-11",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 62.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "ticker": "META",
   "price": 687.34,
   "sma50": 654.5,
   "sma200": 627.43,
   "rsi": 62.5,
   "adx": 16.5,
   "bar": "2026-12-11",
   "peg": 1.47,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 605.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.16,
    "mid": 8.75,
    "roc": 16.5,
    "capital": 60500
   },
   "putFails": [
    "ADX 16.5 not above 25",
    "RSI 62.5 too high for a put"
   ],
   "call": {
    "strike": 760.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.23,
    "mid": 9.9,
    "roc": 16.4,
    "capital": 68734
   },
   "callFails": [
    "ADX 16.5 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 268.85,
   "sma50": 305.07,
   "sma200": 335.03,
   "rsi": 37.1,
   "adx": 17.0,
   "bar": "2026-12-11",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 17.0 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 295.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.24,
    "mid": 3.77,
    "roc": 16.0,
    "capital": 26885
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 252.39,
   "sma50": 256.49,
   "sma200": 248.63,
   "rsi": 46.7,
   "adx": 8.8,
   "bar": "2026-12-11",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "ADX 8.8 not above 25",
    "RSI 46.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.2,
    "mid": 2.4,
    "roc": 10.8,
    "capital": 25239
   },
   "callFails": [
    "ADX 8.8 not above 25",
    "best ROC 10.8% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 349.17,
   "sma50": 382.03,
   "sma200": 379.81,
   "rsi": 38.6,
   "adx": 16.0,
   "bar": "2026-12-11",
   "peg": 34.42,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 310.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.19,
    "mid": 6.25,
    "roc": 23.0,
    "capital": 31000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.0 not above 25",
    "PEG 34.42 outside 0 to 2.5",
    "RSI 38.6 too high for a put"
   ],
   "call": {
    "strike": 405.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.18,
    "mid": 4.85,
    "roc": 15.8,
    "capital": 34917
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.0 not above 25",
    "PEG 34.42 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 179.83,
   "sma50": 181.1,
   "sma200": 156.85,
   "rsi": 53.3,
   "adx": 16.3,
   "bar": "2026-12-11",
   "peg": 1.22,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": -0.17,
    "mid": 3.33,
    "roc": 24.5,
    "capital": 15500
   },
   "putFails": [
    "ADX 16.3 not above 25",
    "RSI 53.3 too high for a put"
   ],
   "call": {
    "strike": 200.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.27,
    "mid": 4.15,
    "roc": 26.3,
    "capital": 17983
   },
   "callFails": [
    "ADX 16.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 231.4,
   "sma50": 242.62,
   "sma200": 185.78,
   "rsi": 47.2,
   "adx": 13.7,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable",
    "RSI 47.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.53,
   "sma50": 139.52,
   "sma200": 168.08,
   "rsi": 37.0,
   "adx": 46.1,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "price": 60.16,
   "sma50": 117.1,
   "sma200": 127.81,
   "rsi": 27.3,
   "adx": 45.4,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "price": 4.64,
   "sma50": 7.07,
   "sma200": 10.38,
   "rsi": 36.5,
   "adx": 28.5,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 67.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "price": 67.13,
   "sma50": 85.49,
   "sma200": 90.43,
   "rsi": 39.2,
   "adx": 27.2,
   "bar": "2026-12-11",
   "peg": 0.36,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 39.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-15",
    "dte": 32,
    "delta": 0.23,
    "mid": 1.7,
    "roc": 28.9,
    "capital": 6713
   },
   "callFails": [
    "below 200-day SMA"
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
