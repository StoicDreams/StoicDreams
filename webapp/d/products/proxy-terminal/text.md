<webui-data data-page-title="Proxy Terminal: Text and Data" data-page-subtitle="Text, JSON, CSV, dates, and encodings" data-page-description="Work with text and data in Proxy Terminal: split and replace text, regular expressions, JSON, CSV, XML, dates, numbers, and hashes."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Lists","href":"/products/proxy-terminal/lists"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## Change text

<webui-page-segment elevation="10">

Give these commands text as an argument, or pipe it in:

```proxsh
upper "hello"
"  padded  " | trim
"2026-12-15" | replace "-" "/"
"a,b,c" | split "," | join " + "
"terminal" | substr 0 4
len "terminal"
title-case "getting started"
```

```text:Output
HELLO
padded
2026/12/15
a + b + c
term
8
Getting Started
```

</webui-page-segment>

## Test text

<webui-page-segment elevation="10">

Each outputs `true` or `false`, and works as a condition:

```proxsh
"terminal" | contains "min"
"terminal" | starts-with "term"
"terminal" | ends-with "x"
like "app-*" "app-web"
if ("README.md" | ends-with ".md") { "markdown" }
index-of "m" "terminal"
```

```text:Output
true
true
false
true
markdown
3
```

</webui-page-segment>

## Regular expressions

<webui-page-segment elevation="10">

Patterns use .NET's syntax, with named groups, lookbehind, and backreferences:

```proxsh
if "Release v1.24" =~ "v(?<major>\d+)\.(?<minor>\d+)" { $matches.major; $matches.minor }
"2026-12-15" | replace -r "(\d+)-(\d+)-(\d+)" '$3/$2/$1'
"one  two   three" | split -r "\s+" | join ","
regex-match -a "\d+" "3 cats, 12 dogs" | get Value
```

```text:Output
1
24
15/12/2026
one,two,three
3
12
```

Use single quotes for a replacement with `$1`, so it isn't read as a variable. `regex-escape` makes any text safe to use in a pattern.

</webui-page-segment>

## Format values

<webui-page-segment elevation="10">

`format` fills in a template, with .NET's number and date formats:

```proxsh
format "{0}: {1:N2}" "Total" 1234.5
format "{0,-10}|{1,6}" "left" "right"
format "{0:P0} done" 0.42
```

```text:Output
Total: 1,234.50
left      | right
42% done
```

</webui-page-segment>

## JSON

<webui-page-segment elevation="10">

```proxsh
let config = (cat config.json | from-json)
$config.name
$config.tags
let config.port = 9090
let config.tags += "cli"
$config | to-json | save config.json
cat config.json
```

```text:Output
app
web
api
{
  "name": "app",
  "port": 9090,
  "tags": [
    "web",
    "api",
    "cli"
  ]
}
```

`to-json --compress` writes it on one line, and `test-json` says whether text is JSON:

```proxsh
{name: "app", ready: true} | to-json --compress
test-json '{"a": 1}'
```

```text:Output
{"name":"app","ready":true}
true
```

</webui-page-segment>

## CSV

<webui-page-segment elevation="10">

Each row is a map, with the column names as its keys:

```proxsh
from-csv --path people.csv | where { $it.team == "core" } | each { "$($it.name) worked $($it.hours) hours" }
from-csv --path people.csv | sum --by hours
```

```text:Output
Ada worked 12 hours
Sam worked 9 hours
28
```

Values read from CSV are text, so convert a number before sorting by it:

```proxsh
from-csv --path people.csv | sort --by { int $it.hours } -r | pick name hours | to-csv
```

```text:Output
"name","hours"
"Ada","12"
"Sam","9"
"Lin","7"
```

`to-csv --path file.csv` writes to a file. `-d ";"` uses another separator.

</webui-page-segment>

## Other formats

<webui-page-segment elevation="10">

```proxsh
from-string-data "host = example.com
port = 443" | get host
"<list><item>one</item><item>two</item></list>" | select-xml --xpath "//item" | each { $it.Node.InnerText }
html-encode "<b>bold</b>"
from-csv --path people.csv | pick name | to-html --fragment
```

```text:Output
example.com
one
two
&lt;b&gt;bold&lt;/b&gt;
<table>
<colgroup><col/></colgroup>
<tr><th>name</th></tr>
<tr><td>Ada</td></tr>
<tr><td>Lin</td></tr>
<tr><td>Sam</td></tr>
</table>
```

</webui-page-segment>

## Dates and times

<webui-page-segment elevation="10">

```proxsh
let due = (date --parse "2026-12-25")
$due | date --format "dddd, d MMMM yyyy"
date-add --days 10 $due | date --format "yyyy-MM-dd"
let wait = $due - (date --parse "2026-12-15")
$wait.TotalDays
(span --minutes 90).TotalHours
```

```text:Output
Friday, 25 December 2026
2027-01-04
10
1.5
```

`date` alone is now, and `date -u` is now in UTC. Formats are .NET's (`yyyy-MM-dd`) or the `%Y-%m-%d` kind.

</webui-page-segment>

## Numbers and versions

<webui-page-segment elevation="10">

```proxsh
(int "42") + 1
round 3.14159 2
math sqrt 16
math max 3 9 2
version "1.10.0" | each { $it > (version "1.9.0") }
```

```text:Output
43
3.14
4
9
true
```

</webui-page-segment>

## Hashes and encodings

<webui-page-segment elevation="10">

```proxsh
hash "hello"
hash --file Cargo.toml | get Hash
hash --key "secret" "hello"
base64 "hello"
base64 -d "aGVsbG8="
url-encode "a b&c"
url-decode "a%20b%26c"
```

```text:Output
2CF24DBA5FB0A30E26E83B2AC5B9E29E1B161E5C1FA7425E73043362938B9824
E7A60600414A689D6C7466240B3E095F4AA2DDF6DCC9400F4BCEA731198EEA92
88AAB3EDE8D3ADF94D26AB90D3BAFD4A2083070C3BCCE9C014EE04A443847C0B
aGVsbG8=
hello
a%20b%26c
a b&c
```

Hashes are SHA-256 unless you choose another with `-a`, such as `-a sha512`. `--key` makes a signed hash (HMAC). `guid` makes a new GUID, and `random --secure` makes random numbers fit for secrets.

</webui-page-segment>
