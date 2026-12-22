window.SCANNER_DATA = {
 "generatedAt": "2026-12-22T16:48:22Z",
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
   "price": 135.51,
   "sma50": 170.57,
   "sma200": 198.51,
   "rsi": 42.8,
   "adx": 37.4,
   "bar": "2026-12-22",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 120.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.18,
    "mid": 2.36,
    "roc": 23.2,
    "capital": 12000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 42.8 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.2,
    "mid": 1.94,
    "roc": 16.9,
    "capital": 13551
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 471.32,
   "sma50": 489.51,
   "sma200": 455.25,
   "rsi": 50.6,
   "adx": 16.7,
   "bar": "2026-12-22",
   "peg": 14.32,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 390.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.15,
    "mid": 9.15,
    "roc": 22.5,
    "capital": 39000
   },
   "putFails": [
    "ADX 16.7 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "IV rank 28.7 not above 30",
    "RSI 50.6 too high for a put"
   ],
   "call": {
    "strike": 560.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.17,
    "mid": 6.35,
    "roc": 15.9,
    "capital": 47132
   },
   "callFails": [
    "ADX 16.7 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "IV rank 28.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 456.93,
   "sma50": 498.62,
   "sma200": 449.88,
   "rsi": 45.3,
   "adx": 26.1,
   "bar": "2026-12-22",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 430.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.22,
    "mid": 5.85,
    "roc": 16.0,
    "capital": 43000
   },
   "putFails": [
    "RSI 45.3 too high for a put"
   ],
   "call": {
    "strike": 485.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.28,
    "mid": 6.0,
    "roc": 15.5,
    "capital": 45693
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 733.23,
   "sma50": 649.58,
   "sma200": 628.88,
   "rsi": 68.3,
   "adx": 21.8,
   "bar": "2026-12-22",
   "peg": 1.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 670.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.18,
    "mid": 9.03,
    "roc": 15.9,
    "capital": 67000
   },
   "putFails": [
    "ADX 21.8 not above 25",
    "RSI 68.3 too high for a put"
   ],
   "call": {
    "strike": 790.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.26,
    "mid": 10.2,
    "roc": 16.4,
    "capital": 73323
   },
   "callFails": [
    "ADX 21.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 288.52,
   "sma50": 294.98,
   "sma200": 334.06,
   "rsi": 53.0,
   "adx": 16.2,
   "bar": "2026-12-22",
   "peg": 0.49,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.22,
    "mid": 3.92,
    "roc": 17.1,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25",
    "RSI 53.0 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.28,
    "mid": 4.78,
    "roc": 15.9,
    "capital": 28852
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 271.5,
   "sma50": 256.98,
   "sma200": 250.28,
   "rsi": 61.9,
   "adx": 10.0,
   "bar": "2026-12-22",
   "peg": 0.57,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 18.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 255.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.21,
    "mid": 3.3,
    "roc": 15.2,
    "capital": 25500
   },
   "putFails": [
    "ADX 10.0 not above 25",
    "IV rank 18.9 not above 30",
    "RSI 61.9 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.27,
    "mid": 3.65,
    "roc": 12.9,
    "capital": 27150
   },
   "callFails": [
    "ADX 10.0 not above 25",
    "IV rank 18.9 not above 30",
    "best ROC 12.9% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 390.02,
   "sma50": 382.02,
   "sma200": 379.0,
   "rsi": 54.0,
   "adx": 13.0,
   "bar": "2026-12-22",
   "peg": 37.07,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 7.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 350.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.17,
    "mid": 5.0,
    "roc": 16.8,
    "capital": 35000
   },
   "putFails": [
    "ADX 13.0 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 7.6 not above 30",
    "RSI 54.0 too high for a put"
   ],
   "call": {
    "strike": 430.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.22,
    "mid": 5.0,
    "roc": 15.1,
    "capital": 39002
   },
   "callFails": [
    "ADX 13.0 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 7.6 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 204.84,
   "sma50": 180.43,
   "sma200": 158.35,
   "rsi": 66.7,
   "adx": 19.4,
   "bar": "2026-12-22",
   "peg": 1.32,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 11.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 180.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.16,
    "mid": 2.73,
    "roc": 17.8,
    "capital": 18000
   },
   "putFails": [
    "ADX 19.4 not above 25",
    "IV rank 11.1 not above 30",
    "RSI 66.7 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.23,
    "mid": 3.48,
    "roc": 16.3,
    "capital": 20484
   },
   "callFails": [
    "ADX 19.4 not above 25",
    "IV rank 11.1 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 254.84,
   "sma50": 238.88,
   "sma200": 190.73,
   "rsi": 56.9,
   "adx": 12.6,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 215.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.15,
    "mid": 4.33,
    "roc": 19.3,
    "capital": 21500
   },
   "putFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable",
    "RSI 56.9 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.17,
    "mid": 3.42,
    "roc": 15.8,
    "capital": 25484
   },
   "callFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 93.46,
   "sma50": 127.15,
   "sma200": 164.55,
   "rsi": 39.2,
   "adx": 41.4,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.19,
    "mid": 2.29,
    "roc": 33.6,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.2 too high for a put"
   ],
   "call": {
    "strike": 120.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.17,
    "mid": 1.81,
    "roc": 18.6,
    "capital": 9346
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 58.24,
   "sma50": 103.15,
   "sma200": 125.04,
   "rsi": 30.9,
   "adx": 47.9,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 45.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.16,
    "mid": 1.9,
    "roc": 40.7,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.18,
    "mid": 1.45,
    "roc": 23.9,
    "capital": 5824
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.36,
   "sma50": 6.25,
   "sma200": 10.23,
   "rsi": 38.0,
   "adx": 26.4,
   "bar": "2026-12-22",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 3.5,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.2,
    "mid": 0.19,
    "roc": 52.1,
    "capital": 350
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.19,
    "mid": 0.12,
    "roc": 33.8,
    "capital": 436
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 73.91,
   "sma50": 79.82,
   "sma200": 90.13,
   "rsi": 51.1,
   "adx": 21.1,
   "bar": "2026-12-22",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 22.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 62.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.15,
    "mid": 1.36,
    "roc": 21.1,
    "capital": 6200
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.1 not above 25",
    "IV rank 22.3 not above 30",
    "RSI 51.1 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": 0.18,
    "mid": 1.27,
    "roc": 16.5,
    "capital": 7391
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.1 not above 25",
    "IV rank 22.3 not above 30"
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
   "dte": 31,
   "delta": 0.28,
   "mid": 6.0,
   "roc": 15.5,
   "capital": 45693,
   "ivr": 40.8,
   "rsi": 45.3,
   "adx": 26.1,
   "price": 456.93,
   "sma50": 498.62,
   "sma200": 449.88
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
