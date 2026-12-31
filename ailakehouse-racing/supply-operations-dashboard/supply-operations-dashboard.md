# Supply Operations Dashboard

## Introduction

Asterion Racing uses the **Supply Operations Dashboard** to decide which components and facilities need a stock check. The dashboard brings procurement activity, inventory, and recorded demand signals into one **Serve Data** view.

Estimated Time: **10 minutes**

### Objectives

- Review procurement activity and reorder alerts.
- Find a component and trace a supply risk to facility inventory.
- Compare the component details with their JSON document representation.

### Prerequisites

Open the Asterion Racing application from your [LiveLabs reservation](?lab=getstarted).

## Task 1: Open Supply Operations Dashboard

1. In the Asterion Racing sidebar, expand **Serve Data**.
2. Select **Supply Operations Dashboard** and confirm the page heading.

   ![Serve Data menu with Supply Operations Dashboard selected](images/placeholder-asterion-task-1-supply-dashboard.png)

## Task 2: Review procurement and inventory metrics

1. Use **Procurement orders** and **Component units requested** to gauge activity. Compare **Reorder alerts** with **Components requiring attention**. The first counts component-location pairs where on-hand stock is at or below the reorder point. The second counts the distinct components with those alerts.
2. In **Engineering supply activity**, compare **7d** and **30d** to see whether recorded activity is concentrated in the recent window. Each window ends at the latest signal timestamp in the dataset.
3. Use **Component requests by category** to see which categories account for the most units requested in the latest 30 days of procurement data.

   ![Procurement metrics, engineering supply activity, and requests by category](images/placeholder-asterion-task-2-procurement-metrics.png)

## Task 3: Search components and assess supply risk

1. In **Component availability and supply risk**, enter the following in **Component name, SKU, region or category**. Results refresh as you type.

   ```text
   <copy>
   fuel-pump mounting bracket
   </copy>
   ```

2. Review the returned candidates. Named matches appear first. When available, the similarity score measures the cosine similarity between the query and catalog embeddings. The dashboard uses Private AI Services to embed search text and Oracle AI Vector Search to rank related components. If query embedding is unavailable, it falls back to keyword search.

   ![Supply risk results for the fuel-pump mounting bracket search](images/placeholder-asterion-task-3-component-supply-search.png)

3. Replace the search text with the catalog SKU.

   ```text
   <copy>
   SKU-100001
   </copy>
   ```

4. Locate **Velocityworks BRACKET-B**. Use **Demand Region**, **Nearest Site**, **Inventory**, and **Signal Intensity** where shown to choose a facility to check. Use the signal to prioritize the check, then verify stock in the component detail.

## Task 4: Explore component and facility details

1. Select the **BRACKET-B** row. In **Details**, confirm the component name and SKU.
2. Compare **Available Units**, **Reserved Units**, and **Signal Mentions**. Under **Inventory by Fulfillment Site**, use the map and table to locate the facility and compare **On Hand**, **Reserved Units**, and **Net Available**. Net available is on-hand stock minus reserved units.
3. If **Linked engineering signals** are present, read one and decide whether to check stock or reservations at that facility.

   ![BRACKET-B details with the facility map and inventory table](images/placeholder-asterion-task-4-component-facility-details.png)

## Task 5: Review the JSON Relational Duality View

1. In the component detail, select **JSON Duality View**.
2. Check the displayed source. **`PRODUCTS_INVENTORY_DV`** identifies the native Oracle JSON Relational Duality View. If the native query returns `ORA-40666`, the application builds the document with relational SQL and labels the source **Relational JSON projection**. Record which source your reservation displays.
3. In **JSON Document**, confirm the `sku` and locate `centerId`, `quantityOnHand`, and `quantityReserved` in the `inventory` array. Compare the quantities with **Inventory by Fulfillment Site** in **Details**. Both representations use the same underlying relational data.
4. Optionally select **Copy JSON** to inspect the document in a text editor.

   ![Component JSON document showing its source and nested inventory](images/placeholder-asterion-task-5-product-json-duality.png)

## Conclusion: Business Outcome

Asterion Racing can use the dashboard to identify components and facilities that merit a stock check, then verify the available units before making a procurement decision. Sourcing approval and human engineering release remain separate decisions.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
