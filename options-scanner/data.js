window.SCANNER_DATA = {
 "generatedAt": "2026-12-31T13:52:04Z",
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
   "price": 136.67,
   "sma50": 162.61,
   "sma200": 197.43,
   "rsi": 43.8,
   "adx": 28.7,
   "bar": "2026-12-30",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 43.8 too high for a put",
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
   "ticker": "AMD",
   "price": 473.05,
   "sma50": 481.55,
   "sma200": 462.31,
   "rsi": 50.3,
   "adx": 13.4,
   "bar": "2026-12-30",
   "peg": 13.36,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 13.4 not above 25",
    "PEG 13.36 outside 0 to 2.5",
    "RSI 50.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 13.4 not above 25",
    "PEG 13.36 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 462.17,
   "sma50": 491.37,
   "sma200": 451.42,
   "rsi": 47.7,
   "adx": 19.0,
   "bar": "2026-12-30",
   "peg": 1.46,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 73.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 430.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.27,
    "mid": 10.88,
    "roc": 25.6,
    "capital": 43000
   },
   "putFails": [
    "ADX 19.0 not above 25",
    "RSI 47.7 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 19.0 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 705.19,
   "sma50": 649.0,
   "sma200": 631.05,
   "rsi": 57.0,
   "adx": 24.9,
   "bar": "2026-12-30",
   "peg": 1.51,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 24.9 not above 25",
    "RSI 57.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 24.9 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 282.05,
   "sma50": 289.1,
   "sma200": 333.63,
   "rsi": 47.3,
   "adx": 13.2,
   "bar": "2026-12-30",
   "peg": 0.49,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 13.2 not above 25",
    "RSI 47.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 13.2 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 271.84,
   "sma50": 258.75,
   "sma200": 251.84,
   "rsi": 60.4,
   "adx": 13.0,
   "bar": "2026-12-30",
   "peg": 0.59,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 23.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 13.0 not above 25",
    "IV rank 23.8 not above 30",
    "RSI 60.4 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 13.0 not above 25",
    "IV rank 23.8 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 387.54,
   "sma50": 384.42,
   "sma200": 378.8,
   "rsi": 52.4,
   "adx": 10.0,
   "bar": "2026-12-30",
   "peg": 38.2,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": {
    "strike": 340.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": -0.18,
    "mid": 7.2,
    "roc": 21.5,
    "capital": 34000
   },
   "putFails": [
    "ADX 10.0 not above 25",
    "PEG 38.20 outside 0 to 2.5",
    "RSI 52.4 too high for a put"
   ],
   "call": {
    "strike": 440.0,
    "exp": "2027-02-05",
    "dte": 36,
    "delta": 0.23,
    "mid": 6.15,
    "roc": 16.1,
    "capital": 38754
   },
   "callFails": [
    "ADX 10.0 not above 25",
    "PEG 38.20 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 212.92,
   "sma50": 181.53,
   "sma200": 159.77,
   "rsi": 70.6,
   "adx": 24.4,
   "bar": "2026-12-30",
   "peg": 1.44,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 19.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 24.4 not above 25",
    "IV rank 19.9 not above 30",
    "RSI 70.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 24.4 not above 25",
    "IV rank 19.9 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 272.1,
   "sma50": 240.87,
   "sma200": 194.55,
   "rsi": 64.1,
   "adx": 13.3,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "ADX 13.3 not above 25",
    "PEG unavailable",
    "RSI 64.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 13.3 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 93.3,
   "sma50": 119.37,
   "sma200": 162.07,
   "rsi": 39.5,
   "adx": 34.1,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.5 too high for a put",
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
   "price": 62.42,
   "sma50": 95.14,
   "sma200": 123.13,
   "rsi": 37.9,
   "adx": 42.4,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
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
   "price": 4.47,
   "sma50": 5.92,
   "sma200": 10.13,
   "rsi": 39.6,
   "adx": 21.7,
   "bar": "2026-12-30",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25",
    "PEG unavailable",
    "RSI 39.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 70.28,
   "sma50": 77.0,
   "sma200": 90.07,
   "rsi": 44.7,
   "adx": 17.2,
   "bar": "2026-12-30",
   "peg": 0.37,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25",
    "IV rank 25.2 not above 30",
    "RSI 44.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25",
    "IV rank 25.2 not above 30",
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
