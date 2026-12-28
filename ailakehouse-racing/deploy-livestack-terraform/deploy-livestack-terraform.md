# Take It Home (OCI): Deploy Asterion Racing with Terraform

## Introduction

This provisional guide describes deployment into your own OCI tenancy. If you have a managed LiveLabs reservation, follow [Get Started](?lab=getstarted) and use the assigned environment.

> **Release status:** Standalone deployment remains pending validation in an independent OCI tenancy. Wait for an approved Asterion Racing Resource Manager package, compatible Oracle Linux image, matching host release, and completed rehearsal before using these steps to deploy. The existing Asterion Terraform source targets LiveLabs reservations. The published PeakGear package deploys PeakGear.

> **Costs and access:** A standalone deployment can incur charges for Compute, Autonomous Database, storage, networking, and AI services. Confirm the budget and database licensing before applying a stack. Restrict access to approved network paths and keep credentials, pre-authenticated request URLs, diagnostic logs, and Terraform state private.

### Objectives

- Review the approved stack and its deployment inputs.
- Monitor infrastructure provisioning and host initialization.
- Verify application access and remove stack-owned resources after use.

## Before you begin

Confirm that you have:

- An approved compartment and permission to manage Resource Manager stacks and jobs and the OCI resources in the approved plan. Verify regional service limits and any OCI Generative AI access required by the release.
- An approved Terraform stack ZIP for Resource Manager, a compatible custom image, and the matching `peakgear-host.zip` with its published checksum. The VM installs the host payload during first boot. Image builders use the separate `peakgear-release.zip` image-build release and need the approved GGSA and Gravitino archives and authorized package and registry access.
- The Compute shape, memory, boot-volume size, Autonomous Database version, storage, and license specified by the approved release. The image-build guide lists at least 4 OCPUs, 44 GB RAM, and 250 GB of boot storage for its build VM. Confirm runtime sizing separately.
- The approved subnet, access route, and any load balancer, DNS, and certificate inputs required by the package. Confirm reachability from the VM to Object Storage, ADB, and the configured OCI Generative AI endpoint. If using Data Transforms with Iceberg, verify the approved network path from Data Transforms to the catalog.
- An authorized administrator access route for host diagnostics. If the package uses SSH, provide only the public key and restrict access to the approved source.

## Task 1: Open the Resource Manager deployment

1. Confirm that the stack package, custom image, and published host release are approved for the same version.
2. If an approved host ZIP and checksum were supplied, verify the checksum from the directory containing the file.

   ```bash
   <copy>
   sha256sum peakgear-host.zip
   </copy>
   ```

   <!--
   Planned screenshot after rehearsal: images/task-1-release-artifacts.png
   Capture the approved Asterion host payload in Object Storage. Exclude pre-authenticated URLs and credentials.
   -->

3. In the OCI Console, open **Resource Manager → Stacks**. For an approved stack ZIP, select **Create stack → My configuration → Zip file** and upload the Terraform configuration. Select the approved compartment and continue to **Configure variables**. Leave **Run apply** cleared so you can review a plan first.

## Task 2: Configure the Asterion Racing stack

1. Use the variable names and values supplied with the approved standalone stack. Check the target compartment, region, network, image, Compute capacity, ADB settings, and application access route. The reviewed LiveLabs source uses inherited names such as `ociPublicSubnetOcid` and `instance_image_id`. The standalone form and defaults still require validation.
2. Supply the approved host release through the protected configuration channel. The first-boot service reads the `release_zip_url` instance metadata key. Keep the release URL and runtime credentials out of screenshots, notes, and shared logs.
3. Run **Plan**. Review the resources, network access, identity changes, and any runner dependencies required by the package. Continue only when the plan uses the approved access restrictions and expected resources.

   <!--
   Planned screenshot after rehearsal: images/task-2-configure-oci-host.png
   Capture the Resource Manager plan and approved stack inputs. Exclude sensitive values.
   -->

## Task 3: Monitor the Apply job and host initialization

1. Apply the reviewed plan from the stack page. Open the job logs and watch for **Succeeded**. Verify host initialization separately.
2. On the VM, `peakgear-release.service` retrieves and validates the host payload. It installs the application and initialization files, then starts `adb-wallet.service`, `adb-load.service`, and `user-podman.service` in that order. Catalog, Iceberg, and Data Transforms setup can continue after the main services start.
3. From the authorized host session as `opc`, check the release unit and user units.

   ```bash
   <copy>
   sudo systemctl show peakgear-release.service -p ActiveState -p SubState -p Result
   systemctl --user show adb-wallet.service adb-load.service user-podman.service -p Id -p ActiveState -p SubState -p Result
   podman ps
   </copy>
   ```

   <!--
   Planned screenshot after rehearsal: images/task-3-monitor-initialization.png
   Capture first-boot release and application service status. Exclude sensitive output.
   -->

## Task 4: Verify Asterion Racing

1. Open the application endpoint supplied with the approved deployment from the authorized network. The reviewed LiveLabs source uses the `app_loc` HTTPS output. Confirm the output name and endpoint for the standalone package.
2. Check the application health endpoint. From the VM, you can query the local application listener.

   ```bash
   <copy>
   curl --fail --show-error --silent http://127.0.0.1:8505/api/health
   </copy>
   ```

3. Open the application and follow [LiveStack Configuration](?lab=livestack-configuration) to verify the database connection and seeded data. Check each capability required by your deployment separately. Confirm that OSA can find its ADB connection, the prepared CDC configuration is present, and the applicable catalog and Data Transforms setup has completed. If the release uses the prepared Iceberg connection, verify `pg-iceberg`. Run an approved AI exercise to verify inference.

If you are preparing a separate environment for the [Foundation Event Path](?lab=foundation-path), rehearse the lap-46 view with the intended learner account and verify the schema, view name, and external catalog reference for the handoff.

## Task 5: Diagnose a failed bootstrap

1. Review the failed Resource Manager phase and inspect the relevant journal privately from the authorized host session.

   ```bash
   <copy>
   sudo journalctl -u peakgear-release.service -n 60 --no-pager
   journalctl --user -u adb-wallet.service -u adb-load.service -u user-podman.service -n 80 --no-pager
   </copy>
   ```

2. If first boot stopped before installing the payload, check the approved release’s availability from the VM and its compatibility with the image. If database setup failed, check the wallet retrieval, connection, and schema initialization results. For an individual capability failure, review its service or job status.
3. Remove credentials, pre-authenticated URLs, and tokens from any excerpts before sharing diagnostics.

## Task 6: Destroy the stack

1. Review the resources owned by the stack, including any created identity credentials and storage buckets. Back up data you need and confirm that shared resources are outside the removal scope. Bucket cleanup can permanently remove stored data.
2. Run the authorized **Destroy** job for the standalone Resource Manager stack. Wait for **Succeeded**, then verify removal of the stack-owned resources. Keep the stack and its state available until cleanup is confirmed.
3. Review any resources created outside the stack. Revoke deployment-specific release access and credentials according to the owner’s procedure.

## Conclusion: Business Outcome

This guide defines the checks for provisioning, verifying, and cleaning up Asterion Racing in a separate OCI tenancy. Standalone use depends on an approved release and a rehearsal that confirms application access, required services, and cleanup.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
