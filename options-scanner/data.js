window.SCANNER_DATA = {
 "generatedAt": "2026-12-10T13:51:51Z",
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
   "price": 132.82,
   "sma50": 188.96,
   "sma200": 200.87,
   "rsi": 33.7,
   "adx": 44.0,
   "bar": "2026-12-09",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 91.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 110.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.16,
    "mid": 3.08,
    "roc": 28.3,
    "capital": 11000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 165.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.16,
    "mid": 1.97,
    "roc": 15.0,
    "capital": 13282
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 437.85,
   "sma50": 519.68,
   "sma200": 443.74,
   "rsi": 44.8,
   "adx": 19.0,
   "bar": "2026-12-09",
   "peg": 12.11,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 350.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.16,
    "mid": 11.0,
    "roc": 31.9,
    "capital": 35000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 19.0 not above 25",
    "PEG 12.11 outside 0 to 2.5",
    "RSI 44.8 too high for a put"
   ],
   "call": {
    "strike": 540.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.18,
    "mid": 7.85,
    "roc": 18.2,
    "capital": 43785
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 19.0 not above 25",
    "PEG 12.11 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 457.89,
   "sma50": 513.92,
   "sma200": 448.23,
   "rsi": 36.4,
   "adx": 25.6,
   "bar": "2026-12-09",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 420.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.21,
    "mid": 7.67,
    "roc": 18.5,
    "capital": 42000
   },
   "putFails": [],
   "call": {
    "strike": 500.0,
    "exp": "2027-01-22",
    "dte": 43,
    "delta": 0.27,
    "mid": 7.17,
    "roc": 13.3,
    "capital": 45789
   },
   "callFails": [
    "best ROC 13.3% below 15%"
   ],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 651.17,
   "sma50": 656.79,
   "sma200": 627.3,
   "rsi": 54.6,
   "adx": 17.9,
   "bar": "2026-12-09",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 585.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.18,
    "mid": 8.93,
    "roc": 15.5,
    "capital": 58500
   },
   "putFails": [
    "ADX 17.9 not above 25",
    "RSI 54.6 too high for a put"
   ],
   "call": {
    "strike": 730.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.23,
    "mid": 10.55,
    "roc": 16.4,
    "capital": 65117
   },
   "callFails": [
    "ADX 17.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 282.54,
   "sma50": 307.9,
   "sma200": 335.43,
   "rsi": 44.1,
   "adx": 15.3,
   "bar": "2026-12-09",
   "peg": 0.5,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 250.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.16,
    "mid": 3.34,
    "roc": 13.5,
    "capital": 25000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.3 not above 25",
    "RSI 44.1 too high for a put",
    "best ROC 13.5% below 15%"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 15.3 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 257.55,
   "sma50": 256.39,
   "sma200": 248.21,
   "rsi": 50.3,
   "adx": 8.0,
   "bar": "2026-12-09",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.21,
    "mid": 4.17,
    "roc": 18.0,
    "capital": 23500
   },
   "putFails": [
    "ADX 8.0 not above 25",
    "RSI 50.3 too high for a put"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.29,
    "mid": 4.12,
    "roc": 16.2,
    "capital": 25755
   },
   "callFails": [
    "ADX 8.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 349.02,
   "sma50": 382.27,
   "sma200": 380.46,
   "rsi": 38.3,
   "adx": 13.8,
   "bar": "2026-12-09",
   "peg": 40.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 305.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.17,
    "mid": 6.03,
    "roc": 20.0,
    "capital": 30500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 13.8 not above 25",
    "PEG 40.48 outside 0 to 2.5",
    "RSI 38.3 too high for a put"
   ],
   "call": {
    "strike": 405.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.21,
    "mid": 5.25,
    "roc": 15.3,
    "capital": 34902
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 13.8 not above 25",
    "PEG 40.48 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 188.41,
   "sma50": 181.43,
   "sma200": 156.4,
   "rsi": 60.6,
   "adx": 17.5,
   "bar": "2026-12-09",
   "peg": 1.2,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 160.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.16,
    "mid": 3.3,
    "roc": 20.9,
    "capital": 16000
   },
   "putFails": [
    "ADX 17.5 not above 25",
    "RSI 60.6 too high for a put"
   ],
   "call": {
    "strike": 210.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.28,
    "mid": 4.1,
    "roc": 22.1,
    "capital": 18841
   },
   "callFails": [
    "ADX 17.5 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 246.37,
   "sma50": 243.92,
   "sma200": 184.38,
   "rsi": 52.7,
   "adx": 14.6,
   "bar": "2026-12-09",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "ADX 14.6 not above 25",
    "PEG unavailable",
    "RSI 52.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 14.6 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 107.39,
   "sma50": 143.08,
   "sma200": 168.92,
   "rsi": 42.4,
   "adx": 48.3,
   "bar": "2026-12-09",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.4 too high for a put",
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
   "price": 70.1,
   "sma50": 120.88,
   "sma200": 128.54,
   "rsi": 31.7,
   "adx": 44.3,
   "bar": "2026-12-09",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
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
   "price": 5.52,
   "sma50": 7.33,
   "sma200": 10.42,
   "rsi": 43.1,
   "adx": 29.7,
   "bar": "2026-12-09",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 43.1 too high for a put",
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
   "price": 74.35,
   "sma50": 87.23,
   "sma200": 90.53,
   "rsi": 47.6,
   "adx": 28.6,
   "bar": "2026-12-09",
   "peg": 0.37,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 47.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.19,
    "mid": 1.43,
    "roc": 19.4,
    "capital": 7435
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
   "strategy": "Cash-Secured Put",
   "strike": 420.0,
   "exp": "2027-01-15",
   "dte": 36,
   "delta": -0.21,
   "mid": 7.67,
   "roc": 18.5,
   "capital": 42000,
   "ivr": 61.8,
   "rsi": 36.4,
   "adx": 25.6,
   "price": 457.89,
   "sma50": 513.92,
   "sma200": 448.23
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
