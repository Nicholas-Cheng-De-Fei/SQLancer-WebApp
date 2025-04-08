---
title: Uploading a Bug Report to Firestore
tags: ["Developer_Guide"]
---

# Uploading a Bug Report to Firestore

---

The function `addBugReport()` in `firestore.js` handles the formatting of data and uploading onto firestore. This function takes in 3 arguments:
1. User ID
2. Username
3. Data of the bug as a dictonary

Firstly we created additional fields in the dictionary mainly:
- `uid`, used to identify the author of the report
- `username`, used to identify the author of the report
- `is_resolve`, used as a indicator if the bug has been resolved or not
- `comments`, to store the comments for this bug report

<br>

Afterwards we establish a reference to the specific DBMS report collection using the `collection()` function from firestore.

<br>

Then we will use this reference to add the data using the `addDoc()` function which returns the document that we added, which will be returned from the function along with a `noAPIKey` flag which will be covered in the AI analysis developer guide.

