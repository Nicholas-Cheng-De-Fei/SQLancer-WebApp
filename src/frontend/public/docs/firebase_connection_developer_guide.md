---
title: Connecting to Firebase
tags: ["Developer_Guide"]
---

# Establishing a Connection to Firebase

---

The connection to firebase can be found here `../src/frontend/app/firebase/firebase.js`. The code to connect to firebase was provided my firebase themselves.

<br>

The the firebase configuration inside `firebase.js` contains a `apiKey` which is safe to share as it is used to [idetify the firebase application](https://firebase.google.com/docs/projects/api-keys) and not make authorization calls.

<br>

```JavaScript
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
```

Afterwards we intilise the firebase application using the function `initializeApp()` which takes in the firebase configuation arguments.

<br>

Once the application has been setup, we can retrieve the various modules from firebase. In our case we used `getAuth()` and `getFirestore()` for authentication and the database modules in firebase.

# Firestore Document Structure

---

Here is the **document structure** of the firestore database.

```Bash
users/
  {uid} → { role, ... }

bugs/
  {dbms}/
    reports/
      {docId} → { report details, bugs, comments }
```