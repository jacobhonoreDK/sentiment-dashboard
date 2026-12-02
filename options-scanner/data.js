window.SCANNER_DATA = {
 "generatedAt": "2026-12-02T13:52:35Z",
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
   "price": 156.67,
   "sma50": 199.47,
   "sma200": 202.37,
   "rsi": 41.8,
   "adx": 45.2,
   "bar": "2026-12-01",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 135.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": -0.18,
    "mid": 3.19,
    "roc": 23.3,
    "capital": 13500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 41.8 too high for a put"
   ],
   "call": {
    "strike": 180.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.23,
    "mid": 3.02,
    "roc": 19.0,
    "capital": 15667
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 463.7,
   "sma50": 540.26,
   "sma200": 436.41,
   "rsi": 46.8,
   "adx": 21.2,
   "bar": "2026-12-01",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 370.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.15,
    "mid": 11.2,
    "roc": 25.1,
    "capital": 37000
   },
   "putFails": [
    "ADX 21.2 not above 25",
    "RSI 46.8 too high for a put"
   ],
   "call": {
    "strike": 560.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.2,
    "mid": 9.45,
    "roc": 16.9,
    "capital": 46370
   },
   "callFails": [
    "ADX 21.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 475.46,
   "sma50": 518.8,
   "sma200": 446.13,
   "rsi": 34.2,
   "adx": 20.3,
   "bar": "2026-12-01",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 450.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.27,
    "mid": 8.8,
    "roc": 16.2,
    "capital": 45000
   },
   "putFails": [
    "ADX 20.3 not above 25"
   ],
   "call": {
    "strike": 510.0,
    "exp": "2027-01-08",
    "dte": 37,
    "delta": 0.28,
    "mid": 7.03,
    "roc": 14.6,
    "capital": 47546
   },
   "callFails": [
    "ADX 20.3 not above 25",
    "best ROC 14.6% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 647.97,
   "sma50": 668.84,
   "sma200": 627.29,
   "rsi": 54.7,
   "adx": 24.6,
   "bar": "2026-12-01",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 585.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.2,
    "mid": 11.25,
    "roc": 16.0,
    "capital": 58500
   },
   "putFails": [
    "ADX 24.6 not above 25",
    "RSI 54.7 too high for a put"
   ],
   "call": {
    "strike": 720.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.25,
    "mid": 11.9,
    "roc": 15.2,
    "capital": 64797
   },
   "callFails": [
    "ADX 24.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 299.98,
   "sma50": 314.61,
   "sma200": 336.04,
   "rsi": 53.6,
   "adx": 20.0,
   "bar": "2026-12-01",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 20.0 not above 25",
    "RSI 53.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 325.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.29,
    "mid": 5.53,
    "roc": 15.3,
    "capital": 29998
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 20.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 262.48,
   "sma50": 255.36,
   "sma200": 246.65,
   "rsi": 53.8,
   "adx": 9.0,
   "bar": "2026-12-01",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 41.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 245.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.25,
    "mid": 5.05,
    "roc": 17.1,
    "capital": 24500
   },
   "putFails": [
    "ADX 9.0 not above 25",
    "RSI 53.8 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.29,
    "mid": 4.88,
    "roc": 15.4,
    "capital": 26248
   },
   "callFails": [
    "ADX 9.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 424.46,
   "sma50": 379.82,
   "sma200": 381.02,
   "rsi": 62.6,
   "adx": 10.6,
   "bar": "2026-12-01",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 24.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 370.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.18,
    "mid": 7.5,
    "roc": 16.8,
    "capital": 37000
   },
   "putFails": [
    "ADX 10.6 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 24.7 not above 30",
    "RSI 62.6 too high for a put"
   ],
   "call": {
    "strike": 475.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.26,
    "mid": 7.68,
    "roc": 15.0,
    "capital": 42446
   },
   "callFails": [
    "ADX 10.6 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 24.7 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 180.55,
   "sma50": 182.22,
   "sma200": 154.92,
   "rsi": 56.7,
   "adx": 23.6,
   "bar": "2026-12-01",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 160.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.22,
    "mid": 4.78,
    "roc": 24.8,
    "capital": 16000
   },
   "putFails": [
    "ADX 23.6 not above 25",
    "IV rank 28.4 not above 30",
    "RSI 56.7 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 23.6 not above 25",
    "IV rank 28.4 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 232.97,
   "sma50": 244.3,
   "sma200": 179.67,
   "rsi": 51.0,
   "adx": 17.9,
   "bar": "2026-12-01",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": null,
   "putFails": [
    "ADX 17.9 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 51.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 17.9 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 109.59,
   "sma50": 154.55,
   "sma200": 170.86,
   "rsi": 36.2,
   "adx": 47.3,
   "bar": "2026-12-01",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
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
   "price": 85.39,
   "sma50": 131.73,
   "sma200": 130.25,
   "rsi": 33.9,
   "adx": 38.8,
   "bar": "2026-12-01",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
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
   "price": 6.17,
   "sma50": 8.21,
   "sma200": 10.49,
   "rsi": 44.2,
   "adx": 31.3,
   "bar": "2026-12-01",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 39.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 44.2 too high for a put",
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
   "price": 73.83,
   "sma50": 93.02,
   "sma200": 90.62,
   "rsi": 43.8,
   "adx": 33.6,
   "bar": "2026-12-01",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-01",
   "put": {
    "strike": 65.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": -0.25,
    "mid": 3.0,
    "roc": 38.3,
    "capital": 6500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 43.8 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-15",
    "dte": 44,
    "delta": 0.22,
    "mid": 1.8,
    "roc": 20.3,
    "capital": 7383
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
