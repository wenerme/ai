# CI: checks, runs and logs

Gitea reports CI on a pull request as commit statuses ("checks") of its head commit. Gitea
Actions runs post one check per job, linked to the job.

## Is CI green?

```sh
gt pr checks 12 --no-input
echo $?   # 0 passed or no checks reported, 1 a check failed, 8 pending
gt pr checks 12 --no-input --json name,state,description,url
```

- Without a number, `gt pr checks` takes the pull request of the current branch.
- `success` and `skipped` pass. `failure`, `error` and `warning` fail. Other states are pending.
- Checks belong to the head commit. After a push, re-read them; old results do not carry over.
- `gt pr view 12 --no-input --json head_sha,mergeable,review_decision` tells whether the pull
  request is mergeable once checks pass.
- `gt status --no-input --json failing_runs` lists failing runs of the selected or current repository
  alongside your pull requests and assigned issues.

## Waiting

```sh
gt pr checks 12 --watch --no-input              # waits for checks to appear, stops at the first failure
gt pr checks 12 --watch --timeout 20m --no-input
gt run watch 34 --timeout 10m --no-input        # fails when the run does not succeed
```

Both poll through an outage of the instance of up to 5 minutes. Prefer waiting over a loop
of repeated calls. A run whose jobs never start is waiting for a runner, or, with status
`waiting`, for approval in the web interface (a first-time contributor's fork); report that to
the user instead of waiting longer. `gt runner list --json name,status,labels` shows whether a
runner with the run's labels is online, but only among the repository's own runners: those of
its organization (`--org OWNER`) and of the instance (`--global`, administrators) take its jobs too.

## Finding the run

```sh
gt run list --branch feature/login -L 5 --no-input --json id,workflow,status,conclusion,commit
gt run list --commit "$(git rev-parse HEAD)" --no-input --json id,workflow,conclusion
gt run list --workflow ci.yml --status failure --since 24h --no-input --json id,title,branch
gt run view 34 --no-input --json status,conclusion,jobs --jq '.jobs[] | {id, name, status, conclusion}'
gt run jobs 34 --no-input --json id,name,conclusion,steps
```

- `--status` takes a status or a conclusion: `queued`, `in_progress`, `waiting`, `completed`,
  `success`, `failure`, `cancelled`, `skipped` and others.
- `--commit` takes a full SHA or a revision of the local clone.
- Select a run by ID (`34`, `#34`) or URL. `gt run view 34 --attempt 1` shows the first attempt.
  A job URL or `gt run view --job 71` selects that job's run and attempt.
- `gt run view 34 --exit-status` exits 5 if the run failed. With `--job` it checks only that job.

## Reading logs

```sh
gt run logs 34 --failed --no-input                     # the failed steps of every failed or canceled job
gt run logs 34 --failed --tail 100 --no-input          # only the end of each
gt run logs 34 --job build --no-input                  # one whole job, by name or ID
gt run logs https://gitea.example.com/OWNER/REPO/actions/runs/34/jobs/71 --no-input
gt run logs 34 --job build --follow --no-input         # stream until the job completes
gt run logs 34 --output logs.zip --no-input            # whole run as a ZIP archive
```

- The log goes to stdout and each job's name to stderr, with the names of its failed steps
  under `--failed`, so `2>/dev/null` leaves pure log.
- Lines print without the timestamp Gitea starts them with; `--timestamps` keeps it.
- `--failed` prints the whole log of a job that reports no failed step, such as a canceled one.
- Logs can be long. Search them (`| grep -n -i -E 'error|fail|panic'`) or read the end
  (`--tail 200`) before loading everything.
- `gt repo activity [REPOSITORY] --no-input --json type,actor,repository,created_at` lists what happened lately in a repository, and
  `gt activity [OWNER] --no-input --json type,actor,repository,created_at` the feed of a user (what they did and what happened in repositories they watch) or
  organization; `--date YYYY-MM-DD` keeps one day in the server's time zone.
- `gt run view 34 --log` prints all job logs. `--log-failed` prints failed steps and
  fails if no job failed or was canceled. Add `--job build` to select one job.
- Steps are in `gt run jobs 34 --json steps`: a failed step's name narrows where to look.

From a failing check straight to its log:

```sh
gt pr checks 12 --no-input --json state,url --jq '.[] | select(.state == "failure" or .state == "error" or .state == "warning") | .url'
gt run logs https://gitea.example.com/OWNER/REPO/actions/runs/34/jobs/71 --no-input
```

A check whose `url` points elsewhere comes from an external CI; gt cannot read its logs.

## Fixing and retrying

- A real failure: reproduce locally when possible, fix, commit and push, then wait on the new
  checks with `gt pr checks --watch`.
- A flaky failure: `gt run rerun 34 --failed --no-input` reruns the failed or canceled jobs,
  or one job with `--job build`. Rerun only completed runs; cancel a stuck one first with
  `gt run cancel 34 --no-input`.
- Ask the user before rerunning repeatedly or cancelling someone else's run.

## Artifacts

```sh
gt run artifact list 34 --no-input --json name,size_in_bytes,expired
gt run download 34 --name build --dir dist --no-input
gt run download 34 --zip --no-input
```
