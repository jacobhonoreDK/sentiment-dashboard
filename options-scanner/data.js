window.SCANNER_DATA = {
 "generatedAt": "2026-12-09T00:10:24Z",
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
   "price": 129.86,
   "sma50": 190.85,
   "sma200": 201.17,
   "rsi": 31.5,
   "adx": 44.0,
   "bar": "2026-12-08",
   "peg": 0.17,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 90.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 105.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.15,
    "mid": 2.94,
    "roc": 26.9,
    "capital": 10500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.16,
    "mid": 1.94,
    "roc": 17.5,
    "capital": 12986
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 418.96,
   "sma50": 523.08,
   "sma200": 442.62,
   "rsi": 41.7,
   "adx": 19.1,
   "bar": "2026-12-08",
   "peg": 13.85,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 340.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.15,
    "mid": 8.95,
    "roc": 31.0,
    "capital": 34000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 19.1 not above 25",
    "PEG 13.85 outside 0 to 2.5",
    "RSI 41.7 too high for a put"
   ],
   "call": {
    "strike": 525.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.16,
    "mid": 6.25,
    "roc": 17.6,
    "capital": 41896
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 19.1 not above 25",
    "PEG 13.85 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 476.88,
   "sma50": 514.94,
   "sma200": 447.89,
   "rsi": 42.3,
   "adx": 25.4,
   "bar": "2026-12-08",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 440.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.21,
    "mid": 6.72,
    "roc": 18.0,
    "capital": 44000
   },
   "putFails": [
    "RSI 42.3 too high for a put"
   ],
   "call": {
    "strike": 510.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.28,
    "mid": 6.97,
    "roc": 17.2,
    "capital": 47688
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 660.62,
   "sma50": 658.54,
   "sma200": 627.24,
   "rsi": 57.4,
   "adx": 19.0,
   "bar": "2026-12-08",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 590.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.17,
    "mid": 8.12,
    "roc": 16.2,
    "capital": 59000
   },
   "putFails": [
    "ADX 19.0 not above 25",
    "RSI 57.4 too high for a put"
   ],
   "call": {
    "strike": 730.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.23,
    "mid": 8.8,
    "roc": 15.7,
    "capital": 66062
   },
   "callFails": [
    "ADX 19.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 284.55,
   "sma50": 309.07,
   "sma200": 335.57,
   "rsi": 45.2,
   "adx": 15.3,
   "bar": "2026-12-08",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 65.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.2,
    "mid": 3.85,
    "roc": 17.4,
    "capital": 26000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.3 not above 25",
    "RSI 45.2 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.24,
    "mid": 3.83,
    "roc": 15.8,
    "capital": 28455
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 259.43,
   "sma50": 256.18,
   "sma200": 247.97,
   "rsi": 51.8,
   "adx": 8.2,
   "bar": "2026-12-08",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 240.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.21,
    "mid": 3.65,
    "roc": 17.9,
    "capital": 24000
   },
   "putFails": [
    "ADX 8.2 not above 25",
    "RSI 51.8 too high for a put"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.27,
    "mid": 4.17,
    "roc": 15.5,
    "capital": 25943
   },
   "callFails": [
    "ADX 8.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 364.7,
   "sma50": 382.34,
   "sma200": 380.76,
   "rsi": 42.2,
   "adx": 12.8,
   "bar": "2026-12-08",
   "peg": 41.87,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 315.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.15,
    "mid": 4.97,
    "roc": 18.6,
    "capital": 31500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 12.8 not above 25",
    "PEG 41.87 outside 0 to 2.5",
    "RSI 42.2 too high for a put"
   ],
   "call": {
    "strike": 415.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.2,
    "mid": 4.85,
    "roc": 15.7,
    "capital": 36470
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 12.8 not above 25",
    "PEG 41.87 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 184.42,
   "sma50": 181.4,
   "sma200": 156.1,
   "rsi": 58.2,
   "adx": 18.0,
   "bar": "2026-12-08",
   "peg": 1.23,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 45,
    "delta": -0.15,
    "mid": 3.24,
    "roc": 16.9,
    "capital": 15500
   },
   "putFails": [
    "ADX 18.0 not above 25",
    "RSI 58.2 too high for a put"
   ],
   "call": {
    "strike": 210.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.21,
    "mid": 2.64,
    "roc": 16.9,
    "capital": 18442
   },
   "callFails": [
    "ADX 18.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 257.23,
   "sma50": 244.24,
   "sma200": 183.59,
   "rsi": 57.1,
   "adx": 15.5,
   "bar": "2026-12-08",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 215.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.16,
    "mid": 5.33,
    "roc": 23.8,
    "capital": 21500
   },
   "putFails": [
    "ADX 15.5 not above 25",
    "PEG unavailable",
    "RSI 57.1 too high for a put"
   ],
   "call": {
    "strike": 320.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.17,
    "mid": 4.15,
    "roc": 15.5,
    "capital": 25723
   },
   "callFails": [
    "ADX 15.5 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 98.67,
   "sma50": 144.73,
   "sma200": 169.19,
   "rsi": 34.7,
   "adx": 49.9,
   "bar": "2026-12-08",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 79.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.17,
    "mid": 2.77,
    "roc": 40.8,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 130.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.18,
    "mid": 2.08,
    "roc": 20.2,
    "capital": 9867
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 64.4,
   "sma50": 122.57,
   "sma200": 128.81,
   "rsi": 25.5,
   "adx": 44.0,
   "bar": "2026-12-08",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 73.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.18,
    "mid": 2.47,
    "roc": 58.2,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.15,
    "mid": 1.29,
    "roc": 23.5,
    "capital": 6440
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.74,
   "sma50": 7.46,
   "sma200": 10.43,
   "rsi": 33.6,
   "adx": 30.7,
   "bar": "2026-12-08",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 78.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.26,
    "mid": 0.37,
    "roc": 88.8,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.19,
    "mid": 0.15,
    "roc": 31.4,
    "capital": 474
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 69.38,
   "sma50": 88.07,
   "sma200": 90.53,
   "rsi": 39.5,
   "adx": 30.0,
   "bar": "2026-12-08",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 55.0,
    "exp": "2027-01-22",
    "dte": 45,
    "delta": -0.15,
    "mid": 1.73,
    "roc": 25.4,
    "capital": 5500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.5 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.19,
    "mid": 1.26,
    "roc": 21.4,
    "capital": 6938
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "MSFT",
   "strategy": "Covered Call",
   "strike": 510.0,
   "exp": "2027-01-08",
   "dte": 31,
   "delta": 0.28,
   "mid": 6.97,
   "roc": 17.2,
   "capital": 47688,
   "ivr": 63.5,
   "rsi": 42.3,
   "adx": 25.4,
   "price": 476.88,
   "sma50": 514.94,
   "sma200": 447.89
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
