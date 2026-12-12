window.SCANNER_DATA = {
 "generatedAt": "2026-12-12T03:23:39Z",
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
   "price": 127.53,
   "sma50": 184.84,
   "sma200": 200.23,
   "rsi": 32.6,
   "adx": 44.4,
   "bar": "2026-12-11",
   "peg": 0.15,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 83.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 105.0,
    "exp": "2027-01-22",
    "dte": 42,
    "delta": -0.16,
    "mid": 2.77,
    "roc": 22.9,
    "capital": 10500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.17,
    "mid": 1.88,
    "roc": 15.3,
    "capital": 12753
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 420.28,
   "sma50": 511.69,
   "sma200": 445.81,
   "rsi": 43.2,
   "adx": 19.3,
   "bar": "2026-12-11",
   "peg": 12.11,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 62.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 340.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.15,
    "mid": 9.43,
    "roc": 28.9,
    "capital": 34000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 19.3 not above 25",
    "PEG 12.11 outside 0 to 2.5",
    "RSI 43.2 too high for a put"
   ],
   "call": {
    "strike": 530.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.16,
    "mid": 6.38,
    "roc": 15.8,
    "capital": 42028
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 19.3 not above 25",
    "PEG 12.11 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 439.91,
   "sma50": 511.04,
   "sma200": 448.63,
   "rsi": 31.8,
   "adx": 27.2,
   "bar": "2026-12-11",
   "peg": 1.45,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 65.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 400.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.19,
    "mid": 5.92,
    "roc": 15.4,
    "capital": 40000
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 475.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.27,
    "mid": 6.8,
    "roc": 16.1,
    "capital": 43991
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 687.34,
   "sma50": 654.5,
   "sma200": 627.43,
   "rsi": 62.5,
   "adx": 16.5,
   "bar": "2026-12-11",
   "peg": 1.39,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 60.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 605.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.16,
    "mid": 8.68,
    "roc": 15.0,
    "capital": 60500
   },
   "putFails": [
    "ADX 16.5 not above 25",
    "RSI 62.5 too high for a put"
   ],
   "call": {
    "strike": 765.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.23,
    "mid": 9.97,
    "roc": 15.1,
    "capital": 68734
   },
   "callFails": [
    "ADX 16.5 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 268.85,
   "sma50": 305.07,
   "sma200": 335.03,
   "rsi": 37.1,
   "adx": 17.0,
   "bar": "2026-12-11",
   "peg": 0.5,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 70.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 240.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.17,
    "mid": 3.45,
    "roc": 15.0,
    "capital": 24000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 17.0 not above 25"
   ],
   "call": {
    "strike": 295.0,
    "exp": "2027-01-22",
    "dte": 42,
    "delta": 0.28,
    "mid": 4.97,
    "roc": 16.1,
    "capital": 26885
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 17.0 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 252.39,
   "sma50": 256.49,
   "sma200": 248.63,
   "rsi": 46.7,
   "adx": 8.8,
   "bar": "2026-12-11",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 230.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.19,
    "mid": 3.53,
    "roc": 16.0,
    "capital": 23000
   },
   "putFails": [
    "ADX 8.8 not above 25",
    "RSI 46.7 too high for a put"
   ],
   "call": {
    "strike": 270.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.29,
    "mid": 4.35,
    "roc": 18.0,
    "capital": 25239
   },
   "callFails": [
    "ADX 8.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 349.17,
   "sma50": 382.03,
   "sma200": 379.81,
   "rsi": 38.6,
   "adx": 16.0,
   "bar": "2026-12-11",
   "peg": 36.29,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 50.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 300.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.16,
    "mid": 5.45,
    "roc": 18.9,
    "capital": 30000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 16.0 not above 25",
    "PEG 36.29 outside 0 to 2.5",
    "RSI 38.6 too high for a put"
   ],
   "call": {
    "strike": 395.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.23,
    "mid": 5.92,
    "roc": 17.7,
    "capital": 34917
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 16.0 not above 25",
    "PEG 36.29 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 179.83,
   "sma50": 181.1,
   "sma200": 156.85,
   "rsi": 53.3,
   "adx": 16.3,
   "bar": "2026-12-11",
   "peg": 1.2,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 46.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.17,
    "mid": 3.4,
    "roc": 22.9,
    "capital": 15500
   },
   "putFails": [
    "ADX 16.3 not above 25",
    "RSI 53.3 too high for a put"
   ],
   "call": {
    "strike": 200.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.29,
    "mid": 4.25,
    "roc": 24.6,
    "capital": 17983
   },
   "callFails": [
    "ADX 16.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 231.4,
   "sma50": 242.62,
   "sma200": 185.78,
   "rsi": 47.2,
   "adx": 13.7,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 59.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 190.0,
    "exp": "2027-01-22",
    "dte": 42,
    "delta": -0.15,
    "mid": 4.53,
    "roc": 20.7,
    "capital": 19000
   },
   "putFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable",
    "RSI 47.2 too high for a put"
   ],
   "call": {
    "strike": 285.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.16,
    "mid": 3.35,
    "roc": 15.1,
    "capital": 23140
   },
   "callFails": [
    "ADX 13.7 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 97.53,
   "sma50": 139.52,
   "sma200": 168.08,
   "rsi": 37.0,
   "adx": 46.1,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 68.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.18,
    "mid": 2.88,
    "roc": 37.5,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 125.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.17,
    "mid": 1.85,
    "roc": 19.8,
    "capital": 9753
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 60.16,
   "sma50": 117.1,
   "sma200": 127.81,
   "rsi": 27.3,
   "adx": 45.4,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 54.1,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 45.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.16,
    "mid": 2.12,
    "roc": 49.1,
    "capital": 4500
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.15,
    "mid": 1.23,
    "roc": 21.2,
    "capital": 6016
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 4.64,
   "sma50": 7.07,
   "sma200": 10.38,
   "rsi": 36.5,
   "adx": 28.5,
   "bar": "2026-12-11",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.27,
    "mid": 0.32,
    "roc": 84.7,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": 0.15,
    "mid": 0.11,
    "roc": 23.6,
    "capital": 464
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 67.13,
   "sma50": 85.49,
   "sma200": 90.43,
   "rsi": 39.2,
   "adx": 27.2,
   "bar": "2026-12-11",
   "peg": 0.37,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-10",
   "put": {
    "strike": 55.0,
    "exp": "2027-01-15",
    "dte": 35,
    "delta": -0.16,
    "mid": 1.52,
    "roc": 28.9,
    "capital": 5500
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 39.2 too high for a put"
   ],
   "call": {
    "strike": 85.0,
    "exp": "2027-01-22",
    "dte": 42,
    "delta": 0.18,
    "mid": 1.26,
    "roc": 16.3,
    "capital": 6713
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
