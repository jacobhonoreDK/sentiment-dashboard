window.SCANNER_DATA = {
 "generatedAt": "2026-12-21T18:59:10Z",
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
   "price": 141.49,
   "sma50": 172.38,
   "sma200": 198.75,
   "rsi": 46.3,
   "adx": 39.0,
   "bar": "2026-12-21",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.17,
    "mid": 2.12,
    "roc": 19.3,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.3 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.22,
    "mid": 2.25,
    "roc": 18.1,
    "capital": 14149
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 499.15,
   "sma50": 491.85,
   "sma200": 453.88,
   "rsi": 55.3,
   "adx": 17.6,
   "bar": "2026-12-21",
   "peg": 14.32,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 425.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.15,
    "mid": 8.1,
    "roc": 21.7,
    "capital": 42500
   },
   "putFails": [
    "ADX 17.6 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "RSI 55.3 too high for a put"
   ],
   "call": {
    "strike": 590.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.17,
    "mid": 7.03,
    "roc": 16.1,
    "capital": 49915
   },
   "callFails": [
    "ADX 17.6 not above 25",
    "PEG 14.32 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 459.61,
   "sma50": 500.32,
   "sma200": 449.65,
   "rsi": 46.4,
   "adx": 27.7,
   "bar": "2026-12-21",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 435.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.24,
    "mid": 6.47,
    "roc": 17.0,
    "capital": 43500
   },
   "putFails": [
    "RSI 46.4 too high for a put"
   ],
   "call": {
    "strike": 485.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.29,
    "mid": 6.58,
    "roc": 16.3,
    "capital": 45961
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 723.84,
   "sma50": 649.8,
   "sma200": 628.46,
   "rsi": 66.7,
   "adx": 20.3,
   "bar": "2026-12-21",
   "peg": 1.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 665.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.19,
    "mid": 8.9,
    "roc": 15.3,
    "capital": 66500
   },
   "putFails": [
    "ADX 20.3 not above 25",
    "RSI 66.7 too high for a put"
   ],
   "call": {
    "strike": 785.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.24,
    "mid": 9.65,
    "roc": 15.2,
    "capital": 72384
   },
   "callFails": [
    "ADX 20.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 289.8,
   "sma50": 296.25,
   "sma200": 334.15,
   "rsi": 54.0,
   "adx": 16.7,
   "bar": "2026-12-21",
   "peg": 0.49,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.2,
    "mid": 3.6,
    "roc": 15.2,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.7 not above 25",
    "RSI 54.0 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.27,
    "mid": 4.03,
    "roc": 15.8,
    "capital": 28980
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.7 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 268.42,
   "sma50": 256.71,
   "sma200": 249.98,
   "rsi": 59.9,
   "adx": 9.2,
   "bar": "2026-12-21",
   "peg": 0.57,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 23.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 255.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.25,
    "mid": 4.05,
    "roc": 18.1,
    "capital": 25500
   },
   "putFails": [
    "ADX 9.2 not above 25",
    "IV rank 23.8 not above 30",
    "RSI 59.9 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": 0.3,
    "mid": 4.22,
    "roc": 14.7,
    "capital": 26842
   },
   "callFails": [
    "ADX 9.2 not above 25",
    "IV rank 23.8 not above 30",
    "best ROC 14.7% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 393.7,
   "sma50": 381.83,
   "sma200": 379.06,
   "rsi": 55.4,
   "adx": 13.6,
   "bar": "2026-12-21",
   "peg": 37.07,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 10.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 355.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.17,
    "mid": 5.08,
    "roc": 16.3,
    "capital": 35500
   },
   "putFails": [
    "ADX 13.6 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 10.9 not above 30",
    "RSI 55.4 too high for a put"
   ],
   "call": {
    "strike": 430.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.24,
    "mid": 5.85,
    "roc": 16.9,
    "capital": 39370
   },
   "callFails": [
    "ADX 13.6 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 10.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 208.6,
   "sma50": 180.55,
   "sma200": 158.11,
   "rsi": 69.5,
   "adx": 18.2,
   "bar": "2026-12-21",
   "peg": 1.32,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 17.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 185.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.16,
    "mid": 2.82,
    "roc": 17.4,
    "capital": 18500
   },
   "putFails": [
    "ADX 18.2 not above 25",
    "IV rank 17.9 not above 30",
    "RSI 69.5 too high for a put"
   ],
   "call": {
    "strike": 235.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": 0.23,
    "mid": 3.38,
    "roc": 15.1,
    "capital": 20860
   },
   "callFails": [
    "ADX 18.2 not above 25",
    "IV rank 17.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 256.68,
   "sma50": 239.06,
   "sma200": 190.0,
   "rsi": 57.8,
   "adx": 12.9,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 220.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.15,
    "mid": 3.95,
    "roc": 20.5,
    "capital": 22000
   },
   "putFails": [
    "ADX 12.9 not above 25",
    "PEG unavailable",
    "RSI 57.8 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.18,
    "mid": 3.6,
    "roc": 16.0,
    "capital": 25668
   },
   "callFails": [
    "ADX 12.9 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.04,
   "sma50": 128.89,
   "sma200": 165.08,
   "rsi": 41.6,
   "adx": 42.8,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.15,
    "mid": 1.93,
    "roc": 27.5,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 41.6 too high for a put"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": 0.18,
    "mid": 2.05,
    "roc": 19.8,
    "capital": 9704
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 58.84,
   "sma50": 105.06,
   "sma200": 125.45,
   "rsi": 31.1,
   "adx": 48.0,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 45.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": -0.16,
    "mid": 2.01,
    "roc": 41.9,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.16,
    "mid": 1.21,
    "roc": 23.5,
    "capital": 5884
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.69,
   "sma50": 6.35,
   "sma200": 10.26,
   "rsi": 40.7,
   "adx": 26.9,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.24,
    "mid": 0.23,
    "roc": 67.0,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 40.7 too high for a put"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": 0.16,
    "mid": 0.12,
    "roc": 23.9,
    "capital": 469
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 75.44,
   "sma50": 80.53,
   "sma200": 90.16,
   "rsi": 53.3,
   "adx": 22.3,
   "bar": "2026-12-21",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 64.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.15,
    "mid": 1.23,
    "roc": 22.0,
    "capital": 6400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 22.3 not above 25",
    "IV rank 25.5 not above 30",
    "RSI 53.3 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.18,
    "mid": 1.15,
    "roc": 17.3,
    "capital": 7544
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 22.3 not above 25",
    "IV rank 25.5 not above 30"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "MSFT",
   "strategy": "Covered Call",
   "strike": 485.0,
   "exp": "2027-01-22",
   "dte": 32,
   "delta": 0.29,
   "mid": 6.58,
   "roc": 16.3,
   "capital": 45961,
   "ivr": 46.4,
   "rsi": 46.4,
   "adx": 27.7,
   "price": 459.61,
   "sma50": 500.32,
   "sma200": 449.65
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
