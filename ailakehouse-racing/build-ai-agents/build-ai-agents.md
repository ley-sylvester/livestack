# Build AI Agents with SQL, RAG, and Ontologies in Oracle AI Data Platform

**Foundation Session 2 · 75 minutes planned, subject to live rehearsal**

## Introduction

Build an agent that explains why Asterion Racing selected Design B for sourcing and identifies the checks required before human engineering release. Use your F1 telemetry view, simulation and requirements records, and supporting engineering documents. Deploy the agent and keep its editable flow for F3.

### Objectives

- Read the learner-owned F1 view through the assigned external catalog.
- Attach and test three Oracle SQL tools and a retrieval-augmented generation (RAG) tool. Compare their evidence with the prepared ontology and Deep Insights comparison.
- Verify the deployed endpoint and save the references F3 needs to extend the same flow.

## Prerequisites

Use the same Foundation reservation and private checkpoint as F1. Confirm that you have access to your assigned Oracle AI Data Platform (AIDP) workspace, AI Compute, external catalog, engineering knowledge base, and authorized endpoint client. Use the event’s assigned model and deployment settings.

## Task 1: Open your F1 handoff through the external catalog

1. Open your private checkpoint. Confirm your assigned learner ID and case `ASTERION-R1`. Read `foundation.schema` and `foundation.view` from the [F1 checkpoint](../foundation-path/foundation-path.md#save-the-f1-checkpoint).
2. From AIDP **Home**, open your assigned workspace. Select **Agents**, then **Create Agent**, and choose **Visual builder**. Create the flow in your learner scope and attach your assigned active **AI Compute**. Add a **Chat Trigger** and a **Supervisor Agent**, connect them, and use the assigned model.
3. In the assigned external catalog, locate `AIEL_PUMP_LAPS` under the exact learner schema saved in F1. Use that catalog and schema for the telemetry tool. If the reader cannot see your view, confirm the assignment and reader access with the facilitator. Task 2 verifies that the tool can query the view.

## Task 2: Attach and test the three Oracle SQL tools

1. From **Tool templates**, add three **SQL** tools and connect them to the agent. Choose **Oracle SQL** for each. Give each tool a name and description that explains when the agent should use it.
2. For telemetry, use **Browse catalog** to select the assigned external catalog and your verified learner schema. Enter the query below. The Visual Builder placeholders correspond to the Developer Kit’s named binds.

   ```sql
   <copy>
   SELECT car_id, lap_no, pump_temp_c, limit_c, delta_c
   FROM AIEL_PUMP_LAPS
   WHERE case_id = '{{case_id}}'
     AND car_id = '{{car_id}}'
     AND lap_no = {{lap_no}}
   </copy>
   ```

   Set `case_id` and `car_id` to text and `lap_no` to an integer. Open **Test**, enter the values below, and select **Submit**.

   `case_id`

   ```text
   <copy>
   ASTERION-R1
   </copy>
   ```

   `car_id`

   ```text
   <copy>
   01
   </copy>
   ```

   `lap_no`

   ```text
   <copy>
   46
   </copy>
   ```

   Verify that car `01` retains its leading zero and that lap `46` returns **138 °C**, a **125 °C** limit, and `DELTA_C = 13`.

3. For simulations, select the approved Oracle catalog and schema containing `AIEL_SIMS`. Enter the query, then run it from **Test**. This lookup takes no inputs.

   ```sql
   <copy>
   SELECT design, peak_pct, added_kg, source_id
   FROM AIEL_SIMS
   ORDER BY design
   </copy>
   ```

   Confirm that all three designs are returned with their peak percentages, added masses, and simulation source IDs.

4. For requirements, select the approved Oracle catalog and schema containing `AIEL_REQUIREMENTS`. Enter the query and define `design` as text.

   ```sql
   <copy>
   SELECT part_id, check_name, plan_id
   FROM AIEL_REQUIREMENTS
   WHERE design = '{{design}}'
   ORDER BY check_name
   </copy>
   ```

   In **Test**, enter the design and select **Submit**.

   ```text
   <copy>
   B
   </copy>
   ```

   Verify that the two rows identify `BRACKET-B`, **Leak test**, **Mounting inspection**, and `TP-B-01`. These rows specify the required checks.

## Task 3: Attach the RAG tool and trace the requirements

1. From **Tool templates**, add a **RAG** tool and connect it to the agent. Select the prepared F2 knowledge base. Its scope is limited to `ENG-RPT-01.pdf`, `SPEC-B.pdf`, and `TP-B-01.pdf`. Use this knowledge base throughout F2.
2. In the RAG tool’s **Test** tab, submit the following question. Inspect the returned passage and its source.

   ```text
   <copy>
   In ENG-RPT-01, what did Asterion Racing record for car 01 on lap 46? Return the passage with the pump pressure and flow readings and cite the source.
   </copy>
   ```

   Confirm that `ENG-RPT-01` records pressure falling to **3.2 bar** and flow to **74 L/h**. The report leaves the mechanical cause open. Use the telemetry tool output from Task 2 to verify the measured temperature and its exceedance.

3. In the prepared ontology, follow Design B to `BRACKET-B`, **Mounting inspection**, and **Leak test**. Follow **Mounting inspection** to **Inspection qualification**.
4. In **Playground**, ask the agent for the Design B requirements.

   ```text
   <copy>
   What part and checks does each completed Design B kit require before human engineering release? Cite the relevant passage from TP-B-01.
   </copy>
   ```

   Compare the requirements tool rows with the retrieved test-plan passage. The ontology shows how the requirements are related, Oracle SQL returns the requirements records, and RAG retrieves supporting passages. Check the generated answer against those sources. Record a verification gap if the tool output or the cited passage is unavailable.

## Task 4: Test the engineering decision and deploy the agent

1. In **Playground**, ask the agent to explain the Design B sourcing decision.

   ```text
   <copy>
   Why did Asterion Racing select Design B for sourcing under EC-204? Use AIEL_SIMS to compare thermal eligibility first and added mass among eligible designs. Cite the simulation source IDs and SPEC-B.
   </copy>
   ```

   Open **Test details** and inspect the recorded tool calls, returned SQL rows, and retrieved passages. Verify the evidence behind the generated answer.

2. Review the Deep Insights comparison. `SIM-A` peaks at **112%** of the thermal limit. `SIM-B` and `SIM-C` are eligible at **96%** and **94%**, respectively. B adds **0.4 kg** and C adds **1.1 kg**, so B is **0.7 kg** lighter than C. If the live feature is unavailable, use the prepared comparison and record it as prepared evidence.
3. Select **Deploy** and use the assigned deployment compute and identity. When deployment completes, open **Details** and obtain the **Endpoint URL**. Use the event’s authorized client to send the Design B requirements prompt from Task 3 to that endpoint. Verify the returned bracket, both required checks, and the test-plan citation against the evidence you inspected.
4. Record unavailable tool evidence or endpoint verification as pending. A Playground response verifies the development flow. A response from the authorized endpoint verifies the deployed agent. Label facilitator-provided recovery evidence separately and resume verification in your learner scope when access is restored.

## Task 5: Save the persistent F3 handoff

1. Reopen the agent in **Agents** and verify that the editable flow and its tool configurations are available in your workspace. Use the flow reference assigned to that editable artifact.
2. Update the same private checkpoint used in F1 once the catalog lookup, editable flow, and endpoint are verified. Preserve the version, learner ID, case, and all prior fields, including `foundation.schema` and `foundation.view`.

   | Field | Value to save |
   | --- | --- |
   | `foundation.external_catalog` | The assigned catalog that successfully read your F1 view |
   | `foundation.flow_ref` | The editable flow you can reopen in your learner workspace |
   | `foundation.endpoint` | The stable deployed endpoint you invoked and verified |

3. If the facilitator supplies the Developer Kit checkpoint writer, run this command from the supplied kit directory. Replace the angle-bracketed placeholders with your assigned file and learner ID and the verified references.

   ```bash
   <copy>
   python3 starter/handoff.py "<checkpoint-file>" "<learner-id>" F2 \
     "external_catalog=<catalog>" \
     "flow_ref=<editable-flow>" \
     "endpoint=<tested-endpoint>"
   </copy>
   ```

4. Reopen the checkpoint and confirm the earlier F1 values and all three F2 references. Keep the checkpoint private and store credentials and tokens in the event credential store. If verification is pending, work with the facilitator before marking the handoff complete.
5. Keep your reservation available for F3. Open the event’s separate Lab 3 landing page and confirm where to rejoin. In F3, you will reopen this same flow, extend it with the event-provided OpenAI coding tool, and redeploy it behind the saved endpoint.

## Conclusion: Business Outcome

The simulation results support recommending Design B. `EC-204` separately approves it for sourcing. Procurement execution and human engineering release remain separate decisions. Release requires accepted inspection results for each completed kit.

Your F3 handoff is ready when your private checkpoint points to the catalog that read your F1 view, the flow you can reopen and edit, and the deployed endpoint you verified.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
