window.SCANNER_DATA = {
 "generatedAt": "2026-12-21T13:52:15Z",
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
   "price": 141.22,
   "sma50": 174.14,
   "sma200": 198.93,
   "rsi": 46.1,
   "adx": 41.3,
   "bar": "2026-12-18",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.18,
    "mid": 2.39,
    "roc": 21.8,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.1 too high for a put"
   ],
   "call": {
    "strike": 170.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": 0.18,
    "mid": 2.32,
    "roc": 15.4,
    "capital": 14122
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 512.84,
   "sma50": 494.03,
   "sma200": 452.35,
   "rsi": 57.6,
   "adx": 17.5,
   "bar": "2026-12-18",
   "peg": 14.32,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 470.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": -0.29,
    "mid": 22.8,
    "roc": 45.4,
    "capital": 47000
   },
   "putFails": [
    "ADX 17.5 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "RSI 57.6 too high for a put"
   ],
   "call": {
    "strike": 590.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": 0.28,
    "mid": 15.53,
    "roc": 28.3,
    "capital": 51284
   },
   "callFails": [
    "ADX 17.5 not above 25",
    "PEG 14.32 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 452.15,
   "sma50": 501.83,
   "sma200": 449.39,
   "rsi": 43.2,
   "adx": 29.5,
   "bar": "2026-12-18",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "RSI 43.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 712.46,
   "sma50": 649.7,
   "sma200": 628.06,
   "rsi": 64.8,
   "adx": 18.6,
   "bar": "2026-12-18",
   "peg": 1.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 665.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.22,
    "mid": 9.55,
    "roc": 16.4,
    "capital": 66500
   },
   "putFails": [
    "ADX 18.6 not above 25",
    "RSI 64.8 too high for a put"
   ],
   "call": {
    "strike": 790.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.23,
    "mid": 10.2,
    "roc": 16.3,
    "capital": 71246
   },
   "callFails": [
    "ADX 18.6 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 282.49,
   "sma50": 297.49,
   "sma200": 334.19,
   "rsi": 49.4,
   "adx": 17.2,
   "bar": "2026-12-18",
   "peg": 0.49,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25",
    "RSI 49.4 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.26,
    "mid": 4.9,
    "roc": 19.8,
    "capital": 28249
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.2 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 264.38,
   "sma50": 256.59,
   "sma200": 249.71,
   "rsi": 57.1,
   "adx": 8.8,
   "bar": "2026-12-18",
   "peg": 0.57,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 23.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "ADX 8.8 not above 25",
    "IV rank 23.8 not above 30",
    "RSI 57.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 8.8 not above 25",
    "IV rank 23.8 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 393.33,
   "sma50": 381.61,
   "sma200": 379.07,
   "rsi": 55.3,
   "adx": 13.7,
   "bar": "2026-12-18",
   "peg": 37.07,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 10.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": {
    "strike": 355.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": -0.18,
    "mid": 4.75,
    "roc": 15.3,
    "capital": 35500
   },
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 10.9 not above 30",
    "RSI 55.3 too high for a put"
   ],
   "call": {
    "strike": 440.0,
    "exp": "2027-01-22",
    "dte": 32,
    "delta": 0.22,
    "mid": 5.6,
    "roc": 16.2,
    "capital": 39333
   },
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 10.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 204.26,
   "sma50": 180.56,
   "sma200": 157.86,
   "rsi": 67.6,
   "adx": 16.5,
   "bar": "2026-12-18",
   "peg": 1.32,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 17.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "ADX 16.5 not above 25",
    "IV rank 17.9 not above 30",
    "RSI 67.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 39,
    "delta": 0.27,
    "mid": 4.35,
    "roc": 19.9,
    "capital": 20426
   },
   "callFails": [
    "ADX 16.5 not above 25",
    "IV rank 17.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 255.14,
   "sma50": 239.43,
   "sma200": 189.26,
   "rsi": 57.2,
   "adx": 13.2,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "ADX 13.2 not above 25",
    "PEG unavailable",
    "RSI 57.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 13.2 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 93.67,
   "sma50": 130.54,
   "sma200": 165.58,
   "rsi": 38.4,
   "adx": 44.1,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 38.4 too high for a put",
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
   "price": 59.15,
   "sma50": 106.97,
   "sma200": 125.82,
   "rsi": 31.3,
   "adx": 48.0,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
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
   "price": 5.04,
   "sma50": 6.45,
   "sma200": 10.27,
   "rsi": 43.9,
   "adx": 27.7,
   "bar": "2026-12-18",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 43.9 too high for a put",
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
   "price": 73.14,
   "sma50": 81.2,
   "sma200": 90.16,
   "rsi": 50.3,
   "adx": 23.5,
   "bar": "2026-12-18",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-18",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 23.5 not above 25",
    "IV rank 25.5 not above 30",
    "RSI 50.3 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "ADX 23.5 not above 25",
    "IV rank 25.5 not above 30",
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
