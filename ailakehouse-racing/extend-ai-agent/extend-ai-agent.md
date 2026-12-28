# Extend Your AI Solution with Enterprise Data and OpenAI

**Foundation Session 3 · 75 minutes planned, subject to live rehearsal**

## Introduction

Your F2 agent explains which inspections Design B requires. Asterion Racing now needs to identify completed kits that lack a recorded result for a required inspection. Use the event-provided OpenAI coding tool to develop a parameterized Oracle SQL lookup. Add it to your existing Oracle AI Data Platform (AIDP) flow and test it through the same deployed endpoint.

### Objectives

- Reopen your editable F2 flow and verify its original requirements response.
- Develop and test a read-only lookup for missing inspection results.
- Redeploy the same flow and verify both behaviors through the saved endpoint.
- Explain how missing evidence and recorded failures affect human engineering release.

## Prerequisites

Use the same Foundation reservation, learner workspace, and private checkpoint as F2. Confirm access to the event OpenAI coding tool, the authorized endpoint client, and the assigned Oracle catalog and schema where the F3 ledger and engineering requirements can be read together. Use the assigned AI Compute and deployment settings.

## Task 1: Reopen your F2 agent

1. Open the private checkpoint from [Foundation Session 2](../build-ai-agents/build-ai-agents.md#task-5-save-the-persistent-f3-handoff). Confirm your learner ID and case `ASTERION-R1`. Check `foundation.external_catalog`, `foundation.flow_ref`, and `foundation.endpoint`. Preserve all earlier values, including the verified F1 owner and view in `foundation.schema` and `foundation.view`.
2. In your assigned AIDP workspace, open **Agents** and use `foundation.flow_ref` to reopen the editable F2 flow. In **Details**, compare its **Endpoint URL** with the saved `foundation.endpoint`. Keep the existing telemetry, simulations, requirements, and RAG tools attached.
3. Before editing, use the authorized client to send the original F2 requirements prompt to the saved endpoint.

   ```text
   <copy>
   What part and checks does each completed Design B kit require before human engineering release? Cite the relevant passage from TP-B-01.
   </copy>
   ```

   Verify `BRACKET-B`, **Mounting inspection**, **Leak test**, and the `TP-B-01` citation. If the flow or endpoint is unavailable, contact the facilitator and record which check is pending. Label any prepared response as recovery evidence.

## Task 2: Inspect the pre-release evidence

1. Open your assigned Oracle SQL worksheet with read access to the learner-scoped F3 ledger.

   | Table | Columns | Primary key |
   | --- | --- | --- |
   | `AIEL3_KITS` | `KIT_ID VARCHAR2(40)`, `DESIGN_ID VARCHAR2(8)`, `INSTALL_REF VARCHAR2(40)` | `KIT_ID` |
   | `AIEL3_RESULTS` | `KIT_ID VARCHAR2(40)`, `CHECK_NAME VARCHAR2(40)`, `RESULT_ID VARCHAR2(40)`, `STATUS VARCHAR2(8)` | `KIT_ID`, `CHECK_NAME` |

2. Run this query to display the Design B kits and their recorded results. The tool you build in Task 3 will compare each kit’s required checks with those records to identify missing results.

   ```sql
   <copy>
   SELECT k.kit_id, r.check_name, r.result_id, r.status
   FROM aiel3_kits k
   LEFT JOIN aiel3_results r ON r.kit_id = k.kit_id
   WHERE k.design_id = 'B'
   ORDER BY k.kit_id, r.check_name;
   </copy>
   ```

3. Use the requirements confirmed in Task 1 to identify the expected checks for each kit. The prepared ledger has four Design B kits and six recorded results for eight expected kit/check pairs. Keep the worksheet results available for comparison. A recorded `FAIL` supplies evidence of a failed check. An absent result leaves its outcome unknown.

## Task 3: Develop and test the missing-result tool

1. In the event-provided OpenAI coding tool, submit the prompt below. Share only the table and column contracts. Keep credentials, checkpoint contents, and endpoint details in the event environment.

   ```text
   <copy>
   Draft one read-only Oracle SQL query that lists missing required inspection results for a design. Use one text input named design and represent it as the Oracle bind :design.

   Use AIEL3_KITS(KIT_ID, DESIGN_ID, INSTALL_REF), AIEL_REQUIREMENTS(DESIGN, PART_ID, CHECK_NAME, PLAN_ID), and AIEL3_RESULTS(KIT_ID, CHECK_NAME, RESULT_ID, STATUS). Derive each kit's required checks from its design. Match recorded results on both kit ID and required check name. A result with status FAIL is still a recorded result.

   Return only KIT_ID, CHECK_NAME, and PLAN_ID, ordered by kit ID and check name. Return the SQL and briefly explain how it handles a recorded failure.
   </copy>
   ```

2. Before executing the draft, confirm that it is a single read-only `SELECT` with one text parameter, `design`. Check that it derives the expected pairs by matching `AIEL3_KITS.DESIGN_ID` to `AIEL_REQUIREMENTS.DESIGN` and matches recorded results on both `KIT_ID` and `CHECK_NAME`. The result match must count a recorded `FAIL` as present. Revise the draft until it meets all four checks.
3. In your existing Visual Builder flow, add a **SQL** tool from **Tool templates** and connect it to the agent. Choose **Oracle SQL**. In **Browse catalog**, select the assigned external catalog and schema that can read all three objects. Describe the tool as finding required checks with no recorded result. In the query, replace the Oracle bind with this Visual Builder text placeholder and define `design` as text.

   ```text
   <copy>
   '{{design}}'
   </copy>
   ```

4. With the assigned AI Compute active, open the tool’s **Test** tab, enter the design, and select **Submit**.

   ```text
   <copy>
   B
   </copy>
   ```

   Compare the returned kit/check pairs and plan IDs with the worksheet and the original requirements. Verify that both missing pairs are present. Find a kit with all required results recorded and a kit with a recorded failure. Confirm that neither appears in the missing-result output. Use the worksheet to verify the actual result IDs and statuses.

## Task 4: Extend and redeploy the same flow

1. In **Playground**, run the original F2 prompt from Task 1 and verify the requirements and plan citation. Then ask the new question.

   ```text
   <copy>
   For Design B, which kits are missing a required inspection result, and which plan requires it?
   </copy>
   ```

   Open **Test details** and inspect the new SQL tool call, its `design` value, and the returned rows. Compare the generated answer with the tool output. Record any unavailable trace evidence as a verification gap.

2. Select **Redeploy** on the same agent. Use the assigned deployment compute and identity. After redeployment completes, verify that **Endpoint URL** in **Details** matches `foundation.endpoint`. If it differs, record the discrepancy, keep the checkpoint reference as saved, and consult the facilitator before continuing.
3. Use the authorized client to send both prompts to the saved endpoint. Verify the original requirements and plan citation, then compare the missing-result response with the SQL tool output. Use the worksheet evidence to demonstrate the complete, missing, and recorded-failure cases. The missing-result response identifies absent rows. Use the recorded status and result ID to establish a failure, and the full set of recorded results to assess completeness.
4. Keep the same private checkpoint and its F1 and F2 references. If a facilitator provides prepared evidence, label it as recovery evidence and record any live check you still need to complete.

## Task 5: Share one finding

1. Share one kit ID and its missing required check. Cite the test plan and explain how you verified that the result is absent.
2. Compare it with a recorded failure using the actual result ID and status. Explain what evidence engineering still needs and how the gap could affect installation or scheduling.

## Conclusion: Business Outcome

The added lookup identifies where Asterion Racing still needs inspection evidence. Completeness means every required check has a recorded result. Acceptance depends on the recorded outcomes and the applicable criteria. Human engineering release remains a separate decision.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
