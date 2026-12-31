# Asterion Racing AI Lakehouse LiveStack · F1 Facilitator Guide

**Instructor copy · Planned duration: 75 minutes, subject to live rehearsal**

Lead **Prepare and Explore Data with SQL and AI in Oracle AI Lakehouse** using the [Foundation Event Path (75 Minutes)](../foundation-path/foundation-path.md) and Anthony Marino’s Foundation Developer Kit. Keep this guide, recovery material, and answer keys out of learner navigation, early retrieval indexes, and projected screens.

## Before class

1. Confirm that each learner has one prepared event reservation for all three Foundation sessions, an assigned Oracle learner account, a private persistent checkpoint location, and the room’s assigned AIDP external catalog reference. Use the event credential store for sign-in details.
2. Confirm that the learner can open Data Studio and the SQL worksheet. The learner account needs `CREATE VIEW` in its own schema and direct read access to `PG.AIEL_PUMP_SOURCE`. Use the application credentials where the transformation lab directs. Use the assigned learner account to create and verify the view.
3. Confirm that the room has an assigned AIDP workspace, AI Compute, external catalog and Oracle reader, prepared document index and ontology, and access to the event-provided OpenAI coding tool for F3.
4. Use `ENG-RPT-01.pdf`, `SPEC-B.pdf`, and `TP-B-01.pdf` for the early document index. Keep the pre-release kit ledger for F3 and the final receipt for the facilitator-led close. Prepare recovery copies in the same learner scope.

> **Protect learner work.** Do not use **Reset Lakehouse** or **Seed Lakehouse** in a reservation containing learner work. Either control can drop and rebuild `PG`, remove its objects and audit records, and invalidate saved checkpoint references. Use a separate preparation or rehearsal reservation for maintenance.

## Rehearse the F1 reservation

1. Open [LiveStack Configuration](../livestack-configuration/livestack-configuration.md). Review **Runtime Check**, **Service connection details**, and **Lakehouse demo readiness**. These checks report configured services or setup progress. Verify the required capabilities through the following functional checks.
2. In a rehearsal reservation, verify that Iceberg table `bronze.telemetry` is registered as `PG.AIEL_TELEMETRY_ICEBERG`. In the authorized SQL worksheet, check the source row.

   ```sql
   <copy>
   SELECT case_id, car_id, lap_no, pump_temp_c, limit_c, pressure_bar, flow_lph
   FROM pg.aiel_telemetry_iceberg
   WHERE case_id = 'ASTERION-R1' AND car_id = '01' AND lap_no = 46;
   </copy>
   ```

   Expect **138 °C**, a **125 °C** limit, **3.2 bar**, and **74 L/h**. The curated target is expected to be empty in a fresh reservation before the workflow runs. Preserve any existing rows. If the source is unavailable, record the reservation and provisioning diagnostic for the deployment operator.

3. Follow [Transform Iceberg Data](../process-bronze-to-silver/process-bronze-to-silver.md). Open **Process → Transform Iceberg Data → Open Data Transforms**. In project `asterion_medallion`, run `wf_f1_pump_telemetry` twice in the rehearsal reservation. Check the target after each run.

   ```sql
   <copy>
   SELECT case_id, car_id, lap_no, COUNT(*) AS observations,
          MIN(pump_temp_c - limit_c) AS delta_c
   FROM pg.aiel_pump_source
   WHERE case_id = 'ASTERION-R1' AND car_id = '01' AND lap_no = 46
   GROUP BY case_id, car_id, lap_no;
   </copy>
   ```

   Expect one matching row and `DELTA_C = 13` after each run. Use the lab’s source-to-target comparison to verify all readings. Return to **Engineering Operations**, click **Refresh**, and check **Lap 46 observation**. Leave attendee reservations for learners to run the workflow and create their views.

4. In the rehearsal reservation, inventory the embedded documents available to Engineering Evidence Search.

   ```sql
   <copy>
   SELECT doc_name
   FROM pg.aiel_engineering_docs
   WHERE embedding IS NOT NULL
   ORDER BY doc_name;
   </copy>
   ```

   Expect exactly `ENG-RPT-01.pdf`, `SPEC-B.pdf`, and `TP-B-01.pdf`. Use [Engineering Evidence Search](../thermal-event-monitoring/thermal-event-monitoring.md) to retrieve the report and open the original PDF. Verify retrieval and source links for the specification and test plan. If embeddings are missing or other documents appear, send the diagnostic to the deployment operator and use the prepared source evidence if needed.

5. Rehearse [Data Catalog and Table AI Assist](../data-catalog/data-catalog.md) under the intended learner account. In [Ask Your Data](../ask-your-data/ask-your-data.md), select **Show SQL**, inspect the simulation query, and run the reviewed statement. In [Racing Operations Agents](../racing-operations-agents/racing-operations-agents.md), use **Suggested questions** and the approved sourcing prompt. Open the numbered action link and check the saved input and output for `ENGINEERING_REQUIREMENTS_TOOL`. Record unsuccessful or incomplete checks separately.

## F1 · Prepare and Explore Data with SQL and AI in Oracle AI Lakehouse

| Instructor pacing | Assessment | Recovery |
| --- | --- | --- |
| 10 min · opening | In [Engineering Operations Dashboard](../operations-dashboard/operations-dashboard.md), the learner identifies `ASTERION-R1`, car `01`, lap `46` under **Power loss on both cars**. | If the dashboard shows **Awaiting telemetry processing**, have the learner record the identifiers and continue to the scheduled transformation. Return to the dashboard afterward and click **Refresh**. |
| 30 min · transform and view | The learner runs the prepared workflow, verifies the source and target readings, and creates `AIEL_PUMP_LAPS` in the assigned learner schema. The view keeps the source columns and adds numeric `DELTA_C`. | Check source access, the target binding, and learner privileges. Use the approved worksheet fallback in **Data Catalog and Table AI Assist** if AI Assist is unavailable. Preserve an existing view and inspect it before choosing a recovery copy. |
| 20 min · report and simulations | The learner cites `ENG-RPT-01` and leaves the mechanical cause open. Verify `SIM-A` at 112% and 0 kg, `SIM-B` at 96% and 0.4 kg, and `SIM-C` at 94% and 1.1 kg. Have the learner exclude A before comparing mass. | Use the supplied report passage if retrieval fails. If Select AI cannot return the comparison, use the approved worksheet query. Label recovery evidence and record any unverified exercise step. |
| 10 min · sourcing recommendation | The learner recommends Design B, which meets the thermal limit and adds 0.7 kg less than C. Check the recorded tool evidence for `BRACKET-B`, **Mounting inspection**, **Leak test**, and `TP-B-01`. `SPEC-B` records `EC-204` as sourcing approval. Human engineering release requires accepted physical inspection results. | If tool history is unavailable or incomplete, record a verification gap. Use **Racing Operations Agents**, Task 5, or the kit’s `shared/sql/requirements-tool.sql` with the Design B binding to review the requirements. Source documents and recovery rows support the requirements without verifying an agent tool call. |
| 5 min · verify view and checkpoint | The learner verifies the actual view owner and the lap-46 row with `DELTA_C = 13`, then reopens the saved private checkpoint. | Resolve owner or checkpoint mismatches in the same learner scope. Leave the handoff pending if the learner-owned view cannot be queried or the checkpoint cannot be verified. |

Keep the learner’s completed steps, recovery evidence, and outstanding verification gaps distinct. A verified view and checkpoint establish that the F1 data handoff is ready. Track any remaining instructional checks separately.

## Close F1 and verify the handoff

1. Have the learner run the owner and lap-46 queries in **Data Catalog and Table AI Assist**, Task 6, while signed in to the account that owns `AIEL_PUMP_LAPS`. Confirm the actual `VIEW_OWNER` and `VIEW_NAME`.
2. Save the returned owner as `foundation.schema` and the view name as `foundation.view` in the assigned private checkpoint. Use the event procedure. If the room supplies the Developer Kit’s checkpoint writer, run it from the supplied kit directory. Replace the angle-bracketed placeholders with the assigned checkpoint path, learner ID, and verified view owner.

   ```bash
   <copy>
   python3 starter/handoff.py "<checkpoint-file>" "<learner-id>" F1 "schema=<view-owner>" view=AIEL_PUMP_LAPS
   </copy>
   ```

3. Reopen the checkpoint. Confirm the learner and case, compare both saved fields with the worksheet, and preserve the version and earlier values. Keep credentials out of the checkpoint. Confirm the F2 lead has the verified schema and view name and the room’s assigned external catalog reference.

## Instructor reference for the separate F2 and F3 workshops

The F1 **Engineering Sourcing Assistant** is a prepared Select AI Agent. F2 builds a separate AIDP agent. F3 extends that F2 flow in its learner scope. Use the standalone event workshops for their procedures.

| Producer | Record | Consumer verification |
| --- | --- | --- |
| F1 | `foundation.schema`, `foundation.view` | F2 reads the learner-owned view through the assigned external catalog and verifies the lap-46 row. |
| F2 | `foundation.external_catalog`, `foundation.flow_ref`, `foundation.endpoint` | F3 confirms the learner and case, reopens the editable flow, and tests the saved endpoint before extending it. |

Preserve earlier values in the same private, persistent checkpoint. Use the kit’s atomic replacement procedure and save only resolved, nonsecret references.

### F2 · Build AI Agents with SQL, RAG, and Ontologies in Oracle AI Data Platform

Use the [F2 learner lab](../build-ai-agents/build-ai-agents.md). Verify that the assigned catalog’s Oracle reader can access the actual F1 view. Test the three SQL tools for telemetry, simulations, and requirements, plus the RAG tool for the three PDFs. Use the prepared `ontology.csv` and verify the required checks, mounting-inspection qualification, and `TP-B-01` citation. Label a prepared Deep Insights comparison if the live service is unavailable.

Verify the response through the deployed learner endpoint and confirm the flow reopens for editing. Save the three F2 fields only after checking the resolved references. At the end of F2, use the confirmed event arrangements to share the Lab 3 landing page, meeting location, saved flow, endpoint, and share-out task. If the event confirms an onsite OpenAI recap, regroup as directed before splitting by track. Follow the confirmed room instructions for other formats.

### F3 · Extend Your AI Solution with Enterprise Data and OpenAI

Use the [F3 learner lab](../extend-ai-agent/extend-ai-agent.md). At F3 only, verify the learner-scoped `AIEL3_KITS` and `AIEL3_RESULTS` fixtures. Use the [pre-release seed](assets/f3/prerelease-seed.sql) only for authorized preparation in a fresh F3 scope. If the tables already exist, reconcile the contents before retrying.

Verify the original requirements response at the saved endpoint before extending the flow. Use the event OpenAI coding tool to draft the parameterized missing-result lookup. The lookup must match kit ID and check name, counting recorded failures as recorded results. Keep the [reference lookup](assets/f3/missing-result-tool.sql) as instructor recovery material. Redeploy the same flow behind the same endpoint and verify both the original response and the added lookup.

| Kit | Facilitator check |
| --- | --- |
| KIT-B-01 | Both checks passed. No missing pair. |
| KIT-B-02 | Mounting inspection is missing under `TP-B-01`. |
| KIT-B-03 | Leak test is missing under `TP-B-01`. |
| KIT-B-04 | Mounting inspection passed. Leak test has a recorded failure, `LEAK-04`. No missing pair. |

Ask each learner to share one kit and its missing check, cite the plan, and explain how a missing record differs from a recorded failure.

**Facilitator only, after the F3 share-out:** Show the later receipt or Keynote Scene 4. Both physical checks were later accepted for all four kits, and engineering released them for installation. The kits arrived six hours before the delivery deadline at a cost of $26,000 against a $30,000 budget. Installation and final track checks remained pending.

## Outstanding preparation and rehearsal

- **Event access and timing.** Confirm the reservation lasts through all three sessions and that each attendee can access the assigned account, private checkpoint, catalog, and event tools. Time the five F1 blocks and capture learner-safe screenshots. Keep credentials and private checkpoint details out of captures.
- **F1 functional checks.** Verify the Iceberg registration, repeatable workflow, dashboard refresh, Table AI Assist and worksheet fallback, actual view ownership, and checkpoint persistence. Recheck custom question entry, the prior Show SQL rejection, and inventory narration. Verify the sourcing action link, persisted action, and recorded tool input and output in the deployed reservation.
- **Downstream rehearsal.** Check F2 reader access to the saved F1 view, all four tools, event-region ontology and Deep Insights availability, and endpoint deployment. Check F3 workspace access, pre-release fixtures, OpenAI access, and same-endpoint redeployment. Confirm the Lab 3 landing page and room instructions.
- **Learner-facing exposure.** Check the deployed learner navigation, published file access, and live early retrieval indexes. Confirm that instructor materials, recovery SQL, answer keys, the pre-release ledger, and the closing receipt are restricted to their intended audience and stage.
- **Broader workshop checks outside F1.** Keep component search and stock reconciliation, draft kit order and route displays, and prediction methods on the standalone rehearsal list. Reconcile previously reported BRACKET-B counts using the same stock definition, facility scope, account, and refresh time. Treat the draft order route as planning context, and check prediction fallback indicators before attributing results to a model.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
