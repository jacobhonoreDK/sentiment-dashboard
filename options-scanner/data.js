window.SCANNER_DATA = {
 "generatedAt": "2026-12-01T13:52:26Z",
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
   "price": 152.55,
   "sma50": 200.88,
   "sma200": 202.5,
   "rsi": 39.3,
   "adx": 46.5,
   "bar": "2026-11-30",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 70.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 130.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.16,
    "mid": 2.77,
    "roc": 17.3,
    "capital": 13000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.3 too high for a put"
   ],
   "call": {
    "strike": 185.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.16,
    "mid": 2.23,
    "roc": 17.7,
    "capital": 15255
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 427.78,
   "sma50": 543.3,
   "sma200": 435.12,
   "rsi": 41.3,
   "adx": 21.7,
   "bar": "2026-11-30",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 57.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 350.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.16,
    "mid": 9.68,
    "roc": 22.4,
    "capital": 35000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25",
    "RSI 41.3 too high for a put"
   ],
   "call": {
    "strike": 550.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": 0.18,
    "mid": 8.9,
    "roc": 16.9,
    "capital": 42778
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 21.7 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 487.2,
   "sma50": 519.32,
   "sma200": 445.75,
   "rsi": 38.3,
   "adx": 19.4,
   "bar": "2026-11-30",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 455.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": -0.24,
    "mid": 7.65,
    "roc": 20.5,
    "capital": 45500
   },
   "putFails": [
    "ADX 19.4 not above 25",
    "RSI 38.3 too high for a put"
   ],
   "call": null,
   "callFails": [
    "ADX 19.4 not above 25",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 633.47,
   "sma50": 670.7,
   "sma200": 627.25,
   "rsi": 51.4,
   "adx": 25.8,
   "bar": "2026-11-30",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 565.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.19,
    "mid": 10.85,
    "roc": 15.6,
    "capital": 56500
   },
   "putFails": [
    "RSI 51.4 too high for a put"
   ],
   "call": {
    "strike": 700.0,
    "exp": "2026-12-31",
    "dte": 30,
    "delta": 0.22,
    "mid": 8.05,
    "roc": 15.5,
    "capital": 63347
   },
   "callFails": [],
   "result": "Qualifies"
  },
  {
   "ticker": "GOOGL",
   "price": 295.16,
   "sma50": 315.71,
   "sma200": 336.07,
   "rsi": 51.1,
   "adx": 20.8,
   "bar": "2026-11-30",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.23,
    "mid": 5.62,
    "roc": 16.9,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 20.8 not above 25",
    "RSI 51.1 too high for a put"
   ],
   "call": {
    "strike": 325.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": 0.25,
    "mid": 4.7,
    "roc": 12.9,
    "capital": 29516
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 20.8 not above 25",
    "best ROC 12.9% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 258.74,
   "sma50": 255.27,
   "sma200": 246.33,
   "rsi": 51.5,
   "adx": 9.3,
   "bar": "2026-11-30",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.21,
    "mid": 4.62,
    "roc": 16.0,
    "capital": 23500
   },
   "putFails": [
    "ADX 9.3 not above 25",
    "RSI 51.5 too high for a put"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": 0.27,
    "mid": 4.03,
    "roc": 12.6,
    "capital": 25874
   },
   "callFails": [
    "ADX 9.3 not above 25",
    "best ROC 12.6% below 15%"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 413.73,
   "sma50": 378.83,
   "sma200": 380.99,
   "rsi": 60.0,
   "adx": 10.5,
   "bar": "2026-11-30",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 36.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 360.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.18,
    "mid": 7.38,
    "roc": 16.6,
    "capital": 36000
   },
   "putFails": [
    "ADX 10.5 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "RSI 60.0 too high for a put"
   ],
   "call": {
    "strike": 470.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": 0.25,
    "mid": 7.97,
    "roc": 15.6,
    "capital": 41373
   },
   "callFails": [
    "ADX 10.5 not above 25",
    "PEG 4.50 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 168.39,
   "sma50": 182.27,
   "sma200": 154.68,
   "rsi": 48.8,
   "adx": 25.0,
   "bar": "2026-11-30",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 35.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 145.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.17,
    "mid": 3.27,
    "roc": 18.3,
    "capital": 14500
   },
   "putFails": [
    "ADX 25.0 not above 25",
    "RSI 48.8 too high for a put"
   ],
   "call": {
    "strike": 190.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": 0.29,
    "mid": 4.78,
    "roc": 23.0,
    "capital": 16839
   },
   "callFails": [
    "ADX 25.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 235.24,
   "sma50": 244.62,
   "sma200": 179.04,
   "rsi": 52.1,
   "adx": 19.0,
   "bar": "2026-11-30",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": null,
   "putFails": [
    "ADX 19.0 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 52.1 too high for a put",
    "no liquid contract in the delta and DTE window"
   ],
   "call": null,
   "callFails": [
    "ADX 19.0 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "no liquid contract in the delta and DTE window"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 103.91,
   "sma50": 156.38,
   "sma200": 171.13,
   "rsi": 30.6,
   "adx": 47.4,
   "bar": "2026-11-30",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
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
   "price": 79.55,
   "sma50": 133.39,
   "sma200": 130.5,
   "rsi": 27.8,
   "adx": 38.5,
   "bar": "2026-11-30",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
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
   "price": 5.77,
   "sma50": 8.35,
   "sma200": 10.5,
   "rsi": 39.4,
   "adx": 32.7,
   "bar": "2026-11-30",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 41.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": null,
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 39.4 too high for a put",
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
   "price": 69.31,
   "sma50": 94.01,
   "sma200": 90.63,
   "rsi": 36.7,
   "adx": 35.1,
   "bar": "2026-11-30",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 41.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-11-30",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": -0.2,
    "mid": 1.74,
    "roc": 23.5,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-15",
    "dte": 45,
    "delta": 0.19,
    "mid": 1.72,
    "roc": 20.1,
    "capital": 6931
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  }
 ],
 "trades": [
  {
   "ticker": "META",
   "strategy": "Covered Call",
   "strike": 700.0,
   "exp": "2026-12-31",
   "dte": 30,
   "delta": 0.22,
   "mid": 8.05,
   "roc": 15.5,
   "capital": 63347,
   "ivr": 54.9,
   "rsi": 51.4,
   "adx": 25.8,
   "price": 633.47,
   "sma50": 670.7,
   "sma200": 627.25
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
