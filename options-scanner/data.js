window.SCANNER_DATA = {
 "generatedAt": "2026-12-19T00:30:51Z",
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
   "price": 141.22,
   "sma50": 174.14,
   "sma200": 198.93,
   "rsi": 46.1,
   "adx": 41.3,
   "bar": "2026-12-18",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 120.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": -0.16,
    "mid": 2.5,
    "roc": 18.1,
    "capital": 12000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.1 too high for a put"
   ],
   "call": {
    "strike": 165.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.19,
    "mid": 2.08,
    "roc": 15.4,
    "capital": 14122
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 512.84,
   "sma50": 494.03,
   "sma200": 452.35,
   "rsi": 57.6,
   "adx": 17.5,
   "bar": "2026-12-18",
   "peg": 12.84,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 43.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 430.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.15,
    "mid": 9.05,
    "roc": 21.9,
    "capital": 43000
   },
   "putFails": [
    "ADX 17.5 not above 25",
    "PEG 12.84 outside 0 to 2.5",
    "RSI 57.6 too high for a put"
   ],
   "call": {
    "strike": 615.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.17,
    "mid": 7.4,
    "roc": 15.0,
    "capital": 51284
   },
   "callFails": [
    "ADX 17.5 not above 25",
    "PEG 12.84 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 452.15,
   "sma50": 501.83,
   "sma200": 449.39,
   "rsi": 43.2,
   "adx": 29.5,
   "bar": "2026-12-18",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 425.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.25,
    "mid": 7.28,
    "roc": 17.9,
    "capital": 42500
   },
   "putFails": [
    "RSI 43.2 too high for a put"
   ],
   "call": {
    "strike": 480.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.3,
    "mid": 6.7,
    "roc": 15.5,
    "capital": 45215
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 712.46,
   "sma50": 649.7,
   "sma200": 628.06,
   "rsi": 64.8,
   "adx": 18.6,
   "bar": "2026-12-18",
   "peg": 1.45,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 650.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.19,
    "mid": 9.45,
    "roc": 15.2,
    "capital": 65000
   },
   "putFails": [
    "ADX 18.6 not above 25",
    "RSI 64.8 too high for a put"
   ],
   "call": {
    "strike": 770.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.27,
    "mid": 10.97,
    "roc": 16.1,
    "capital": 71246
   },
   "callFails": [
    "ADX 18.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 282.49,
   "sma50": 297.49,
   "sma200": 334.19,
   "rsi": 49.4,
   "adx": 17.2,
   "bar": "2026-12-18",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 52.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 265.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.24,
    "mid": 4.33,
    "roc": 17.0,
    "capital": 26500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25",
    "RSI 49.4 too high for a put"
   ],
   "call": {
    "strike": 305.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.28,
    "mid": 4.83,
    "roc": 14.8,
    "capital": 28249
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25",
    "best ROC 14.8% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 264.38,
   "sma50": 256.59,
   "sma200": 249.71,
   "rsi": 57.1,
   "adx": 8.8,
   "bar": "2026-12-18",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 250.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.25,
    "mid": 4.08,
    "roc": 17.0,
    "capital": 25000
   },
   "putFails": [
    "ADX 8.8 not above 25",
    "RSI 57.1 too high for a put"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.3,
    "mid": 3.9,
    "roc": 15.4,
    "capital": 26438
   },
   "callFails": [
    "ADX 8.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 393.33,
   "sma50": 381.61,
   "sma200": 379.07,
   "rsi": 55.3,
   "adx": 13.7,
   "bar": "2026-12-18",
   "peg": 35.84,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 355.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.19,
    "mid": 5.9,
    "roc": 17.3,
    "capital": 35500
   },
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG 35.84 outside 0 to 2.5",
    "IV rank 27.9 not above 30",
    "RSI 55.3 too high for a put"
   ],
   "call": {
    "strike": 430.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.26,
    "mid": 6.38,
    "roc": 16.9,
    "capital": 39333
   },
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG 35.84 outside 0 to 2.5",
    "IV rank 27.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 204.26,
   "sma50": 180.56,
   "sma200": 157.86,
   "rsi": 67.6,
   "adx": 16.5,
   "bar": "2026-12-18",
   "peg": 1.24,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 175.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": -0.16,
    "mid": 3.27,
    "roc": 16.2,
    "capital": 17500
   },
   "putFails": [
    "ADX 16.5 not above 25",
    "IV rank 28.0 not above 30",
    "RSI 67.6 too high for a put"
   ],
   "call": {
    "strike": 225.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.27,
    "mid": 3.77,
    "roc": 19.3,
    "capital": 20426
   },
   "callFails": [
    "ADX 16.5 not above 25",
    "IV rank 28.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 255.14,
   "sma50": 239.43,
   "sma200": 189.26,
   "rsi": 57.2,
   "adx": 13.2,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 230.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.25,
    "mid": 7.85,
    "roc": 35.6,
    "capital": 23000
   },
   "putFails": [
    "ADX 13.2 not above 25",
    "PEG unavailable",
    "RSI 57.2 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.23,
    "mid": 5.88,
    "roc": 20.0,
    "capital": 25514
   },
   "callFails": [
    "ADX 13.2 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 93.67,
   "sma50": 130.54,
   "sma200": 165.58,
   "rsi": 38.4,
   "adx": 44.1,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 75.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": -0.17,
    "mid": 2.8,
    "roc": 32.5,
    "capital": 7500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 38.4 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.17,
    "mid": 1.67,
    "roc": 18.6,
    "capital": 9367
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 59.15,
   "sma50": 106.97,
   "sma200": 125.82,
   "rsi": 31.3,
   "adx": 48.0,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 45.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.16,
    "mid": 1.95,
    "roc": 45.2,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.17,
    "mid": 1.39,
    "roc": 20.4,
    "capital": 5915
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 5.04,
   "sma50": 6.45,
   "sma200": 10.27,
   "rsi": 43.9,
   "adx": 27.7,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 65.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 43.9 too high for a put",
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
   "price": 73.14,
   "sma50": 81.2,
   "sma200": 90.16,
   "rsi": 50.3,
   "adx": 23.5,
   "bar": "2026-12-18",
   "peg": 0.34,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 39.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 62.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.17,
    "mid": 1.43,
    "roc": 24.0,
    "capital": 6200
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 23.5 not above 25",
    "RSI 50.3 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.16,
    "mid": 1.05,
    "roc": 15.0,
    "capital": 7314
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 23.5 not above 25"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "MSFT",
   "strategy": "Covered Call",
   "strike": 480.0,
   "exp": "2027-01-22",
   "dte": 35,
   "delta": 0.3,
   "mid": 6.7,
   "roc": 15.5,
   "capital": 45215,
   "ivr": 60.1,
   "rsi": 43.2,
   "adx": 29.5,
   "price": 452.15,
   "sma50": 501.83,
   "sma200": 449.39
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
