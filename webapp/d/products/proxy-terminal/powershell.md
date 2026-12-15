<webui-data data-page-title="Proxy Terminal: PowerShell Scripts" data-page-subtitle="Run your .ps1 files without PowerShell" data-page-description="Run PowerShell scripts with Proxy Terminal on any computer: how to run and convert them, what is covered, and what behaves differently."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Pester Tests","href":"/products/proxy-terminal/pester"}'></webui-data>

## Run a PowerShell script

<webui-page-segment elevation="10">

Proxy Terminal runs `.ps1` files without PowerShell installed, by translating them into its own language as they start. Save this as `sizes.ps1`:

```powershell:sizes.ps1
param([string]$Path = '.', [int]$Top = 3)

$files = Get-ChildItem $Path -File -Recurse | Sort-Object Length -Descending
foreach ($file in $files | Select-Object -First $Top) {
    Write-Host "$($file.Name): $($file.Length) bytes"
}
Write-Host "Total: $(($files | Measure-Object Length -Sum).Sum) bytes"
```

Then run it with the arguments it already takes:

```bash
proxsh sizes.ps1 -Path . -Top 2
```

```text:Output
sizes.ps1: 303 bytes
config.json: 62 bytes
Total: 552 bytes
```

Tools that call `pwsh` can call `proxsh` with the same arguments. One line of PowerShell works too:

```bash
proxsh -NoProfile -NonInteractive -File sizes.ps1 -Path src
proxsh -NoProfile -Command '1..3 | ForEach-Object { $_ * 2 }'
```

```text:Output
lib.rs: 28 bytes
main.rs: 13 bytes
Total: 41 bytes
2
4
6
```

</webui-page-segment>

## How much faster it is

<webui-page-segment elevation="10">

Each benchmark is a PowerShell script, timed from starting the shell to its end:

| Benchmark | PowerShell | Proxy Terminal | Faster |
|:---|---:|---:|---:|
| Start and run one line | 173 ms | 1.8 ms | 98 times |
| Write, list, read, and delete files | 581 ms | 12.9 ms | 45 times |
| Filter, sort, and measure lists | 1,490 ms | 39.6 ms | 38 times |
| Call functions | 989 ms | 27.8 ms | 36 times |
| Write and read JSON | 274 ms | 7.8 ms | 35 times |
| Build, split, and join text | 267 ms | 12.5 ms | 21 times |
| Count with a hashtable | 282 ms | 29.5 ms | 10 times |
| Counting loops and arithmetic | 466 ms | 90.0 ms | 5 times |

These are the median of 25 runs on one Linux computer, with PowerShell 7.7.0 and proxsh 0.1.3, on 11 December 2026. The scripts are [on GitHub](https://github.com/StoicDreams/Terminal/tree/main/benchmarks), so you can time your own computer.

</webui-page-segment>

## Check a script first

<webui-page-segment elevation="10">

Most common scripts give the same output, but Proxy Terminal isn't a copy of PowerShell. `proxsh translate` reads a script without running it, and names each line it can't translate:

```powershell:counters.ps1
Write-Host 'Before'
if ($args[0] -eq 'cpu') { Get-Counter }
Write-Host 'After'
```

```bash
proxsh translate counters.ps1
```

```text:Output
proxsh: counters.ps1 can't be translated: line 2: the cmdlet Get-Counter isn't translated
```

</webui-page-segment>

## What can't be translated runs in PowerShell

<webui-page-segment elevation="10">

Before a script starts, `proxsh` checks that it can translate all of it. When it can't, it says why, then has PowerShell run the whole script with the same arguments and exit code. With `counters.ps1` from above:

```powershell:counters.ps1
Write-Host 'Before'
if ($args[0] -eq 'cpu') { Get-Counter }
Write-Host 'After'
```

```bash
proxsh counters.ps1
```

```text:Output
proxsh: /home/ada/app/counters.ps1 can't be fully converted from PowerShell:
  line 2: the cmdlet Get-Counter isn't translated
proxsh: running it with pwsh instead.
Before
After
```

The check includes scripts this one dot-sources, such as `. "$PSScriptRoot/tools.ps1"`. A script it calls is checked when it's called, and only that one moves to PowerShell.

This needs PowerShell 7 (`pwsh`). Without it, the last message says so, and the script runs as far as it can. A line that can't be translated stops it only when it's reached, with exit code 1:

```text
proxsh: /home/ada/app/counters.ps1 can't be fully converted from PowerShell:
  line 2: the cmdlet Get-Counter isn't translated
proxsh: pwsh isn't available to run it instead, so it runs only as far as it can be converted.
Before
Error: proxsh can't run this: the cmdlet Get-Counter isn't translated (/home/ada/app/counters.ps1, line 2)
```

These messages go to the error output, so they stay out of a file or variable you save the script's output in.

</webui-page-segment>

## Convert a script

<webui-page-segment elevation="10">

`proxsh translate` writes the script in Proxy Terminal's language. Save it to keep it as a `.proxsh` file:

```powershell:clean.ps1
$old = Get-ChildItem logs -Filter *.log | Where-Object { $_.Length -gt 10 }
foreach ($file in $old) {
    Remove-Item $file.FullName
    Write-Host "Deleted $($file.Name)" -ForegroundColor Green
}
```

```bash
proxsh translate clean.ps1
```

```text:Output
# proxsh: powershell
let old = ls --filter "*.log" logs | where { $it.length > 10 }
for file in $old {
    rm $file.path
    print -c green "Deleted $($file.name)"
}
```

Keep the first line, `# proxsh: powershell`. It tells Proxy Terminal to run the file by PowerShell's rules, such as writing `True` with a capital and finding a hashtable's keys in any case.

</webui-page-segment>

## What it covers

<webui-page-segment elevation="10">

- **The language:** variables, every kind of string, hashtables, arrays, `if`, `switch`, every loop, functions with `param()` and typed or mandatory parameters, pipeline blocks, splatting, `try`, `catch`, `trap`, and script blocks.
- **The everyday cmdlets:** files and folders, `Where-Object`, `ForEach-Object`, `Sort-Object`, `Group-Object`, `Measure-Object`, `Select-String`, `Format-Table`, JSON, CSV, XML, dates, processes, jobs, web requests, and more, with their aliases.
- **The common .NET calls:** text methods, `[IO.Path]`, `[IO.File]`, `[math]`, `[regex]`, `[datetime]`, `[guid]`, `[Convert]`, and the `List`, `Dictionary`, `Queue`, `Stack`, `HashSet`, and `StringBuilder` collections.
- **Your own modules:** `.psm1` files load when they can be translated.
- **Pester tests:** see [Pester Tests](/products/proxy-terminal/pester).

</webui-page-segment>

## What it doesn't

<webui-page-segment elevation="10">

A script that uses any of these runs in PowerShell instead, when it's installed:

- Commands from PowerShell modules it hasn't got, such as Azure's `Az`, `Get-Counter`, and remoting with `Invoke-Command -ComputerName`.
- Classes with a constructor, `$this`, or properties of their own. A class with only static members works.
- `Add-Type`, runspaces, and .NET types beyond the common ones.

</webui-page-segment>

## What behaves differently

<webui-page-segment elevation="10">

- **An error nothing catches ends the script.** A failed `[int]"abc"` or a .NET method that throws stops it with exit code 1, where PowerShell shows the error and goes on. `try` and `catch` work as they do in PowerShell, and errors PowerShell treats as non-terminating, such as `Get-Item` of a missing file, carry on.
- **Error messages are one line,** with the file and line number.
- **`ls`, `cat`, `rm`, `cp`, `mv`, `mkdir`, `sort`, `sleep`, and `touch` are Proxy Terminal's own** on every computer. PowerShell on Linux and macOS runs the system's programs for these.
- **A hashtable keeps the order you wrote it in.** PowerShell's order isn't predictable.
- **Text is sorted by one set of rules on every computer:** .NET's invariant culture for English and common accented letters, and character codes for other alphabets.
- **Relative paths given to .NET methods follow `Set-Location`.** PowerShell reads them from the folder it was started in.
- **A regular expression that backtracks for too long stops with an error** instead of running on.
- **Some type names are shorter,** such as a generic collection's `FullName`.

</webui-page-segment>

## When to use which

<webui-page-segment elevation="10">

**Use `proxsh`** for build, test, and tooling scripts, above all where PowerShell isn't installed or a script runs often enough for its start to matter.

**Use PowerShell** when a script's output must match PowerShell's exactly, or most of what it does isn't covered.

**Keep your scripts working in PowerShell.** You don't need to change a `.ps1` for `proxsh`: what it can't translate, PowerShell runs.

Before you rely on `proxsh` for a script, run it both ways once and compare the output.

</webui-page-segment>
