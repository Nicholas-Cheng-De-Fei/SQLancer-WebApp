---
title: View Bug History
tags: ["User_Guide"]
---

# View Bug History

---

1. Navigate to the menu bar at the top of the application.
2. Click on **View History**
3. Upon clicking it you will be redirected to the view bug history page.

![View History page](../images/user_guide/view_history/viewhistory_page.png)

<br>

This page will show all **local** bug reports, each including:
- Date time of the bug being discovered
- The database management system (DBMS) used to run the test
- The version of the DBMS used
- Number of bugs found
- File path of the bug report in the **public/data**

# Filtering Bug Reports

---

If you want to filter out certain bug reports you can do so with respect to the fields shown on the table.

You can filter using:
- The table headers
- The search bar above the table

## Example of How to Filter

### Using the Table

Lets say you want to filter by the dbms of the bug report using the **table**.

1. Click on the **DBMS** header on the table
<br>

![filter by dbms](../images/user_guide/view_history/filter_by_dbms.png)

<br>

2. Upon clicking, it will display a dropdown menu with every **unique** dbms for all local bug reports.
3. Either choose an option on the dropdown or type the name into the input field.
4. After filtering, we obtain the table below

<br>

![postgres bugs](../images/user_guide/view_history/postgres_bugs.png)

> Note that this is the same for all of the column headers on the table

<br>

### Using the Search Bar

For the search bar it **searches for every matching element in the table**.
<br>

If we type "duc" on the search bar, any bug report that contains "duc" in the table will be displayed. The search bar will also auto complete for you.

![search duc](../images/user_guide/view_history/search_duc.png)

<br>

# Viewing a Bug Report

---

<br>

To view more details of a bug report click on **View Session Report**.

<br>

![click report](../images/user_guide/view_history/click_report_button.png)
<br>

Upon clicking it you will be redirected to a page where you can view more details of a bug report.

![bug report](../images/user_guide/view_history/bug_report.png)

<br>

![bug report table](../images/user_guide/view_history/bug_report_table.png)

<br>

On this page you will see information about the SQLancer session that found this bug, such as:
- Duration of the session
- The latest output from SQLancer (*total queries. queries/second, % of successful statements, threads shut down and databases created/second*)
- A graph showing a time series of the session
- All the bugs found in one run

For each of the errors you can:
- View the full details of the error
- The SQL statements that caused this error
- AI analysis of the error

Performable actions includes:
- Upload bug to a global database called "firebase"
- Export the bug details to a pdf file
- Export the bug details to a json file (to transfer bug details locally to another developer)

![actionables](../images/user_guide/view_history/actionables.png)

<br>

# Replicate bug and rerun test

---
<br>

To replicate the bug from previous runs, click on **View SQL Statements.**
![click view sql statements](../images/user_guide/view_history/click_view_sql_statements.png)

<br>

Next, on the pop-up, click on rerun test with seed
![sql statements pop-up](../images/user_guide/view_history/sql_statements.png)

<br>

You will be directed to the **Run** page.

Now, simply click on run test to rerun your previous test.

<br>

![run test](../images/user_guide/view_history/runtest.png)