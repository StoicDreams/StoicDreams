<webui-data data-page-title="Proxy Terminal: PowerShell Scripts" data-page-subtitle="What changes when proxsh runs a .ps1" data-page-description="How Proxy Terminal runs PowerShell scripts by translating them, what it won't run, and where it behaves differently, so you can decide when to use it."></webui-data>
<webui-data data-page-next-page='{"name":"Ap Tul","href":"/products/ap-tul"}'></webui-data>

## Not a copy of PowerShell

<webui-page-segment elevation="10">

Proxy Terminal can run PowerShell scripts (`.ps1` files) without PowerShell installed. It does this by **translating** each script into its own language and running the translation, not by running PowerShell. Translated scripts are meant to behave as PowerShell's do, and most common scripts give the same output, but it is **not a one-to-one match**: some PowerShell isn't translated at all, and some of what is translated behaves differently.

Read this page before you rely on `proxsh` for a script, and check the script with `proxsh translate` first (below). When a script must behave exactly as it does in PowerShell, run it with PowerShell (`pwsh`).

</webui-page-segment>

## How a script runs

<webui-page-segment elevation="10">

```bash
proxsh script.ps1 arg1 -Name value
proxsh -NoProfile -File script.ps1 arg1
```

- **The whole script is translated before anything runs.** If any part can't be translated, `proxsh` runs none of it. It names each line it can't translate and exits with code 2, where PowerShell would run the script until it reached that line.
- **`proxsh` doesn't hand a script to PowerShell.** A script it can't translate is refused, even when `pwsh` is installed. ([Task Proxy](https://www.taskproxy.com) is different: it runs such a script with `pwsh` when PowerShell is installed.)
- **The exit code is PowerShell's:** 0 unless the script calls `exit`, as with `pwsh -File`.

To see what a script becomes, or why it can't run, translate it without running it:

```bash
proxsh translate script.ps1
```

</webui-page-segment>

## What it won't run

<webui-page-segment elevation="10">

A script using any of these is refused, with the line and what isn't translated:

- **PowerShell modules' own commands** that Proxy Terminal hasn't got, such as Azure's (`Az`, `TrustedSigning`), `Get-Counter`, and remoting (`Invoke-Command -ComputerName`). Your own script modules (`.psm1`) load as PowerShell loads them, when they can be translated.
- **Classes** (`class`) and anything that compiles or reaches .NET in general (`Add-Type`, runspaces, PowerShell's own parser).
- **.NET types, methods, cmdlet parameters and Pester commands** it hasn't got. It covers the common ones (strings, paths and files, collections, regular expressions, dates, processes, web requests, JSON, CSV and more), but not .NET as a whole.
- **Arguments a cmdlet has no parameter for**, which PowerShell also rejects.

</webui-page-segment>

## Behavior that differs

<webui-page-segment elevation="10">

These run, but not exactly as in PowerShell:

- **An uncaught exception ends the whole script.** A failed conversion (`[int]"abc"`) or an exception from a .NET method (`[IO.File]::ReadAllText` of a file that isn't there, `"abc".Substring(10)`) stops a translated script with exit code 1, where PowerShell writes the error and carries on with the next line. Inside `try`, `catch` takes it as PowerShell's does. A cmdlet's own errors that PowerShell doesn't treat as exceptions (a file not found by `Get-Item`, `Write-Error`) carry on, as in PowerShell.
- **Error messages look different.** They're written as one line with the file and line number, not in PowerShell's layout.
- **Unix-style command names run Proxy Terminal's own commands.** `ls`, `cat`, `rm`, `cp`, `mv`, `mkdir`, `sort`, `sleep` and `touch` run Proxy Terminal's built-in commands of the same name on every computer. In PowerShell on Linux and macOS they run the system's programs, so flags only the system's programs know aren't understood.
- **A hashtable keeps its keys in the order written.** `@{ b = 1; a = 2 }` lists `b` then `a`; PowerShell's order isn't predictable.
- **Output is laid out as PowerShell lays it out, but not always identically.** Tables, lists, numbers, dates and colors follow PowerShell's formats. When a table is too wide, only its last column is shortened (with `…`), where PowerShell may narrow or drop columns. Output that isn't going to a terminal is 80 characters wide, as PowerShell's is.
- **Text is sorted and compared in one culture.** Sorting and `-lt`/`-gt` follow .NET's invariant culture order for English letters, digits, punctuation and common accented Latin letters; other alphabets are ordered by character code.
- **Some type names are shorter.** A generic collection's `.GetType().FullName`, and the type names written by `Export-Clixml`, aren't .NET's full assembly-qualified names. Casting to `[string[]]` doesn't turn each item into text.
- **Relative paths given to .NET methods follow `Set-Location`.** `[IO.File]::ReadAllText('a.txt')` reads `a.txt` from the folder the script has moved to with `Set-Location` (or `cd`), as cmdlets do. PowerShell resolves them from the folder the process started in, so the two differ after a `Set-Location`.
- **Regular expressions use Proxy Terminal's own engine.** It reads .NET's syntax, but a pattern that backtracks too long stops with an error rather than running on.
- **Pester tests run with Proxy Terminal's own runner**, which covers Pester's common commands, Should operators and settings. A test file it can't translate runs with PowerShell's Pester when `pwsh` is installed, and fails without it.

</webui-page-segment>

## Choosing between proxsh and PowerShell

<webui-page-segment elevation="10">

**Use `proxsh`** for build, test and tooling scripts that use the commands above, where PowerShell isn't installed or where startup time matters. Translated scripts start and run much faster than in PowerShell.

**Use `pwsh`** when a script needs a PowerShell module, classes or wider .NET, when it relies on carrying on after an exception it doesn't catch, or when its output must match PowerShell's exactly.

Whichever you choose, run the script both ways once and compare the output before relying on `proxsh` for it.

</webui-page-segment>
