# Racing Operations Agents

Use the prepared Oracle Select AI Agent to check what Design B requires for sourcing.

## Task 1: Open Racing Operations Agents

1. Open **Serve AI → Racing Operations Agents**. Confirm that the heading is **Engineering Sourcing Assistant** and **Service** shows **Oracle Select AI Agent**.
2. Use the **Provider** and **Model** displayed in your reservation. The prepared `PG_RETAIL_AGENT_PROFILE` uses OCI GenAI and `xai.grok-4.3`.
3. The `ENGINEERING_SOURCING_TEAM` runs `ENGINEERING_SOURCING_AGENT` and `ENGINEERING_REQUIREMENTS_TASK` sequentially through `DBMS_CLOUD_AI_AGENT.RUN_TEAM`. If the team is unavailable, continue to Task 5 and record that the agent lookup could not be verified.

## Task 2: Review the sourcing question options

1. Use the [simulation comparison](../ask-your-data/ask-your-data.md) or the following evidence to recommend Design B. `SIM-A` exceeds the limit at 112%. `SIM-B` reaches 96% and adds 0.4 kg. `SIM-C` reaches 94% and adds 1.1 kg. B meets the limit and adds 0.7 kg less than C.
2. Expand **Suggested questions** and select **Sourcing brief**.

## Task 3: Ask for the required component and checks

1. In **Request engineering requirements**, enter the following and click **Send**.

   ```text
   For Design B, identify the required part, each inspection required for a completed kit, and the test plan for each inspection.
   ```

2. Review the generated **Engineering Sourcing Team** response. If **Requirements returned by the tool** appears, look for `BRACKET-B`, **Mounting inspection**, and **Leak test**, with `TP-B-01` cited for both checks.

## Task 4: Review the recorded agent action

1. When available, click **View recorded agent action #** on your response to open the saved audit record. Under **Recent Agent Actions**, open **Recorded tool execution**.
2. Find `ENGINEERING_REQUIREMENTS_TOOL`. Check that **Recorded input** identifies `B` for `p_design` and that **Recorded output** contains the part, both checks, and the plan. Expand **Read decoded result** if available.
3. The displayed history uses previews that may be incomplete or truncated. If the input or output is missing or unreadable, record what you could verify. The generated response and team status alone cannot verify tool execution.

The tool calls `PG.GET_ENGINEERING_REQUIREMENTS` to read `PG.AIEL_REQUIREMENTS`. The application writes the interaction and available tool history to a separate audit record in `PG.AGENT_ACTIONS`. The lookup leaves procurement and inspection records untouched.

## Task 5: Verify the sourcing approval and test plan

1. Open **Serve Data → Engineering Evidence Search**, enter the following in **Search the engineering evidence**, and click **Search**.

   ```text
   What does SPEC-B say about EC-204 approval for sourcing Design B and its revised mounting bracket?
   ```

2. Confirm that the result identifies `SPEC-B.pdf`. Click **View Source Document ↗** and check what `EC-204` authorizes.
3. If you already opened `TP-B-01` in Engineering Requirements Network, use that PDF. Otherwise, search with the prompt below. Confirm that the result identifies `TP-B-01.pdf` and click **View Source Document ↗**.

   ```text
   What mounting inspection and leak test are required for a completed Design B kit?
   ```

4. Confirm that both checks are required for each completed kit. Compare them with the recorded tool output if you verified the call in Task 4.

The simulations support recommending Design B. `EC-204` authorizes sourcing. Procurement execution and physical inspection are separate activities. Human engineering release requires accepted inspection results for the completed kit.

## Foundation F1 handoff (Optional)

If you are following the **Foundation Event Path** in LiveLabs, use its checkpoint instructions and the [Data Catalog and Table AI Assist verification steps](../data-catalog/data-catalog.md). Confirm the actual owner and name of `AIEL_PUMP_LAPS` and verify the row for car `01`, lap `46`: 138 °C against a 125 °C limit, with `DELTA_C = 13`.

Save the verified owner and view name as `foundation.schema` and `foundation.view` in the assigned private checkpoint, then reopen it to verify both fields. Keep credentials out of the checkpoint. Keep the same reservation and retain the assigned external catalog reference for F2.

This exercise uses the prepared F1 Select AI Agent. F2 builds and deploys a separate AIDP agent. F3 extends that F2 flow to detect missing or failed inspection results.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
