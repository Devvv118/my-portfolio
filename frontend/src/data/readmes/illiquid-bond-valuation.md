# Illiquid Bond Valuation & Uncertainty Calibration Engine

Values bonds that rarely trade and reports a price, a price range that targets 90% coverage of the next trade, comparable trades and a confidence flag. All data is synthetic.

## How It Works

1. **Pricing:** prices are converted to spreads, and all modelling happens in spread space
2. **Baseline:** past comparable trades are weighted by issuer, recency, tenor and size
3. **Model:** three LightGBM models predict the 5%, 50% and 95% quantiles of the correction to the baseline
4. **Calibration:** adaptive conformal prediction adjusts the range, grouped by how stale a bond's trades are
5. **Flags:** each valuation is marked reliable, wide uncertainty or refer to human

## Results

Mean of 10 seeds that were not used during development:

| Metric | Result |
|---|---|
| Baseline error vs true spread | 22.0 bps |
| Model error vs true spread | 17.6 bps |
| Next-trade coverage (target 90%) | 90.1% |
| End-to-end quote latency, single bond (p99) | 10.5 ms |

## Known Limits

- Results on synthetic data do not prove real-market accuracy
- A sudden +200 bps shock drops coverage to 47% for the first 10 days
- Only fixed-coupon bullet bonds are supported

## Tech Stack

| Layer | Technology |
|---|---|
| Language | Python |
| Model | LightGBM (monotonic quantile regression) |
| Data | NumPy, pandas |
| Packaging | Docker |
| Testing | pytest |
