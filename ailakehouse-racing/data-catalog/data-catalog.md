# Data Catalog and Table AI Assist

## Introduction

**Asterion Racing** uses fuel-pump telemetry to investigate race performance. **Oracle Data Studio Catalog** helps engineers find the curated measurements and understand what each row represents.

Use **Table AI Assist** to draft a view that calculates how far the pump temperature was above or below its operating limit. Then query the saved view to verify the lap-46 observation.

Estimated Time: **15 minutes**

### Prerequisites

If you have not yet verified the lap-46 observation in `PG.AIEL_PUMP_SOURCE`, complete [Transform Iceberg Data](?lab=process-bronze-to-silver). Then return here and begin Task 1.

### Objectives

In this scene, you will:

- Find and inspect the curated fuel-pump table in Catalog.
- Use AI Assist to draft a numeric temperature deviation.
- Create `AIEL_PUMP_LAPS` and verify its owner and lap-46 result in SQL.

## Task 1: Open the Data Catalog demo

1. In the Asterion Racing sidebar, expand **Catalog**.
2. Select **Data Catalog**.

   ![Catalog menu with Data Catalog](images/asterion-catalog-navigation.png)

3. Click **Open Data Studio** to open it in a new tab.

   ![Open Data Studio and masked login information](images/asterion-data-studio-entry.png)

## Task 2: Open Catalog in Data Studio

1. If prompted, copy the `PG` password under **Login information** and sign in as `PG`.

2. Confirm that Data Studio is open as `PG`.

3. Select **Catalog** from the left navigation.

   ![Catalog in the Data Studio navigation](images/asterion-data-studio.png)


## Task 3: Find the AIEL_PUMP_SOURCE table

1. In the Catalog search field, enter:

      ```text
      <copy>
      AIEL_PUMP_SOURCE
      </copy>
      ```

   ![Catalog search result for AIEL_PUMP_SOURCE](images/asterion-source-search.png)

2. Press **Enter** and locate `AIEL_PUMP_SOURCE` in the **LOCAL** catalog under schema `PG`.

3. Select the table to open its details. Open **Columns**. Locate the observation key (`CASE_ID`, `CAR_ID`, and `LAP_NO`) and the four measurement columns (`PUMP_TEMP_C`, `LIMIT_C`, `PRESSURE_BAR`, and `FLOW_LPH`).

4. Open **Preview** and locate `ASTERION-R1`, car `01`, lap `46`. The car identifier is text and keeps its leading zero.

   ![Fuel-pump table details with AI Assist](images/asterion-table-details.png)

## Task 4: Review the Table AI Assist create-view workspace

1. Click **AI Assist**.

   ![AI Assist](images/asterion-aiassist.png)

2. Confirm that **Source Table Name** is `AIEL_PUMP_SOURCE` and set **Target Type** to **Create View**. In **Target Name**, enter:

      ```text
      <copy>
      AIEL_PUMP_LAPS
      </copy>
      ```

3. Open **Add Step** and select **Add Or Replace Column**.

   ![Table AI Assist source and view target](images/asterion-view-workspace.png)

4. Enter the prompt and click **Ask AI**:

      ```text
      <copy>
      Add a new numeric column named DELTA_C that calculates PUMP_TEMP_C minus LIMIT_C. Preserve all existing source columns.
      </copy>
      ```

   ![AI Assist prompt for the fuel-pump readings](images/asterion-ai-prompt.png)

5. Review the new column and confirm that its expression is equivalent to `PUMP_TEMP_C - LIMIT_C`. If the name field is empty, enter:

      ```text
      <copy>
      DELTA_C
      </copy>
      ```

6. Preview the result. For `ASTERION-R1`, car `01`, lap `46`, confirm that `DELTA_C` is `13`. Click **Save**, then **Show code**. Check that the generated view SQL retains all seven source columns and adds `DELTA_C` as the eighth.

   ![Save New Step](images/asterion-save-sql.png)

   **Show code reference example.** Table AI Assist generated the following SQL during the workshop test. Compare your generated SQL with this example. Formatting may vary. Look for the same seven source columns and the subtraction that produces `DELTA_C`.

      ```sql
      create or replace view "AIEL_PUMP_LAPS" as with
      "AIEL_PUMP_SOURCE_RECIPE" as (select "CASE_ID", "CAR_ID", "LAP_NO", "PUMP_TEMP_C", "LIMIT_C", "PRESSURE_BAR", "FLOW_LPH",
            /* Add a new numeric column named DELTA_C that calculates PUMP_TEMP_C minus LIMIT_C. Preserve all existing source columns. */
         ("PUMP_TEMP_C" - "LIMIT_C") "DELTA_C"
         from  "AIEL_PUMP_SOURCE")
      select "CASE_ID", "CAR_ID", "LAP_NO", "PUMP_TEMP_C", "LIMIT_C", "PRESSURE_BAR", "FLOW_LPH", "DELTA_C" from "AIEL_PUMP_SOURCE_RECIPE"
      ```

7. If `AIEL_PUMP_LAPS` already exists in your account, continue with the worksheet checks below. Otherwise, if the recipe is ready, click **Create View** and confirm.

   ![DELTA_C expression in the new-column step](images/asterion-delta-c.png)

## Task 5: Create and verify the fuel-pump lap view

1. Return to the Asterion Racing **Data Catalog** page and click **Open SQL Worksheet**. If prompted, sign in using the displayed PG credentials.

   ![Database Actions SQL worksheet](images/asterion-sql.png)

2. Run this query and confirm the actual owner and view name. It looks for views owned by the signed-in account.

      ```sql
      <copy>
      SELECT USER AS VIEW_OWNER, VIEW_NAME
      FROM USER_VIEWS
      WHERE VIEW_NAME = 'AIEL_PUMP_LAPS';
      </copy>
      ```

3. Run this query to verify the engineering observation in the saved view.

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

4. For the lap-46 row, confirm car `01`, **138 °C** against a **125 °C** limit, **3.2 bar** pressure, **74 L/h** flow, and **`DELTA_C = 13`**. The SQL result establishes the recorded temperature exceedance. The mechanical cause remains open.

   ![Verified lap-46 result with DELTA_C of 13](images/asterion-lap-result.png)

5. Return to **Catalog**, search using the target name from Task 4 (`AIEL_PUMP_LAPS`), and confirm that the view appears under the verified owner.

   ![Catalog result for AIEL_PUMP_LAPS and its owner](images/asterion-catalog-pump-laps-view.png)

## Conclusion: Business Outcome

Asterion Racing can use `AIEL_PUMP_LAPS` to apply a consistent temperature comparison across observations. Once your worksheet query returns the lap-46 row, its `DELTA_C` value confirms that car `01` ran **13 °C above the operating limit** on lap `46`.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
