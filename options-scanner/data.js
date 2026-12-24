window.SCANNER_DATA = {
 "generatedAt": "2026-12-24T13:51:53Z",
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
   "ivr": 42.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "RSI 46.7 too high for a put",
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
   "ivr": 27.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "ADX 16.2 not above 25",
    "PEG 14.26 outside 0 to 2.5",
    "IV rank 27.9 not above 30",
    "RSI 53.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 16.2 not above 25",
    "PEG 14.26 outside 0 to 2.5",
    "IV rank 27.9 not above 30",
    "no liquid contract in the delta and DTE window"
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
   "ivr": 35.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "ADX 24.8 not above 25",
    "RSI 46.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 24.8 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 730.22,
   "sma50": 648.91,
   "sma200": 629.26,
   "rsi": 67.5,
   "adx": 23.1,
   "bar": "2026-12-23",
   "peg": 1.54,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "ADX 23.1 not above 25",
    "RSI 67.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 23.1 not above 25",
    "no liquid contract in the delta and DTE window"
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
   "ivr": 27.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 15.6 not above 25",
    "IV rank 27.7 not above 30",
    "RSI 53.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 15.6 not above 25",
    "IV rank 27.7 not above 30",
    "no liquid contract in the delta and DTE window"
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
   "ivr": 12.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "ADX 10.8 not above 25",
    "IV rank 12.4 not above 30",
    "RSI 63.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 10.8 not above 25",
    "IV rank 12.4 not above 30",
    "no liquid contract in the delta and DTE window"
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
   "ivr": 1.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "ADX 12.5 not above 25",
    "PEG 38.59 outside 0 to 2.5",
    "IV rank 1.8 not above 30",
    "RSI 55.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.5 not above 25",
    "PEG 38.59 outside 0 to 2.5",
    "IV rank 1.8 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 207.83,
   "sma50": 180.44,
   "sma200": 158.64,
   "rsi": 68.6,
   "adx": 20.7,
   "bar": "2026-12-23",
   "peg": 1.4,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 10.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "ADX 20.7 not above 25",
    "IV rank 10.8 not above 30",
    "RSI 68.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 20.7 not above 25",
    "IV rank 10.8 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 257.07,
   "sma50": 238.77,
   "sma200": 191.46,
   "rsi": 57.7,
   "adx": 12.4,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "ADX 12.4 not above 25",
    "PEG unavailable",
    "RSI 57.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.4 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 98.23,
   "sma50": 125.55,
   "sma200": 164.08,
   "rsi": 42.8,
   "adx": 40.0,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.8 too high for a put",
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
   "ivr": 41.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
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
   "price": 4.77,
   "sma50": 6.17,
   "sma200": 10.22,
   "rsi": 42.5,
   "adx": 25.8,
   "bar": "2026-12-23",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.5 too high for a put",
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
   "price": 75.76,
   "sma50": 79.15,
   "sma200": 90.12,
   "rsi": 53.8,
   "adx": 20.3,
   "bar": "2026-12-23",
   "peg": 0.4,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 17.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-23",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 20.3 not above 25",
    "IV rank 17.4 not above 30",
    "RSI 53.8 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 20.3 not above 25",
    "IV rank 17.4 not above 30",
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
