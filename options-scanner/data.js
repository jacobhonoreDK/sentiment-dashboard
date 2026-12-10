window.SCANNER_DATA = {
 "generatedAt": "2026-12-10T18:14:52Z",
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
   "price": 125.87,
   "sma50": 186.91,
   "sma200": 200.52,
   "rsi": 31.1,
   "adx": 44.1,
   "bar": "2026-12-10",
   "peg": 0.16,
   "earnings": [
    "2027-02-24"
   ],
   "chainSource": "Yahoo",
   "ivr": 91.5,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 105.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.16,
    "mid": 2.79,
    "roc": 26.9,
    "capital": 10500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 155.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.17,
    "mid": 2.1,
    "roc": 16.9,
    "capital": 12587
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMD",
   "price": 413.38,
   "sma50": 515.72,
   "sma200": 444.76,
   "rsi": 41.7,
   "adx": 18.6,
   "bar": "2026-12-10",
   "peg": 12.11,
   "earnings": [
    "2027-02-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 330.0,
    "exp": "2027-01-22",
    "dte": 43,
    "delta": -0.15,
    "mid": 9.82,
    "roc": 25.3,
    "capital": 33000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 18.6 not above 25",
    "PEG 12.11 outside 0 to 2.5",
    "RSI 41.7 too high for a put"
   ],
   "call": {
    "strike": 530.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.15,
    "mid": 6.55,
    "roc": 16.1,
    "capital": 41338
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 18.6 not above 25",
    "PEG 12.11 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSFT",
   "price": 444.23,
   "sma50": 512.55,
   "sma200": 448.45,
   "rsi": 32.8,
   "adx": 26.2,
   "bar": "2026-12-10",
   "peg": 1.43,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.8,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 405.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.2,
    "mid": 6.45,
    "roc": 16.1,
    "capital": 40500
   },
   "putFails": [
    "below 200-day SMA"
   ],
   "call": {
    "strike": 480.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.27,
    "mid": 7.47,
    "roc": 17.1,
    "capital": 44423
   },
   "callFails": [
    "below 200-day SMA"
   ],
   "result": "Fail"
  },
  {
   "ticker": "META",
   "price": 645.85,
   "sma50": 655.2,
   "sma200": 627.26,
   "rsi": 53.0,
   "adx": 16.8,
   "bar": "2026-12-10",
   "peg": 1.34,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 56.2,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 565.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.15,
    "mid": 8.38,
    "roc": 15.0,
    "capital": 56500
   },
   "putFails": [
    "ADX 16.8 not above 25",
    "RSI 53.0 too high for a put"
   ],
   "call": {
    "strike": 725.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.22,
    "mid": 10.05,
    "roc": 15.8,
    "capital": 64585
   },
   "callFails": [
    "ADX 16.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "GOOGL",
   "price": 272.09,
   "sma50": 306.46,
   "sma200": 335.22,
   "rsi": 38.6,
   "adx": 15.8,
   "bar": "2026-12-10",
   "peg": 0.5,
   "earnings": [
    "2027-02-03"
   ],
   "chainSource": "Yahoo",
   "ivr": 63.3,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 245.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.18,
    "mid": 3.9,
    "roc": 16.1,
    "capital": 24500
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 15.8 not above 25",
    "RSI 38.6 too high for a put"
   ],
   "call": {
    "strike": 300.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.23,
    "mid": 4.03,
    "roc": 15.0,
    "capital": 27209
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 15.8 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "AMZN",
   "price": 250.16,
   "sma50": 256.41,
   "sma200": 248.41,
   "rsi": 44.7,
   "adx": 8.3,
   "bar": "2026-12-10",
   "peg": 0.56,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 47.7,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 230.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.21,
    "mid": 4.07,
    "roc": 18.0,
    "capital": 23000
   },
   "putFails": [
    "ADX 8.3 not above 25",
    "RSI 44.7 too high for a put"
   ],
   "call": {
    "strike": 270.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.28,
    "mid": 4.5,
    "roc": 18.2,
    "capital": 25016
   },
   "callFails": [
    "ADX 8.3 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "TSLA",
   "price": 349.38,
   "sma50": 382.16,
   "sma200": 380.12,
   "rsi": 38.5,
   "adx": 14.8,
   "bar": "2026-12-10",
   "peg": 40.48,
   "earnings": [
    "2027-01-27"
   ],
   "chainSource": "Yahoo",
   "ivr": 51.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 300.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.15,
    "mid": 5.22,
    "roc": 17.7,
    "capital": 30000
   },
   "putFails": [
    "below 200-day SMA",
    "ADX 14.8 not above 25",
    "PEG 40.48 outside 0 to 2.5",
    "RSI 38.5 too high for a put"
   ],
   "call": {
    "strike": 400.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.21,
    "mid": 5.6,
    "roc": 16.3,
    "capital": 34938
   },
   "callFails": [
    "below 200-day SMA",
    "ADX 14.8 not above 25",
    "PEG 40.48 outside 0 to 2.5"
   ],
   "result": "Fail"
  },
  {
   "ticker": "PLTR",
   "price": 183.54,
   "sma50": 181.36,
   "sma200": 156.65,
   "rsi": 56.3,
   "adx": 17.4,
   "bar": "2026-12-10",
   "peg": 1.2,
   "earnings": [
    "2027-02-01"
   ],
   "chainSource": "Yahoo",
   "ivr": 42.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 155.0,
    "exp": "2027-01-22",
    "dte": 43,
    "delta": -0.16,
    "mid": 3.4,
    "roc": 18.6,
    "capital": 15500
   },
   "putFails": [
    "ADX 17.4 not above 25",
    "RSI 56.3 too high for a put"
   ],
   "call": {
    "strike": 215.0,
    "exp": "2027-01-22",
    "dte": 43,
    "delta": 0.21,
    "mid": 3.35,
    "roc": 15.5,
    "capital": 18354
   },
   "callFails": [
    "ADX 17.4 not above 25"
   ],
   "result": "Fail"
  },
  {
   "ticker": "CRWD",
   "price": 235.68,
   "sma50": 243.33,
   "sma200": 185.11,
   "rsi": 48.7,
   "adx": 13.9,
   "bar": "2026-12-10",
   "peg": null,
   "earnings": [
    "2027-03-02"
   ],
   "chainSource": "Yahoo",
   "ivr": 58.0,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 195.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.15,
    "mid": 4.65,
    "roc": 24.2,
    "capital": 19500
   },
   "putFails": [
    "ADX 13.9 not above 25",
    "PEG unavailable",
    "RSI 48.7 too high for a put"
   ],
   "call": {
    "strike": 290.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.18,
    "mid": 4.15,
    "roc": 17.9,
    "capital": 23568
   },
   "callFails": [
    "ADX 13.9 not above 25",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "COIN",
   "price": 99.2,
   "sma50": 141.33,
   "sma200": 168.49,
   "rsi": 37.9,
   "adx": 47.1,
   "bar": "2026-12-10",
   "peg": null,
   "earnings": [
    "2027-02-11"
   ],
   "chainSource": "Yahoo",
   "ivr": 66.9,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 80.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.17,
    "mid": 2.85,
    "roc": 36.1,
    "capital": 8000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 130.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.16,
    "mid": 1.77,
    "roc": 18.1,
    "capital": 9920
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MSTR",
   "price": 63.97,
   "sma50": 119.09,
   "sma200": 128.18,
   "rsi": 28.9,
   "adx": 44.7,
   "bar": "2026-12-10",
   "peg": null,
   "earnings": [
    "2027-02-04"
   ],
   "chainSource": "Yahoo",
   "ivr": 53.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 50.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.18,
    "mid": 2.73,
    "roc": 55.5,
    "capital": 5000
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.16,
    "mid": 1.43,
    "roc": 22.7,
    "capital": 6397
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "MARA",
   "price": 5.16,
   "sma50": 7.2,
   "sma200": 10.4,
   "rsi": 40.3,
   "adx": 28.8,
   "bar": "2026-12-10",
   "peg": null,
   "earnings": [
    "2027-02-25"
   ],
   "chainSource": "Yahoo",
   "ivr": 61.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 4.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.18,
    "mid": 0.23,
    "roc": 59.6,
    "capital": 400
   },
   "putFails": [
    "below 200-day SMA",
    "PEG unavailable",
    "RSI 40.3 too high for a put"
   ],
   "call": {
    "strike": 7.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": 0.24,
    "mid": 0.23,
    "roc": 44.2,
    "capital": 516
   },
   "callFails": [
    "below 200-day SMA",
    "PEG unavailable"
   ],
   "result": "Fail"
  },
  {
   "ticker": "HOOD",
   "price": 69.89,
   "sma50": 86.38,
   "sma200": 90.49,
   "rsi": 42.1,
   "adx": 27.5,
   "bar": "2026-12-10",
   "peg": 0.37,
   "earnings": [
    "2027-02-10"
   ],
   "chainSource": "Yahoo",
   "ivr": 44.6,
   "ivrSource": "optionsanalysissuite.com, as of 2026-12-09",
   "put": {
    "strike": 60.0,
    "exp": "2027-01-15",
    "dte": 36,
    "delta": -0.21,
    "mid": 2.19,
    "roc": 37.0,
    "capital": 6000
   },
   "putFails": [
    "below 200-day SMA",
    "RSI 42.1 too high for a put"
   ],
   "call": {
    "strike": 90.0,
    "exp": "2027-01-22",
    "dte": 43,
    "delta": 0.16,
    "mid": 1.25,
    "roc": 15.2,
    "capital": 6989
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
