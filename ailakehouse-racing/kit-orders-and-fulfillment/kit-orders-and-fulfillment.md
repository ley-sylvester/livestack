# Kit Orders & Fulfillment Flow

## Introduction

Asterion Racing uses procurement orders to plan component purchases for engineering kits. In this lab, you will inspect the draft order for the revised mounting bracket, compare its relational and JSON representations, and review its transfer map.

Oracle JSON Relational Duality exposes an order and its line items as a JSON document. The relational and JSON representations use the same underlying records without maintaining independent copies. Oracle Spatial can calculate distances and driving routes between the order’s recorded locations.

Estimated Time: **10 minutes**

### Objectives

- Locate a draft kit order and review its component lines.
- Match a relational order line to its entry in the JSON document.
- Interpret the transfer map and any available distance and travel time estimates.

## Task 1: Open Kit Orders & Fulfillment Flow

1. In the Asterion Racing sidebar, expand **Serve Data**.
2. Select **Kit Orders & Fulfillment Flow**.

    ![Kit Orders & Fulfillment Flow under Serve Data](images/placeholder-asterion-task-1-1.png)

## Task 2: Select the draft kit order

1. Click **Find draft KIT-PO-204**.
2. Confirm that the order is `pending` and lists **Inspection Crew 2** in Columbus, OH, and **Engineering and Assembly** as the fulfillment facility. The **Items** count of `2` represents two order lines.

    ![Pending KIT-PO-204 order with two line items](images/placeholder-asterion-task-2-1.png)

3. Click the `KIT-PO-204` row to open its details.

## Task 3: Review relational order detail

1. On the **Relational** tab, find **Velocityworks BRACKET-B** in the component list.
2. Confirm that item `407` is in **Pump Mounting** and has a quantity of `5`.

    ![Relational order details showing the BRACKET-B line](images/placeholder-asterion-task-3-1.png)

## Task 4: Compare the JSON Duality View

1. Select **JSON Duality View** and confirm that **Source** shows `ORDERS_DV`. If the application cannot load the document, report the displayed error.

    ![ORDERS_DV JSON document for KIT-PO-204](images/placeholder-asterion-task-4-1.png)

2. In **JSON Document**, confirm that `_id` is `204`, `status` is `pending`, and `items` contains two entries.
3. Find `itemId` `407`. Confirm that `productId` is `1` and `quantity` is `5`. The item ID links this entry to the BRACKET-B line you reviewed in Task 3.
4. Review **SQL Executed**. The application reads the `DATA` column of `ORDERS_DV`, which represents the relational order and its line items as one JSON document.

## Task 5: Review the transfer route

1. Select **Transfer Route**. Locate **Engineering and Assembly** in Dallas, TX, and **Inspection Crew 2** in Columbus, OH.

    ![KIT-PO-204 transfer map from Dallas to Columbus](images/placeholder-asterion-kit-order-transfer-route.png)

2. The browser draws a schematic arc between the two locations. If Oracle Spatial returns driving geometry, use **Driving Route** and **Arc Only** to compare the road path with the arc.
3. Review **Calculated driving distance** and **Estimated travel time** if values are available. Without a driving distance, the app can show an **Endpoint distance estimate**, using Oracle Spatial’s point-to-point calculation when available. The app can fall back to a stored shipment distance or a browser-calculated estimate.
4. Confirm that the draft order shows `pending`. The map provides planning estimates. Shipment records are needed to verify dispatch or delivery.

For the separate draft facility sequence, see [Kit Logistics Map](?lab=kit-logistics-map).

## Conclusion: Business Outcome

You reviewed the BRACKET-B order line in relational form and matched it to the JSON document from `ORDERS_DV`. You also used the transfer map to identify the two endpoints for the draft order.

In the Asterion scenario, `EC-204` approves Design B for sourcing. The pending order represents draft procurement. Shipment execution, inspection acceptance, and human engineering release each require their own evidence or decision.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
