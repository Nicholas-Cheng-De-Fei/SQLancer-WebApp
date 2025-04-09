---
title: Exporting to PDF/JSON
tags: ["User_Guide"]
---

The application currently allows for two kinds of exports: exporting to JSON and PDF. These are done with a singular click of a button.

> We currently do not support exporting online reports.

The application supports exporting session reports, which can be found from `View History`.
---
# Exporting to JSON

![img.png](../images/user_guide/exports/export_to_json.png)

To export to JSON,
1. Click on the **Export as JSON** button.
2. Your `JSON` should look as following:

```json
{
  "start_date_time" : ...,
  "dbms" : ...,
  "version" : ...,
  "end_date_time" : ...,
  "total_query_count" : ...,
  "bug_count" : ...,
  "executions" : [...],
  "bugs" : [... ]
}
```

# Exporting to PDF
![img.png](../images/user_guide/exports/export_to_json.png)

To export to PDF,
1. Click on the **Export as PDF** button.
2. Your `PDF` should look as following:

![img.png](../images/user_guide/exports/pdf_example.png)