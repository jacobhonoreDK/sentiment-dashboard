window.SCANNER_DATA = {
 "generatedAt": "2026-12-30T13:52:30Z",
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
   "price": 140.11,
   "sma50": 164.22,
   "sma200": 197.66,
   "rsi": 46.2,
   "adx": 29.8,
   "bar": "2026-12-29",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.19,
    "mid": 2.21,
    "roc": 21.5,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.2 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": 0.2,
    "mid": 2.01,
    "roc": 17.5,
    "capital": 14011
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 476.95,
   "sma50": 482.85,
   "sma200": 460.93,
   "rsi": 51.1,
   "adx": 14.2,
   "bar": "2026-12-29",
   "peg": 13.67,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "ADX 14.2 not above 25",
    "PEG 13.67 outside 0 to 2.5",
    "RSI 51.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 14.2 not above 25",
    "PEG 13.67 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 461.84,
   "sma50": 492.8,
   "sma200": 451.11,
   "rsi": 47.5,
   "adx": 20.3,
   "bar": "2026-12-29",
   "peg": 1.47,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "ADX 20.3 not above 25",
    "RSI 47.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 20.3 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 722.07,
   "sma50": 649.0,
   "sma200": 630.66,
   "rsi": 63.0,
   "adx": 25.8,
   "bar": "2026-12-29",
   "peg": 1.56,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 52.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 665.0,
    "exp": "2027-02-05",
    "dte": 37,
    "delta": -0.27,
    "mid": 18.9,
    "roc": 28.0,
    "capital": 66500
   },
   "putFails": [
    "RSI 63.0 too high for a put"
   ],
   "call": null,
   "callFails": [
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 285.55,
   "sma50": 290.34,
   "sma200": 333.75,
   "rsi": 50.0,
   "adx": 13.9,
   "bar": "2026-12-29",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 32.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 13.9 not above 25",
    "RSI 50.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 13.9 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 273.99,
   "sma50": 258.56,
   "sma200": 251.54,
   "rsi": 63.4,
   "adx": 12.9,
   "bar": "2026-12-29",
   "peg": 0.6,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 17.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "ADX 12.9 not above 25",
    "IV rank 17.0 not above 30",
    "RSI 63.4 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.9 not above 25",
    "IV rank 17.0 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 384.24,
   "sma50": 384.03,
   "sma200": 378.84,
   "rsi": 50.8,
   "adx": 10.8,
   "bar": "2026-12-29",
   "peg": 38.03,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "ADX 10.8 not above 25",
    "PEG 38.03 outside 0 to 2.5",
    "RSI 50.8 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 10.8 not above 25",
    "PEG 38.03 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 208.53,
   "sma50": 181.16,
   "sma200": 159.47,
   "rsi": 68.2,
   "adx": 23.2,
   "bar": "2026-12-29",
   "peg": 1.4,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 11.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": {
    "strike": 195.0,
    "exp": "2027-01-29",
    "dte": 30,
    "delta": -0.27,
    "mid": 4.47,
    "roc": 27.9,
    "capital": 19500
   },
   "putFails": [
    "ADX 23.2 not above 25",
    "IV rank 11.7 not above 30",
    "RSI 68.2 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 23.2 not above 25",
    "IV rank 11.7 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 263.13,
   "sma50": 239.99,
   "sma200": 193.72,
   "rsi": 60.3,
   "adx": 12.3,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "ADX 12.3 not above 25",
    "PEG unavailable",
    "RSI 60.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.3 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 96.4,
   "sma50": 120.88,
   "sma200": 162.62,
   "rsi": 42.0,
   "adx": 35.0,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.0 too high for a put",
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
   "price": 62.61,
   "sma50": 96.62,
   "sma200": 123.55,
   "rsi": 38.0,
   "adx": 43.6,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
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
   "price": 4.74,
   "sma50": 5.98,
   "sma200": 10.16,
   "rsi": 42.6,
   "adx": 22.4,
   "bar": "2026-12-29",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 22.4 not above 25",
    "PEG unavailable",
    "RSI 42.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 22.4 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 72.07,
   "sma50": 77.52,
   "sma200": 90.09,
   "rsi": 47.4,
   "adx": 18.3,
   "bar": "2026-12-29",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 20.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-29",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 18.3 not above 25",
    "IV rank 20.0 not above 30",
    "RSI 47.4 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 18.3 not above 25",
    "IV rank 20.0 not above 30",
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
