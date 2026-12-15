window.SCANNER_DATA = {
 "generatedAt": "2026-12-15T12:41:06Z",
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
   "price": 123.62,
   "sma50": 182.63,
   "sma200": 199.97,
   "rsi": 31.1,
   "adx": 44.5,
   "bar": "2026-12-14",
   "peg": 0.14,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 72.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "ticker": "AMD",
   "price": 408.5,
   "sma50": 507.18,
   "sma200": 446.85,
   "rsi": 41.7,
   "adx": 18.9,
   "bar": "2026-12-14",
   "peg": 11.54,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 59.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "RSI 41.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 18.9 not above 25",
    "PEG 11.54 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 428.19,
   "sma50": 509.25,
   "sma200": 448.81,
   "rsi": 29.1,
   "adx": 28.3,
   "bar": "2026-12-14",
   "peg": 1.36,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 62.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "price": 659.14,
   "sma50": 653.12,
   "sma200": 627.49,
   "rsi": 54.5,
   "adx": 16.3,
   "bar": "2026-12-14",
   "peg": 1.47,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "ADX 16.3 not above 25",
    "RSI 54.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 16.3 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 266.59,
   "sma50": 303.53,
   "sma200": 334.8,
   "rsi": 36.0,
   "adx": 17.4,
   "bar": "2026-12-14",
   "peg": 0.47,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 17.4 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 17.4 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 253.28,
   "sma50": 256.53,
   "sma200": 248.85,
   "rsi": 47.5,
   "adx": 9.0,
   "bar": "2026-12-14",
   "peg": 0.55,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "ADX 9.0 not above 25",
    "RSI 47.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 9.0 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 362.57,
   "sma50": 381.87,
   "sma200": 379.61,
   "rsi": 44.0,
   "adx": 15.9,
   "bar": "2026-12-14",
   "peg": 35.74,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25",
    "PEG 35.74 outside 0 to 2.5",
    "RSI 44.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25",
    "PEG 35.74 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 175.89,
   "sma50": 180.84,
   "sma200": 157.05,
   "rsi": 50.2,
   "adx": 15.5,
   "bar": "2026-12-14",
   "peg": 1.22,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "ADX 15.5 not above 25",
    "RSI 50.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 15.5 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 227.34,
   "sma50": 241.76,
   "sma200": 186.45,
   "rsi": 45.7,
   "adx": 13.7,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable",
    "RSI 45.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 94.69,
   "sma50": 137.76,
   "sma200": 167.68,
   "rsi": 35.5,
   "adx": 45.5,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "price": 59.05,
   "sma50": 115.08,
   "sma200": 127.46,
   "rsi": 26.8,
   "adx": 46.0,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "price": 4.38,
   "sma50": 6.93,
   "sma200": 10.36,
   "rsi": 34.8,
   "adx": 28.7,
   "bar": "2026-12-14",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 67.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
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
   "price": 66.95,
   "sma50": 84.57,
   "sma200": 90.38,
   "rsi": 39.0,
   "adx": 26.8,
   "bar": "2026-12-14",
   "peg": 0.36,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-11",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 39.0 too high for a put",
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
