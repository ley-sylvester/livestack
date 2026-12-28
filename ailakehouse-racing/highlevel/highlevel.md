# Asterion Racing 30 Minute Recommended Path

## Introduction

Use the fuel-pump observation and cooling-design simulations to make a design recommendation. Then check the required part, inspections, and test plan for the sourcing brief.

Estimated Time: **Approximately 30 minutes** with the required services ready. Timing is subject to live rehearsal.

### Objectives

- Verify the lap-46 observation against the engineering report.
- Compare cooling designs by thermal eligibility, then by added mass.
- Identify the part and checks required for Design B.

### Prerequisites

Open the application from your assigned [LiveLabs reservation](?lab=getstarted). Use the source report when the dashboard is awaiting telemetry processing. The simulation comparison uses Select AI or the worksheet fallback in **Ask Your Data**. If the sourcing agent is unavailable, use the source-document steps in **Racing Operations Agents** and record that the tool lookup remains unverified.

## Demo Flow

| Time | Scene | Focus |
| ---: | --- | --- |
| 5 minutes | [Engineering Operations Dashboard](?lab=operations-dashboard) | Select **Engineering Operations** and identify the case, car, and lap under **Power loss on both cars**. Review **Lap 46 observation** if populated. Otherwise, continue to the report. |
| 7 minutes | [Engineering Evidence Search](?lab=thermal-event-monitoring) | Follow Tasks 2 and 3 to open `ENG-RPT-01.pdf` and verify the observation. Distinguish the power reduction on both cars from the readings recorded for car `01`. |
| 10 minutes | [Ask Your Data](?lab=ask-your-data) | Under **Mode for the next question**, select **Show SQL**, then follow Task 3 to inspect the generated SQL and verify the simulation rows. Exclude designs that exceed the thermal limit, then compare added mass among the eligible designs. |
| 8 minutes | [Racing Operations Agents](?lab=racing-operations-agents) | Use the Design B sourcing prompt and check the recorded tool evidence when available. Identify `BRACKET-B`, **Mounting inspection**, **Leak test**, and `TP-B-01`. Use Task 5 to check the sourcing approval and test plan. |

## Conclusion: Business Outcome

The simulations support recommending Design B. `EC-204` separately approves it for sourcing. Procurement carries out the purchase, and human engineering release requires accepted inspection results for each completed kit.

Follow the [60 Minute Recommended Path](?lab=extended) to prepare and verify the telemetry behind the investigation.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
