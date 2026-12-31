# Engineering Operations Dashboard

## Introduction

Both Asterion Racing cars experienced reduced power during the race. Start in **Engineering Operations**, the application’s landing page, and investigate fuel delivery under race load. The telemetry in this exercise covers car `01` on lap `46`. Use it to establish what was recorded before drawing conclusions about the incident.

Estimated Time: **5 minutes** once the telemetry is available. Allow time for [Transform Iceberg Data](?lab=process-bronze-to-silver) if the telemetry has not been processed.

### Objectives

- Trace the lap-46 readings to their curated Oracle row.
- Identify where to investigate the incident, compare designs, and check sourcing requirements.

## Task 1: Start the investigation

1. Open **Engineering Operations** from the top of the Asterion Racing sidebar if you are on another page.
2. Under **Power loss on both cars**, note case `ASTERION-R1`, car `01`, and lap `46`. You will use these identifiers to find the Oracle row.

   ![Engineering Operations landing page with the incident heading](images/placeholder-asterion-task-1-1.png)

## Task 2: Review the lap-46 observation

In a fresh reservation, **Awaiting telemetry processing** appears until the prepared workflow loads the observation into the curated Oracle table. If **Lap 46 observation** is already populated, go to step 3.

1. In the sidebar, select **Process → Transform Iceberg Data**. Complete the [Transform Iceberg Data lab](?lab=process-bronze-to-silver) in the same reservation to populate `PG.AIEL_PUMP_SOURCE`.
2. Return to **Engineering Operations** and click **Refresh** in the telemetry panel. Check **Last refreshed** to see when the dashboard reread the data.

   ![Telemetry panel showing the Refresh control and last refreshed time](images/placeholder-asterion-task-5-1.png)

3. Compare the pump temperature of **138 °C** with its **125 °C** operating limit. Note the **13 °C** exceedance alongside the recorded fuel pressure of **3.2 bar** and fuel flow of **74 L/h**. These readings describe the lap-46 observation for car `01`. The mechanical cause of the power loss remains open.

   ![Lap 46 observation with the four pump readings](images/placeholder-asterion-task-4-1.png)

## Task 3: Verify the dashboard measurements

1. Open **Process → Transform Iceberg Data** and click **Open SQL worksheet to inspect AIEL_PUMP_SOURCE**. If prompted, sign in with the displayed `PG` database credentials.
2. Run the query below to trace the dashboard readings to the curated Oracle row. The dashboard retrieves the measurements with relational SQL and calculates the displayed difference in the application. The worksheet calculates the same difference as `DELTA_C`.

   ```sql
   <copy>
   SELECT CASE_ID, CAR_ID, LAP_NO,
          PUMP_TEMP_C, LIMIT_C, PUMP_TEMP_C - LIMIT_C AS DELTA_C,
          PRESSURE_BAR, FLOW_LPH
   FROM PG.AIEL_PUMP_SOURCE
   WHERE CASE_ID = 'ASTERION-R1'
     AND CAR_ID = '01'
     AND LAP_NO = 46;
   </copy>
   ```

3. Compare the four SQL measurements with the dashboard. Verify `DELTA_C = 13` and check that the car ID retains its leading zero.

   ![SQL worksheet showing the matching lap-46 row](images/placeholder-asterion-task-3-lap-46-sql-result.png)

## Task 4: Continue the investigation

1. Return to **Engineering Operations**. The four workspace cards below the observation point to the next questions in the investigation.

   - **Engineering evidence** opens **Engineering Evidence Search** to find the recorded observations in the race report.
   - **Simulation analysis** opens **Ask Your Data** to compare cooling designs.
   - **Component discovery** opens **Engineering Component Discovery** to find candidate parts by engineering function.
   - **Engineering sourcing** opens **Racing Operations Agents** to inspect the part and checks required for sourcing.

   ![Engineering workspace cards below the lap observation](images/placeholder-asterion-task-2-1.png)

2. Select **Engineering evidence** and follow the [Engineering Evidence Search lab](?lab=thermal-event-monitoring) to check the telemetry observation against the race engineer’s report.

## Conclusion: Business Outcome

The curated Oracle row establishes that car `01` exceeded the fuel-pump temperature limit by **13 °C** on lap `46`. Use that verified observation to focus the evidence review and comparison of cooling designs.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
