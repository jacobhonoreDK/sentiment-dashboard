window.SCANNER_DATA = {
 "generatedAt": "2026-12-23T17:19:54Z",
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
   "price": 135.89,
   "sma50": 170.57,
   "sma200": 198.51,
   "rsi": 43.0,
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
    "strike": 120.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.17,
    "mid": 2.01,
    "roc": 20.4,
    "capital": 12000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 43.0 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.19,
    "mid": 1.71,
    "roc": 15.3,
    "capital": 13589
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 473.88,
   "sma50": 489.56,
   "sma200": 455.27,
   "rsi": 51.0,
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
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.16,
    "mid": 8.03,
    "roc": 23.8,
    "capital": 41000
   },
   "putFails": [
    "ADX 16.8 not above 25",
    "PEG 14.26 outside 0 to 2.5",
    "RSI 51.0 too high for a put"
   ],
   "call": {
    "strike": 560.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.17,
    "mid": 6.22,
    "roc": 16.0,
    "capital": 47388
   },
   "callFails": [
    "ADX 16.8 not above 25",
    "PEG 14.26 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 457.36,
   "sma50": 498.63,
   "sma200": 449.88,
   "rsi": 45.5,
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
    "strike": 435.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.24,
    "mid": 5.97,
    "roc": 16.7,
    "capital": 43500
   },
   "putFails": [
    "RSI 45.5 too high for a put"
   ],
   "call": {
    "strike": 485.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.26,
    "mid": 5.25,
    "roc": 14.0,
    "capital": 45736
   },
   "callFails": [
    "best ROC 14.0% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 729.21,
   "sma50": 649.5,
   "sma200": 628.86,
   "rsi": 67.7,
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
    "delta": -0.2,
    "mid": 8.95,
    "roc": 16.1,
    "capital": 67500
   },
   "putFails": [
    "ADX 21.8 not above 25",
    "RSI 67.7 too high for a put"
   ],
   "call": {
    "strike": 780.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.26,
    "mid": 9.2,
    "roc": 15.3,
    "capital": 72921
   },
   "callFails": [
    "ADX 21.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 288.02,
   "sma50": 294.97,
   "sma200": 334.06,
   "rsi": 52.7,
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
    "strike": 270.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.21,
    "mid": 3.4,
    "roc": 15.3,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25",
    "RSI 52.7 too high for a put"
   ],
   "call": {
    "strike": 305.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.28,
    "mid": 3.95,
    "roc": 16.7,
    "capital": 28802
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 271.25,
   "sma50": 256.97,
   "sma200": 250.28,
   "rsi": 61.8,
   "adx": 10.0,
   "bar": "2026-12-23",
   "peg": 0.59,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 20.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 255.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": -0.23,
    "mid": 3.9,
    "roc": 15.1,
    "capital": 25500
   },
   "putFails": [
    "ADX 10.0 not above 25",
    "IV rank 20.0 not above 30",
    "RSI 61.8 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.28,
    "mid": 3.22,
    "roc": 14.5,
    "capital": 27125
   },
   "callFails": [
    "ADX 10.0 not above 25",
    "IV rank 20.0 not above 30",
    "best ROC 14.5% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 391.26,
   "sma50": 382.05,
   "sma200": 379.01,
   "rsi": 54.5,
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
    "strike": 355.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.18,
    "mid": 4.92,
    "roc": 16.9,
    "capital": 35500
   },
   "putFails": [
    "ADX 13.1 not above 25",
    "PEG 38.59 outside 0 to 2.5",
    "IV rank 12.7 not above 30",
    "RSI 54.5 too high for a put"
   ],
   "call": {
    "strike": 425.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.25,
    "mid": 5.65,
    "roc": 17.6,
    "capital": 39126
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
   "price": 207.24,
   "sma50": 180.48,
   "sma200": 158.36,
   "rsi": 68.9,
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
    "mid": 2.56,
    "roc": 16.8,
    "capital": 18500
   },
   "putFails": [
    "ADX 19.6 not above 25",
    "IV rank 16.6 not above 30",
    "RSI 68.9 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.21,
    "mid": 2.65,
    "roc": 15.6,
    "capital": 20724
   },
   "callFails": [
    "ADX 19.6 not above 25",
    "IV rank 16.6 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 256.28,
   "sma50": 238.91,
   "sma200": 190.74,
   "rsi": 57.7,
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
    "mid": 4.35,
    "roc": 19.5,
    "capital": 22000
   },
   "putFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable",
    "RSI 57.7 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.17,
    "mid": 3.17,
    "roc": 15.0,
    "capital": 25628
   },
   "callFails": [
    "ADX 12.6 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 96.94,
   "sma50": 127.22,
   "sma200": 164.57,
   "rsi": 41.5,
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
    "delta": -0.16,
    "mid": 2.29,
    "roc": 28.3,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 41.5 too high for a put"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.15,
    "mid": 1.56,
    "roc": 15.9,
    "capital": 9694
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 59.88,
   "sma50": 103.18,
   "sma200": 125.05,
   "rsi": 33.1,
   "adx": 47.8,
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
    "delta": -0.2,
    "mid": 2.09,
    "roc": 50.9,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 80.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.16,
    "mid": 1.17,
    "roc": 23.7,
    "capital": 5988
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.48,
   "sma50": 6.25,
   "sma200": 10.23,
   "rsi": 38.9,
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
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.28,
    "mid": 0.25,
    "roc": 76.0,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 38.9 too high for a put"
   ],
   "call": {
    "strike": 6.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.2,
    "mid": 0.14,
    "roc": 36.7,
    "capital": 448
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 75.22,
   "sma50": 79.84,
   "sma200": 90.13,
   "rsi": 53.0,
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
    "mid": 1.25,
    "roc": 23.5,
    "capital": 6500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.2 not above 25",
    "IV rank 27.7 not above 30",
    "RSI 53.0 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.16,
    "mid": 0.93,
    "roc": 15.0,
    "capital": 7522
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
