# Foundation Event Path (75 Minutes)

## Introduction

This event path is **Foundation Session 1 — Prepare and Explore Data with SQL and AI in Oracle AI Lakehouse**. It uses the Asterion Racing workshop and Anthony Marino’s Foundation Developer Kit.

Both Asterion cars experienced reduced power during the race. Follow the fuel-pump observation for car `01` on lap `46` through the telemetry, engineering report, and cooling-design simulations. Use the evidence to recommend a design for sourcing and identify its required component and inspections.

Planned Event Duration: **75 minutes** in the prepared event reservation, subject to live rehearsal. F2 and F3 are separate sessions.

### Objectives

- Run the prepared Iceberg transformation and verify the curated fuel-pump measurements.
- Use Table AI Assist to create and verify a reusable Oracle view.
- Check the original engineering report and compare simulations by thermal eligibility, then added mass.
- Inspect the prepared Select AI Agent’s recorded requirements lookup.
- Save the verified view owner and name for F2.

## Prerequisites

Complete [Get Started](?lab=getstarted) and open the Asterion Racing application in your assigned event reservation. Confirm that you have the event’s learner database account, private checkpoint location, and assigned AIDP external catalog reference. Keep the same reservation for the Foundation sessions.

Use the application’s credentials where the transformation exercise directs you to do so. Use your assigned Oracle learner account to create and verify the view. If you cannot access the curated source or create a view in that account, check with the facilitator before proceeding.

## Demo Flow

| Time | Lab | Focus |
| ---: | --- | --- |
| 10 minutes | **Open the engineering investigation** · [Engineering Operations Dashboard](?lab=operations-dashboard) | Open **Engineering Operations**. Under **Power loss on both cars**, identify case `ASTERION-R1`, car `01`, and lap `46`. If the dashboard shows **Awaiting telemetry processing**, record the identifiers and continue to the scheduled transformation. |
| 30 minutes | **Transform the telemetry and create a view** · [Transform Iceberg Data](?lab=process-bronze-to-silver) and [Data Catalog and Table AI Assist](?lab=data-catalog) | Run `wf_f1_pump_telemetry` and verify `PG.AIEL_PUMP_SOURCE`. Return to **Engineering Operations**, click **Refresh**, and follow dashboard Tasks 2 and 3 to verify the curated observation. Use the Data Catalog lab to create `AIEL_PUMP_LAPS` in your assigned learner schema with the numeric `DELTA_C` column. |
| 20 minutes | **Check the report and compare simulations** · [Engineering Evidence Search](?lab=thermal-event-monitoring) and [Ask Your Data](?lab=ask-your-data) | Open `ENG-RPT-01.pdf` and check the measured temperature, pressure, and flow. In **Ask Your Data**, select **Show SQL** and follow Task 3. Exclude designs above the thermal limit before comparing added mass. Use the worksheet fallback in the lab if needed and record the source of your results. |
| 10 minutes | **Recommend a design for sourcing** · [Racing Operations Agents](?lab=racing-operations-agents) | State your recommendation and cite the simulation IDs. Use the **Engineering Sourcing Assistant** to identify the part, required checks, and test plan. Compare the recorded tool input and output with `SPEC-B` and `TP-B-01` when the tool history is available. If tool evidence is unavailable, record the tool lookup as an outstanding verification gap and use the source-document verification in the lab. |
| 5 minutes | **Verify the view and save the F1 checkpoint** · [Data Catalog and Table AI Assist](?lab=data-catalog), Task 6 | Run the owner and lap-46 verification queries in your learner account. Confirm car `01`, lap `46`, a reading of **138 °C**, a limit of **125 °C**, and `DELTA_C = 13`. Save and reopen the checkpoint as described below. |

If a service blocks an exercise, use the approved fallback in the linked lab or ask the facilitator for learner-scoped recovery material. Identify any recovery evidence you use. Leave view verification and the F1 handoff pending until you can query the learner-owned view.

## Save the F1 checkpoint

1. In your assigned private checkpoint, save the verified `VIEW_OWNER` as `foundation.schema` and the verified `VIEW_NAME` as `foundation.view`. Use the values returned by the worksheet.
2. Use the event’s checkpoint procedure. If the facilitator provides the Developer Kit’s checkpoint writer, run this command from the supplied kit directory. Replace the three angle-bracketed placeholders with your assigned checkpoint path, learner ID, and verified view owner.

   ```bash
   <copy>
   python3 starter/handoff.py "<checkpoint-file>" "<learner-id>" F1 "schema=<view-owner>" view=AIEL_PUMP_LAPS
   </copy>
   ```

3. Reopen the same private checkpoint. Confirm that its learner and case match your reservation and that the saved schema and view match the worksheet. Preserve the checkpoint version and earlier values. Keep passwords, tokens, and other credentials in the event credential store.
4. Retain the verified view in the same reservation. Provide its schema and view name and the assigned external catalog reference to the F2 lead. F2 records the catalog it actually uses when it verifies access to your view.

## Continue in the separate Foundation workshops

- **F2 — Build AI Agents with SQL, RAG, and Ontologies in Oracle AI Data Platform.** In the separate F2 workshop, build a learner-scoped agent that reads the F1 view through the assigned external catalog and uses SQL tools for telemetry, simulations, and requirements alongside the prepared document index and ontology. Preserve the F1 fields in the same private checkpoint and save `foundation.external_catalog`, `foundation.flow_ref`, and `foundation.endpoint` after verifying the catalog, editable flow, and deployed endpoint.
- **F3 — Extend Your AI Solution with Enterprise Data and OpenAI.** In the separate F3 workshop, confirm the learner and case, reopen the editable F2 flow, and test the original response through its saved endpoint. Use the event-provided OpenAI coding tool to add a parameterized Oracle SQL lookup for required checks with missing results. Redeploy the same flow behind the same endpoint and verify complete, missing, and recorded-failure cases.

Use the standalone F2 and F3 workshop guides supplied for the event. The F1 sourcing assistant is the prepared Select AI Agent used for the requirements lookup.

## Conclusion: Business Outcome

The telemetry and engineering report document the lap-46 exceedance for car `01`. The mechanical cause remains open. The simulation evidence supports recommending Design B, and `EC-204` separately approves it for sourcing. Human engineering release requires accepted physical inspection results for each completed kit.

The F1 data handoff is ready when you have verified the learner-owned view and reopened the checkpoint with its actual schema and view name. Track any remaining instructional verification separately, including unavailable agent tool evidence.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
