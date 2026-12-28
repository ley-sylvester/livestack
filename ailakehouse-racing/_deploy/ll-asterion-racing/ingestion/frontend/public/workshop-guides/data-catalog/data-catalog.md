# Data Catalog and Table AI Assist

After [Transform Iceberg Data](../process-bronze-to-silver/process-bronze-to-silver.md), use the curated fuel-pump telemetry to create and verify `AIEL_PUMP_LAPS`. The workshop calls this lab **Data Catalog and AI Table Explain**. The explanation comes from the **AI Assist** response in the **Table AI Assist** recipe.

## Inspect the table and draft the view

1. In Asterion Racing, open **Catalog → Data Catalog → Open Data Studio**. Sign in with the displayed `PG` credentials, or use your assigned Oracle learner account if you are following the Foundation event path.
2. In Data Studio, open **Catalog** and search for `AIEL_PUMP_SOURCE` in schema `PG`. Review **Columns** and preview `ASTERION-R1`, car `01`, lap `46`.
3. Open **AI Assist**, select **Create View**, and enter `AIEL_PUMP_LAPS` as **Target Name**. Open **Add Step → Add or replace column**, enter the prompt, and click **Ask AI**.

   ```text
   Explain what one row represents in AIEL_PUMP_SOURCE.
   Keep every source row and all seven source columns.
   Add a numeric column named DELTA_C that subtracts LIMIT_C from PUMP_TEMP_C.
   Show the SQL for review.
   ```

4. Compare the explanation with the table details. In **New Column**, confirm the name `DELTA_C`, the expression `PUMP_TEMP_C - LIMIT_C`, and that the draft retains every source row and all seven source columns. If the recipe is ready, save the reviewed step and recipe, click **Create View**, and confirm.

## Verify the saved view

1. Open **Development → SQL** under the same account. If AI Assist created the view, continue to the ownership query. Use the definition below only if AI Assist was unavailable, produced only a preview, or did not create the view. A separately assigned learner account needs `CREATE VIEW` and direct read access to `PG.AIEL_PUMP_SOURCE`.

   ```sql
   CREATE VIEW AIEL_PUMP_LAPS AS
   SELECT p.*, p.PUMP_TEMP_C - p.LIMIT_C AS DELTA_C
   FROM PG.AIEL_PUMP_SOURCE p;
   ```

2. Run this query to verify the owner and view name.

   ```sql
   SELECT USER AS VIEW_OWNER, VIEW_NAME
   FROM USER_VIEWS
   WHERE VIEW_NAME = 'AIEL_PUMP_LAPS';
   ```

3. Run this query to verify the lap-46 observation.

   ```sql
   SELECT CASE_ID, CAR_ID, LAP_NO, PUMP_TEMP_C, LIMIT_C,
          PRESSURE_BAR, FLOW_LPH, DELTA_C
   FROM AIEL_PUMP_LAPS
   WHERE CASE_ID = 'ASTERION-R1'
     AND CAR_ID = '01'
     AND LAP_NO = 46;
   ```

4. Confirm that the view belongs to your signed-in account. For car `01` on lap `46`, the result should show **138 °C** against a **125 °C** limit, **3.2 bar** pressure, **74 L/h** flow, and **`DELTA_C = 13`**. Return to Catalog and confirm the view appears under the verified owner.

## Foundation F2 handoff

For Foundation F2 only, keep the view in the same reservation and save its verified owner and name as `foundation.schema` and `foundation.view` in your private checkpoint. Reopen the checkpoint to confirm the values. Keep the reservation’s assigned AIDP external catalog reference with the handoff so F2 can locate the view through its Oracle reader. F2 records that catalog as `foundation.external_catalog`.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
