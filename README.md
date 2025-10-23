# ISP Logger

The goal of this project is to have a scheduled logger that logs internet speed and outages.
This should be helpful when dealing with uncooperative ISPs.

## Current state

Currently the program is quite barebones.
It runs `speedtest-cli` and writes the result to a file on disk.

When the speedtest exits with exit code:

- 0, it creates a file in the format of `log_YYYY-MM-DD-HHMM`

- !== 0, it creates a file in the format of `error_log_YYYY-MM-DD-HHMM`

Example successful log:

```json
{
    "logData": {
        "code": 0,
        "result": {
            "download": 267.64,
            "upload": 32.26
        }
    }
}
```

Example error log:

```json
{
    "logData": {
        "code": 1,
        "result": { "download": 0, "upload": 0 },
        "message": "Cannot retrieve speedtest configuration\nERROR: HTTP Error 429: Too Many Requests\n"
    }
}
```

## Goals

- [ ] Schedule the logging in custom intervals (for example oncer per hour)

- [ ] Calculate stats like average speeds, outage over a set period of time, average outages per period of time, variability, conection quality changes, etc.

- [ ] Exporting documents that can be used when talking to your ISP

## Stack & Installation

Currently there are no dependencies besides `Bun` and `Typescript` but this will likely change in the future.

To install dependencies:

```bash
bun install
```

To run:

```bash
bun start
```
