window.SCANNER_DATA = {
 "generatedAt": "2026-12-22T13:52:08Z",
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
   "price": 141.44,
   "sma50": 172.38,
   "sma200": 198.75,
   "rsi": 46.2,
   "adx": 39.0,
   "bar": "2026-12-21",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 120.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.16,
    "mid": 2.57,
    "roc": 25.2,
    "capital": 12000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 46.2 too high for a put"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.23,
    "mid": 1.8,
    "roc": 15.0,
    "capital": 14144
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 504.94,
   "sma50": 491.97,
   "sma200": 453.91,
   "rsi": 56.2,
   "adx": 17.6,
   "bar": "2026-12-21",
   "peg": 14.32,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 28.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 440.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.24,
    "mid": 19.45,
    "roc": 42.5,
    "capital": 44000
   },
   "putFails": [
    "ADX 17.6 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "IV rank 28.7 not above 30",
    "RSI 56.2 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 17.6 not above 25",
    "PEG 14.32 outside 0 to 2.5",
    "IV rank 28.7 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 458.76,
   "sma50": 500.31,
   "sma200": 449.64,
   "rsi": 46.0,
   "adx": 27.7,
   "bar": "2026-12-21",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": null,
   "putFails": [
    "RSI 46.0 too high for a put",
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
   "price": 722.49,
   "sma50": 649.78,
   "sma200": 628.45,
   "rsi": 66.5,
   "adx": 20.3,
   "bar": "2026-12-21",
   "peg": 1.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 660.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.19,
    "mid": 8.45,
    "roc": 15.1,
    "capital": 66000
   },
   "putFails": [
    "ADX 20.3 not above 25",
    "RSI 66.5 too high for a put"
   ],
   "call": {
    "strike": 785.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.25,
    "mid": 9.5,
    "roc": 15.5,
    "capital": 72249
   },
   "callFails": [
    "ADX 20.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 290.16,
   "sma50": 296.26,
   "sma200": 334.15,
   "rsi": 54.2,
   "adx": 16.7,
   "bar": "2026-12-21",
   "peg": 0.49,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 16.7 not above 25",
    "RSI 54.2 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 310.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.26,
    "mid": 3.58,
    "roc": 14.5,
    "capital": 29016
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.7 not above 25",
    "best ROC 14.5% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 269.62,
   "sma50": 256.74,
   "sma200": 249.99,
   "rsi": 60.7,
   "adx": 9.3,
   "bar": "2026-12-21",
   "peg": 0.57,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 18.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 250.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.21,
    "mid": 3.5,
    "roc": 13.4,
    "capital": 25000
   },
   "putFails": [
    "ADX 9.3 not above 25",
    "IV rank 18.9 not above 30",
    "RSI 60.7 too high for a put",
    "best ROC 13.4% below 15%"
   ],
   "call": null,
   "callFails": [
    "ADX 9.3 not above 25",
    "IV rank 18.9 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 391.54,
   "sma50": 381.78,
   "sma200": 379.05,
   "rsi": 54.6,
   "adx": 13.6,
   "bar": "2026-12-21",
   "peg": 37.07,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 7.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 345.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": -0.15,
    "mid": 4.45,
    "roc": 15.2,
    "capital": 34500
   },
   "putFails": [
    "ADX 13.6 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 7.6 not above 30",
    "RSI 54.6 too high for a put"
   ],
   "call": {
    "strike": 425.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.25,
    "mid": 5.47,
    "roc": 16.5,
    "capital": 39154
   },
   "callFails": [
    "ADX 13.6 not above 25",
    "PEG 37.07 outside 0 to 2.5",
    "IV rank 7.6 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 207.04,
   "sma50": 180.52,
   "sma200": 158.11,
   "rsi": 68.8,
   "adx": 18.2,
   "bar": "2026-12-21",
   "peg": 1.32,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 11.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": {
    "strike": 185.0,
    "exp": "2027-01-29",
    "dte": 38,
    "delta": -0.22,
    "mid": 5.1,
    "roc": 26.5,
    "capital": 18500
   },
   "putFails": [
    "ADX 18.2 not above 25",
    "IV rank 11.1 not above 30",
    "RSI 68.8 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 18.2 not above 25",
    "IV rank 11.1 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 256.12,
   "sma50": 239.05,
   "sma200": 190.0,
   "rsi": 57.6,
   "adx": 12.9,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": null,
   "putFails": [
    "ADX 12.9 not above 25",
    "PEG unavailable",
    "RSI 57.6 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 12.9 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 96.83,
   "sma50": 128.89,
   "sma200": 165.08,
   "rsi": 41.4,
   "adx": 42.7,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 41.4 too high for a put",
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
   "price": 57.98,
   "sma50": 105.04,
   "sma200": 125.44,
   "rsi": 30.6,
   "adx": 48.0,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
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
   "price": 4.57,
   "sma50": 6.35,
   "sma200": 10.26,
   "rsi": 39.7,
   "adx": 26.9,
   "bar": "2026-12-21",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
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
   "price": 75.05,
   "sma50": 80.52,
   "sma200": 90.15,
   "rsi": 52.8,
   "adx": 22.3,
   "bar": "2026-12-21",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 22.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-21",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 22.3 not above 25",
    "IV rank 22.3 not above 30",
    "RSI 52.8 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-22",
    "dte": 31,
    "delta": 0.16,
    "mid": 0.95,
    "roc": 14.8,
    "capital": 7505
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 22.3 not above 25",
    "IV rank 22.3 not above 30",
    "best ROC 14.8% below 15%"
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
