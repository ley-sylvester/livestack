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

![Process menu and Open Data Transforms on the Asterion Racing page](images/placeholder-asterion-task-1-navigation-and-entry.png)

1. In the Asterion Racing sidebar, expand **Process** and select **Transform Iceberg Data**.
2. Click **Open Data Transforms**.
3. Sign in with the `PG` username and password displayed under **Login information**, then click **Connect**.

   ![Oracle Data Transforms sign-in page](images/placeholder-asterion-task-1-data-transforms-login.png)

4. Keep the Asterion Racing tab open so you can return to the exercise page.

## Task 2: Open the prepared telemetry workflow

1. From the Data Transforms home page, open **Projects**.
2. Open the `peakgear_medallion` project.

   ![Data Transforms Projects with peakgear_medallion](images/placeholder-asterion-task-2-1.png)

3. In the project resources, open **Workflows** and locate `DefaultFolder`.
4. Open `wf_f1_pump_telemetry`.

   ![Prepared telemetry workflow with its SQL step](images/placeholder-asterion-task-2-2.png)

## Task 3: Inspect the source and target

1. Open the SQL step **Load fuel-pump observation**.
2. Confirm that the source is `PG.AIEL_TELEMETRY_ICEBERG`, the Oracle external table registered against `bronze.telemetry`.
3. Confirm that the target is `PG.AIEL_PUMP_SOURCE`, a separate Oracle table for the curated observation.

   ![Iceberg external source and curated Oracle target](images/placeholder-asterion-task-3-1.png)

## Task 4: Inspect the transformation

1. In **Load fuel-pump observation**, locate the SQL `MERGE` condition.
2. Confirm that it matches observations on `CASE_ID`, `CAR_ID`, and `LAP_NO`. A new key inserts a row. An existing key updates its measurements.

   ![Merge condition using case, car, and lap](images/placeholder-asterion-task-4-1.png)

3. Confirm that the step carries `PUMP_TEMP_C`, `LIMIT_C`, `PRESSURE_BAR`, and `FLOW_LPH` from source to target. The supplied temperatures are already in Celsius and the workflow preserves them. The car identifier stays as text, including the leading zero in `01`.

## Task 5: Run the prepared telemetry workflow

1. Return to `wf_f1_pump_telemetry` and click the workflow’s run control.

   ![Prepared telemetry workflow ready to run](images/placeholder-asterion-task-5-1.png)

2. Open the resulting job from the **Job ID** link.
3. Confirm that the workflow and the **Load fuel-pump observation** SQL step complete successfully. Verify the actual output in Task 6.

   ![Completed telemetry workflow and SQL step](images/placeholder-asterion-task-5-3.png)

## Task 6: Verify the transformed output

1. Return to the Asterion Racing tab and click **Open SQL worksheet to inspect AIEL_PUMP_SOURCE**. If prompted, sign in with the displayed `PG` credentials.

   ![SQL worksheet for comparing Bronze and curated telemetry](images/placeholder-asterion-task-6-1.png)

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

   ![Matching Bronze and curated measurements for car 01 on lap 46](images/placeholder-asterion-task-6-lap-46-comparison.png)

The pump ran **13 °C above its operating limit**. In [Data Catalog and AI Table Explain](?lab=data-catalog), you will use the curated observation to create a view that calculates this difference.

## Conclusion: Business Outcome

Asterion Racing can use the curated Oracle table to investigate the fuel-pump incident while retaining the original Iceberg observation. [Publish Prepared Data to Iceberg](?lab=load-to-iceberg) is a separate exercise that uses the curated table as its source.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
