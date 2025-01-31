# Product Backlog

| ID    | Title                  | Description                                                                                                                                  | Priority (1–High, 3–Low) | Estimate (SP/Hrs)  | Acceptance Criteria                                                               | Assigned To                   | Status      |
|-------|------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|--------------------------|--------------------|-----------------------------------------------------------------------------------|-------------------------------|-------------|
| PB-01 | Real time bug status   | As a tester, I want to view real-time bug status                                                                                             | 1                        | 2 SP               | - Tester can see the real time bug status on the website                          | Zaidan, Nicholas, Jia Wei     | In Progress |
| PB-02 | Testing analysis       | As a tester, I want to have an analysis on the testing result so that I can understand what are the commonly occurring bugs                  | 2                        | 1 SP               | - Tester can see a graphical representation of reported bugs                      | -                             | To Do       |
| PB-03 | Testing history        | As a tester, I want to be able to see bug-inducing test cases of previous runs so I can keep track of all previous tests results             | 1                        | 1 SP               | - Tester can see historical tests                                                 | Yi He, Stephane, Sheen Kerr   | In Progress |
| PB-04 | Bugs filtering         | As a tester, I want to triage and filter bugs to get more information about specific types of bugs and their rate of occurrence              | 1                        | 1 SP               | - Tester can filter by categories                                                 | -                             | To Do       |
| PB-05 | Initialize testing     | As a tester, I want to run SQLancer with specific options directly from the front end                                                        | 3                        | 1.5 SP             | - Tester can start and stop SQLancer on the website with specific options         | -                             | To Do       |
| PB-06 | Exporting data         | As a tester, I want to export bug data so that I can send it out to the relevant parties                                                     | 2                        | 1 SP               | - Tester can export bug data to pdf                                               | -                             | To Do       |
| PB-07 | Bisect bug             | As a database developer, I want to bisect the bug to get more details on a bug                                                               | 2                        | 1 SP               | - Developers can view the details of the bug such as expected vs actual results   | -                             | To Do       |
| PB-08 | Bug reproduction       | As a database developer, I want to reproduce data including schema and statements so that I can easily replicate it during testing           | 2                        | 1 SP               | - Developer can retrieve a simplified version of the query that causes the bug    | -                             | To Do       |
| PB-09 | Email notification     | As a database developer, I want to receive email notices when new bugs are found so that I can start fixing them                             | 3                        | 1 SP               | - Developer will receive emails when a new bug is found                           | -                             | To Do       |


## Column Descriptions

- **ID**: A unique identifier (e.g., PB-01).  
- **Title**: A brief, descriptive name of the feature or user story.  
- **Description**: A short explanation of the user need or feature. (Often in _“As a [user], I want [goal], so that [reason]”_ format.)  
- **Priority**: The importance or urgency (e.g., 1=High, 2=Medium, 3=Low).  
- **Estimate**: The team’s effort estimate (e.g., story points, hours).  
- **Acceptance Criteria**: Conditions that must be met for the story to be considered done.  
- **Assigned To**: The team member(s) responsible for completing the item.  
- **Status**: The current stage (e.g., To Do, In Progress, Blocked, Done).

**Tip**: You can also add an “Effort Spent” or “Due Date” column if you want more detailed tracking. Adapt the template to suit your team’s workflow.
