# Ask Your Data

Use Oracle Select AI to compare Asterion Racing’s fuel-pump cooling designs under the same simulated race conditions.

## Task 1: Open Ask Your Data

1. In the Asterion Racing sidebar, expand **Serve AI**.
2. Select **Ask Your Data**.

## Task 2: Review the runtime and question options

1. Check **Provider**, **Model**, and **Active profile**. The standard reservation uses **OCI GenAI**, `cohere.command-a-03-2025`, and `PG_GENAI_PROFILE`. Use the values shown in your reservation.
2. Review the four modes. **Narrate** writes an answer based on a database query. **Chat** discusses the question without querying rows. **Show SQL** previews a validated query. **Run SQL** generates and executes a validated read-only query and displays the returned rows.
3. Under **Mode for the next question**, select **Show SQL**.

## Task 3: Compare cooling designs and inspect the SQL

1. Under **Suggested questions**, select **Simulation evidence** to fill the **Engineering question** field.

   ```text
   How close does each design come to the thermal limit, and which simulation supports each figure?
   ```

2. The suggested question may omit added mass from the results because it does not explicitly request it. Replace the text with the prompt below and click **Send · Show SQL**. If you cannot edit the field, submit the suggested question and check which columns it returns.

   ```text
   For each cooling design in AIEL_SIMS, show the design, peak temperature as a percentage of the thermal limit, added mass in kilograms, and simulation source ID.
   ```

3. Under **Inspect generated SQL**, check that the statement reads `DESIGN`, `PEAK_PCT`, `ADDED_KG`, and `SOURCE_ID` from `AIEL_SIMS` for all three designs. If it does, select **Run this query**.

4. **Worksheet fallback.** If Select AI is unavailable, rejects the statement, or omits a measurement, verify the rows by running SQL directly. Open **Catalog → Data Catalog → Open Data Studio**. If prompted, use the `PG` credentials under **Login information**. From the Database Actions menu, open **Development → SQL** and run the query below. Record the worksheet as the source if you use this path.

   ```sql
   SELECT DESIGN, PEAK_PCT, ADDED_KG, SOURCE_ID
   FROM PG.AIEL_SIMS
   ORDER BY DESIGN;
   ```

5. Apply the design criteria to the returned rows. **SIM-A** reaches **112%** and adds **0 kg**, so exclude it before comparing mass. **SIM-B** reaches **96%** and adds **0.4 kg**. **SIM-C** reaches **94%** and adds **1.1 kg**. Recommend **Design B** because it meets the limit and adds **0.7 kg less** than Design C. Cite the simulation IDs and returned measurements as evidence.

The query retrieves the simulation evidence. You use it to make a design recommendation. `EC-204` separately records sourcing approval. Human engineering release requires its own review and evidence.

Use the recommendation, simulation IDs, and mass difference when reviewing sourcing requirements in [Racing Operations Agents](../racing-operations-agents/racing-operations-agents.md).

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
