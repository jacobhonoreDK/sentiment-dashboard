window.SCANNER_DATA = {
 "generatedAt": "2026-12-04T09:42:26Z",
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
   "price": 150.57,
   "sma50": 196.43,
   "sma200": 202.02,
   "rsi": 39.2,
   "adx": 43.6,
   "bar": "2026-12-03",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 39.2 too high for a put",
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
   "price": 490.43,
   "sma50": 534.46,
   "sma200": 439.13,
   "rsi": 50.7,
   "adx": 19.5,
   "bar": "2026-12-03",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 19.5 not above 25",
    "RSI 50.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 19.5 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 467.11,
   "sma50": 517.7,
   "sma200": 446.86,
   "rsi": 31.8,
   "adx": 22.3,
   "bar": "2026-12-03",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 22.3 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 22.3 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 627.51,
   "sma50": 664.7,
   "sma200": 627.25,
   "rsi": 49.2,
   "adx": 22.7,
   "bar": "2026-12-03",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 22.7 not above 25",
    "RSI 49.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 22.7 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 291.71,
   "sma50": 312.49,
   "sma200": 335.93,
   "rsi": 49.0,
   "adx": 17.7,
   "bar": "2026-12-03",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 17.7 not above 25",
    "RSI 49.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 17.7 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 258.78,
   "sma50": 255.7,
   "sma200": 247.22,
   "rsi": 51.0,
   "adx": 8.3,
   "bar": "2026-12-03",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 8.3 not above 25",
    "RSI 51.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 8.3 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 424.76,
   "sma50": 381.62,
   "sma200": 381.16,
   "rsi": 62.7,
   "adx": 11.1,
   "bar": "2026-12-03",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 11.1 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 25.3 not above 30",
    "RSI 62.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 11.1 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 25.3 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 181.77,
   "sma50": 182.0,
   "sma200": 155.41,
   "rsi": 56.9,
   "adx": 21.5,
   "bar": "2026-12-03",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 21.5 not above 25",
    "IV rank 27.0 not above 30",
    "RSI 56.9 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 21.5 not above 25",
    "IV rank 27.0 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 271.62,
   "sma50": 244.26,
   "sma200": 181.19,
   "rsi": 65.3,
   "adx": 17.4,
   "bar": "2026-12-03",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 65.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.38,
   "sma50": 150.68,
   "sma200": 170.23,
   "rsi": 30.1,
   "adx": 48.0,
   "bar": "2026-12-03",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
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
   "price": 70.96,
   "sma50": 128.24,
   "sma200": 129.76,
   "rsi": 27.4,
   "adx": 40.3,
   "bar": "2026-12-03",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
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
   "price": 5.82,
   "sma50": 7.92,
   "sma200": 10.48,
   "rsi": 41.5,
   "adx": 29.4,
   "bar": "2026-12-03",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 34.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 41.5 too high for a put",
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
   "price": 73.2,
   "sma50": 91.05,
   "sma200": 90.61,
   "rsi": 43.4,
   "adx": 31.3,
   "bar": "2026-12-03",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 43.4 too high for a put",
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
