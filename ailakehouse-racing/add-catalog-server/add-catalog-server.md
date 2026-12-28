# Explore an Apache Iceberg Catalog Server

## Introduction

**Asterion Racing** uses an Apache Iceberg REST catalog to publish the namespaces and tables in its **AI Lakehouse**. Compatible data engines use the catalog to find a table and load its metadata, which describes the schema, snapshots, and how to find the underlying data files in **OCI Object Storage**. The engines read those files when they query the table.

In this scene, you will review and test a prepared catalog connection in **Oracle Data Transforms**, then use the REST catalog to find the Bronze race telemetry table and inspect its schema.

Estimated Time: **10 minutes**

### Objectives

In this scene, you will:

- Review and test the prepared `pg-iceberg` connection.
- List the catalog namespaces and Bronze tables.
- Inspect the schema and snapshot metadata for `bronze.telemetry`.

## Task 1: Open the Iceberg catalog workflow

![Process menu with Load Data to Iceberg Catalog Server](images/task-1-open-iceberg-catalog.png)

1. In the Asterion Racing sidebar, expand **Process**.
2. Select **Load Data to Iceberg Catalog Server**.
3. Confirm that the page displays **Load Data to Iceberg Catalog Server**.

## Task 2: Open and sign in to Data Transforms

![Login information and Open Data Transforms](images/task-1-iceberg-catalog-page.png)

1. Locate **Login information**.
2. Click **Open Data Transforms**.
3. Sign in with the displayed `PG` username and password.
4. Click **Connect**.

   ![Oracle Data Transforms sign-in page](images/task-2-data-transforms-login.png)

## Task 3: Review the prepared Apache Iceberg connection

1. From the Data Transforms home page, open **Connections**.
2. Locate and open the prepared Apache Iceberg connection named `pg-iceberg`.

   ![Data Transforms Connections list with pg-iceberg](images/task-3-iceberg-connection-list.png)

3. Confirm that the catalog provider is **Generic Rest Catalog**, the catalog name is `default`, and catalog authentication is **None**. The connection already has separate OCI Object Storage settings.

   ![Prepared Iceberg REST catalog and storage settings](images/task-3-iceberg-connection-settings.png)

4. Copy the configured **REST URL** for Tasks 4 and 5.
5. Click **Test Connection** and confirm that Data Transforms reports success. Leave the prepared settings in place.

   ![Successful pg-iceberg connection test](images/task-3-test-iceberg-connection.png)

## Task 4: Explore the Iceberg catalog contents

1. Open a new browser tab. Paste the **REST URL** from Task 3 into the address bar, remove any trailing slash, and append the path below. The configured base URL already includes `/iceberg`.

   ```text
   <copy>
   /v1/namespaces
   </copy>
   ```

2. Open the resulting URL and confirm that the JSON response includes the `bronze` namespace.

   ![Iceberg namespace response with bronze](images/task-4-list-namespaces.png)

3. Start with the same **REST URL** from Task 3 and append the following path.

   ```text
   <copy>
   /v1/namespaces/bronze/tables
   </copy>
   ```

4. Open the resulting URL and locate `product_master_raw` and `telemetry` in the JSON response.

   ![Bronze table list with product_master_raw and telemetry](images/task-4-list-bronze-tables.png)

## Task 5: Inspect the race telemetry table metadata

1. Start with the **REST URL** from Task 3 and append the following path.

   ```text
   <copy>
   /v1/namespaces/bronze/tables/telemetry
   </copy>
   ```

2. Open the resulting URL and locate the table schema. Confirm that it includes `case_id`, `car_id`, `lap_no`, `pump_temp_c`, `limit_c`, `pressure_bar`, and `flow_lph`.
3. Locate the snapshot information. Each Iceberg snapshot represents the state of the table at a specific point in time. Individual telemetry measurements are read through a compatible data engine.

   ![Bronze telemetry metadata with the table schema](images/task-5-telemetry-table-metadata.png)

Catalog responses can contain temporary credentials, access tokens, or sensitive storage configuration. Keep the full response private. When capturing screenshots for this lab, mask credentials, access tokens, and sensitive storage configuration before saving or sharing the images.

## Conclusion: Business Outcome

Asterion Racing can use one Iceberg catalog to discover component and telemetry tables across compatible tools. Data Transforms can reuse the prepared connection when a later exercise reads or publishes Iceberg data.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
