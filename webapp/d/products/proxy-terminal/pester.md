<webui-data data-page-title="Proxy Terminal: Pester Tests" data-page-subtitle="Run *.Tests.ps1 files without PowerShell" data-page-description="Run Pester tests with Proxy Terminal: run one file or a folder, fail a build when a test fails, and see which Pester features work."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Rust Library","href":"/products/proxy-terminal/library"}'></webui-data>

## Run a test file

<webui-page-segment elevation="10">

Proxy Terminal has its own runner for PowerShell's Pester tests, so there is no module to install. Take a script and its tests:

```powershell:math.ps1
function Add-Numbers([int]$A, [int]$B) { $A + $B }
```

```powershell:math.Tests.ps1
BeforeAll { . $PSScriptRoot/math.ps1 }

Describe 'Add-Numbers' {
    It 'adds <a> and <b>' -ForEach @(
        @{ a = 1; b = 2; sum = 3 }
        @{ a = 5; b = 5; sum = 10 }
    ) {
        Add-Numbers $a $b | Should -Be $sum
    }
}
```

Run the test file itself:

```bash
proxsh math.Tests.ps1 | grep Passed
```

```text:Output
Tests Passed: 2, Failed: 0, Skipped: 0, Inconclusive: 0, NotRun: 0
```

</webui-page-segment>

## Run a folder of tests

<webui-page-segment elevation="10">

This runs every `*.Tests.ps1` below the folder and lists each test:

```bash
proxsh -Command "Invoke-Pester -Path . -Output Detailed"
```

```text
Describing Add-Numbers
  [+] adds 1 and 2 2ms
  [+] adds 5 and 5 1ms
Tests Passed: 2, Failed: 0, Skipped: 0, Inconclusive: 0, NotRun: 0
```

</webui-page-segment>

## Fail a build when a test fails

<webui-page-segment elevation="10">

Set `Run.Exit`, as you would with PowerShell, so a failed test gives a failing exit code:

```powershell:broken.Tests.ps1
Describe 'Arithmetic' {
    It 'is broken on purpose' { 1 + 1 | Should -Be 3 }
}
```

```powershell:test.ps1
$config = New-PesterConfiguration
$config.Run.Path = '.'
$config.Run.Exit = $true
Invoke-Pester -Configuration $config
```

```bash
proxsh test.ps1 | grep -E "Expected|Passed"
echo "The exit code was ${PIPESTATUS[0]}"
```

```text:Output
 Expected 3, but got 2.
Tests Passed: 0, Failed: 1, Skipped: 0, Inconclusive: 0, NotRun: 0
The exit code was 1
```

</webui-page-segment>

## Replace a command with a mock

<webui-page-segment elevation="10">

Mock a function of your script's, or a program, and check how it was called:

```powershell:deploy.ps1
function Send-Build([string]$Target) { git push $Target main }
```

```powershell:deploy.Tests.ps1
BeforeAll { . $PSScriptRoot/deploy.ps1 }

Describe 'Send-Build' {
    It 'pushes to the target once' {
        Mock git { }
        Send-Build -Target staging
        Should -Invoke git -Times 1 -Exactly -ParameterFilter { $args[1] -eq 'staging' }
    }
}
```

```bash
proxsh deploy.Tests.ps1 | grep Passed
```

```text:Output
Tests Passed: 1, Failed: 0, Skipped: 0, Inconclusive: 0, NotRun: 0
```

</webui-page-segment>

## What works

<webui-page-segment elevation="10">

| Part | What the runner has |
|:---|:---|
| Blocks | `Describe`, `Context`, `It`, `BeforeAll`, `AfterAll`, `BeforeEach`, `AfterEach`, `BeforeDiscovery`, `-ForEach`, `-TestCases`, `-Skip`, and `$TestDrive`. |
| `Should` | `-Be`, `-BeExactly`, `-Match`, `-MatchExactly`, `-BeLike`, `-BeLikeExactly`, `-BeTrue`, `-BeFalse`, `-BeNullOrEmpty`, `-BeGreaterThan`, `-BeGreaterOrEqual`, `-BeLessThan`, `-BeLessOrEqual`, `-BeIn`, `-BeOfType`, `-Contain`, `-HaveCount`, `-Exist`, `-Throw`, and `-Invoke`, with `-Not` and `-Because`. |
| `Mock` | Functions and programs, with `-ParameterFilter`. |
| Settings | `Run.Path`, `Run.ExcludePath`, `Run.PassThru`, `Run.SkipRun`, `Run.Exit`, `Run.Throw`, `Filter.FullName`, `Filter.Line`, and `Output.Verbosity`. |

</webui-page-segment>

## What doesn't

<webui-page-segment elevation="10">

- Mocks of cmdlets that Proxy Terminal runs as its own commands, such as `Get-Item` and `Start-Process`.
- `Mock -ModuleName`, `InModuleScope`, `Set-ItResult`, tags, code coverage, and test result files.

When PowerShell and its Pester are installed, a test file that uses these runs there instead, and its results join the rest. Without PowerShell, that file fails and says why, and the other files still run.

</webui-page-segment>
