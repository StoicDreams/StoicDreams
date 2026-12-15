<webui-data data-page-title="Proxy Terminal: Lists" data-page-subtitle="Filter, sort, group, and total" data-page-description="Work with lists in Proxy Terminal: filter, change, sort, group, total, compare, and pick fields, with the output of each example."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Programs and Jobs","href":"/products/proxy-terminal/programs"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## Filter and change

<webui-page-segment elevation="10">

`where` keeps the items its block is true for, and `each` outputs something for every item. The item is `$it`:

```proxsh
1..10 | where { $it % 3 == 0 }
["web", "api"] | each { "$it.example.com" }
```

```text:Output
3
6
9
web.example.com
api.example.com
```

`each` can also run a block before and after:

```proxsh
["a", "b"] | each --begin { "start" } --end { "done" } { "item $it" }
```

```text:Output
start
item a
item b
done
```

</webui-page-segment>

## Sort

<webui-page-segment elevation="10">

```proxsh
["pear", "Apple", "fig"] | sort
[3, 10, 2] | sort -r
ls -R --files | sort --by size -r | first 2 | each { "$($it.name): $($it.size)" }
["b", "a", "b"] | sort -u
```

```text:Output
Apple
fig
pear
10
3
2
config.json: 62
logs/app.log: 54
a
b
```

`--by` takes a field, or a block for anything else, such as `sort --by { len $it }`.

</webui-page-segment>

## Take some items

<webui-page-segment elevation="10">

```proxsh
1..10 | first 2
1..10 | last
1..10 | skip 8
["a", "b", "a"] | unique
["a", "b", "c"] | reverse | join ""
```

```text:Output
1
2
10
9
10
a
b
cba
```

</webui-page-segment>

## Count and total

<webui-page-segment elevation="10">

```proxsh
[4, 8, 15] | count
[4, 8, 15] | sum
[4, 8, 15] | min
[4, 8, 15] | max
(ls -R --files | measure --by size).average
```

```text:Output
3
27
4
15
31.125
```

`measure` gives the count, sum, average, minimum, and maximum together, as a map.

</webui-page-segment>

## Pick fields

<webui-page-segment elevation="10">

`get` gives one field of each item, and `pick` gives a map of several:

```proxsh
let people = [{name: "Ada", team: "core", hours: 12}, {name: "Lin", team: "web", hours: 7}]
$people | get name
$people | pick name hours
```

```text:Output
Ada
Lin
{name: "Ada", hours: 12}
{name: "Lin", hours: 7}
```

</webui-page-segment>

## Group

<webui-page-segment elevation="10">

```proxsh
from-csv --path people.csv | group --by team | each { "$($it.Name): $($it.Group | get name | join ", ")" }
ls -R --files | group --by ext | sort --by Count -r | first 2 | each { "$($it.Count) $($it.Name) files" }
```

```text:Output
core: Ada, Sam
web: Lin
2 .md files
2 .rs files
```

</webui-page-segment>

## Compare two lists

<webui-page-segment elevation="10">

`=>` marks an item only in the second list, and `<=` one only in the first:

```proxsh
let before = ["a", "b", "c"]
let after = ["b", "c", "d"]
compare $before $after | each { "$($it.SideIndicator) $($it.InputObject)" }
```

```text:Output
=> d
<= a
```

</webui-page-segment>

## Use a list as a queue

<webui-page-segment elevation="10">

These change the list in the variable you name, without a `$`:

```proxsh
let queue = ["first", "second", "third"]
var-shift queue
var-pop queue
$queue
var-add-unique queue "second"
var-remove queue "second"
len $queue
```

```text:Output
first
third
second
false
true
0
```

`var-shift` takes from the front and `var-pop` from the end. `var-add-unique` and `var-remove` say whether they changed anything.

</webui-page-segment>

## Count things with a map

<webui-page-segment elevation="10">

```proxsh
let counts = {}
for line in (cat --lines logs/app.log) {
    let level = (split " " $line | first | upper)
    let counts[$level] += 1
}
$counts
```

```text:Output
{INFO: 2, ERROR: 2}
```

</webui-page-segment>
