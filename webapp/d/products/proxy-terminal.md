<webui-data data-page-title="Proxy Terminal" data-page-subtitle="One shell for Windows, macOS, and Linux" data-page-description="Proxy Terminal is a fast shell for Windows, macOS, and Linux with its commands built in. Write a script once, and run PowerShell scripts without PowerShell."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Getting Started","href":"/products/proxy-terminal/getting-started"}'></webui-data>

<webui-pinned-side side-first>

<webui-page-segment slot="side" elevation="10">
<webui-media src="/Logo.svg" alt="Stoic Dreams logo" size="96">

Write a script once and run it on any computer. Proxy Terminal is a shell with its commands built in, so there is nothing else to install.

</webui-media>

```bash
cargo install proxsh
```

<webui-flex class="my-3" justify="center" wrap>
<webui-button theme="primary" start-icon="rocket" href="/products/proxy-terminal/getting-started">Get Started</webui-button>
<webui-button theme="secondary" start-icon="cube" href="https://crates.io/crates/proxsh">crates.io</webui-button>
<webui-button theme="shade" start-icon="github" href="https://github.com/StoicDreams/Terminal">View on GitHub</webui-button>
</webui-flex>

</webui-page-segment>

## What it is

<webui-page-segment elevation="10">
<webui-content src="/d/content/proxy-terminal/overview.md"></webui-content>
</webui-page-segment>

## See it work

<webui-page-segment elevation="10">

Find the three largest files in a project:

```proxsh
ls -R --files | sort --by size -r | first 3 | each { "$($it.name): $($it.size) bytes" }
```

Change a setting in a JSON file:

```proxsh
let config = (cat config.json | from-json)
let config.port = 9090
$config | to-json | save config.json
```

Total the hours each team worked, from a CSV file:

```proxsh
for team in (from-csv --path people.csv | group --by team) {
    echo "$($team.Name): $($team.Group | sum --by hours) hours"
}
```

Run a PowerShell script where PowerShell isn't installed:

```bash
proxsh build.ps1 -Configuration Release
```

</webui-page-segment>

## Why use it

<webui-cards card-width="280" src="/cards/proxy-terminal/features.json"></webui-cards>

## When it helps

<webui-page-segment elevation="10">

- **Your team uses different computers.** Keep one build script instead of a `.sh` and a `.ps1` that drift apart.
- **Your scripts are PowerShell, but your servers and build machines aren't.** Run them without installing PowerShell first.
- **A script runs hundreds of times a day.** Hooks, checks, and build steps stop paying for a slow start.
- **Your shell scripts have grown hard to read.** Named arguments, maps, and `try` and `catch` replace `awk`, `sed`, and quoting rules.

It isn't for everything. A script that needs PowerShell's own modules, such as Azure's, still needs PowerShell. [PowerShell Scripts](/products/proxy-terminal/powershell) says what's covered.

</webui-page-segment>

## Documentation

<webui-cards card-width="280">
<webui-card name="Getting Started" avatar="rocket" link="/products/proxy-terminal/getting-started">Install it, try a command, and write your first script.</webui-card>
<webui-card name="The Prompt" avatar="terminal" link="/products/proxy-terminal/prompt">Keys, Tab completion, and history.</webui-card>
<webui-card name="Language" avatar="code" link="/products/proxy-terminal/language">Variables, lists, maps, conditions, loops, functions, and errors.</webui-card>
<webui-card name="Scripts" avatar="file_terminal|bordered" link="/products/proxy-terminal/scripts">Arguments, shared functions, exit codes, and GitHub Actions.</webui-card>
<webui-card name="Files and Folders" avatar="folder" link="/products/proxy-terminal/files">List, read, write, copy, search, and zip.</webui-card>
<webui-card name="Text and Data" avatar="database" link="/products/proxy-terminal/text">Text, regular expressions, JSON, CSV, dates, and hashes.</webui-card>
<webui-card name="Lists" avatar="list" link="/products/proxy-terminal/lists">Filter, sort, group, total, and compare.</webui-card>
<webui-card name="Programs and Jobs" avatar="play" link="/products/proxy-terminal/programs">Run programs, capture their output, and run work side by side.</webui-card>
<webui-card name="Web and System" avatar="globe" link="/products/proxy-terminal/system">Web requests, ports, the clipboard, and typed input.</webui-card>
<webui-card name="Recipes" avatar="book" link="/products/proxy-terminal/recipes">Whole scripts to copy and change.</webui-card>
<webui-card name="PowerShell Scripts" avatar="file_code|bordered" link="/products/proxy-terminal/powershell">Run or convert .ps1 files, and what behaves differently.</webui-card>
<webui-card name="Pester Tests" avatar="circle_check|bordered" link="/products/proxy-terminal/pester">Run your PowerShell tests without PowerShell.</webui-card>
<webui-card name="Rust Library" avatar="cube" link="/products/proxy-terminal/library">Build the shell into your own program.</webui-card>
<webui-card name="Command Reference" avatar="book-open" link="/products/proxy-terminal/commands">Every built-in command and its options.</webui-card>
</webui-cards>

</webui-pinned-side>
