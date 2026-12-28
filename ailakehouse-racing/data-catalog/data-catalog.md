# Data Catalog and Table AI Assist

## Introduction

**Asterion Racing** uses fuel-pump telemetry to investigate race performance. **Oracle Data Studio Catalog** helps engineers find the curated measurements and understand what each row represents.

In the workshop navigation, this lab is called **Data Catalog and AI Table Explain**. The explanation comes from the **AI Assist** response in a **Table AI Assist** recipe. Use the same recipe to draft a view that calculates how far the pump temperature was above or below its operating limit. Then query the saved view to verify the lap-46 observation.

Estimated Time: **15 minutes**

### Prerequisites

Complete [Transform Iceberg Data](?lab=process-bronze-to-silver) and verify the observation in `PG.AIEL_PUMP_SOURCE`.

### Objectives

In this scene, you will:

- Find and inspect the curated fuel-pump table in Catalog.
- Use AI Assist to draft a numeric temperature deviation.
- Create `AIEL_PUMP_LAPS` and verify its owner and lap-46 result in SQL.

## Task 1: Open the Data Catalog demo

![Catalog menu with Data Catalog](images/placeholder-asterion-catalog-navigation.png)

1. In the Asterion Racing sidebar, expand **Catalog**.
2. Select **Data Catalog**.
3. Click **Open Data Studio** to open it in a new tab.

   ![Open Data Studio and masked login information](images/placeholder-asterion-data-studio-entry.png)

## Task 2: Open Catalog in Data Studio

![Catalog in the Data Studio navigation](images/placeholder-asterion-data-studio.png)

1. If prompted, sign in with the `PG` credentials shown under **Login information**. If you are following the Foundation event path, use your assigned Oracle learner account.
2. Confirm that Data Studio is open under the account you intend to use for the view.
3. Select **Catalog** from the left navigation.

## Task 3: Find the AIEL_PUMP_SOURCE table

![Catalog search result for AIEL_PUMP_SOURCE](images/placeholder-asterion-source-search.png)

1. In the Catalog search field, enter:

   ```text
   <copy>
   AIEL_PUMP_SOURCE
   </copy>
   ```

2. Press **Enter** and locate the curated `AIEL_PUMP_SOURCE` table in schema `PG`.
3. Select the table to open its details.

## Task 4: Review the table and launch AI Assist

![Fuel-pump table details with AI Assist](images/placeholder-asterion-table-details.png)

1. Open **Columns**. Locate the observation key (`CASE_ID`, `CAR_ID`, and `LAP_NO`) and the four measurement columns (`PUMP_TEMP_C`, `LIMIT_C`, `PRESSURE_BAR`, and `FLOW_LPH`).
2. Open **Preview** and locate `ASTERION-R1`, car `01`, lap `46`. The car identifier is text and keeps its leading zero.
3. Click **AI Assist**. If Table AI Assist is unavailable for your account, use the worksheet fallback in Task 6.

## Task 5: Review the Table AI Assist create-view workspace

![Table AI Assist source and view target](images/placeholder-asterion-view-workspace.png)

1. Confirm that **Source Table Name** is `AIEL_PUMP_SOURCE` and set **Target Type** to **Create View**.
2. In **Target Name**, enter:

   ```text
   <copy>
   AIEL_PUMP_LAPS
   </copy>
   ```

3. Open **Add Step** and select **Add or replace column**.
4. Enter the prompt and click **Ask AI**:

   ```text
   <copy>
   Explain what one row represents in AIEL_PUMP_SOURCE.
   Keep every source row and all seven source columns.
   Add a numeric column named DELTA_C that subtracts LIMIT_C from PUMP_TEMP_C.
   Show the SQL for review.
   </copy>
   ```

   ![AI Assist prompt for the fuel-pump readings](images/placeholder-asterion-ai-prompt.png)

5. Compare the AI explanation with the table details. Select **New Column** and confirm that the generated expression is equivalent to `PUMP_TEMP_C - LIMIT_C`. If the name field needs to be filled in, enter:

   ```text
   <copy>
   DELTA_C
   </copy>
   ```

6. Confirm that the draft keeps all seven source columns and every source row. Save the reviewed step. If the draft cannot be used, continue with the worksheet fallback in Task 6.

   ![DELTA_C expression in the new-column step](images/placeholder-asterion-delta-c.png)

## Task 6: Create and verify the fuel-pump lap view

1. If the AI Assist recipe is ready, save it, click **Create View**, and confirm. After the creation succeeds, open the worksheet to verify the view. If you already created the view in this reservation, verify the existing view.
2. From the Database Actions menu, open **Development → SQL** under the same account.

   ![Database Actions SQL worksheet](images/placeholder-asterion-sql.png)

3. **Worksheet fallback only:** If AI Assist was unavailable, produced only a preview, or did not create the view, run the following definition in the worksheet. A separately assigned Foundation account needs `CREATE VIEW` and direct read access to `PG.AIEL_PUMP_SOURCE`.

   ```sql
   <copy>
   CREATE VIEW AIEL_PUMP_LAPS AS
   SELECT p.*, p.PUMP_TEMP_C - p.LIMIT_C AS DELTA_C
   FROM PG.AIEL_PUMP_SOURCE p;
   </copy>
   ```

4. Run this query and confirm the actual owner and view name. It looks for views owned by the signed-in account.

   ```sql
   <copy>
   SELECT USER AS VIEW_OWNER, VIEW_NAME
   FROM USER_VIEWS
   WHERE VIEW_NAME = 'AIEL_PUMP_LAPS';
   </copy>
   ```

5. Run this query to verify the engineering observation in the saved view.

   ```sql
   <copy>
   SELECT CASE_ID, CAR_ID, LAP_NO, PUMP_TEMP_C, LIMIT_C,
          PRESSURE_BAR, FLOW_LPH, DELTA_C
   FROM AIEL_PUMP_LAPS
   WHERE CASE_ID = 'ASTERION-R1'
     AND CAR_ID = '01'
     AND LAP_NO = 46;
   </copy>
   ```

6. For the lap-46 row, confirm car `01`, **138 °C** against a **125 °C** limit, **3.2 bar** pressure, **74 L/h** flow, and **`DELTA_C = 13`**. The SQL result establishes the recorded temperature exceedance. The mechanical cause remains open.

   ![Verified lap-46 result with DELTA_C of 13](images/placeholder-asterion-lap-result.png)

7. Return to **Catalog**, search using the target name from Task 5, and confirm that the view appears under the verified owner.

   ![Catalog result for AIEL_PUMP_LAPS and its owner](images/placeholder-asterion-catalog-pump-laps-view.png)

### Foundation F2 handoff

If you are following the [Foundation Event Path](?lab=foundation-path), keep the view in the same reservation. Save the verified owner and view name as `foundation.schema` and `foundation.view` in your private checkpoint, then reopen it to confirm both values. Keep the reservation’s assigned AIDP external catalog reference with the handoff so F2 can locate the view through its Oracle reader. The F2 session records that catalog as `foundation.external_catalog`.

## Conclusion: Business Outcome

Asterion Racing can use `AIEL_PUMP_LAPS` to apply a consistent temperature comparison across observations. The verified database result shows that car `01` ran **13 °C above the operating limit** on lap `46`.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
