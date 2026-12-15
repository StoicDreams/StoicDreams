<webui-data data-page-title="Proxy Terminal: Programs and Jobs" data-page-subtitle="Run, capture, and run at once" data-page-description="Run programs from Proxy Terminal: capture output, check exit codes, set their environment, start processes, and run jobs side by side."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Web and System","href":"/products/proxy-terminal/system"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## Run a program

<webui-page-segment elevation="10">

Type its name. Its exit code is `$?`, and `$exitcode` keeps it while built-in commands run:

```proxsh
git no-such-command 2> /dev/null
echo "checking"
echo "Git ended with $exitcode"
```

```text:Output
checking
Git ended with 1
```

A list becomes one argument for each item, so there's nothing to quote:

```proxsh
let options = ["-c", "user.name=Ada Lovelace", "config", "user.name"]
git $options
```

```text:Output
Ada Lovelace
```

</webui-page-segment>

## Capture its output

<webui-page-segment elevation="10">

Round brackets give the output, as text or a list of lines:

```proxsh
let author = (git -c user.name=Ada config user.name)
"The author is $author"
git no-such-command 2>&1 | first
```

```text:Output
The author is Ada
git: 'no-such-command' is not a git command. See 'git --help'.
```

</webui-page-segment>

## Choose a program as the script runs

<webui-page-segment elevation="10">

`run` runs a command named by a value. `^` before a name runs the program, even when a built-in command has that name:

```proxsh
let tool = "git"
if which $tool > /dev/null { run $tool -c user.name=Ada config user.name }
which ls
^echo "from the echo program"
```

```text:Output
Ada
ls
from the echo program
```

`which` says where a program is, or names the built-in command, and fails when there's neither.

</webui-page-segment>

## Set environment variables

<webui-page-segment elevation="10">

`export` sets a variable for the programs run after it, and `unset` removes it:

```proxsh
export GREETING = "hello"
$env.GREETING
env | where { $it | starts-with "GREETING" }
unset GREETING
$env.GREETING == null
```

```text:Output
hello
GREETING=hello
true
```

`$env.NAME` reads only the environment. `$NAME` reads your own variable first.

</webui-page-segment>

## Start a program and carry on

<webui-page-segment elevation="10">

`start` doesn't wait. Keep what it gives you to wait for it, read its output, or stop it. The options for `start` go before the program's name:

```proxsh
let server = (start --capture --passthru git -c user.name=Ada config user.name)
echo "started"
wait-pid $server
proc-output $server
echo "It ended with $(proc-exit $server)"
```

```text:Output
started
Ada
It ended with 0
```

```proxsh
let sleeper = (start --passthru proxsh -c "sleep 30")
proc-exited $sleeper
kill $sleeper
wait-pid $sleeper
proc-exited $sleeper
```

```text:Output
false
true
```

| Option | What it does |
|:---|:---|
| `--wait` | Waits for the program to end. |
| `--dir folder` | Starts it in a folder. |
| `--capture` | Keeps its output for `proc-output`. |
| `--out file`, `--err file` | Writes its output or errors to a file. |
| `--passthru` | Gives you the process. |

Given a web address or a document, `start` opens it in your browser or the app for it: `start https://www.stoicdreams.com`.

</webui-page-segment>

## Run work side by side

<webui-page-segment elevation="10">

`job start` runs a script in the background. Give it the script as text, and the values it needs with `--using`:

```proxsh
let jobs = (["web", "api", "docs"] | each {
    let name = $it
    job start --using {name: $name} 'sleep 1; "built $name"'
})
let began = (date)
job receive --wait $jobs
let took = (date) - $began
$took.TotalSeconds < 2
```

```text:Output
built web
built api
built docs
true
```

Three jobs of a second each finish in about a second.

| Command | What it does |
|:---|:---|
| `job get` | The jobs, with their `State`. |
| `job wait $jobs` | Waits for them. `--timeout 10` gives up after ten seconds. |
| `job receive $jobs` | Gives their output. With `--wait`, waits first. |
| `job stop $jobs` | Stops them. |
| `job remove $jobs` | Removes ones that have ended. |

</webui-page-segment>

## Find and stop processes

<webui-page-segment elevation="10">

```proxsh
ps --id $pid | each { $it.ProcessName }
ps --name "proxsh*" | count | each { $it > 0 }
```

```text:Output
proxsh
true
```

`ps` gives each process's `Id`, `ProcessName`, `Path`, `CommandLine`, and `Parent`. Stop one with `kill 1234`, or pipe in what `ps` found:

```proxsh
ps --name "node" | kill
```

`kill` ends a process at once. On Linux and macOS, send a signal instead to let it close by itself, or to reach everything in its process group:

```proxsh
kill -TERM 1234
kill -TERM -- -1234
```

</webui-page-segment>
