# Engineering Component Catalog

## Introduction

**Asterion Racing** uses a shared component catalog to match engineering designations to procurement SKUs and check stock by facility. In this scene, you will find the revised mounting bracket specified for cooling Design B and check its availability.

**Oracle AI Database** serves the curated component and inventory records. Relational SQL filters the catalog, joins component and brand records, and aggregates inventory quantities and linked signal counts.

Estimated Time: **5 minutes**

### Objectives

In this scene, you will:

- Browse the curated component catalog.
- Filter by category and find the Design B bracket by SKU.
- Review the component description and inventory by location.

## Task 1: Open the Engineering Component Catalog

![Serve Data menu with Engineering Component Catalog](images/placeholder-asterion-task-1-engineering-component-catalog.png)

1. In the Asterion Racing sidebar, expand **Serve Data**.
2. Select **Engineering Component Catalog**.
3. Confirm that the page title is **Engineering Component Catalog**.

## Task 2: Review the curated catalog

![Catalog summary cards, categories, and component table](images/placeholder-asterion-task-2-1.png)

1. Review **Catalog components**, **Categories**, and **Source**. The source card displays **Oracle Database**.
2. Under **Categories**, locate **All Components** and **Pump Mounting**.
3. In the component table, review the name, SKU, category, brand, and on-hand units. The **Signals · latest 7 data days** column counts linked signals relative to the latest signal date in the dataset.

## Task 3: Search and filter the catalog

![Catalog search result for the Design B mounting bracket](images/placeholder-asterion-task-3-1.png)

1. Under **Categories**, select **Pump Mounting**.
2. In **Search component name, SKU, category, or brand**, enter:

   ```text
   <copy>
   SKU-100001
   </copy>
   ```

3. Click **Search**. Confirm that the result pairs **Velocityworks BRACKET-B** with `SKU-100001` in **Pump Mounting**.

## Task 4: Open the component detail

![BRACKET-B detail with its description and inventory by location](images/placeholder-asterion-task-4-1.png)

1. Click **Velocityworks BRACKET-B** in the result table.
2. In **Engineering Component Detail**, review the description and the catalog image if one is available. The description identifies the revised mounting bracket required by Design B.
3. Under **Inventory by Location**, find **Engineering and Assembly**. Compare on-hand, reserved, and available units. The application subtracts reserved units from on-hand units. The bundled example shows **11 on hand**, **1 reserved**, and **10 available**. Use the values shown in your reservation.
4. Review **Linked engineering signals · all dates (top five)** for any signals associated with the bracket.

For search by engineering intent, continue to [Engineering Component Discovery](?lab=engineering-discovery). To trace the bracket and its required checks back to Design B, use [Engineering Requirements Network](?lab=engineering-requirements-network).

## Conclusion: Business Outcome

Asterion Racing can match the bracket specified by engineering to the item used in procurement and check available stock at a facility. The shared catalog gives both teams the same component identifier and inventory context.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
