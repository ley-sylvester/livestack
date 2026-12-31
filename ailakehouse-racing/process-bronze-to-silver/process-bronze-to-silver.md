# Transform Iceberg Data

## Introduction

**Asterion Racing** stores raw race telemetry in an **Apache Iceberg** table. This Bronze source preserves the original engineering measurements, including the fuel-pump observation from car `01` on lap `46`.

**Oracle Data Transforms** runs a prepared workflow that reads the Iceberg-backed observation and merges it into `PG.AIEL_PUMP_SOURCE`, a separate Oracle table that serves as the **Silver** output. The Bronze source remains unchanged.

Estimated Time: **10 minutes**

### Objectives

In this scene, you will:

- Inspect the Iceberg-backed source and curated Oracle target.
- Review and run the prepared telemetry workflow.
- Verify that the curated table preserves the lap-46 observation for the engineering investigation.

## Task 1: Open and sign in to Data Transforms

1. In the Asterion Racing sidebar, expand **Process** and select **Transform Iceberg Data**.

   ![Process menu and Open Data Transforms on the Asterion Racing page](images/asterion-task-1-navigation-and-entry.png)

2. Click **Open Data Transforms**.
3. Sign in with the `PG` username and password displayed under **Login information**, then click **Connect**.

   ![Oracle Data Transforms sign-in page](images/asterion-task-1-data-transforms-login.png)

4. Keep the Asterion Racing tab open for the SQL worksheet link in Task 6.

## Task 2: Open the prepared telemetry workflow

1. From the Data Transforms home page, open **Projects**. Click on the `asterion_medallion` project.

   ![Data Transforms Projects with asterion_medallion](images/asterion-task-2-1.png)

2. In the project resources, open **Workflows** and click on `wf_f1_pump_telemetry`.

   ![Prepared telemetry workflow with its SQL step](images/asterion-task-2-2.png)

## Task 3: Examine the telemetry transformation

1. Select **Load fuel-pump observation** on the workflow canvas.
2. Click the expand icon in the upper-right corner of the properties panel.
3. Locate the **SQL** field and examine the `MERGE` statement.

   ![SQL transformation showing the Bronze source, Silver target, and merge condition](images/asterion-task-3-1.png)

   - `MERGE INTO PG.AIEL_PUMP_SOURCE` identifies the Silver target.
   - `USING PG.AIEL_TELEMETRY_ICEBERG` identifies the Bronze Iceberg-backed source.
   - The `ON` condition matches observations by `CASE_ID`, `CAR_ID`, and `LAP_NO`.

4. Review the `WHEN MATCHED` and `WHEN NOT MATCHED` clauses. The workflow updates existing observations and inserts new ones while preserving the original telemetry measurements.

5. Click the collapse icon in the upper-right corner to return to the workflow canvas.

## Task 4: Run the prepared telemetry workflow

1. Return to `wf_f1_pump_telemetry` and click the workflow’s run control.

   ![Prepared telemetry workflow ready to run](images/asterion-task-5-1.png)

2. Open the resulting job from the **Job ID** link.

   ![Job ID Link](images/asterion-task-5-2.png)

3. Confirm that the workflow and the **Load fuel-pump observation** SQL step complete successfully. Verify the actual output in Task 6.

   ![Completed telemetry workflow and SQL step](images/asterion-task-5-3.png)

## Task 5: Verify the transformed output

1. Return to the Asterion Racing tab and click **Open SQL worksheet to inspect AIEL_PUMP_SOURCE**. If prompted, sign in with the displayed `PG` credentials.

   ![SQL worksheet for comparing Bronze and curated telemetry](images/asterion-task-6-1.png)

2. Run the query to compare the original and curated observations.

   ```sql
   <copy>
   SELECT 'Bronze' AS data_stage,
          case_id, car_id, lap_no, pump_temp_c, limit_c, pressure_bar, flow_lph
   FROM pg.aiel_telemetry_iceberg
   WHERE case_id = 'ASTERION-R1' AND car_id = '01' AND lap_no = 46
   UNION ALL
   SELECT 'Curated' AS data_stage,
          case_id, car_id, lap_no, pump_temp_c, limit_c, pressure_bar, flow_lph
   FROM pg.aiel_pump_source
   WHERE case_id = 'ASTERION-R1' AND car_id = '01' AND lap_no = 46
   ORDER BY data_stage;
   </copy>
   ```

3. Confirm that the query returns one Bronze row and one curated row for `ASTERION-R1`, car `01`, lap `46`. Both should show **138 °C** pump temperature, a **125 °C** operating limit, **3.2 bar** pressure, and **74 L/h** flow.

   ![Matching Bronze and curated measurements for car 01 on lap 46](images/asterion-task-6-2.png)

The pump ran **13 °C above its operating limit**. In [Data Catalog and Table AI Assist](?lab=data-catalog), you will use the curated observation to create a view that calculates this difference.

## Conclusion: Business Outcome

Asterion Racing can use the curated Oracle table to investigate the fuel-pump incident while retaining the original Iceberg observation. [Publish Prepared Data to Iceberg](?lab=load-to-iceberg) is a separate exercise that uses the curated table as its source.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
