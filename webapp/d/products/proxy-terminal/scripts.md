<webui-data data-page-title="Proxy Terminal: Scripts" data-page-subtitle="Arguments, other scripts, and exit codes" data-page-description="Write Proxy Terminal scripts: named arguments and switches, shared functions, calling other scripts, exit codes, and GitHub Actions."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Files and Folders","href":"/products/proxy-terminal/files"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## Name a script's arguments

<webui-page-segment elevation="10">

A `params` line at the top names the arguments, as a function does. Switches, which are on or off, start with `--`, and `...name` takes the rest. Use letters, digits, and underscores in the names:

```proxsh:deploy.proxsh
params(target = "staging", --preview, ...services)

if $preview { print "Preview only" }
print "Deploying to $target"
for service in $services { print "- $service" }
```

```bash
proxsh deploy.proxsh
proxsh deploy.proxsh production --preview web api
proxsh deploy.proxsh --target testing
```

```text:Output
Deploying to staging
Preview only
Deploying to production
- web
- api
Deploying to testing
```

</webui-page-segment>

## Read arguments by position

<webui-page-segment elevation="10">

Without `params`, the arguments are `$1`, `$2`, and so on, and `$args` is all of them:

```proxsh:show.proxsh
echo "First: $1"
echo "Count: $(len $args)"
for arg in $args { echo "- $arg" }
```

```bash
proxsh show.proxsh one "two words"
```

```text:Output
First: one
Count: 2
- one
- two words
```

</webui-page-segment>

## Values every script has

<webui-page-segment elevation="10">

| Name | What it holds |
|:---|:---|
| `$scriptdir` | The folder the script is in. |
| `$scriptpath` | The script's full path. |
| `$0` | The script, as it was run. |
| `$args`, `$1`, `$2` | The arguments. |
| `$?` | The last command's exit code. |
| `$exitcode` | The last program's exit code. |
| `$os` | `linux`, `macos`, or `windows`. |
| `$arch` | The processor, such as `X64`. |
| `$HOME` | Your home folder, on every computer. |
| `$pid` | The id of the process running the script. |

Start with `cd $scriptdir` when a script works with files beside it, so it works wherever it's run from.

</webui-page-segment>

## Share functions between scripts

<webui-page-segment elevation="10">

`source` runs another script in this one, so its functions and variables stay:

```proxsh:tools.proxsh
let company = "Example Ltd"
fn heading(text) { echo "== $text ==" }
```

```proxsh
source tools.proxsh
heading "Report for $company"
```

```text:Output
== Report for Example Ltd ==
```

</webui-page-segment>

## Run another script

<webui-page-segment elevation="10">

Run a script by its path. It has its own variables, and its exit code is `$?`:

```proxsh:check.proxsh
params(file)
if !(exists $file) { exit 3 }
echo "$file is there"
```

```proxsh
./check.proxsh Cargo.toml
./check.proxsh missing.txt
echo "The exit code was $?"
```

```text:Output
Cargo.toml is there
The exit code was 3
```

An error the other script doesn't catch stops this one too. Use `run-own` to carry on, as if it were a separate program:

```proxsh:broken.proxsh
throw "no network"
```

```proxsh
run-own broken.proxsh 2> /dev/null
echo "Carried on, with exit code $?"
```

```text:Output
Carried on, with exit code 1
```

</webui-page-segment>

## Make a script a command

<webui-page-segment elevation="10">

On Linux and macOS, start the script with this line, then make it executable with `chmod +x report.proxsh`:

```proxsh:report.proxsh
#!/usr/bin/env proxsh
echo "There are $(ls --files | count) files here"
```

```bash
chmod +x report.proxsh
./report.proxsh
```

```text:Output
There are 4 files here
```

</webui-page-segment>

## Use it in GitHub Actions

<webui-page-segment elevation="10">

Install `proxsh` in a step, then run your scripts with it on any runner:

```yaml
jobs:
  build:
    runs-on: ${{ matrix.os }}
    strategy:
      matrix:
        os: [ubuntu-latest, macos-latest, windows-latest]
    steps:
      - uses: actions/checkout@v4
      - run: cargo install proxsh
      - run: proxsh build.proxsh
```

To write a step's PowerShell in the workflow and run it with Proxy Terminal, set the step's shell:

```yaml
      - shell: proxsh -NoProfile -File {0}
        run: |
          Write-Host "Built by proxsh"
```

</webui-page-segment>
