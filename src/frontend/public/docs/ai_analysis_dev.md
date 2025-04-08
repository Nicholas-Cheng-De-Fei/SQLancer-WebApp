---
title: AI Analysis
tags: ["Developer_Guide"]
---

AI Analysis is done on a bug report when it is uploaded to firestore. Bug text along with a pre-defined prompt is passed into OpenAI's `o3-mini-2025-01-31` model.
The resultant output is then displayed using markdown when the user clicks on "AI Analysis" for the corresponding bug. Note that this feature is **experimental**
and analysis' should be used as an aid to determining the root cause of the DBMS bug, not used as a solution in isolation.<br>

<br>

In its current implementation, users are **required to enter their own OpenAI API Key** into the `OPENAI_API_KEY` field in the `.env` file located in the frontend directory.

# Overview

----

<br>

## Function `POST /analyzeBug` – Backend API for DBMS Bug Analysis via LLM

----

The `analyzeBug` API is a backend endpoint that leverages OpenAI’s language model to analyze database bug reports. Designed for integration with a frontend interface, it provides markdown-formatted diagnostics, explanations, and suggestions for each bug report submitted.

### Key Responsibilities
- **Validate Bug Input**: Ensures that the client provides a non-empty bug description.
- **LLM Integration**: Uses OpenAI’s `chat.completions.create` to generate analytical responses tailored to DBMS issues.
- **Markdown Response**: Formats the output as markdown for structured frontend display.
- **Error Handling**: Provides clear HTTP status codes for both client and server errors.

### API Endpoint

| Endpoint          | Method | Description                                      |
|-------------------|--------|--------------------------------------------------|
| `/analyzeBug`     | POST   | Analyzes a bug description using OpenAI's model |

### Internal Workflow

- **Input Validation**  
  If `bugText` is missing, responds with HTTP `400` and an error message.

- **OpenAI Client Initialization**  
  Configures the OpenAI client with `process.env.OPENAI_API_KEY`.

- **LLM Call**  
  Uses the `o3-mini-2025-01-31` model to generate the output.

- **Output Handling**  
  Returns the formatted result via HTTP `200 OK`, or a fallback message if none is returned.

---

### Error Handling

| Condition                      | Status Code | Message                          |
|-------------------------------|-------------|----------------------------------|
| Missing `bugText`             | `400`       | `"Bug description is required"` |
| OpenAI call or server failure | `500`       | `"Error in analysis"`           |


#### Lack of AI API KEY Handling

If a user does not specify a valid OpenAI API Key, the following pop up will appear when the bug report is uploaded to firestore.

<br>

![AI Analaysis Lack of API Key Pop Up](../images/dev_guide/ai_analysis_apikey_handling.png)

<br>

The bug report is still uploaded albeit with no AI Analysis done.



----


