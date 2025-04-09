---
title: Running SQLancer on the Frontend
tags: ["Developer_Guide"]
---

To run SQLancer on the frontend it utilises Next.js to execute 1 instance of it in the backend.

The logic for the API can be found in `../app/api/SQLancerRunner/route.js`.
The frontend logic can be found in `../app/components/sqlancer/RunTest.jsx`.

# Starting SQLancer

---

When the user runs SQLancer a function called `toggleSQLancer()` will be invoked in `RunTest.jsx`.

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

<br>

We update the hook `isRunning` according to the previous state and log the response from the API on the command line output in the frontend.

## How does the API run SQLancer

In `../SQLancerRunner/route.js` the POST function will retrieve the request and executes a function called `launchSQLancer()` and we will pass in the arguments into this function.

<br>

At this point, we will spawn in a new process which will execute the SQLancer's `jar` file at the specified file path and with the arguments passed in. This process will be saved in a variable called `SQLancerProcess`.

# Terminating SQLancer

---

Similarly, we will send a POST request to the API, but now the `request` is `false`.

<br>

The POST function will invoke `terminateSQLancer()`, which firstly closes a one-way communication channel (`eventSource`) which was attached to the process (*more on in a later section*) and kills the process using `kill(processID, "SIGINT")`.

<br>

Lastly we will set the variable `SQLancerProcess` to be null. And the front end will also close the one-way communication channel.

# Fetching Throughput from SQLancer

---

On `RunTest.jsx` we used a `useEffect` hook which will trigger when `isRunning` gets updated. On startup, it will create a `eventSource` object which establishes a one-way communication channel to our API GET function.

<br>

In `../SQLancerRunner/route.js` GET function we will also connect another `eventSource` to the process running SQLancer itself using a function called `startStreamListner()`.

<br>

Afterwards we need to attach a pipe to the backend API to the frontend. This is to pass the CLI output which is bring outputted by the process. We used a `TransformStream` object which is a pipe to read and write data. A `TextEncoder` to encode strings into UTF-8 byte format and a writter to to write into the pipe.

```Javascript
eventSource.onmessage = (event) => {
    const jsonData = JSON.stringify({result: event.data});
    const result = `data: ${jsonData}\n\n`;
    writer.write(encoder.encode(result));
};

eventSource.onerror = (error) => {
    eventSource.close(); // Close on error
    writer.close(); // Close the writter
    if (error) {
        console.error("Stream connection error:", error);
    }
};
```

Everytime the process sends an output or an error, `eventSource` will capture this. We then encode and write it into the `TransformStream` pipe which will then be returned to the frontend as a `Response` object.

<br>

The frontend will recieve this response and sends the necessary data to the different components. And because of `eventSource` it will keep the connection open allowing data to constantly get piped from SQLancer.