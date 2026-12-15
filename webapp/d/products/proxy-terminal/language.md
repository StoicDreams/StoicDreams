<webui-data data-page-title="Proxy Terminal: Language" data-page-subtitle="Values, conditions, loops, and functions" data-page-description="The Proxy Terminal language with examples: variables, text, lists, maps, pipes, conditions, loops, functions, and handling errors."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Scripts","href":"/products/proxy-terminal/scripts"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## Commands and words

<webui-page-segment elevation="10">

A line is a command and its words, as in any shell. `#` starts a comment, `;` separates commands on one line, and a line ending in `|`, `&&`, `||`, or an open bracket carries on to the next.

```proxsh
# Built-in commands and programs run the same way
echo one two; echo three
git --version > version.txt && echo "saved"
1..4 |
    each { $it * 10 } |
    sum
```

```text:Output
one two
three
saved
100
```

</webui-page-segment>

## Text

<webui-page-segment elevation="10">

| Written as | What you get |
|:---|:---|
| `word` | The text `word`. |
| `'single quotes'` | Exactly what's written. |
| `"double quotes"` | `$name`, `${name}`, and `$(...)` are filled in. `\n` is a new line and `\t` a tab. Put a backslash before a `"`, a `$`, or a backslash to write it as it is. |

```proxsh
let name = "Ada"
echo 'Hello, $name'
echo "Hello, $name"
echo "${name}'s files: $(ls --files | count)"
echo "Price: \$5"
echo "first line
second line"
```

```text:Output
Hello, $name
Hello, Ada
Ada's files: 3
Price: $5
first line
second line
```

</webui-page-segment>

## Put values in text

<webui-page-segment elevation="10">

In double quotes, `$name` fills in the whole variable and stops at a dot. To fill in one part of it, put it in `$( )`:

```proxsh
let server = {name: "web", port: 8080}
echo "Port $($server.port)"
let name = "report"
echo "$name.txt"
```

```text:Output
Port 8080
report.txt
```

`$env.NAME` is one environment variable. Use curly brackets when more text follows it:

```proxsh
export STAGE=test
echo "Running in $env.STAGE"
echo "The ${env.STAGE}ing server"
```

```text:Output
Running in test
The testing server
```

`"$env"` with no name after it is an error, so a script can't print every variable you have, tokens included.

</webui-page-segment>

## Variables

<webui-page-segment elevation="10">

`let` sets a variable, and `+=` adds to one:

```proxsh
let count = 1
let count += 4
$count
$count * 2 + 1
```

```text:Output
5
11
```

`env`, `os`, `pid`, `arch`, `scriptpath`, and `scriptdir` are the shell's own, so a variable or parameter can't have those names.

A variable set in a function stays in it. Use `script` to change the script's own variable, or `global` for one every script sees:

```proxsh
let total = 1
fn local() { let total = 2 }
fn shared() { script total = 3 }
local
$total
shared
$total
```

```text:Output
1
3
```

</webui-page-segment>

## Numbers, true, false, and null

<webui-page-segment elevation="10">

```proxsh
7 / 2
7 % 2
10 > 9
!true
null == $missing
let version = "1." + 5
$version
```

```text:Output
3.5
1
true
false
true
1.5
```

A word given to a command is text, so a number typed there is text until you convert it. Put it in round brackets to give a number, or use `int` inside the function:

```proxsh
fn twice(n) { $n * 2 }
twice 4
twice (4)
fn double(n) { (int $n) * 2 }
double 4
```

```text:Output
44
8
8
```

</webui-page-segment>

## Lists

<webui-page-segment elevation="10">

```proxsh
let names = ["Ada", "Lin"]
let names += "Sam"
$names[0]
$names[-1]
$names[0..1] | join " and "
len $names
"Lin" in $names
```

```text:Output
Ada
Sam
Ada and Lin
3
true
```

Put round brackets around a list you give to a command: `echo (["a", "b"])`. Without them, `[a` is a word. See [Lists](/products/proxy-terminal/lists) for filtering and sorting.

</webui-page-segment>

## Maps

<webui-page-segment elevation="10">

A map holds values by name:

```proxsh
let server = {name: "web", port: 8080}
$server.port
let server.port = 9000
let server["max users"] = 50
$server
for entry in (entries $server) { "$($entry.Key) is $($entry.Value)" }
```

```text:Output
8080
{name: "web", port: 9000, max users: 50}
name is web
port is 9000
max users is 50
```

Lists and maps are copied when you give them to another variable, so changing one never changes the other:

```proxsh
let a = [1, 2]
let b = $a
let b += 3
"a has $(len $a), b has $(len $b)"
```

```text:Output
a has 2, b has 3
```

</webui-page-segment>

## Use a command's output

<webui-page-segment elevation="10">

Round brackets run a command and give its output as a value: one line as itself, several as a list, none as `null`.

```proxsh
let files = (ls --files)
len $files
let first = ($files | first)
$first.name
```

```text:Output
3
Cargo.toml
```

</webui-page-segment>

## Pipes and redirection

<webui-page-segment elevation="10">

`|` hands one command's output to the next. Built-in commands pass values, and programs get text.

```proxsh
["b", "a"] | sort | each { upper $it }
echo "one" > list.txt
echo "two" >> list.txt
cat list.txt
rm missing.txt 2> errors.txt
cat errors.txt
rm missing.txt 2> /dev/null
```

```text:Output
A
B
one
two
rm: missing.txt: no such file or folder
```

| Written as | What it does |
|:---|:---|
| `> file` | Writes the output to a file. |
| `>> file` | Adds the output to a file. |
| `< file` | Reads the input from a file. |
| `2> file` | Writes the errors to a file. |
| `2>&1` | Sends the errors with the output. |
| `2> /dev/null` | Discards the errors, on Windows too. |

</webui-page-segment>

## Success and failure

<webui-page-segment elevation="10">

`&&` runs the next command only when the one before worked, and `||` only when it failed. `$?` is the last command's exit code, with 0 for success.

```proxsh
test -f Cargo.toml && echo "It's a Rust project"
test -f package.json || echo "No package.json"
rm missing.txt 2> /dev/null
echo "The exit code was $?"
let branch = (git rev-parse --abbrev-ref HEAD 2> /dev/null) || "none"
$branch
```

```text:Output
It's a Rust project
No package.json
The exit code was 1
none
```

`$exitcode` is the last program's exit code. Built-in commands run since don't change it.

</webui-page-segment>

## Compare values

<webui-page-segment elevation="10">

| Operator | True when |
|:---|:---|
| `==`, `!=` | The values are the same, or aren't. Capitals matter. |
| `<`, `<=`, `>`, `>=` | One comes before or after the other. |
| `eqi`, `nei`, `lti`, `lei`, `gti`, `gei` | The same comparisons, ignoring capitals. |
| `=~`, `!~` | The text matches a regular expression, or doesn't. |
| `in` | A list has the value, or a map has the key. |
| `ini`, `not-ini` | The same, and its opposite, ignoring capitals. |
| `&&`, or two bars | Both are true, or either is. |
| `!` | The value is false. |

```proxsh
"Ada" == "ada"
"Ada" eqi "ada"
3 in [1, 2, 3]
if "v1.24" =~ "v(?<major>\d+)\.(?<minor>\d+)" {
    "major $($matches.major), minor $($matches.minor)"
}
```

```text:Output
false
true
true
major 1, minor 24
```

</webui-page-segment>

## Conditions

<webui-page-segment elevation="10">

An `if` takes a command, which is true when it works, or a value, which is true unless it's `false`, `null`, `0`, empty text, or an empty list:

```proxsh
let size = (stat people.csv | get size)
if $size > 1000 {
    "big"
} else if $size > 10 && $size <= 1000 {
    "medium"
} else {
    "small"
}
if exists docs { "has docs" }
if !(exists tests) { "no tests" }
let kind = (if exists Cargo.toml { "rust" } else { "other" })
$kind
```

```text:Output
medium
has docs
no tests
rust
```

`switch` picks a case by value. With `-i`, it ignores capitals:

```proxsh
let answer = "YES"
switch -i $answer {
    case "yes", "y" { "agreed" }
    case "no", "n" { "refused" }
    default { "unclear" }
}
```

```text:Output
agreed
```

</webui-page-segment>

## Loops

<webui-page-segment elevation="10">

```proxsh
for n in 1..3 { $n * $n }
for file in (ls docs) { $file.name }
let turn = 0
while $turn < 4 {
    let turn += 1
    if $turn == 2 { continue }
    "turn $turn"
}
loop {
    let turn += 1
    if $turn == 10 { break }
}
"stopped at $turn"
```

```text:Output
1
4
9
api.md
guide.md
turn 1
turn 3
turn 4
stopped at 10
```

</webui-page-segment>

## Functions

<webui-page-segment elevation="10">

A function is a command of your own. Its parameters can have defaults, a name starting with `--` is a switch that is on or off, and `...rest` takes every argument left over. Any parameter can also be given by name, as in `--who Lin`:

```proxsh
fn greet(who = "world", --loud, ...rest) {
    let text = "Hello, $who"
    if $loud { upper $text } else { $text }
    if $rest { "and $($rest | join ", ")" }
}
greet
greet Ada --loud
greet --who Lin
greet Ada Lin Sam
```

```text:Output
Hello, world
HELLO, ADA
Hello, Lin
Hello, Ada
and Lin, Sam
```

Give a parameter a short name with `|`. A switch is off unless you start it with `= true`, and `--name:false` turns it off again. A dash in a name becomes an underscore in its variable:

```proxsh
fn deploy(site, to-stage|t = "test", --force|f, --notify = true) {
    "$site to $to_stage, force $force, notify $notify"
}
deploy docs
deploy docs -t live -f --notify:false
```

```text:Output
docs to test, force false, notify true
docs to live, force true, notify false
```

Arguments fill the parameters in the order you list them. To choose which ones can be filled that way, list their names after a `;`. The others are then given only by name, and an argument no parameter takes is an error:

```proxsh
fn backup(name, folder = "backups", copies; copies, name) {
    "$copies of $name in $folder"
}
backup 3 notes.txt
backup 3 notes.txt --folder old
backup 3 notes.txt old
```

```text:Output
3 of notes.txt in backups
3 of notes.txt in old
Error: backup: no parameter takes 'old' (/home/ada/example.proxsh, line 6)
```

A function's output is everything its lines output. `return` ends it, with a value if you give one. Use round brackets to work with the result:

```proxsh
fn area(width, height) {
    return (int $width) * (int $height)
}
"The area is $(area 3 4)"
(area 3 4) + 1
```

```text:Output
The area is 12
13
```

</webui-page-segment>

## Handle errors

<webui-page-segment elevation="10">

A built-in command that fails says why, sets `$?` to 1, and the script carries on. `throw` stops the script, unless a `try` around it catches the error:

```proxsh
try {
    throw "the disk is full"
} catch err {
    "Caught: $err"
} finally {
    "Cleaning up"
}
"The script goes on"
```

```text:Output
Caught: the disk is full
Cleaning up
The script goes on
```

To have a failing built-in command caught too, run it in `with-stop`:

```proxsh
try {
    with-stop { rm missing.txt }
} catch err {
    "Caught: $err"
}
```

```text:Output
Caught: rm: missing.txt: no such file or folder
```

For a whole script, choose what stops it at the top:

| Line | What stops the script |
|:---|:---|
| (none) | Only `throw`, and errors in an expression such as dividing by zero. |
| `set stop-on-error` | A built-in command that fails. |
| `set -e` | Any command that fails, programs included. |

`set +stop-on-error` and `set +e` turn them off again. A command whose errors go to `/dev/null` never stops the script.

```proxsh:build.proxsh
set -e
echo "building"
git no-such-command 2> errors.txt
echo "never reached"
```

```bash
proxsh build.proxsh
echo "The exit code was $?"
```

```text:Output
building
Error: a command failed with exit code 1 (/home/ada/app/build.proxsh, line 3)
The exit code was 1
```

</webui-page-segment>

## Blocks

<webui-page-segment elevation="10">

Code in `{ }` is a value you can keep and run later. `where` and `each` run theirs once for each item, as `$it`:

```proxsh
let work = { echo "working" }
run $work
1..6 | where { $it % 2 == 0 } | each { "even: $it" }
```

```text:Output
working
even: 2
even: 4
even: 6
```

</webui-page-segment>
