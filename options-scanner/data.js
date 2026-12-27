window.SCANNER_DATA = {
 "generatedAt": "2026-12-27T16:12:17Z",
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
   "price": 141.83,
   "sma50": 167.21,
   "sma200": 198.07,
   "rsi": 47.4,
   "adx": 33.3,
   "bar": "2026-12-24",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 40.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 125.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.18,
    "mid": 2.37,
    "roc": 21.0,
    "capital": 12500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 47.4 too high for a put"
   ],
   "call": {
    "strike": 160.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.23,
    "mid": 2.48,
    "roc": 19.4,
    "capital": 14183
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 481.1,
   "sma50": 485.44,
   "sma200": 458.08,
   "rsi": 52.0,
   "adx": 15.7,
   "bar": "2026-12-24",
   "peg": 13.59,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 410.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.16,
    "mid": 9.05,
    "roc": 24.4,
    "capital": 41000
   },
   "putFails": [
    "ADX 15.7 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "IV rank 25.8 not above 30",
    "RSI 52.0 too high for a put"
   ],
   "call": {
    "strike": 580.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.16,
    "mid": 6.6,
    "roc": 15.2,
    "capital": 48110
   },
   "callFails": [
    "ADX 15.7 not above 25",
    "PEG 13.59 outside 0 to 2.5",
    "IV rank 25.8 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 466.63,
   "sma50": 495.65,
   "sma200": 450.47,
   "rsi": 49.7,
   "adx": 23.1,
   "bar": "2026-12-24",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 38.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 425.0,
    "exp": "2027-02-05",
    "dte": 40,
    "delta": -0.21,
    "mid": 7.8,
    "roc": 16.7,
    "capital": 42500
   },
   "putFails": [
    "ADX 23.1 not above 25",
    "RSI 49.7 too high for a put"
   ],
   "call": {
    "strike": 505.0,
    "exp": "2027-02-05",
    "dte": 40,
    "delta": 0.29,
    "mid": 8.65,
    "roc": 16.9,
    "capital": 46663
   },
   "callFails": [
    "ADX 23.1 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 736.89,
   "sma50": 648.9,
   "sma200": 629.67,
   "rsi": 68.6,
   "adx": 24.5,
   "bar": "2026-12-24",
   "peg": 1.58,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 29.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 660.0,
    "exp": "2027-02-05",
    "dte": 40,
    "delta": -0.19,
    "mid": 12.78,
    "roc": 17.7,
    "capital": 66000
   },
   "putFails": [
    "ADX 24.5 not above 25",
    "IV rank 29.4 not above 30",
    "RSI 68.6 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 24.5 not above 25",
    "IV rank 29.4 not above 30",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 292.91,
   "sma50": 292.62,
   "sma200": 333.9,
   "rsi": 56.0,
   "adx": 15.4,
   "bar": "2026-12-24",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 26.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 275.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.23,
    "mid": 4.3,
    "roc": 17.3,
    "capital": 27500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.4 not above 25",
    "IV rank 26.4 not above 30",
    "RSI 56.0 too high for a put"
   ],
   "call": {
    "strike": 315.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.26,
    "mid": 4.05,
    "roc": 15.3,
    "capital": 29291
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.4 not above 25",
    "IV rank 26.4 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 274.21,
   "sma50": 257.7,
   "sma200": 250.89,
   "rsi": 63.7,
   "adx": 11.7,
   "bar": "2026-12-24",
   "peg": 0.6,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 8.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 260.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.25,
    "mid": 4.0,
    "roc": 17.0,
    "capital": 26000
   },
   "putFails": [
    "ADX 11.7 not above 25",
    "IV rank 8.0 not above 30",
    "RSI 63.7 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.29,
    "mid": 3.83,
    "roc": 15.4,
    "capital": 27421
   },
   "callFails": [
    "ADX 11.7 not above 25",
    "IV rank 8.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 393.52,
   "sma50": 382.97,
   "sma200": 378.92,
   "rsi": 55.3,
   "adx": 12.3,
   "bar": "2026-12-24",
   "peg": 38.79,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 0.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 345.0,
    "exp": "2027-02-05",
    "dte": 40,
    "delta": -0.17,
    "mid": 6.1,
    "roc": 16.1,
    "capital": 34500
   },
   "putFails": [
    "ADX 12.3 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 0.0 not above 30",
    "RSI 55.3 too high for a put"
   ],
   "call": {
    "strike": 445.0,
    "exp": "2027-02-05",
    "dte": 40,
    "delta": 0.23,
    "mid": 6.5,
    "roc": 15.1,
    "capital": 39352
   },
   "callFails": [
    "ADX 12.3 not above 25",
    "PEG 38.79 outside 0 to 2.5",
    "IV rank 0.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 208.16,
   "sma50": 180.58,
   "sma200": 158.92,
   "rsi": 68.7,
   "adx": 22.0,
   "bar": "2026-12-24",
   "peg": 1.41,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 2.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 185.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.17,
    "mid": 3.07,
    "roc": 18.4,
    "capital": 18500
   },
   "putFails": [
    "ADX 22.0 not above 25",
    "IV rank 2.9 not above 30",
    "RSI 68.7 too high for a put"
   ],
   "call": {
    "strike": 230.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.25,
    "mid": 3.45,
    "roc": 18.3,
    "capital": 20816
   },
   "callFails": [
    "ADX 22.0 not above 25",
    "IV rank 2.9 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 259.64,
   "sma50": 238.98,
   "sma200": 192.21,
   "rsi": 58.8,
   "adx": 12.5,
   "bar": "2026-12-24",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 33.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 225.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.17,
    "mid": 4.4,
    "roc": 21.6,
    "capital": 22500
   },
   "putFails": [
    "ADX 12.5 not above 25",
    "PEG unavailable",
    "RSI 58.8 too high for a put"
   ],
   "call": {
    "strike": 305.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.18,
    "mid": 3.7,
    "roc": 15.8,
    "capital": 25964
   },
   "callFails": [
    "ADX 12.5 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 101.72,
   "sma50": 124.13,
   "sma200": 163.59,
   "rsi": 46.4,
   "adx": 37.9,
   "bar": "2026-12-24",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 85.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.17,
    "mid": 2.52,
    "roc": 32.8,
    "capital": 8500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 46.4 too high for a put"
   ],
   "call": {
    "strike": 130.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.16,
    "mid": 1.77,
    "roc": 19.3,
    "capital": 10172
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 65.9,
   "sma50": 99.85,
   "sma200": 124.31,
   "rsi": 40.7,
   "adx": 46.1,
   "bar": "2026-12-24",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 38.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 55.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.21,
    "mid": 2.67,
    "roc": 53.8,
    "capital": 5500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 40.7 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.17,
    "mid": 1.51,
    "roc": 25.3,
    "capital": 6590
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.9,
   "sma50": 6.1,
   "sma200": 10.2,
   "rsi": 44.3,
   "adx": 24.7,
   "bar": "2026-12-24",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.21,
    "mid": 0.22,
    "roc": 59.5,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 24.7 not above 25",
    "PEG unavailable",
    "RSI 44.3 too high for a put"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.16,
    "mid": 0.11,
    "roc": 24.8,
    "capital": 490
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 24.7 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 76.64,
   "sma50": 78.66,
   "sma200": 90.11,
   "rsi": 55.1,
   "adx": 20.0,
   "bar": "2026-12-24",
   "peg": 0.41,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 15.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-24",
   "put": {
    "strike": 65.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": -0.15,
    "mid": 1.32,
    "roc": 22.5,
    "capital": 6500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 20.0 not above 25",
    "IV rank 15.5 not above 30",
    "RSI 55.1 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-29",
    "dte": 33,
    "delta": 0.21,
    "mid": 1.53,
    "roc": 22.1,
    "capital": 7664
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 20.0 not above 25",
    "IV rank 15.5 not above 30"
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
