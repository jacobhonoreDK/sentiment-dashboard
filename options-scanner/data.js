window.SCANNER_DATA = {
 "generatedAt": "2026-12-17T13:52:01Z",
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
   "price": 123.28,
   "sma50": 177.92,
   "sma200": 199.37,
   "rsi": 33.0,
   "adx": 45.0,
   "bar": "2026-12-16",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 77.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 105.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.15,
    "mid": 2.03,
    "roc": 19.6,
    "capital": 10500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.17,
    "mid": 2.11,
    "roc": 17.4,
    "capital": 12328
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 454.45,
   "sma50": 498.96,
   "sma200": 449.25,
   "rsi": 49.6,
   "adx": 17.3,
   "bar": "2026-12-16",
   "peg": 11.54,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 410.0,
    "exp": "2027-01-29",
    "dte": 43,
    "delta": -0.27,
    "mid": 19.9,
    "roc": 41.2,
    "capital": 41000
   },
   "putFails": [
    "ADX 17.3 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "RSI 49.6 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 17.3 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 422.29,
   "sma50": 505.05,
   "sma200": 449.02,
   "rsi": 27.8,
   "adx": 30.8,
   "bar": "2026-12-16",
   "peg": 1.36,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 67.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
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
   "price": 677.91,
   "sma50": 650.22,
   "sma200": 627.62,
   "rsi": 58.5,
   "adx": 16.2,
   "bar": "2026-12-16",
   "peg": 1.41,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 615.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.21,
    "mid": 10.97,
    "roc": 18.1,
    "capital": 61500
   },
   "putFails": [
    "ADX 16.2 not above 25",
    "RSI 58.5 too high for a put"
   ],
   "call": {
    "strike": 770.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.22,
    "mid": 10.1,
    "roc": 15.1,
    "capital": 67791
   },
   "callFails": [
    "ADX 16.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 266.0,
   "sma50": 300.22,
   "sma200": 334.4,
   "rsi": 37.1,
   "adx": 18.9,
   "bar": "2026-12-16",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 72.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 250.29,
   "sma50": 256.4,
   "sma200": 249.27,
   "rsi": 45.1,
   "adx": 9.2,
   "bar": "2026-12-16",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": null,
   "putFails": [
    "ADX 9.2 not above 25",
    "RSI 45.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 9.2 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 363.56,
   "sma50": 381.28,
   "sma200": 379.28,
   "rsi": 44.5,
   "adx": 15.2,
   "bar": "2026-12-16",
   "peg": 35.74,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": {
    "strike": 320.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": -0.17,
    "mid": 5.22,
    "roc": 16.6,
    "capital": 32000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.2 not above 25",
    "PEG 35.74 outside 0 to 2.5",
    "RSI 44.5 too high for a put"
   ],
   "call": {
    "strike": 420.0,
    "exp": "2027-01-22",
    "dte": 36,
    "delta": 0.21,
    "mid": 6.18,
    "roc": 17.2,
    "capital": 36356
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.2 not above 25",
    "PEG 35.74 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 182.96,
   "sma50": 180.43,
   "sma200": 157.39,
   "rsi": 55.6,
   "adx": 14.1,
   "bar": "2026-12-16",
   "peg": 1.19,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": null,
   "putFails": [
    "ADX 14.1 not above 25",
    "RSI 55.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 14.1 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 235.13,
   "sma50": 240.07,
   "sma200": 187.82,
   "rsi": 49.1,
   "adx": 13.8,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
   "put": null,
   "putFails": [
    "ADX 13.8 not above 25",
    "PEG unavailable",
    "RSI 49.1 too high for a put",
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
   "price": 86.57,
   "sma50": 133.82,
   "sma200": 166.72,
   "rsi": 31.5,
   "adx": 45.4,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 76.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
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
   "price": 53.63,
   "sma50": 110.7,
   "sma200": 126.66,
   "rsi": 24.5,
   "adx": 47.6,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 69.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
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
   "price": 4.35,
   "sma50": 6.66,
   "sma200": 10.31,
   "rsi": 34.8,
   "adx": 29.2,
   "bar": "2026-12-16",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 80.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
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
   "price": 64.6,
   "sma50": 82.62,
   "sma200": 90.25,
   "rsi": 37.0,
   "adx": 27.0,
   "bar": "2026-12-16",
   "peg": 0.36,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-16",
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
