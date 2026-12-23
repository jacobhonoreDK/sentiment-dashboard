window.SCANNER_DATA = {
 "generatedAt": "2026-12-23T22:58:20Z",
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
   "price": 140.81,
   "sma50": 170.67,
   "sma200": 198.54,
   "rsi": 45.8,
   "adx": 37.5,
   "bar": "2026-12-23",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.17,
    "mid": 2.09,
    "roc": 20.4,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 45.8 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.2,
    "mid": 1.87,
    "roc": 16.2,
    "capital": 14081
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 487.62,
   "sma50": 489.84,
   "sma200": 455.33,
   "rsi": 53.2,
   "adx": 16.8,
   "bar": "2026-12-23",
   "peg": 14.26,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 410.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": -0.15,
    "mid": 8.72,
    "roc": 21.0,
    "capital": 41000
   },
   "putFails": [
    "ADX 16.8 not above 25",
    "PEG 14.26 outside 0 to 2.5",
    "RSI 53.2 too high for a put"
   ],
   "call": {
    "strike": 575.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.17,
    "mid": 6.55,
    "roc": 16.3,
    "capital": 48762
   },
   "callFails": [
    "ADX 16.8 not above 25",
    "PEG 14.26 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 460.21,
   "sma50": 498.69,
   "sma200": 449.9,
   "rsi": 46.6,
   "adx": 26.2,
   "bar": "2026-12-23",
   "peg": 1.45,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 440.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.26,
    "mid": 6.42,
    "roc": 17.8,
    "capital": 44000
   },
   "putFails": [
    "RSI 46.6 too high for a put"
   ],
   "call": {
    "strike": 485.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.28,
    "mid": 5.55,
    "roc": 14.7,
    "capital": 46021
   },
   "callFails": [
    "best ROC 14.7% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 730.22,
   "sma50": 649.52,
   "sma200": 628.87,
   "rsi": 67.8,
   "adx": 21.8,
   "bar": "2026-12-23",
   "peg": 1.54,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 675.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.19,
    "mid": 8.43,
    "roc": 15.2,
    "capital": 67500
   },
   "putFails": [
    "ADX 21.8 not above 25",
    "RSI 67.8 too high for a put"
   ],
   "call": {
    "strike": 780.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.27,
    "mid": 9.95,
    "roc": 16.6,
    "capital": 73022
   },
   "callFails": [
    "ADX 21.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 289.42,
   "sma50": 295.0,
   "sma200": 334.06,
   "rsi": 53.7,
   "adx": 16.2,
   "bar": "2026-12-23",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 275.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.26,
    "mid": 4.35,
    "roc": 19.2,
    "capital": 27500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25",
    "RSI 53.7 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.28,
    "mid": 4.33,
    "roc": 14.7,
    "capital": 28942
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25",
    "best ROC 14.7% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 273.24,
   "sma50": 257.01,
   "sma200": 250.29,
   "rsi": 63.0,
   "adx": 10.1,
   "bar": "2026-12-23",
   "peg": 0.59,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 20.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.24,
    "mid": 3.42,
    "roc": 16.0,
    "capital": 26000
   },
   "putFails": [
    "ADX 10.1 not above 25",
    "IV rank 20.0 not above 30",
    "RSI 63.0 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.28,
    "mid": 3.73,
    "roc": 13.4,
    "capital": 27324
   },
   "callFails": [
    "ADX 10.1 not above 25",
    "IV rank 20.0 not above 30",
    "best ROC 13.4% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 394.02,
   "sma50": 382.1,
   "sma200": 379.02,
   "rsi": 55.5,
   "adx": 13.1,
   "bar": "2026-12-23",
   "peg": 38.59,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 12.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 360.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.18,
    "mid": 4.9,
    "roc": 16.6,
    "capital": 36000
   },
   "putFails": [
    "ADX 13.1 not above 25",
    "PEG 38.59 outside 0 to 2.5",
    "IV rank 12.7 not above 30",
    "RSI 55.5 too high for a put"
   ],
   "call": {
    "strike": 425.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.26,
    "mid": 5.8,
    "roc": 17.9,
    "capital": 39402
   },
   "callFails": [
    "ADX 13.1 not above 25",
    "PEG 38.59 outside 0 to 2.5",
    "IV rank 12.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 207.83,
   "sma50": 180.49,
   "sma200": 158.36,
   "rsi": 69.2,
   "adx": 19.6,
   "bar": "2026-12-23",
   "peg": 1.4,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 16.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 185.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.16,
    "mid": 2.5,
    "roc": 16.5,
    "capital": 18500
   },
   "putFails": [
    "ADX 19.6 not above 25",
    "IV rank 16.6 not above 30",
    "RSI 69.2 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.25,
    "mid": 3.55,
    "roc": 16.9,
    "capital": 20783
   },
   "callFails": [
    "ADX 19.6 not above 25",
    "IV rank 16.6 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 257.07,
   "sma50": 238.93,
   "sma200": 190.74,
   "rsi": 58.0,
   "adx": 12.6,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 220.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": -0.16,
    "mid": 4.22,
    "roc": 18.9,
    "capital": 22000
   },
   "putFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable",
    "RSI 58.0 too high for a put"
   ],
   "call": {
    "strike": 295.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.2,
    "mid": 3.83,
    "roc": 18.1,
    "capital": 25707
   },
   "callFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 98.23,
   "sma50": 127.24,
   "sma200": 164.57,
   "rsi": 42.7,
   "adx": 41.4,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": -0.15,
    "mid": 2.14,
    "roc": 26.4,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.7 too high for a put"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.16,
    "mid": 1.63,
    "roc": 16.4,
    "capital": 9823
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 61.41,
   "sma50": 103.21,
   "sma200": 125.05,
   "rsi": 35.0,
   "adx": 47.7,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.18,
    "mid": 1.85,
    "roc": 45.1,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.16,
    "mid": 1.31,
    "roc": 21.0,
    "capital": 6141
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
   "sma50": 6.26,
   "sma200": 10.24,
   "rsi": 42.2,
   "adx": 26.2,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 43.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": -0.23,
    "mid": 0.25,
    "roc": 61.7,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.2 too high for a put"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.3,
    "mid": 0.25,
    "roc": 51.7,
    "capital": 477
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 75.76,
   "sma50": 79.85,
   "sma200": 90.14,
   "rsi": 53.8,
   "adx": 21.2,
   "bar": "2026-12-23",
   "peg": 0.4,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 65.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.16,
    "mid": 1.23,
    "roc": 22.9,
    "capital": 6500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.2 not above 25",
    "IV rank 27.7 not above 30",
    "RSI 53.8 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.2,
    "mid": 1.41,
    "roc": 18.4,
    "capital": 7576
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.2 not above 25",
    "IV rank 27.7 not above 30"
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
