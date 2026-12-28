# CI/CD to ECS with GitHub OIDC

Every push: test → build → Trivy scan. On `main`: assume role via OIDC → push to ECR → deploy to ECS Fargate.
No AWS keys are stored in GitHub.

## Setup
1. Copy these files (including `.github/`) into a new GitHub repo. Don't push yet.
2. Find your exact OIDC subject under repo Settings → Actions → OIDC.
   - Older format: `repo:OWNER/REPO:ref:refs/heads/main`
   - Repos created, renamed or transferred after 15 July 2026 (or opted in):
     `repo:OWNER@OWNER_ID/REPO@REPO_ID:ref:refs/heads/main`
3. Run once: `SUBJECT='<your subject>' bash aws/setup.sh`
4. In GitHub: Settings → Secrets and variables → Actions → **Variables**: add `AWS_ROLE_ARN` and `AWS_REGION`.
5. Commit (including the filled-in JSON files) and push to `main`.
6. `bash aws/get-url.sh`, then open the URL.
7. Change the heading in `app.js`, push, run `get-url.sh` again.

## Evidence to capture
- The green pipeline run log, with the Trivy and deploy steps expanded.
- The page before and after, showing the new commit SHA.
- The empty Actions **Secrets** tab.

## Troubleshooting
| Symptom | Likely cause |
|---|---|
| `Not authorized to perform sts:AssumeRoleWithWebIdentity` | `sub` does not match exactly (old vs ID format, branch, or an `environment:` added to the job) |
| `Credentials could not be loaded` | Missing `id-token: write`, or `AWS_ROLE_ARN` variable not set |
| Trivy step fails | A fixable HIGH/CRITICAL CVE. Rebuild on an updated base image |
| Deploy waits, then fails or rolls back | Check ECS service events and the `/ecs/ecs-oidc-demo` log group |

## Cost and cleanup
The Fargate task and its public IPv4 address are billed while running. To stop them:
`aws ecs update-service --cluster demo-cluster --service demo-service --desired-count 0`
(The next pipeline run sets it back to 1.)
deploy test
