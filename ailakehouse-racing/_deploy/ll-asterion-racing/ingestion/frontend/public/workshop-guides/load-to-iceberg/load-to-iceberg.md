# Publish Prepared Data to Iceberg

After [Transform Iceberg Data](../process-bronze-to-silver/process-bronze-to-silver.md), publish prepared Oracle data from the Silver table `PG.AIEL_PUMP_SOURCE` to the Iceberg `gold` namespace. Verify the published telemetry table’s schema and committed snapshot in the REST catalog.

## Inspect and run the prepared load

1. Click **Open Data Transforms** and sign in with the displayed `PG` credentials. Open **Projects → peakgear → Data Loads → dataLoad**.
2. Confirm that the Oracle `PG` source includes `AIEL_PUMP_SOURCE` and the inherited `GOLD_PRODUCTS` mapping. Confirm the prepared `pg-iceberg` target in `gold`, **Iceberg incremental** mode, and **Append** for both mappings. If the telemetry mapping is absent, have the prepared load checked before starting it.
3. If the telemetry target already exists, use the catalog check below to note its current snapshot ID before running the load. If the table has no current snapshot, note that as your baseline.
4. Validate the load, click **Start** once, and confirm that the job completes successfully. Running **Append** again can add another copy of the source rows.

## Verify the published Iceberg table metadata

1. Use the configured REST base URL from the existing `pg-iceberg` connection. Remove any trailing slash, then append the following path to list the Gold tables.

   ```text
   /v1/namespaces/gold/tables
   ```

2. Find the telemetry identifier as returned by the catalog. Start again from the configured REST base URL and append the following path, substituting the exact identifier if it differs.

   ```text
   /v1/namespaces/gold/tables/AIEL_PUMP_SOURCE
   ```

3. Confirm that the published schema includes the case, car, lap, and measurement fields and that the metadata reports a current snapshot ID. If the table had a current snapshot before the run, confirm that the ID changed.

Keep full catalog responses private. Mask credentials, access tokens, and sensitive storage configuration in screenshots.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
