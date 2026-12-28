# Ask Your Data

## Introduction

Asterion Racing engineers compare fuel-pump cooling designs under the same simulated race conditions. A design must meet the thermal limit before its added mass is considered.

In this lab, you will use Oracle Select AI to retrieve simulation measurements, inspect the generated SQL, and use the returned rows to make a design recommendation.

Estimated Time: **10 minutes**

### Objectives

- Review the four Ask Your Data modes.
- Inspect generated SQL and verify the simulation measurements.
- Identify the lightest design that meets the thermal limit.

## Task 1: Open Ask Your Data

1. In the Asterion Racing sidebar, expand **Serve AI**.
2. Select **Ask Your Data**.
3. Confirm that the page heading is **Ask Your Data**.

   ![Ask Your Data under Serve AI](images/placeholder-asterion-task-1-1.png)

## Task 2: Review the runtime and question options

1. Review **Provider**, **Model**, and **Active profile**. The standard reservation uses **OCI GenAI**, `cohere.command-a-03-2025`, and `PG_GENAI_PROFILE`. Use the values shown in your reservation. The profile includes `PG.AIEL_SIMS` for simulations and `PG.AIEL_PUMP_SOURCE` for curated telemetry.
2. Under **Mode for the next question**, review the four options.

   - **Narrate** returns an AI-written answer based on a database query.
   - **Chat** discusses the question without querying database rows.
   - **Show SQL** previews a validated query before execution.
   - **Run SQL** generates a read-only query, validates it, and returns the database rows.

   ![Oracle Select AI profile and question modes](images/placeholder-asterion-task-2-1.png)

3. Select **Show SQL**.

## Task 3: Compare cooling designs and inspect the SQL

1. Under **Suggested questions**, select **Simulation evidence** to fill the **Engineering question** field.

   ```text
   <copy>
   How close does each design come to the thermal limit, and which simulation supports each figure?
   </copy>
   ```

2. The suggested question may omit added mass from the results because it does not explicitly request it. Replace the text in **Engineering question** with the prompt below and click **Send · Show SQL**. If you cannot edit the field, submit the suggested question and check which columns it returns.

   ```text
   <copy>
   For each cooling design in AIEL_SIMS, show the design, peak temperature as a percentage of the thermal limit, added mass in kilograms, and simulation source ID.
   </copy>
   ```

3. Open **Inspect generated SQL** and check that the query reads `DESIGN`, `PEAK_PCT`, `ADDED_KG`, and `SOURCE_ID` from `AIEL_SIMS` for all three designs. If it does, click **Run this query** to execute the reviewed statement.

   ![Simulation comparison prompt and generated SQL](images/placeholder-asterion-task-3-1.png)

   ![Simulation query results with thermal peaks, added masses, and source IDs](images/placeholder-asterion-task-3-2.png)

4. **Worksheet fallback.** If Select AI is unavailable, rejects the statement, or omits a measurement, verify the rows by running SQL directly. In Asterion Racing, open **Catalog → Data Catalog → Open Data Studio**. If prompted, use the `PG` credentials under **Login information**. From the Database Actions menu, open **Development → SQL** and run the query below. Record the worksheet as the source if you use this path.

   ```sql
   <copy>
   SELECT DESIGN, PEAK_PCT, ADDED_KG, SOURCE_ID
   FROM PG.AIEL_SIMS
   ORDER BY DESIGN;
   </copy>
   ```

5. Use the returned rows to apply the design criteria. First exclude any design above 100% of the thermal limit. Then compare added mass among the eligible designs.

   - **SIM-A:** Design A reaches **112%** and adds **0 kg**. It exceeds the limit.
   - **SIM-B:** Design B reaches **96%** and adds **0.4 kg**. It meets the limit.
   - **SIM-C:** Design C reaches **94%** and adds **1.1 kg**. It meets the limit.

6. Recommend **Design B** because it meets the thermal limit and adds **0.7 kg less** than Design C. Cite the simulation IDs and returned measurements as evidence.

## Conclusion: Business Outcome

The query retrieves the simulation evidence. You apply thermal eligibility and added mass to make the recommendation. The engineering record `EC-204` separately approves Design B for sourcing. Human engineering release requires its own review and evidence.

If you are following the Foundation event path, carry the recommendation, simulation IDs, and mass difference into [Racing Operations Agents](?lab=racing-operations-agents).

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
