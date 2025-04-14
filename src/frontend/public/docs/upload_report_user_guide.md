---
title: Upload Report
tags: [ "User_Guide" ]
---

Users can upload session reports to the global database for other users to view.<br/>
If the following pre-requisites are not met, the session report cannot be uploaded to the global database.<br/><br/>

**Pre-requisites:**

1. Users must be logged into their account.
2. Session reports must have 1 or more bugs found in a DBMS.

---

# Upload Report

1. Navigate to the session report you want to upload. (see view bug history for more details)

2. Press **Upload to Firestore** at the top of the page
   ![Upload Button](../images/user_guide/upload_report/upload_button.png)
3. The button will change to a loading button and the text will change to **Uploading...**
   ![Uploading](../images/user_guide/upload_report/loading_button.png)
4. After a few seconds...
    1. the session report is uploaded successfully, the button will change to **Go to report**, this will bring you
       to the global bug report page.
       ![Uploaded](../images/user_guide/upload_report/success_button.png)
    2. the session report is not uploaded successfully, the application will throw an error. The button will return to
       its original state.

# Missing Report

If the session report is missing from the global database, an alert will be shown to
the user. Users can upload the report again from **step 2**.
![Missing Report](../images/user_guide/upload_report/missing_report.png)