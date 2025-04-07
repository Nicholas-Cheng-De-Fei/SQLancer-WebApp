---
title: Spring API
tags: ["Developer_Guide"]
---

The base SQLancer application sends its produced logs in real time via Spring APIs in a Spring Boot Application. 
This Spring Boot Application is run in **parallel on a separate thread** alongside SQLancer to enable real time log streaming.
Spring Boot was chosen due to its **ease of access** and **quick setup** due to minimizing boilerplate code and configuration.

# Overview

----

<br>

## Class `CLIController` – Spring API for Streaming Logs to Frontend

----

The `CLIController` class is a Spring REST controller designed to expose SQLancer's logs to a frontend application via a reactive API. It redirects the standard output and error streams to a reactive log sink, enabling real-time log streaming using Server-Sent Events (SSE).

### Key Responsibilities
- **Redirect System Output**: Redirects `System.out` and `System.err` to a custom `LogOutputStream`, which forwards logs into a reactive sink.
- **Stream Logs Reactively**: Exposes a `/cli/stream` endpoint that returns a `Flux<String>` stream of logs using `text/event-stream`, ideal for real-time UI components.
- **Control Logging**: Provides a `/cli/start` endpoint to activate the logging mechanism.

### API Endpoints

| Endpoint       | Method | Description                                              |
|----------------|--------|----------------------------------------------------------|
| `/cli/stream`  | GET    | Streams logs as Server-Sent Events (`text/event-stream`) |
| `/cli/start`   | GET    | Activates log forwarding                                 |

### Internal Components

- `Sinks.Many<String> logSink`  
  A reactive sink that broadcasts log messages to all active subscribers.

- `LogOutputStream`  
  A custom `OutputStream` that captures output and pushes it to `logSink` when logging is enabled.

### Usage

To start receiving logs on the frontend:
1. Call `GET /cli/start` once to activate logging.
2. Subscribe to `GET /cli/stream` to receive logs as they occur.

This setup allows for integration of backend SQLancer logs with a reactive frontend, supporting live log viewing and real-time debugging.

<br>
<br>

## Class `LogOutputStream` – Reactive OutputStream for Emitting CLI Logs

----

The `LogOutputStream` class extends `OutputStream` and serves as a bridge between Java's standard console output and a reactive stream, using Project Reactor's `Sinks.Many<String>`. It enables streaming log messages line by line into a reactive pipeline, which can then be consumed by a frontend or logging service.

### Key Responsibilities

- **Intercept Console Output**: Captures characters written to the stream and buffers them until a newline character (`\n`) is encountered.
- **Emit to Reactive Stream**: Once a full line is captured, it is emitted through the `sink`.
- **Logging Control**: The stream can be toggled on/off using `setLoggingActive()`.

### Constructor

```java
public LogOutputStream(Sinks.Many<String> sink, boolean loggingActive)
```

- `sink`: The reactive sink used to emit completed log lines.

- `loggingActive`: Determines whether logging is active at initialization.


### Output Handling

#### `write(int charByte)`
- Buffers characters written to the stream.
- When a newline (`\n`) is received, emits the buffer content to the sink.
- Clears the buffer for the next line.
- Ignores characters when logging is disabled.

### Logging Control

#### `setLoggingActive(boolean loggingActive)`
- Enables or disables logging at runtime.

#### `isLoggingActive()`
- Returns the current logging state.


Once enabled, values written to System.out or System.err will be captured and emitted line-by-line to the reactive sink, enabling real-time CLI log viewing to the frontend application.

#### Reference
Inspired by a reactive logging solution: https://shorturl.at/36glK

----


