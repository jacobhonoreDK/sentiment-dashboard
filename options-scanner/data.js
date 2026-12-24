window.SCANNER_DATA = {
 "generatedAt": "2026-12-24T03:16:47Z",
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
   "sma50": 168.8,
   "sma200": 198.29,
   "rsi": 46.7,
   "adx": 35.4,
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
    "delta": -0.18,
    "mid": 2.09,
    "roc": 20.4,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.7 too high for a put"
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
   "sma50": 487.24,
   "sma200": 456.7,
   "rsi": 53.1,
   "adx": 16.2,
   "bar": "2026-12-23",
   "peg": 14.26,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": {
    "strike": 420.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": -0.16,
    "mid": 8.12,
    "roc": 23.5,
    "capital": 42000
   },
   "putFails": [
    "ADX 16.2 not above 25",
    "PEG 14.26 outside 0 to 2.5",
    "RSI 53.1 too high for a put"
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
    "ADX 16.2 not above 25",
    "PEG 14.26 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 460.21,
   "sma50": 497.0,
   "sma200": 450.16,
   "rsi": 46.7,
   "adx": 24.8,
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
    "delta": -0.27,
    "mid": 6.42,
    "roc": 17.8,
    "capital": 44000
   },
   "putFails": [
    "ADX 24.8 not above 25",
    "RSI 46.7 too high for a put"
   ],
   "call": {
    "strike": 485.0,
    "exp": "2027-01-22",
    "dte": 30,
    "delta": 0.29,
    "mid": 5.55,
    "roc": 14.7,
    "capital": 46021
   },
   "callFails": [
    "ADX 24.8 not above 25",
    "best ROC 14.7% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 68.1,
   "adx": 23.1,
   "bar": "2026-12-23",
   "peg": 1.54,
   "earnings": [
    "2027-01-27"
   ],
   "ivr": 36.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "ADX 23.1 not above 25",
    "option chain unavailable",
    "RSI 68.1 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "ADX 23.1 not above 25",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 289.42,
   "sma50": 293.72,
   "sma200": 333.98,
   "rsi": 53.6,
   "adx": 15.6,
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
    "ADX 15.6 not above 25",
    "RSI 53.6 too high for a put"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-29",
    "dte": 37,
    "delta": 0.29,
    "mid": 4.33,
    "roc": 14.7,
    "capital": 28942
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.6 not above 25",
    "best ROC 14.7% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 273.24,
   "sma50": 257.3,
   "sma200": 250.58,
   "rsi": 63.0,
   "adx": 10.8,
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
    "delta": -0.25,
    "mid": 3.42,
    "roc": 16.0,
    "capital": 26000
   },
   "putFails": [
    "ADX 10.8 not above 25",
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
    "ADX 10.8 not above 25",
    "IV rank 20.0 not above 30",
    "best ROC 13.4% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 394.02,
   "sma50": 382.44,
   "sma200": 378.99,
   "rsi": 55.5,
   "adx": 12.5,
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
    "delta": -0.19,
    "mid": 4.9,
    "roc": 16.6,
    "capital": 36000
   },
   "putFails": [
    "ADX 12.5 not above 25",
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
    "ADX 12.5 not above 25",
    "PEG 38.59 outside 0 to 2.5",
    "IV rank 12.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 67.5,
   "adx": 20.7,
   "bar": "2026-12-23",
   "peg": 1.4,
   "earnings": [
    "2027-02-01"
   ],
   "ivr": 16.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "ADX 20.7 not above 25",
    "IV rank 16.6 not above 30",
    "option chain unavailable",
    "RSI 67.5 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "ADX 20.7 not above 25",
    "IV rank 16.6 not above 30",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 56.2,
   "adx": 12.4,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "ivr": 44.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "ADX 12.4 not above 25",
    "PEG unavailable",
    "option chain unavailable",
    "RSI 56.2 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "ADX 12.4 not above 25",
    "PEG unavailable",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 41.6,
   "adx": 40.0,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "PEG unavailable",
    "option chain unavailable",
    "RSI 41.6 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "PEG unavailable",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 61.41,
   "sma50": 101.4,
   "sma200": 124.67,
   "rsi": 35.0,
   "adx": 47.4,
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
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 39.5,
   "adx": 25.8,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "ivr": 43.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "PEG unavailable",
    "option chain unavailable",
    "RSI 39.5 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "PEG unavailable",
    "option chain unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": null,
   "sma50": null,
   "sma200": null,
   "rsi": 53.2,
   "adx": 20.3,
   "bar": "2026-12-23",
   "peg": 0.4,
   "earnings": [
    "2027-02-10"
   ],
   "ivr": 27.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-22",
   "put": null,
   "putFails": [
    "price or 200-day SMA unavailable",
    "ADX 20.3 not above 25",
    "IV rank 27.7 not above 30",
    "option chain unavailable",
    "RSI 53.2 too high for a put"
   ],
   "call": null,
   "callFails": [
    "price or 200-day SMA unavailable",
    "ADX 20.3 not above 25",
    "IV rank 27.7 not above 30",
    "option chain unavailable"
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
