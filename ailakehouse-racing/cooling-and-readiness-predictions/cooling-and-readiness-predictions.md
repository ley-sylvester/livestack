# Procurement & Inventory Predictions

## Introduction

Asterion Racing uses request history, demand signals, and facility stock to plan component procurement. In this lab, you will review demand risk, compare requesting-team patterns, project requested quantities, and check component availability.

The application combines Oracle Machine Learning model scores with SQL calculations. Use the results to identify components and facilities that need further review.

Estimated Time: **15 minutes**

### Objectives

- Review component demand risk and requesting-team patterns.
- Compare observed request quantities with the projected trend.
- Explore component clusters and review stock coverage by facility.

## Task 1: Open Procurement & Inventory Predictions

1. In the Asterion Racing sidebar, expand **Serve AI**.
2. Select **Procurement & Inventory Predictions** and confirm the page heading.

   ![Procurement & Inventory Predictions under Serve AI](images/placeholder-asterion-task-1-1.png)

3. Review **Components classified as surge**, **Requesting teams**, **Requested quantity trend R²**, and **Reported Mining Models**. The card reports persisted, non-ONNX models in the schema. The primary summary substitutes four for a zero or missing count. The quantity forecast uses SQL regression at query time. Check the method and fallback notices on each tab to determine how its results were produced.

## Task 2: Review component demand risk

1. Select **Demand Risk** and set **Demand scoring window** to **Last 30 days**.
2. Review the chart and table. Choose a component such as **Velocityworks BRACKET-B** if it appears. Compare its **Signal intensity**, **Predicted Demand**, and **Surge probability**.
3. Select **Last 7 days** and see whether the same component still appears and how its results change. The window ends at the latest recorded date for each source.

   ![Demand Risk chart and component scores](images/placeholder-asterion-task-2-1.png)

The prepared `DEMAND_SURGE_MODEL` uses Random Forest to estimate the probability of the rule-derived `SURGE` training label. The label comes from historical request quantities and signal activity. SQL calculates **Predicted Demand** separately using recent requested units, signal activity, and the model score. If the page reports an analytical SQL fallback, read **Heuristic score** as a rule-based indicator. Check stock before drawing a conclusion about a shortage.

## Task 3: Explore requesting-team patterns

1. Select **Team Request Patterns** and review **Orders**, **Days since last request**, and **Oracle cluster**.
2. Use **Cluster** to select one group. Compare request frequency and recency for two teams in the returned rows.

   ![Requesting-team table and Cluster filter](images/placeholder-asterion-team-request-patterns.png)

The app uses the existing K-Means model `CUSTOMER_SEGMENT_MODEL` to score teams on historical request activity, including procurement value and quantities. Cluster IDs identify groups of similar records. If **Oracle cluster** shows **Unavailable** with the fallback notice, the filter groups are based on SQL quartiles.

## Task 4: Review the component requirements forecast

1. Select **Forecast** and choose **+7 day forecast**. In **Component Requirements Forecast**, read the **Observed** points and the dashed **Projected** line.
2. Select **+14 day forecast** and expand **Daily projected units** if projections are available. The longer horizon extends the same trend.

   ![Observed requested units and projected daily quantities](images/placeholder-asterion-task-3-1.png)

The quantity forecast uses SQL linear regression. The inherited `REVENUE_PREDICT_MODEL` serves a separate revenue calculation. SQL fits the quantity trend to daily requested units in the 30-day window ending on the latest recorded order-line date. Days without records are omitted from the fit. At least two observed dates are needed for a projection.

R² measures how well the trend fits the observed quantities. Future forecast accuracy would require comparison with later observations. Use projected units as a planning estimate. A negative projection falls outside the feasible quantity range.

## Task 5: Explore component K-Means clustering

1. Select **Component K-Means**. Under **Number of clusters (K)**, select **3** and check **Method**.
2. Review **Cluster Distribution** and expand a cluster to see its categories, members, and representative component.
3. Select **5** and compare how the groups change.

   ![Component clustering method, distribution, and expanded group](images/placeholder-asterion-component-clusters.png)

For **Oracle K-Means**, the application rebuilds `PRODUCT_CLUSTER_MODEL` for the selected K, then scores component records with the newly built model. Features include price, weight, request activity, and signal engagement. The highest-scoring member represents each group. If **Method** shows **SQL quantiles**, the groups and scores come from SQL ranking rules.

## Task 6: Review inventory and component availability

1. Select **Inventory**. Review **Capacity Status Distribution** and **Alerts by fulfillment site**. The counters summarize the returned component-location rows, up to 100.
2. In the inventory table, choose a row and compare **Available**, **Predicted Demand**, **Status**, and **Days Coverage**. If the same component appears at another facility, compare its coverage there.

   ![Inventory status, facility alerts, and component coverage](images/placeholder-asterion-task-4-1.png)

**Available** in this tab shows on-hand stock before reservations. Stock status uses on-hand units, reorder points, and estimated demand. **Days Coverage** divides on-hand units by one seventh of the demand estimate. Component-level surge scores can repeat across facilities even when their stock differs. If the fallback notice appears, the surge values are rule-based scores.

For component details and availability after reservations, see [Engineering Component Catalog](?lab=cooling-design-catalog).

## Conclusion: Business Outcome

Asterion Racing can use demand scores, request patterns, and quantity projections to focus procurement review. Check stock coverage and confirm actual component requirements before committing to replenishment.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
