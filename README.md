# Drip Emitter Zone Budget

Compare irrigation emitter flow by zone and estimate water use from each zone’s schedule.

![Sample run from Drip Emitter Zone Budget](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

The reserve reduces usable supply capacity. Each zone reports flow and volume for a single cycle. Flow and pressure measurements at the installation are still needed for a working network.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `peakFlowLph`

Report the highest single zone flow in litres per hour for sequential irrigation. JSON input supports UTF-8 with or without a byte order mark.
