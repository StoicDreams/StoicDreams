<webui-data data-page-title="Proxy Terminal: Recipes" data-page-subtitle="Whole scripts to copy and change" data-page-description="Copy working Proxy Terminal scripts: clean a project, report on logs and CSV files, build in parallel, back up, and set versions."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: PowerShell Scripts","href":"/products/proxy-terminal/powershell"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## Report the errors in a log

<webui-page-segment elevation="10">

```proxsh:log-report.proxsh
params(file)

let counts = {}
for line in (cat --lines $file) {
    let level = (split " " $line | first | upper)
    let counts[$level] += 1
}
for entry in (entries $counts | sort --by Value -r) { echo "$($entry.Key): $($entry.Value)" }

echo "Errors:"
match-lines "^error" --path $file | each { "  line $($it.LineNumber): $($it.Line)" }
```

```bash
proxsh log-report.proxsh logs/app.log
```

```text:Output
INFO: 2
ERROR: 2
Errors:
  line 2: ERROR disk full
  line 4: error timeout
```

</webui-page-segment>

## Total a CSV file by group

<webui-page-segment elevation="10">

```proxsh:hours.proxsh
params(file = "people.csv")

for team in (from-csv --path $file | group --by team | sort --by Name) {
    let hours = ($team.Group | sum --by hours)
    echo (format "{0,-6} {1,4} hours, {2} in the team" $team.Name $hours $team.Count)
}
```

```bash
proxsh hours.proxsh
```

```text:Output
core     21 hours, 2 in the team
web       7 hours, 1 in the team
```

</webui-page-segment>

## Find the largest files

<webui-page-segment elevation="10">

```proxsh:largest.proxsh
params(folder = ".", top = 5)

ls -R --files $folder | sort --by size -r | first (int $top) | each {
    format "{0,8:N0}  {1}" $it.size $it.name
}
```

```bash
proxsh largest.proxsh . 3
```

```text:Output
     148  largest.proxsh
      62  config.json
      54  logs/app.log
```

</webui-page-segment>

## Back up a folder

<webui-page-segment elevation="10">

```proxsh:backup.proxsh
params(folder, keep = 3)

set stop-on-error
mkdir -p backups
let stamp = (date --format "yyyy-MM-dd-HHmmss")
let archive = (join-path backups "$(basename $folder)-$stamp.zip")
zip $archive $folder
echo "Saved $(basename $folder)"

# Delete all but the newest few
ls backups --filter *.zip | sort --by name -r | skip (int $keep) | each { rm $it.path }
echo "Backups kept: $(ls backups --filter *.zip | count)"
```

```bash
proxsh backup.proxsh src --keep 5
```

```text:Output
Saved src
Backups kept: 1
```

</webui-page-segment>

## Run checks at the same time

<webui-page-segment elevation="10">

Each check is a job, and the script fails when any of them does:

```proxsh:checks.proxsh
let checks = {
    "manifest": 'if !(exists Cargo.toml) { throw "no Cargo.toml" }',
    "settings": 'if !(test-json (cat config.json)) { throw "config.json is not JSON" }',
    "licence": 'if !(exists LICENSE) { throw "no LICENSE file" }'
}
let jobs = (entries $checks | each { job start --name $it.Key $it.Value })
job wait $jobs | ignore

let failed = 0
for done in (job get) {
    if $done.State == "Failed" { let failed += 1 }
    echo "$($done.Name): $($done.State)"
}
exit $failed
```

```bash
proxsh checks.proxsh
echo "The exit code was $?"
```

```text:Output
manifest: Completed
settings: Completed
licence: Failed
The exit code was 1
```

</webui-page-segment>

## Set a version in several files

<webui-page-segment elevation="10">

```proxsh:set-version.proxsh
params(version)

if $version !~ "^\d+\.\d+\.\d+$" { throw "Give a version such as 1.2.3" }
let config = (cat config.json | from-json)
let config.version = $version
$config | to-json | save config.json

"version = \"$version\"" | save -a Cargo.toml
echo "Set version $version"
```

```bash
proxsh set-version.proxsh 1.2.3
proxsh set-version.proxsh latest
tail -1 Cargo.toml
```

```text:Output
Set version 1.2.3
Error: Give a version such as 1.2.3 (/home/ada/app/set-version.proxsh, line 3)
version = "1.2.3"
```

</webui-page-segment>

## Wait for a server to start

<webui-page-segment elevation="10">

```proxsh:wait-for.proxsh
params(url, seconds = 30)

for attempt in 1..(int $seconds) {
    fetch $url > /dev/null 2> /dev/null
    if $? == 0 {
        echo "Ready on try $attempt"
        exit 0
    }
    sleep 1
}
throw "$url did not answer in $seconds seconds"
```

```bash
proxsh wait-for.proxsh http://localhost:8080/health --seconds 10
```

</webui-page-segment>
