window.SCANNER_DATA = {
 "generatedAt": "2026-12-08T13:52:04Z",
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
   "price": 130.87,
   "sma50": 192.83,
   "sma200": 201.48,
   "rsi": 31.8,
   "adx": 43.7,
   "bar": "2026-12-07",
   "peg": 0.17,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 90.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 110.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.16,
    "mid": 2.65,
    "roc": 28.4,
    "capital": 11000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 165.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.17,
    "mid": 2.23,
    "roc": 16.4,
    "capital": 13087
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 428.69,
   "sma50": 526.86,
   "sma200": 441.51,
   "rsi": 42.9,
   "adx": 19.0,
   "bar": "2026-12-07",
   "peg": 13.85,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 64.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 350.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.16,
    "mid": 10.12,
    "roc": 27.8,
    "capital": 35000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 19.0 not above 25",
    "PEG 13.85 outside 0 to 2.5",
    "RSI 42.9 too high for a put"
   ],
   "call": {
    "strike": 560.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.15,
    "mid": 7.15,
    "roc": 16.0,
    "capital": 42869
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 19.0 not above 25",
    "PEG 13.85 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 458.57,
   "sma50": 515.59,
   "sma200": 447.43,
   "rsi": 32.5,
   "adx": 25.6,
   "bar": "2026-12-07",
   "peg": 1.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 435.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.3,
    "mid": 10.65,
    "roc": 23.5,
    "capital": 43500
   },
   "putFails": [],
   "call": {
    "strike": 495.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.28,
    "mid": 8.1,
    "roc": 17.0,
    "capital": 45857
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "META",
   "price": 650.6,
   "sma50": 659.64,
   "sma200": 627.13,
   "rsi": 55.1,
   "adx": 19.9,
   "bar": "2026-12-07",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.4,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 590.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": -0.18,
    "mid": 7.9,
    "roc": 15.8,
    "capital": 59000
   },
   "putFails": [
    "ADX 19.9 not above 25",
    "RSI 55.1 too high for a put"
   ],
   "call": {
    "strike": 745.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.2,
    "mid": 8.3,
    "roc": 15.0,
    "capital": 65060
   },
   "callFails": [
    "ADX 19.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 287.75,
   "sma50": 310.23,
   "sma200": 335.7,
   "rsi": 47.1,
   "adx": 15.9,
   "bar": "2026-12-07",
   "peg": 0.51,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 65.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25",
    "RSI 47.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": {
    "strike": 315.0,
    "exp": "2027-01-08",
    "dte": 31,
    "delta": 0.25,
    "mid": 4.05,
    "roc": 16.6,
    "capital": 28775
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 255.26,
   "sma50": 255.91,
   "sma200": 247.7,
   "rsi": 48.6,
   "adx": 8.5,
   "bar": "2026-12-07",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 240.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.27,
    "mid": 5.5,
    "roc": 22.0,
    "capital": 24000
   },
   "putFails": [
    "ADX 8.5 not above 25",
    "RSI 48.6 too high for a put"
   ],
   "call": {
    "strike": 275.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.3,
    "mid": 4.85,
    "roc": 18.3,
    "capital": 25526
   },
   "callFails": [
    "ADX 8.5 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 368.12,
   "sma50": 382.2,
   "sma200": 380.94,
   "rsi": 43.1,
   "adx": 11.7,
   "bar": "2026-12-07",
   "peg": 41.87,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 49.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 315.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.17,
    "mid": 6.95,
    "roc": 21.2,
    "capital": 31500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 11.7 not above 25",
    "PEG 41.87 outside 0 to 2.5",
    "RSI 43.1 too high for a put"
   ],
   "call": {
    "strike": 410.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.27,
    "mid": 7.07,
    "roc": 18.5,
    "capital": 36812
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 11.7 not above 25",
    "PEG 41.87 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 177.56,
   "sma50": 181.46,
   "sma200": 155.83,
   "rsi": 53.6,
   "adx": 18.9,
   "bar": "2026-12-07",
   "peg": 1.23,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 48.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 150.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.15,
    "mid": 3.04,
    "roc": 19.5,
    "capital": 15000
   },
   "putFails": [
    "ADX 18.9 not above 25",
    "RSI 53.6 too high for a put"
   ],
   "call": {
    "strike": 200.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": 0.28,
    "mid": 4.62,
    "roc": 25.0,
    "capital": 17756
   },
   "callFails": [
    "ADX 18.9 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 245.47,
   "sma50": 244.28,
   "sma200": 182.74,
   "rsi": 53.1,
   "adx": 16.5,
   "bar": "2026-12-07",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": null,
   "putFails": [
    "ADX 16.5 not above 25",
    "PEG unavailable",
    "RSI 53.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 16.5 not above 25",
    "PEG unavailable",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 98.55,
   "sma50": 146.59,
   "sma200": 169.5,
   "rsi": 34.6,
   "adx": 49.5,
   "bar": "2026-12-07",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 79.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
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
   "price": 65.07,
   "sma50": 124.42,
   "sma200": 129.1,
   "rsi": 25.7,
   "adx": 42.8,
   "bar": "2026-12-07",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 73.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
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
   "price": 4.75,
   "sma50": 7.6,
   "sma200": 10.45,
   "rsi": 33.7,
   "adx": 30.0,
   "bar": "2026-12-07",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 78.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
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
   "price": 69.09,
   "sma50": 89.01,
   "sma200": 90.54,
   "rsi": 39.0,
   "adx": 30.3,
   "bar": "2026-12-07",
   "peg": 0.39,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-07",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-15",
    "dte": 38,
    "delta": -0.22,
    "mid": 2.4,
    "roc": 38.3,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.0 too high for a put"
   ],
   "call": null,
   "callFails": [
    "below 200-day SMA",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "MSFT",
   "strategy": "Cash-Secured Put",
   "strike": 435.0,
   "exp": "2027-01-15",
   "dte": 38,
   "delta": -0.3,
   "mid": 10.65,
   "roc": 23.5,
   "capital": 43500,
   "ivr": 63.5,
   "rsi": 32.5,
   "adx": 25.6,
   "price": 458.57,
   "sma50": 515.59,
   "sma200": 447.43
  },
  {
   "ticker": "MSFT",
   "strategy": "Covered Call",
   "strike": 495.0,
   "exp": "2027-01-15",
   "dte": 38,
   "delta": 0.28,
   "mid": 8.1,
   "roc": 17.0,
   "capital": 45857,
   "ivr": 63.5,
   "rsi": 32.5,
   "adx": 25.6,
   "price": 458.57,
   "sma50": 515.59,
   "sma200": 447.43
  }
 ],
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
