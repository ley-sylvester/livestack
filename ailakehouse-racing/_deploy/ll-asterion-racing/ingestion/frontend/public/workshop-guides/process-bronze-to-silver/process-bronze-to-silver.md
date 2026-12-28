# Transform Iceberg Data

Use the prepared Oracle Data Transforms workflow to bring Asterion Racing’s lap-46 fuel-pump observation from Bronze Iceberg into `PG.AIEL_PUMP_SOURCE`, the curated Silver table in Oracle.

## Inspect and run the workflow

1. Click **Open Data Transforms** and sign in with the displayed `PG` credentials. Open **Projects → peakgear_medallion → Workflows → DefaultFolder**, then open `wf_f1_pump_telemetry`.
2. Open **Load fuel-pump observation**. The SQL step reads `bronze.telemetry` through `PG.AIEL_TELEMETRY_ICEBERG` and merges into `PG.AIEL_PUMP_SOURCE` on case, car, and lap. It inserts new observations and updates measurements for existing keys. It preserves the Celsius values and the text car ID `01`.
3. Run the prepared workflow and follow the **Job ID** link. Confirm that the workflow and SQL step complete successfully, then verify the actual output in the worksheet.

## Verify the lap-46 observation

1. Click **Open SQL worksheet to inspect AIEL_PUMP_SOURCE** and run the query below.

   ```sql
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
   ```

2. Confirm one Bronze row and one curated row with matching measurements for `ASTERION-R1`, car `01`, lap `46`. The pump measured **138 °C** against a **125 °C** limit, with pressure of **3.2 bar** and flow of **74 L/h**.

Use `PG.AIEL_PUMP_SOURCE` in **Data Catalog and AI Table Explain** to calculate the **13 °C** difference. **Publish Prepared Data to Iceberg** uses the curated table in a separate exercise.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
