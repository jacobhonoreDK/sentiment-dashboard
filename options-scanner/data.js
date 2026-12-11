window.SCANNER_DATA = {
 "generatedAt": "2026-12-11T09:17:36Z",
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
   "price": 125.57,
   "sma50": 186.9,
   "sma200": 200.52,
   "rsi": 31.0,
   "adx": 44.2,
   "bar": "2026-12-10",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 91.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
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
   "price": 407.45,
   "sma50": 515.6,
   "sma200": 444.73,
   "rsi": 41.1,
   "adx": 19.1,
   "bar": "2026-12-10",
   "peg": 12.11,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 19.1 not above 25",
    "PEG 12.11 outside 0 to 2.5",
    "RSI 41.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 19.1 not above 25",
    "PEG 12.11 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 441.6,
   "sma50": 512.5,
   "sma200": 448.44,
   "rsi": 32.2,
   "adx": 26.4,
   "bar": "2026-12-10",
   "peg": 1.45,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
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
   "price": 649.34,
   "sma50": 655.27,
   "sma200": 627.28,
   "rsi": 54.0,
   "adx": 16.8,
   "bar": "2026-12-10",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "ADX 16.8 not above 25",
    "RSI 54.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 16.8 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 271.98,
   "sma50": 306.46,
   "sma200": 335.22,
   "rsi": 38.5,
   "adx": 15.9,
   "bar": "2026-12-10",
   "peg": 0.5,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25",
    "RSI 38.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 249.89,
   "sma50": 256.41,
   "sma200": 248.41,
   "rsi": 44.5,
   "adx": 8.4,
   "bar": "2026-12-10",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "ADX 8.4 not above 25",
    "RSI 44.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 8.4 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 347.87,
   "sma50": 382.13,
   "sma200": 380.11,
   "rsi": 38.1,
   "adx": 14.9,
   "bar": "2026-12-10",
   "peg": 36.29,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 14.9 not above 25",
    "PEG 36.29 outside 0 to 2.5",
    "RSI 38.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 14.9 not above 25",
    "PEG 36.29 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 180.87,
   "sma50": 181.31,
   "sma200": 156.63,
   "rsi": 54.2,
   "adx": 17.4,
   "bar": "2026-12-10",
   "peg": 1.2,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "ADX 17.4 not above 25",
    "RSI 54.2 too high for a put",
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
   "ticker": "CRWD",
   "price": 234.57,
   "sma50": 243.31,
   "sma200": 185.1,
   "rsi": 48.3,
   "adx": 14.0,
   "bar": "2026-12-10",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": null,
   "putFails": [
    "ADX 14.0 not above 25",
    "PEG unavailable",
    "RSI 48.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 14.0 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 100.59,
   "sma50": 141.36,
   "sma200": 168.5,
   "rsi": 38.6,
   "adx": 47.1,
   "bar": "2026-12-10",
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
    "RSI 38.6 too high for a put",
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
   "price": 64.33,
   "sma50": 119.1,
   "sma200": 128.18,
   "rsi": 29.1,
   "adx": 44.7,
   "bar": "2026-12-10",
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
   "price": 5.08,
   "sma50": 7.2,
   "sma200": 10.4,
   "rsi": 39.7,
   "adx": 28.8,
   "bar": "2026-12-10",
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
    "RSI 39.7 too high for a put",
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
   "price": 69.2,
   "sma50": 86.37,
   "sma200": 90.49,
   "rsi": 41.4,
   "adx": 27.7,
   "bar": "2026-12-10",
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
    "RSI 41.4 too high for a put",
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
