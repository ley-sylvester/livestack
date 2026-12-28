# Engineering Operations Dashboard

## Introduction

Both **Asterion Racing** cars experienced reduced power during the race. **Engineering Operations** gives the team a starting point for investigating fuel delivery under race load. The recorded telemetry describes car `01` on lap `46`.

The dashboard retrieves the curated observation with a relational SQL query against Oracle AI Database. The application calculates the displayed temperature difference from the pump reading and its operating limit. You will query the same row in SQL and identify where to continue the investigation.

Estimated Time: **5 minutes** after the telemetry is available.

### Objectives

In this scene, you will:

- Identify the engineering case, car, and lap.
- Review the fuel-pump readings and compare them with the curated Oracle row.
- Locate the workspaces for the next steps in the investigation.

## Task 1: Open Engineering Operations

![Engineering Operations landing page with the incident heading](images/placeholder-asterion-task-1-1.png)

1. Select **Engineering Operations** in the Asterion Racing sidebar.
2. Locate **Power loss on both cars**.
3. Note the observation identifier shown above the heading: `ASTERION-R1 · Car 01 · Lap 46`.

## Task 2: Review the lap-46 observation

![Lap 46 observation with the four pump readings](images/placeholder-asterion-task-4-1.png)

1. Locate **Lap 46 observation**. Confirm that it shows **138 °C** pump temperature, a **125 °C** operating limit, **3.2 bar** fuel pressure, and **74 L/h** fuel flow.
2. Confirm that the pump temperature displays **13 °C above limit**. The reading records a temperature excursion for car `01` on lap `46`. The mechanical cause of the power loss remains open.

If the dashboard shows **Awaiting telemetry processing**:

1. In the Asterion Racing sidebar, expand **Process** and select **Transform Iceberg Data**. Complete [Transform Iceberg Data](?lab=process-bronze-to-silver) in the same reservation.
2. Return to **Engineering Operations** and click **Refresh**.
3. Confirm that **Lap 46 observation** now displays the readings above.

   ![Lap-46 observation after refreshing curated telemetry](images/placeholder-asterion-task-5-1.png)

If you are following the [Foundation Event Path](?lab=foundation-path) and the telemetry is still awaiting processing, record the case, car, and lap from Task 1. After completing your scheduled transformation, return to Tasks 2 and 3 to refresh the dashboard and verify the curated Oracle row.

## Task 3: Verify the dashboard measurements

1. In the sidebar, select **Process → Transform Iceberg Data**.
2. Click **Open SQL worksheet to inspect AIEL_PUMP_SOURCE**. If prompted, sign in with the displayed `PG` database credentials.
3. Run the query for the same case, car, and lap. The SQL expression calculates the same difference the application displays.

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

4. Confirm that the returned row matches the four dashboard readings and that `DELTA_C` is `13`. The car identifier retains its leading zero.

   ![SQL worksheet showing the matching lap-46 row](images/placeholder-asterion-task-3-lap-46-sql-result.png)

## Task 4: Locate the engineering investigation workspaces

![Engineering workspace cards below the lap observation](images/placeholder-asterion-task-2-1.png)

1. Return to **Engineering Operations** and locate **Engineering evidence**, **Simulation analysis**, **Component discovery**, and **Engineering sourcing** below the observation.
2. When ready to continue, select **Engineering evidence**. It opens **Engineering Evidence Search**, where the [Thermal Event Monitoring lab](?lab=thermal-event-monitoring) guides you through checking the race engineer’s report.

## Conclusion: Business Outcome

Asterion Racing can trace the dashboard readings to the curated Oracle telemetry. The lap-46 row establishes a **13 °C** exceedance for car `01` and gives engineers a specific observation to check against the race report.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
