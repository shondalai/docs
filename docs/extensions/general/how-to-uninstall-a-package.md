---
id: how-to-uninstall-a-package
title: How to uninstall a package
sidebar_label: How to uninstall a package
sidebar_position: 5
---

## Remove a product

1. Back up the site and database. Check the product's data retention settings.
2. In Joomla Administrator, open **System → Manage → Extensions** and filter by **Package**.
3. Select the product and click **Uninstall**. Review any messages Joomla displays.
4. Clear the type filter and search for the product again. Check for remaining components, modules, plugins and templates, including disabled ones.

## Review shared extensions

Several products can use the same copy of Shondalai Core, System – Licensing and the Email Queue plugin. These services can remain installed after you remove the last package. A separately installed extension or a child left behind by an earlier uninstall can still use them.

For each remaining product, check its package manifest in `administrator/manifests/packages`. Look under `<files>` for `lib_shondalai_core.zip`, `plg_system_licensing.zip` and `plg_task_shondalai_email_queue.zip`. Check standalone extensions and any remaining children with their publisher. A missing package manifest alone cannot establish that a service is unused. Keep any service whose dependencies are uncertain.

## Retire unused services

When no extension needs queued mail, check for work in progress before removing the scheduler. A database administrator can run this read-only query after replacing `#__` with the site's table prefix.

```sql
SELECT source_extension, status, COUNT(*) AS messages
FROM #__shondalai_email_queue
WHERE status IN ('pending', 'processing')
GROUP BY source_extension, status;
```

Pending messages include future deliveries and retries. If the query returns rows, review them before disabling delivery. If the table is missing or the query fails, ask the site administrator to check the queue.

1. Once the queue is empty, open **System → Manage → Scheduled Tasks**. Disable the Shondalai email processing and cleanup tasks, wait for any running task to finish, then check the queue again.
2. Remove the unused tasks and uninstall the **Shondalai – Email Queue** task plugin.
3. Remove **System – Licensing** only when no remaining extension needs it for licensing or updates.
4. Remove **Shondalai Core** last, after confirming that all dependent extensions, including the email worker, are gone. Older corejoomla extensions may also need **CjLib**.

Shared services can retain database tables after removal. Keep the data until you have confirmed that it is no longer needed.
