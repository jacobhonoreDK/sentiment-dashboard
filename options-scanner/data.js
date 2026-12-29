window.SCANNER_DATA = {
 "generatedAt": "2026-12-29T13:52:04Z",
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
   "price": 141.85,
   "sma50": 165.7,
   "sma200": 197.86,
   "rsi": 47.4,
   "adx": 31.6,
   "bar": "2026-12-28",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": -0.17,
    "mid": 2.14,
    "roc": 20.2,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 47.4 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.23,
    "mid": 2.4,
    "roc": 19.9,
    "capital": 14185
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 484.13,
   "sma50": 483.88,
   "sma200": 459.51,
   "rsi": 52.5,
   "adx": 14.9,
   "bar": "2026-12-28",
   "peg": 13.59,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "ADX 14.9 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "RSI 52.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 14.9 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 463.73,
   "sma50": 494.14,
   "sma200": 450.78,
   "rsi": 48.4,
   "adx": 21.6,
   "bar": "2026-12-28",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "ADX 21.6 not above 25",
    "RSI 48.4 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 21.6 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 729.11,
   "sma50": 648.75,
   "sma200": 630.12,
   "rsi": 65.6,
   "adx": 25.3,
   "bar": "2026-12-28",
   "peg": 1.56,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "RSI 65.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 290.16,
   "sma50": 291.44,
   "sma200": 333.83,
   "rsi": 53.7,
   "adx": 14.8,
   "bar": "2026-12-28",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 14.8 not above 25",
    "RSI 53.7 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-29",
    "dte": 31,
    "delta": 0.27,
    "mid": 3.78,
    "roc": 15.3,
    "capital": 29016
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 14.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 274.04,
   "sma50": 258.08,
   "sma200": 251.21,
   "rsi": 63.5,
   "adx": 12.3,
   "bar": "2026-12-28",
   "peg": 0.6,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 16.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "ADX 12.3 not above 25",
    "IV rank 16.8 not above 30",
    "RSI 63.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.3 not above 25",
    "IV rank 16.8 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 385.83,
   "sma50": 383.44,
   "sma200": 378.87,
   "rsi": 51.5,
   "adx": 11.5,
   "bar": "2026-12-28",
   "peg": 38.79,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "ADX 11.5 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 28.1 not above 30",
    "RSI 51.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 11.5 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 28.1 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 206.82,
   "sma50": 180.71,
   "sma200": 159.18,
   "rsi": 67.2,
   "adx": 22.5,
   "bar": "2026-12-28",
   "peg": 1.4,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 11.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "ADX 22.5 not above 25",
    "IV rank 11.8 not above 30",
    "RSI 67.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 22.5 not above 25",
    "IV rank 11.8 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 259.28,
   "sma50": 239.28,
   "sma200": 192.95,
   "rsi": 58.5,
   "adx": 12.1,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 38.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "ADX 12.1 not above 25",
    "PEG unavailable",
    "RSI 58.5 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.1 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 98.08,
   "sma50": 122.41,
   "sma200": 163.12,
   "rsi": 43.3,
   "adx": 36.3,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 43.3 too high for a put",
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
   "price": 63.6,
   "sma50": 98.1,
   "sma200": 123.94,
   "rsi": 38.9,
   "adx": 45.0,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 38.9 too high for a put",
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
   "price": 4.95,
   "sma50": 6.03,
   "sma200": 10.18,
   "rsi": 45.0,
   "adx": 23.7,
   "bar": "2026-12-28",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 23.7 not above 25",
    "PEG unavailable",
    "RSI 45.0 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 23.7 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 73.83,
   "sma50": 78.06,
   "sma200": 90.1,
   "rsi": 50.2,
   "adx": 19.4,
   "bar": "2026-12-28",
   "peg": 0.41,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 19.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-28",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 19.4 not above 25",
    "IV rank 19.9 not above 30",
    "RSI 50.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 19.4 not above 25",
    "IV rank 19.9 not above 30",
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
