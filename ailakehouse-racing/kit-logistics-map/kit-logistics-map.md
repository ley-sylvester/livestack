# Kit Logistics Map

## Introduction

**Asterion Racing** uses the Kit Logistics Map to compare engineering facilities, see where teams request components, and review proposed kit handoffs.

**Oracle Spatial** stores geographic points and boundaries as `SDO_GEOMETRY`. Oracle Database uses `SDO_UTIL.TO_GEOJSON` to convert stored regional boundaries for the map. The browser draws the overlays and uses `h3-js` to group and count the requesting-team locations returned by the application.

Estimated Time: **10 minutes**

### Objectives

In this scene, you will:

- Compare inventory and capacity at engineering facilities.
- Explore service zones, requesting-team density, and regional demand.
- Trace the proposed facility sequence for `KIT-PO-204`.

## Task 1: Open Kit Logistics Map

![Serve Data menu with Kit Logistics Map](images/placeholder-asterion-task-1-1.png)

1. In the Asterion Racing sidebar, expand **Serve Data**.
2. Select **Kit Logistics Map**.
3. Confirm that the page heading is **Kit Logistics Map**.

## Task 2: Review engineering facility capacity

![Engineering Facilities table with assembly, inspection, and receiving sites](images/placeholder-asterion-task-2-1.png)

1. Review the **Active Sites**, **Units on hand**, and **Open procurement orders** cards.
2. Scroll to **Engineering Facilities**. Locate **Engineering and Assembly** in Dallas, Texas, and **Inspection** in San Diego, California.
3. Compare **Components**, **Inventory**, **Pending**, and **Load** for both sites. **Components** counts distinct items with stock on hand. **Inventory** totals on-hand units. **Pending** counts orders at the facility with a status of pending, confirmed, or processing. **Load** is the on-hand total divided by configured capacity, shown as a percentage. Use the values shown in your reservation.

For the stock available for a specific part, use the [Engineering Component Catalog](?lab=cooling-design-catalog).

## Task 3: Explore the spatial layers

![Map Layers controls for facilities and spatial overlays](images/placeholder-asterion-task-3-1.png)

1. Under **Map Layers**, enable **Service Zones**. Hover over a ring to see the facility, service tier, radius, and delivery-hours value. The circles show illustrative coverage based on facility coordinates and tier radii. The hours shown are planning values. If the zone query returns no stored rows, the application supplies virtual zones.
2. Enable **Requesting team locations** and **H3 Density Grid**. Hover over a hexagon to see its requesting-team count and relative density. In the browser, `h3-js` assigns the returned locations to resolution-4 cells. The application counts those locations per cell and shades them relative to the busiest returned cell.

   ![Requesting-team points and an H3 cell with its team count](images/placeholder-asterion-task-3-h3-team-density.png)

3. Enable **Regional demand index** and hover over a shaded region to read its **Demand Index**, a separate planning measure displayed using stored Oracle Spatial boundaries.

## Task 4: Review the proposed kit logistics route

1. In **Map Layers**, make sure **Engineering facilities** and **Transfer Routes** are enabled. If needed, turn off the other overlays to see the line clearly.
2. Hover over the dashed line labeled **Draft KIT-PO-204**. Follow the planned sequence from **Engineering and Assembly** in Dallas to **Inspection** in San Diego, then to **Circuit Receiving** in Columbus, Ohio.

   ![Draft KIT-PO-204 line connecting the three planned facilities](images/placeholder-asterion-task-4-draft-kit-route.png)

3. Use the schematic line to identify the planned stops. The browser connects their facility coordinates in that order. Road-route optimization would require road-network routing, and actual shipment movement and receipt require their own records.

The draft overlay represents a later, synthetic planning snapshot and appears when all three facility locations are visible. See [Kit Orders and Fulfillment Flow](?lab=kit-orders-and-fulfillment) to review the draft order and its fulfillment details.

## Conclusion: Business Outcome

Asterion Racing can use facility load, geographic demand context, and the proposed handoff sequence to plan kit logistics. The map helps teams decide what to check before a transfer is executed.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
