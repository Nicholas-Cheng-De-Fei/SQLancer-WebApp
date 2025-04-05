---
title: View Online Reports
tags: ["User_Guide"]
---

If you want to view all of the bug reports uploaded by all of the users you can do so on the view online reports page.

# To Navigate to the View Online Reports Page

---

1. Navigate to the menuebar at the top of the application.
2. Click on **View Online Reports** 
![login & register button](../images/user_guide/menubar.png)

3. Upon clicking it you will be redirected to the view online reports page.

![login & register button](../images/user_guide/online_reports/online_reports_table.png)

<br>

This page will show all the uploaded bug reports and some information about it like:
- Who posted this bug report
- Date time of the bug being discovered
- The database management system (DBMS) used to run the test
- The version of the DBMS used
- Number of bugs found
- Whether or not the bug has been resolved ot not

# Filtering Bug Reports

---

If you want to filter out certain bug reports you can do so with respect to the fields shown on the table.

You can filter using:
- The table headers
- The search bar above the table

## Example of How to Filter

### Using the Table

Lets say you want to filter by the user who posted the bug report using the **table**.

1. Click on the **Posted By** header on the table
![filtering online bug reports](../images/user_guide/online_reports/filter_online_reports.png)

2. Upon clicking, it will display a dropdown menu with every **unique** name for all uploaded bug reports.
3. Either choose an option on the dropdown or type the name into the input field.
4. If we filter for bug reports uploaded by "tester" we will get the following results
![filtering online bug reports with table headers](../images/user_guide/online_reports/filter_result_table.png)

> Note that this is the same for all of the column headers on the table

### Using the Search Bar

For the search bar it **filters by every column**.

<br>

If we filter by "tester", then any column in the table that does not contain the word tester will be filtered out.

![filtering online bug reports with search bar](../images/user_guide/online_reports/filter_result_searchbar.png)

# Viewing a Bug Report

---

To view more details of a bug report click on **View Session Report**.

<br>

Upon clicking it you will be redirected to a page where you can view more details of a bug report.

![report details page](../images/user_guide/online_reports/report_details_page.png)

<br>

On this page you will see information about the SQLancer session that found this bug, such as:
- Duration of the session
- The latest output from SQLancer (*total queries. queries/second, % of successful statements, threads shut down and databases created/second*)
- A graph showing a time series of the session
- The errors found

For each of the errors you can:
- View the full details of the error
- The SQL statements that caused this error
- AI analysis of the error