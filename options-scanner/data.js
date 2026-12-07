window.SCANNER_DATA = {
 "generatedAt": "2026-12-07T13:52:10Z",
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
   "price": 138.81,
   "sma50": 194.71,
   "sma200": 201.77,
   "rsi": 34.6,
   "adx": 43.5,
   "bar": "2026-12-04",
   "peg": 0.17,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 75.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 115.0,
    "exp": "2027-01-08",
    "dte": 32,
    "delta": -0.18,
    "mid": 3.98,
    "roc": 39.4,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-08",
    "dte": 32,
    "delta": 0.2,
    "mid": 2.21,
    "roc": 18.2,
    "capital": 13881
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 451.14,
   "sma50": 530.9,
   "sma200": 440.37,
   "rsi": 45.6,
   "adx": 19.0,
   "bar": "2026-12-04",
   "peg": 13.85,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 360.0,
    "exp": "2027-01-08",
    "dte": 32,
    "delta": -0.16,
    "mid": 11.95,
    "roc": 37.9,
    "capital": 36000
   },
   "putFails": [
    "ADX 19.0 not above 25",
    "PEG 13.85 outside 0 to 2.5",
    "RSI 45.6 too high for a put"
   ],
   "call": {
    "strike": 540.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": 0.2,
    "mid": 8.55,
    "roc": 17.7,
    "capital": 45114
   },
   "callFails": [
    "ADX 19.0 not above 25",
    "PEG 13.85 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 450.0,
   "sma50": 516.74,
   "sma200": 447.12,
   "rsi": 27.1,
   "adx": 24.1,
   "bar": "2026-12-04",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 420.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": -0.26,
    "mid": 8.53,
    "roc": 19.0,
    "capital": 42000
   },
   "putFails": [
    "ADX 24.1 not above 25"
   ],
   "call": {
    "strike": 500.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": 0.2,
    "mid": 5.2,
    "roc": 10.8,
    "capital": 45000
   },
   "callFails": [
    "ADX 24.1 not above 25",
    "best ROC 10.8% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 625.7,
   "sma50": 661.66,
   "sma200": 627.15,
   "rsi": 48.8,
   "adx": 21.4,
   "bar": "2026-12-04",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 565.0,
    "exp": "2027-01-08",
    "dte": 32,
    "delta": -0.18,
    "mid": 7.9,
    "roc": 15.9,
    "capital": 56500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.4 not above 25",
    "RSI 48.8 too high for a put"
   ],
   "call": {
    "strike": 700.0,
    "exp": "2027-01-08",
    "dte": 32,
    "delta": 0.23,
    "mid": 9.15,
    "roc": 16.7,
    "capital": 62570
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 285.39,
   "sma50": 311.35,
   "sma200": 335.84,
   "rsi": 45.6,
   "adx": 16.8,
   "bar": "2026-12-04",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": -0.28,
    "mid": 6.25,
    "roc": 21.7,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.8 not above 25",
    "RSI 45.6 too high for a put"
   ],
   "call": {
    "strike": 325.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": 0.17,
    "mid": 2.58,
    "roc": 8.4,
    "capital": 28539
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.8 not above 25",
    "best ROC 8.4% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 254.52,
   "sma50": 255.8,
   "sma200": 247.47,
   "rsi": 48.0,
   "adx": 8.4,
   "bar": "2026-12-04",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": -0.23,
    "mid": 4.3,
    "roc": 17.1,
    "capital": 23500
   },
   "putFails": [
    "ADX 8.4 not above 25",
    "RSI 48.0 too high for a put"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": 0.29,
    "mid": 4.97,
    "roc": 18.3,
    "capital": 25452
   },
   "callFails": [
    "ADX 8.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 410.65,
   "sma50": 382.28,
   "sma200": 381.15,
   "rsi": 56.6,
   "adx": 10.8,
   "bar": "2026-12-04",
   "peg": 41.87,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 41.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 335.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": -0.15,
    "mid": 9.05,
    "roc": 25.3,
    "capital": 33500
   },
   "putFails": [
    "ADX 10.8 not above 25",
    "PEG 41.87 outside 0 to 2.5",
    "RSI 56.6 too high for a put"
   ],
   "call": {
    "strike": 440.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": 0.28,
    "mid": 5.6,
    "roc": 12.8,
    "capital": 41065
   },
   "callFails": [
    "ADX 10.8 not above 25",
    "PEG 41.87 outside 0 to 2.5",
    "best ROC 12.8% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 177.92,
   "sma50": 181.7,
   "sma200": 155.62,
   "rsi": 53.9,
   "adx": 20.2,
   "bar": "2026-12-04",
   "peg": 1.23,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 39.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 150.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": -0.15,
    "mid": 3.23,
    "roc": 20.1,
    "capital": 15000
   },
   "putFails": [
    "ADX 20.2 not above 25",
    "RSI 53.9 too high for a put"
   ],
   "call": {
    "strike": 210.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": 0.18,
    "mid": 2.36,
    "roc": 12.4,
    "capital": 17792
   },
   "callFails": [
    "ADX 20.2 not above 25",
    "best ROC 12.4% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 267.31,
   "sma50": 244.42,
   "sma200": 182.0,
   "rsi": 63.1,
   "adx": 17.5,
   "bar": "2026-12-04",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": null,
   "putFails": [
    "ADX 17.5 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 63.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 17.5 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 91.32,
   "sma50": 148.52,
   "sma200": 169.86,
   "rsi": 27.7,
   "adx": 48.9,
   "bar": "2026-12-04",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 100.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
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
   "price": 64.4,
   "sma50": 126.29,
   "sma200": 129.43,
   "rsi": 25.0,
   "adx": 41.6,
   "bar": "2026-12-04",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 100.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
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
   "price": 5.08,
   "sma50": 7.76,
   "sma200": 10.46,
   "rsi": 35.9,
   "adx": 29.4,
   "bar": "2026-12-04",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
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
   "price": 69.06,
   "sma50": 90.02,
   "sma200": 90.57,
   "rsi": 38.9,
   "adx": 30.6,
   "bar": "2026-12-04",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-04",
   "put": {
    "strike": 55.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": -0.16,
    "mid": 1.85,
    "roc": 31.4,
    "capital": 5500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 38.9 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-15",
    "dte": 39,
    "delta": 0.21,
    "mid": 1.71,
    "roc": 23.2,
    "capital": 6906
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
