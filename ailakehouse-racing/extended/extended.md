# Asterion Racing 60 Minute Recommended Path

## Introduction

Start with the race incident, prepare the Iceberg-backed telemetry in Oracle, and create a reusable view for the lap-46 observation. Use the report and simulations to support a design recommendation.

Estimated Time: **Approximately 60 minutes** with the required services and prepared workflows ready. Timing is subject to live rehearsal.

### Objectives

- Run the prepared telemetry workflow and verify its Silver-stage Oracle output.
- Create and verify `AIEL_PUMP_LAPS`.
- Check the source report and compare cooling designs by thermal eligibility and added mass.

### Prerequisites

Open the application from your assigned [LiveLabs reservation](?lab=getstarted). Check that the prepared Iceberg source and Data Transforms workflow are available and that you can open Data Studio and the SQL worksheet with the reservation’s `PG` credentials. The catalog exercise requires permission to create a view. Allow additional time if service setup, sign-in, or a worksheet fallback is needed.

## Demo Flow

| Time | Scene | Focus |
| ---: | --- | --- |
| 10 minutes | [Introduction](?lab=introduction) and [Engineering Operations Dashboard](?lab=operations-dashboard) | Review the case context. In **Engineering Operations**, identify `ASTERION-R1`, car `01`, lap `46`. If the dashboard shows **Awaiting telemetry processing**, continue to the transformation. |
| 15 minutes | [Transform Iceberg Data](?lab=process-bronze-to-silver) | Run the prepared workflow and verify the output in `PG.AIEL_PUMP_SOURCE`. Return to **Engineering Operations**, click **Refresh**, and check **Lap 46 observation** using Task 2 of the [Engineering Operations](?lab=operations-dashboard). |
| 15 minutes | [Data Catalog and Table AI Assist](?lab=data-catalog) | Use the verified Silver output to create and query `AIEL_PUMP_LAPS`. Confirm the view owner and the **13 °C** difference for the lap-46 row. |
| 10 minutes | [Engineering Evidence Search](?lab=thermal-event-monitoring) | Retrieve the relevant passage and open `ENG-RPT-01.pdf`. Compare the recorded temperature, pressure, and flow with the curated observation when available. |
| 10 minutes | [Ask Your Data](?lab=ask-your-data) | Inspect the SQL and verify the simulation rows. Compare added mass only among designs that meet the thermal limit. Use the worksheet fallback in the exercise if needed. |

If the transformation cannot run, leave view creation and database verification pending. Continue with the report and simulation comparison, and cite the sources you were able to verify.

## Conclusion: Business Outcome

Use the report to document the lap-46 observation and the simulation rows to support recommending Design B. If you completed the transformation and verified the view, cite the curated Oracle row as additional evidence. If either step was unavailable, record that verification as pending. Sourcing approval and human engineering release are separate decisions.

The [75 Minute Engineering Investigation Path](?lab=foundation-path) also includes the prepared sourcing-agent lookup and verification against the engineering documents.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
