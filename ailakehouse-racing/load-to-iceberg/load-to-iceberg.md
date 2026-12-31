# Publish Prepared Data to Iceberg

## Introduction

**Transform Iceberg Data** prepares the Asterion Racing fuel-pump observation in `PG.AIEL_PUMP_SOURCE`, the Silver table in Oracle. In this exercise, **Oracle Data Transforms** reads that table and publishes its rows through the prepared Apache Iceberg REST catalog in the `gold` namespace.

The load uses **Iceberg incremental** mode with **Append**. The Oracle source remains unchanged.

Estimated Time: **10 minutes**

### Prerequisites

Complete [Transform Iceberg Data](?lab=process-bronze-to-silver) and verify the lap-46 row in `PG.AIEL_PUMP_SOURCE`.

### Objectives

In this scene, you will:

- Inspect and run the prepared Oracle-to-Iceberg data load.
- Locate the published table in the `gold` namespace.
- Verify the table schema and current committed snapshot in the REST catalog.

## Task 1: Open and sign in to Data Transforms

![Process menu with Load Data to Iceberg Catalog Server](images/task-1-open-load-to-iceberg.png)

1. In the Asterion Racing sidebar, expand **Process** and select **Load Data to Iceberg Catalog Server**.
2. Click **Open Data Transforms**.
3. In the Asterion Racing tab, copy the `PG` password under **Login information**. In Data Transforms, sign in as `PG` with the copied password and click **Connect**.

   ![Data Transforms access and sign-in](images/task-1-data-transforms-access.png)

## Task 2: Open the prepared data load

1. From the Data Transforms home page, open **Projects**.
2. Open the `asterion` project.

   ![Data Transforms Projects with the asterion project](images/task-2-open-peakgear-project.png)

3. In the project resources, open **Data Loads**.
4. Open `dataLoad`.

   ![Prepared dataLoad in Data Transforms](images/task-2-open-prepared-data-load.png)

## Task 3: Inspect the source and target configuration

1. Use the **Name** filter to find `AIEL_PUMP_SOURCE`. Then search for `GOLD_PRODUCTS`. Confirm that both entities use the `PG` source schema and show **Append** under **Target Action**.
2. Confirm that the Apache Iceberg target uses the prepared `pg-iceberg` connection and the `gold` namespace. Note the telemetry target name if the editor displays it.
3. Confirm **Iceberg incremental** mode.

   ![Oracle source mappings and Iceberg Gold target](images/task-3-review-publication-configuration.png)

If the telemetry mapping is absent, have the prepared load checked before you start it.

## Task 4: Validate and run the data load

If the telemetry target already exists, use Task 5 to note its current snapshot ID before running the load. If the table has no current snapshot, note that as your baseline.

1. Validate `dataLoad` and confirm that there are no validation errors.
2. Click **Start** to run the load once.

   ![Prepared publication load ready to start](images/task-4-start-publication-load.png)

3. Open the job link. Refresh **Job Details** periodically until it shows the final status. Allow about two minutes based on the workshop run; your run time may vary. Confirm that the job succeeded.

   ![Successful Data Transforms publication job](images/task-4-publication-job-completed.png)

Check the existing job before considering another run. Repeating **Append** can add another copy of the source rows. Continue to Task 5 to verify publication in the catalog.

## Task 5: Verify the published Iceberg table metadata

1. Use the configured REST URL from [Explore an Apache Iceberg Catalog Server](?lab=add-catalog-server), or copy it from the existing `pg-iceberg` connection under **Connections**.

   ![Configured REST URL on the pg-iceberg connection](images/task-5-iceberg-rest-connection.png)

2. In a new browser tab, start with the configured REST base URL. Remove a trailing slash if present, then append this path. The default base URL already includes `/iceberg`.

   ```text
   <copy>
   /v1/namespaces/gold/tables
   </copy>
   ```

3. Find the published telemetry table in the JSON response. Look for `AIEL_PUMP_SOURCE` and note the identifier exactly as returned, including its capitalization.

   ![Gold namespace with the published telemetry table](images/task-5-gold-table-list.png)

4. Start again from the configured REST base URL. Append the path below, replacing `AIEL_PUMP_SOURCE` if the catalog returned a different identifier.

   ```text
   <copy>
   /v1/namespaces/gold/tables/AIEL_PUMP_SOURCE
   </copy>
   ```

5. Confirm that the schema contains the case, car, lap, and measurement fields. Check that the metadata reports a current snapshot ID. If the table had a current snapshot before the run, confirm that the ID changed.

   ![Published telemetry schema and current snapshot](images/task-5-gold-telemetry-metadata.png)

Keep full catalog responses private. Mask credentials, access tokens, and sensitive storage configuration in screenshots.

<!--
Internal live validation: Check the published PRESSURE_BAR type in the Gold table and verify the
actual row for ASTERION-R1, car 01, lap 46 through an authorized Iceberg reader. Compare the leading
zero and all measurements with the Oracle Silver source: 138 °C, 125 °C, 3.2 bar, and 74 L/h.
Treat pressure precision as unverified until the published type and value have been checked.
-->

## Conclusion: Business Outcome

The load publishes prepared Oracle data to Apache Iceberg. Use the Gold catalog metadata to verify the telemetry table’s schema and committed snapshot. Compatible tools can discover the published table through the shared REST catalog.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
