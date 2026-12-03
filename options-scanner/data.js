window.SCANNER_DATA = {
 "generatedAt": "2026-12-03T18:11:08Z",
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
   "price": 150.38,
   "sma50": 196.42,
   "sma200": 202.02,
   "rsi": 39.1,
   "adx": 43.6,
   "bar": "2026-12-03",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 55.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 130.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.17,
    "mid": 2.62,
    "roc": 20.5,
    "capital": 13000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.1 too high for a put"
   ],
   "call": {
    "strike": 180.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.18,
    "mid": 2.45,
    "roc": 16.5,
    "capital": 15038
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 487.03,
   "sma50": 534.39,
   "sma200": 439.11,
   "rsi": 50.3,
   "adx": 19.5,
   "bar": "2026-12-03",
   "peg": 0.4,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 405.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.15,
    "mid": 9.6,
    "roc": 24.0,
    "capital": 40500
   },
   "putFails": [
    "ADX 19.5 not above 25",
    "RSI 50.3 too high for a put"
   ],
   "call": {
    "strike": 600.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.18,
    "mid": 8.65,
    "roc": 18.0,
    "capital": 48703
   },
   "callFails": [
    "ADX 19.5 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 468.32,
   "sma50": 517.72,
   "sma200": 446.87,
   "rsi": 32.1,
   "adx": 22.3,
   "bar": "2026-12-03",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 435.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.21,
    "mid": 6.62,
    "roc": 15.4,
    "capital": 43500
   },
   "putFails": [
    "ADX 22.3 not above 25"
   ],
   "call": {
    "strike": 500.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.29,
    "mid": 7.68,
    "roc": 16.6,
    "capital": 46832
   },
   "callFails": [
    "ADX 22.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 632.24,
   "sma50": 664.8,
   "sma200": 627.27,
   "rsi": 50.4,
   "adx": 22.7,
   "bar": "2026-12-03",
   "peg": 0.73,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 570.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.18,
    "mid": 8.95,
    "roc": 15.9,
    "capital": 57000
   },
   "putFails": [
    "ADX 22.7 not above 25",
    "RSI 50.4 too high for a put"
   ],
   "call": {
    "strike": 695.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.26,
    "mid": 10.27,
    "roc": 16.5,
    "capital": 63224
   },
   "callFails": [
    "ADX 22.7 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 290.95,
   "sma50": 312.48,
   "sma200": 335.92,
   "rsi": 48.6,
   "adx": 17.7,
   "bar": "2026-12-03",
   "peg": 0.94,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 45.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 270.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.21,
    "mid": 4.28,
    "roc": 16.1,
    "capital": 27000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.7 not above 25",
    "RSI 48.6 too high for a put"
   ],
   "call": {
    "strike": 315.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.26,
    "mid": 4.58,
    "roc": 15.9,
    "capital": 29095
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.7 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 260.48,
   "sma50": 255.73,
   "sma200": 247.23,
   "rsi": 52.3,
   "adx": 8.3,
   "bar": "2026-12-03",
   "peg": 1.15,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 37.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 245.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.25,
    "mid": 4.57,
    "roc": 18.9,
    "capital": 24500
   },
   "putFails": [
    "ADX 8.3 not above 25",
    "RSI 52.3 too high for a put"
   ],
   "call": {
    "strike": 280.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.27,
    "mid": 3.95,
    "roc": 15.4,
    "capital": 26048
   },
   "callFails": [
    "ADX 8.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 428.3,
   "sma50": 381.69,
   "sma200": 381.18,
   "rsi": 63.6,
   "adx": 11.1,
   "bar": "2026-12-03",
   "peg": 4.5,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 25.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 375.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.16,
    "mid": 6.15,
    "roc": 16.6,
    "capital": 37500
   },
   "putFails": [
    "ADX 11.1 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 25.3 not above 30",
    "RSI 63.6 too high for a put"
   ],
   "call": {
    "strike": 480.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.23,
    "mid": 7.03,
    "roc": 16.6,
    "capital": 42830
   },
   "callFails": [
    "ADX 11.1 not above 25",
    "PEG 4.50 outside 0 to 2.5",
    "IV rank 25.3 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 183.01,
   "sma50": 182.02,
   "sma200": 155.41,
   "rsi": 57.9,
   "adx": 21.5,
   "bar": "2026-12-03",
   "peg": 1.26,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 27.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 160.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.17,
    "mid": 2.95,
    "roc": 18.7,
    "capital": 16000
   },
   "putFails": [
    "ADX 21.5 not above 25",
    "IV rank 27.0 not above 30",
    "RSI 57.9 too high for a put"
   ],
   "call": {
    "strike": 210.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.23,
    "mid": 3.5,
    "roc": 16.2,
    "capital": 18301
   },
   "callFails": [
    "ADX 21.5 not above 25",
    "IV rank 27.0 not above 30"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 276.35,
   "sma50": 244.36,
   "sma200": 181.21,
   "rsi": 66.5,
   "adx": 17.4,
   "bar": "2026-12-03",
   "peg": 5.92,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 235.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.16,
    "mid": 5.28,
    "roc": 22.8,
    "capital": 23500
   },
   "putFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5",
    "RSI 66.5 too high for a put"
   ],
   "call": {
    "strike": 340.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.2,
    "mid": 6.12,
    "roc": 18.8,
    "capital": 27635
   },
   "callFails": [
    "ADX 17.4 not above 25",
    "PEG 5.92 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.8,
   "sma50": 150.69,
   "sma200": 170.24,
   "rsi": 30.3,
   "adx": 48.0,
   "bar": "2026-12-03",
   "peg": 0.45,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.18,
    "mid": 3.13,
    "roc": 39.7,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 130.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.15,
    "mid": 1.76,
    "roc": 18.2,
    "capital": 9780
   },
   "callFails": [
    "below 200-day SMA"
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
   "put": {
    "strike": 50.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": -0.15,
    "mid": 3.15,
    "roc": 53.5,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 105.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.17,
    "mid": 1.93,
    "roc": 23.1,
    "capital": 7096
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 5.95,
   "sma50": 7.92,
   "sma200": 10.48,
   "rsi": 42.6,
   "adx": 29.4,
   "bar": "2026-12-03",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 34.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 5.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.23,
    "mid": 0.3,
    "roc": 59.8,
    "capital": 500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 42.6 too high for a put"
   ],
   "call": {
    "strike": 9.0,
    "exp": "2027-01-15",
    "dte": 43,
    "delta": 0.15,
    "mid": 0.15,
    "roc": 20.7,
    "capital": 595
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 72.51,
   "sma50": 91.04,
   "sma200": 90.6,
   "rsi": 42.7,
   "adx": 31.3,
   "bar": "2026-12-03",
   "peg": 1.09,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 30.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-02",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": -0.16,
    "mid": 1.55,
    "roc": 26.3,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 42.7 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-08",
    "dte": 36,
    "delta": 0.18,
    "mid": 1.3,
    "roc": 18.2,
    "capital": 7251
   },
   "callFails": [
    "below 200-day SMA"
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
