\# Jenkins CI/CD Pipeline Project



\## Project Overview

This project demonstrates a simple CI/CD pipeline using Jenkins, Docker, Node.js, and GitHub.



Whenever code is pushed to the GitHub repository, Jenkins checks for changes and automatically runs the pipeline.



\## Technologies Used

\- Jenkins

\- Git and GitHub

\- Docker

\- Node.js

\- PowerShell



\## Pipeline Stages



1\. \*\*Build:\*\* Builds the Docker image.

2\. \*\*Test:\*\* Runs application tests inside the Docker container.

3\. \*\*Deploy:\*\* Deploys the application as a Docker container.

4\. \*\*Verify:\*\* Checks whether the deployed application is responding successfully.



\## Automatic Trigger

Jenkins uses Poll SCM (`H/2 \* \* \* \*`) to check the GitHub repository for changes approximately every two minutes.



\## Application

The Node.js application runs on port 3000.



Open in your browser:



http://localhost:3000



\## How to Run Locally



```bash

docker build -t jenkins-cicd-task .

docker run -d -p 3000:3000 jenkins-cicd-task

```



\## GitHub Repository

https://github.com/UMESHJV/jenkins-cicd-2



\## Result

The Jenkins pipeline successfully builds, tests, deploys, and verifies the application.



