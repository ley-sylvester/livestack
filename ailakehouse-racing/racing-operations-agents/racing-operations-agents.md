# Racing Operations Agents

## Introduction

Asterion Racing needs to turn a cooling-design recommendation into a sourcing brief. In this lab, you will use Oracle Select AI Agent to retrieve Design B’s required part, inspections, and test plan, then check the recorded tool evidence and source documents.

Estimated Time: **10 minutes**

### Objectives

- Submit a sourcing question to the prepared engineering agent.
- Check the recorded tool input and output for your request.
- Verify what sourcing approval permits and what human engineering release requires.

## Task 1: Open Racing Operations Agents

1. In the Asterion Racing sidebar, expand **Serve AI**.

2. Select **Racing Operations Agents** and confirm that the page heading is **Engineering Sourcing Assistant**.

   ![Engineering Sourcing Assistant Navigation](images/asterion-task-1a-1.png)

3. Wait for the readiness check to finish. Confirm that **Service** shows **Oracle Select AI Agent**. Use the **Provider** and **Model** displayed in your reservation.

   ![Engineering Sourcing Assistant under Serve AI](images/asterion-task-1-1.png)

The prepared `ENGINEERING_SOURCING_TEAM` runs `ENGINEERING_SOURCING_AGENT` and its `ENGINEERING_REQUIREMENTS_TASK` sequentially through `DBMS_CLOUD_AI_AGENT.RUN_TEAM`. The prepared `PG_RETAIL_AGENT_PROFILE` uses OCI GenAI and `xai.grok-4.3`.

If the sourcing team is unavailable, continue to Task 5 to check the source documents and record that the agent lookup could not be verified.

## Task 2: Identify Design B sourcing requirements

Based on the simulation results from [Ask Your Data](?lab=ask-your-data), Design B meets the thermal limit while adding less mass than Design C. Before sourcing components, the procurement team needs to understand the engineering requirements.

1. Expand **Suggested questions** to explore the types of questions the Engineering Sourcing Assistant can answer.

   ![Suggested engineering questions](images/placeholder-asterion-suggested-sourcing-questions.png)

2. In the **Ask an engineering question** field, enter:

      ```text
      <copy>
      For Design B, identify the required part, each inspection required for a completed kit, and the test plan for each inspection.
      </copy>
      ```

   ![Design B sourcing question](images/placeholder-asterion-task-3-1.png)

3. Click **Send**.

4. Review the **Engineering Sourcing Team** response. Identify the required component, mounting inspection, leak test, and associated test plan.

   ![Engineering sourcing response and recorded agent action](images/placeholder-asterion-task-3-2.png)

The agent retrieves engineering requirements for the recommended design, helping the procurement team understand what must be sourced and which inspections are required.

## Task 4: Review the recorded agent action

1. Click **View recorded agent action #** on your response when the numbered link is available. The link opens the saved application audit record in **Recent Agent Actions**.
2. Open **Recorded tool execution**. Find `ENGINEERING_REQUIREMENTS_TOOL` and check that **Recorded input** shows design `B` for the `p_design` parameter.
3. In **Recorded output**, confirm that the lookup returned `BRACKET-B` and both required checks with `TP-B-01`. If **Read decoded result** appears, expand it to read the returned rows. Review the tool timestamps and team run state when shown.

   ![Recorded requirements tool input and output](images/placeholder-asterion-task-4-1.png)

The tool calls `PG.GET_ENGINEERING_REQUIREMENTS` to read `PG.AIEL_REQUIREMENTS`. The application separately writes an audit record to `PG.AGENT_ACTIONS` with the question and any retrieved tool history. The lookup reads requirements without changing procurement or inspection records.

The displayed history uses previews, so the input or output may be incomplete or truncated. If either is missing or unreadable, record what you could verify and continue to Task 5. Generated prose, a team status, or an action number alone cannot verify the tool call.

## Task 5: Verify the sourcing approval and test plan

1. Open **Serve Data → Engineering Evidence Search**. In **Search the engineering evidence**, enter the following and click **Search**.

   ```text
   <copy>
   What does SPEC-B say about EC-204 approval for sourcing Design B and its revised mounting bracket?
   </copy>
   ```

2. Check that the result identifies `SPEC-B.pdf`, then click **View Source Document ↗**. Confirm that `EC-204` approves Design B for sourcing and that Design B requires the revised bracket.

   ![SPEC-B PDF showing EC-204 sourcing approval](images/placeholder-asterion-spec-b-sourcing-approval.png)

3. Use the `TP-B-01` PDF from [Engineering Requirements Network](?lab=engineering-requirements-network), Task 5, if you already opened it. Otherwise, enter the following in **Search the engineering evidence** and click **Search**. Confirm that the result identifies `TP-B-01.pdf`, then select **View Source Document ↗**.

   ```text
   <copy>
   What mounting inspection and leak test are required for a completed Design B kit?
   </copy>
   ```

4. Confirm that each completed Design B kit requires a mounting inspection and a leak test. Compare the plan with the tool output if you verified the call in Task 4.

## Conclusion: Business Outcome

The simulations support recommending Design B. `EC-204` authorizes sourcing. Purchasing the part and carrying out the checks are separate activities. Human engineering release requires accepted inspection results for the completed kit.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
