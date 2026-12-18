window.SCANNER_DATA = {
 "generatedAt": "2026-12-18T13:52:14Z",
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
   "price": 137.77,
   "sma50": 175.92,
   "sma200": 199.14,
   "rsi": 43.8,
   "adx": 43.3,
   "bar": "2026-12-17",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 115.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": -0.17,
    "mid": 3.06,
    "roc": 23.1,
    "capital": 11500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 43.8 too high for a put"
   ],
   "call": {
    "strike": 165.0,
    "exp": "2027-01-29",
    "dte": 42,
    "delta": 0.19,
    "mid": 2.42,
    "roc": 15.3,
    "capital": 13777
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 507.18,
   "sma50": 496.19,
   "sma200": 450.78,
   "rsi": 56.9,
   "adx": 17.3,
   "bar": "2026-12-17",
   "peg": 12.84,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 43.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 450.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.24,
    "mid": 18.23,
    "roc": 42.2,
    "capital": 45000
   },
   "putFails": [
    "ADX 17.3 not above 25",
    "PEG 12.84 outside 0 to 2.5",
    "RSI 56.9 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 17.3 not above 25",
    "PEG 12.84 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 439.2,
   "sma50": 503.24,
   "sma200": 449.19,
   "rsi": 37.1,
   "adx": 30.6,
   "bar": "2026-12-17",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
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
   "ticker": "META",
   "price": 703.8,
   "sma50": 649.87,
   "sma200": 627.8,
   "rsi": 63.4,
   "adx": 17.4,
   "bar": "2026-12-17",
   "peg": 1.45,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": null,
   "putFails": [
    "ADX 17.4 not above 25",
    "RSI 63.4 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 17.4 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 279.92,
   "sma50": 298.81,
   "sma200": 334.28,
   "rsi": 47.7,
   "adx": 18.1,
   "bar": "2026-12-17",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 52.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 18.1 not above 25",
    "RSI 47.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 18.1 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 259.43,
   "sma50": 256.39,
   "sma200": 249.48,
   "rsi": 53.3,
   "adx": 8.6,
   "bar": "2026-12-17",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": null,
   "putFails": [
    "ADX 8.6 not above 25",
    "RSI 53.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 8.6 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 376.03,
   "sma50": 381.24,
   "sma200": 379.13,
   "rsi": 49.4,
   "adx": 14.5,
   "bar": "2026-12-17",
   "peg": 35.84,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": {
    "strike": 330.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": -0.17,
    "mid": 5.5,
    "roc": 17.4,
    "capital": 33000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 14.5 not above 25",
    "PEG 35.84 outside 0 to 2.5",
    "IV rank 27.9 not above 30",
    "RSI 49.4 too high for a put"
   ],
   "call": {
    "strike": 420.0,
    "exp": "2027-01-22",
    "dte": 35,
    "delta": 0.23,
    "mid": 5.45,
    "roc": 15.1,
    "capital": 37603
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 14.5 not above 25",
    "PEG 35.84 outside 0 to 2.5",
    "IV rank 27.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 194.8,
   "sma50": 180.45,
   "sma200": 157.6,
   "rsi": 63.0,
   "adx": 14.9,
   "bar": "2026-12-17",
   "peg": 1.24,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": null,
   "putFails": [
    "ADX 14.9 not above 25",
    "IV rank 28.0 not above 30",
    "RSI 63.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 14.9 not above 25",
    "IV rank 28.0 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 241.1,
   "sma50": 239.58,
   "sma200": 188.51,
   "rsi": 51.7,
   "adx": 13.5,
   "bar": "2026-12-17",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": null,
   "putFails": [
    "ADX 13.5 not above 25",
    "PEG unavailable",
    "RSI 51.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 13.5 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 92.87,
   "sma50": 132.1,
   "sma200": 166.14,
   "rsi": 37.6,
   "adx": 44.8,
   "bar": "2026-12-17",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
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
   "ticker": "MSTR",
   "price": 58.8,
   "sma50": 108.81,
   "sma200": 126.22,
   "rsi": 30.8,
   "adx": 47.8,
   "bar": "2026-12-17",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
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
   "price": 4.7,
   "sma50": 6.55,
   "sma200": 10.29,
   "rsi": 39.6,
   "adx": 28.5,
   "bar": "2026-12-17",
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
    "RSI 39.6 too high for a put",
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
   "price": 72.43,
   "sma50": 81.88,
   "sma200": 90.2,
   "rsi": 49.3,
   "adx": 25.3,
   "bar": "2026-12-17",
   "peg": 0.34,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 39.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-17",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 49.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "no liquid contract in the delta and DTE window"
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
