# 75 Minute Engineering Investigation Path

## Introduction

Both Asterion cars experienced reduced power during the race. Follow the fuel-pump observation for car `01` on lap `46` through the telemetry, engineering report, and cooling-design simulations. Use the evidence to recommend a design for sourcing and identify its required component and inspections.

Planned duration is **75 minutes** with the required services ready, subject to live rehearsal.

### Objectives

- Run the prepared Iceberg transformation and verify the curated fuel-pump measurements.
- Use Table AI Assist to create and verify a reusable Oracle view.
- Check the original engineering report and compare simulations by thermal eligibility, then added mass.
- Inspect the prepared Select AI Agent’s recorded requirements lookup.
- Verify the saved view and summarize the engineering findings.

## Prerequisites

Complete [Get Started](?lab=getstarted) and open the Asterion Racing application from your LiveLabs reservation. Confirm that the prepared Iceberg source and Data Transforms workflow are available. Use the reservation’s displayed `PG` credentials for Data Transforms, Data Studio, and the SQL worksheet as directed in the exercises.

## Demo Flow

| Time | Lab | Focus |
| ---: | --- | --- |
| 10 minutes | **Open the engineering investigation** · [Engineering Operations Dashboard](?lab=operations-dashboard) | Open **Engineering Operations**. Under **Power loss on both cars**, identify case `ASTERION-R1`, car `01`, and lap `46`. If the dashboard shows **Awaiting telemetry processing**, record the identifiers and continue to the transformation in the next block. |
| 30 minutes | **Transform the telemetry and create a view** · [Transform Iceberg Data](?lab=process-bronze-to-silver) and [Data Catalog and Table AI Assist](?lab=data-catalog) | Run `wf_f1_pump_telemetry` and verify `PG.AIEL_PUMP_SOURCE`. Return to **Engineering Operations**, click **Refresh**, and follow Tasks 2 and 3 of the [Engineering Operations Dashboard](?lab=operations-dashboard) to verify the curated observation. Use the Data Catalog lab to create `AIEL_PUMP_LAPS` as `PG` with the numeric `DELTA_C` column. |
| 20 minutes | **Check the report and compare simulations** · [Engineering Evidence Search](?lab=thermal-event-monitoring) and [Ask Your Data](?lab=ask-your-data) | Open `ENG-RPT-01.pdf` and check the measured temperature, pressure, and flow. In **Ask Your Data**, select **Show SQL** and follow Task 3. Exclude designs above the thermal limit before comparing added mass. Use the worksheet fallback in the lab if needed and record the source of your results. |
| 10 minutes | **Recommend a design for sourcing** · [Racing Operations Agents](?lab=racing-operations-agents) | State your recommendation and cite the simulation IDs. Use the **Engineering Sourcing Assistant** to identify the part, required checks, and test plan. Compare the recorded tool input and output with `SPEC-B` and `TP-B-01` when the tool history is available. If tool evidence is unavailable, record the tool lookup as an outstanding verification gap and use the source-document verification in the lab. |
| 5 minutes | **Verify the view and summarize your findings** · [Data Catalog and Table AI Assist](?lab=data-catalog), Task 6 | Run the owner and lap-46 verification queries as `PG`. Confirm the actual owner and view name, and verify car `01`, lap `46`, **138 °C** against **125 °C**, and `DELTA_C = 13`. Summarize the recorded exceedance, the simulation evidence for Design B, and the required inspections. |

If a service blocks an exercise, use the fallback in the linked lab where available and identify the evidence you verified. If the transformation or view is unavailable, continue with the report and simulation comparison and leave the database verification pending.

## Conclusion: Business Outcome

The telemetry and engineering report document the lap-46 exceedance for car `01`. The mechanical cause remains open. The simulation evidence supports recommending Design B, and `EC-204` separately approves it for sourcing. Human engineering release requires accepted physical inspection results for each completed kit. Cite the Oracle view only after you verify it and identify any tool evidence that remains unavailable.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
