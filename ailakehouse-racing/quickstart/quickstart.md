# Asterion Racing 10 Minute Recommended Path

## Introduction

Follow a fuel-pump observation from the Engineering Operations dashboard to the original race engineer’s report.

Estimated Time: **Approximately 10 minutes** with the required services ready. Timing is subject to live rehearsal.

### Objectives

- Identify the case, car, and lap behind the fuel-pump observation.
- Verify the recorded temperature exceedance against the source report.

### Prerequisites

Open the application from your assigned [LiveLabs reservation](?lab=getstarted). This path uses the prepared report and Engineering Evidence Search. On a fresh reservation, use the report if curated telemetry is still awaiting processing.

## Demo Flow

| Time | Scene | Focus |
| ---: | --- | --- |
| 5 minutes | [Engineering Operations Dashboard](?lab=operations-dashboard) | Select **Engineering Operations**. Under **Power loss on both cars**, identify `ASTERION-R1`, car `01`, lap `46`. If **Lap 46 observation** is populated, compare the temperature with its limit. If the page shows **Awaiting telemetry processing**, continue to the report. |
| 5 minutes | [Engineering Evidence Search](?lab=thermal-event-monitoring) | Follow Tasks 2 and 3 to retrieve and open `ENG-RPT-01.pdf`. Verify that the reading for car `01` on lap `46` was **138 °C** against a **125 °C** limit. |

## Conclusion: Business Outcome

The report records reduced power on both cars and a **13 °C** exceedance for car `01` on lap `46`. The mechanical cause remains open. Continue with the [30 Minute Recommended Path](?lab=highlevel) to compare cooling designs and review sourcing requirements.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
