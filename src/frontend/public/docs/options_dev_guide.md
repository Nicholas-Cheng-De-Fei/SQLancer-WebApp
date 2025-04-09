---
title: Options
tags: ["Developer_Guide"]
---

> The following article refers to how the options are coded into the applications.

# Introduction

The options are currently hardcoded into the application, as there is no global resource in SQLancer to get all the options.

The options are currently stored in two `.json` files stored in `~./src/frontend/public/data/options`:
- `dbmsOptions.json`
- `globalOptions.json`

`dbmsOptions.json` refers to the options specific to the DBMS, such as port/host (as they have different default ports/hosts).

`globalOptions.json` refers to the options non-specific, such as `num-of-threads`.

Note that at the current moment, SQLancer requires separation of the options: the command syntax is `sqlancer [GLOBAL_OPTIONS] dbms [DBMS_OPTIONS]`, hence the need for the separation.

# Future Work

- Build in an API within SQLancer to output all the options, removing the hardcoding of options into the JSON file
- Presaved config files for persistence across sessions
- Validation for each field within the options, which requires more information for each database