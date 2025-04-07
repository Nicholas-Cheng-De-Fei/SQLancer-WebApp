---
title: Running SQLancer on the Frontend
tags: ["Developer_Guide"]
---

To run SQLancer on the frontend it utilises Next.js to execute 1 instance of it in the backend.

# Starting SQLancer

---

When the user runs SQLancer a function called `toggleSQLancer()` will be invoked which can be found in `../app/components/sqlancer/RunTest.jsx`.

<br>

In addition, a react hook called `isRunning` is used to keep track of the program's state whether SQLancer is running or not. This is to ensure that the correct functions to be executed when we sent an API request to Next.js.

```Javascript
// Give a request to stop SQLancer
if (isRunning) {
    request = {request: false};
} else { // Give a request to start SQLancer
    request = {request: true, args: (calculateCommand(commandOptions)).join(" ")};
}
```

If SQLancer is already executing in the background then we set `request` to false, else `true` with the arguments to run SQLancer using the function `calculateCommand()`.

<br>

Afterwards we will send a POST request to a Next.js API called `SQLancerRunner` with the `request` as its body.

We update the hook `isRunning` according to the previous state and log the response from the API on the command line output in the frontend.

# SQLancerRunner API

---

The logic for the API can be found at `../app/api/SQLancerRunner/route.js`.