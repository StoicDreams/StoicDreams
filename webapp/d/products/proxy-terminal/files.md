<webui-data data-page-title="Proxy Terminal: Files and Folders" data-page-subtitle="List, read, write, and copy" data-page-description="Work with files in Proxy Terminal: list and filter folders, read and write files, copy, move, delete, search, zip, and build paths."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Text and Data","href":"/products/proxy-terminal/text"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## List files

<webui-page-segment elevation="10">

`ls` outputs files you can filter and sort by their fields:

```proxsh
ls
```

```text:Output
Cargo.toml
config.json
docs
logs
people.csv
src
```

```proxsh
ls -R --files | where { $it.size > 40 } | sort --by size -r | each { "$($it.size) $($it.name)" }
```

```text:Output
62 config.json
54 logs/app.log
49 people.csv
```

| Flag | What it lists |
|:---|:---|
| `-a` | Hidden files too. `--hidden` lists only those. |
| `-l` | Size and time beside each name. |
| `-R` | Every folder below as well. `--depth 2` stops after two. |
| `--files`, `--dirs` | Only files, or only folders. |
| `--filter *.rs` | Only names that match the pattern. |

</webui-page-segment>

## What a file knows

<webui-page-segment elevation="10">

| Field | Example |
|:---|:---|
| `.name` | `main.rs`. With `ls -R`, the path from the folder listed: `src/main.rs`. |
| `.path` | `/home/ada/app/src/main.rs` |
| `.dir` | `/home/ada/app/src` |
| `.stem`, `.ext` | `main`, `.rs` |
| `.size` | The size in bytes. |
| `.modified` | When it last changed, as a date. |
| `.kind` | `file` or `dir`. |
| `.is_file`, `.is_dir` | `true` or `false`. |

`stat` gives one file:

```proxsh
let file = (stat src/main.rs)
"$($file.stem) is a $($file.kind) of $($file.size) bytes"
$file.modified > (date-add --days -1)
```

```text:Output
main is a file of 13 bytes
true
```

</webui-page-segment>

## Match names with patterns

<webui-page-segment elevation="10">

In a word without quotes, `*`, `?`, and `[...]` match files in the folder. To match in folders below as well, use `--filter`:

```proxsh
echo *.json
ls -R --filter *.rs
```

```text:Output
config.json
src/lib.rs
src/main.rs
```

A pattern inside a variable or quotes is only text, so `rm "$name"` can never delete more than the file you named.

</webui-page-segment>

## Read files

<webui-page-segment elevation="10">

```proxsh
cat docs/guide.md
cat --lines logs/app.log | where { $it =~ "^ERROR" }
cat --head 1 people.csv
cat --tail 1 logs/app.log
```

```text:Output
# Guide
Hello
ERROR disk full
name,team,hours
error timeout
```

`cat` gives the whole text as one value, and `cat --lines` gives a list of its lines.

</webui-page-segment>

## Write files

<webui-page-segment elevation="10">

```proxsh
"first" | save notes.txt
"second" | save -a notes.txt
save names.txt (["Ada", "Lin"])
cat notes.txt names.txt
```

```text:Output
first
second
Ada
Lin
```

`-a` adds to the file, `-n` leaves off the last line end, and `-p` makes the folders above it. `tee` writes a copy while passing the values on:

```proxsh
1..3 | tee numbers.txt | sum
cat numbers.txt
```

```text:Output
6
1
2
3
```

</webui-page-segment>

## Copy, move, and delete

<webui-page-segment elevation="10">

```proxsh
cp -r src backup
mv backup old-src
ls old-src | get name
mkdir -p build/output
touch build/output/log.txt
exists build/output/log.txt
rm -r old-src build
exists build
```

```text:Output
lib.rs
main.rs
true
false
```

| Flag | What it does |
|:---|:---|
| `cp -r`, `rm -r` | Includes folders and what's in them. |
| `cp -n`, `mv -n` | Fails instead of replacing a file that's there. |
| `rm -f` | Says nothing about files that aren't there. |
| `mkdir -p` | Is fine with a folder that's already there. |

Deleted files don't go to the recycle bin.

</webui-page-segment>

## Check what exists

<webui-page-segment elevation="10">

```proxsh
exists Cargo.toml src
exists --file src
exists --dir src
if exists --file config.json { "found the settings" }
```

```text:Output
true
false
true
found the settings
```

</webui-page-segment>

## Move between folders

<webui-page-segment elevation="10">

```proxsh
cd src
pwd
cd -
pushd docs
basename (pwd)
popd
basename (pwd)
```

```text:Output
/home/ada/app/src
docs
app
```

`cd` alone goes home and `cd -` goes back. `pushd` remembers the folder you're in, and `popd` returns to it.

</webui-page-segment>

## Build and split paths

<webui-page-segment elevation="10">

These use the right separator on each computer:

```proxsh
join-path src bin tool.rs
basename src/main.rs
basename --stem src/main.rs
basename --ext src/main.rs
dirname src/main.rs
realpath src
relative-path src docs
```

```text:Output
src/bin/tool.rs
main.rs
main
.rs
src
/home/ada/app/src
../docs
```

`realpath` fails for a path that isn't there. `full-path` doesn't check. `special-folder Desktop` gives folders such as the desktop and documents.

</webui-page-segment>

## Search inside files

<webui-page-segment elevation="10">

`match-lines` finds the lines that match, ignoring capitals unless you add `-c`:

```proxsh
match-lines "error" --path logs/app.log | each { "line $($it.LineNumber): $($it.Line)" }
```

```text:Output
line 2: ERROR disk full
line 4: error timeout
```

To search a whole project, go through its files:

```proxsh
for file in (ls -R --files --filter *.rs) {
    for hit in (match-lines "pub fn" --path $file.path) { "$($file.name):$($hit.LineNumber): $($hit.Line)" }
}
```

```text:Output
src/lib.rs:1: pub fn a() {}
src/lib.rs:2: pub fn b() {}
```

</webui-page-segment>

## Zip and unzip

<webui-page-segment elevation="10">

```proxsh
zip release.zip src docs
unzip release.zip restored
ls -R restored --files | each { $it.name }
```

```text:Output
docs/api.md
docs/guide.md
src/lib.rs
src/main.rs
```

`zip --update` adds to an archive, and `--force` replaces one.

</webui-page-segment>

## Temporary files and links

<webui-page-segment elevation="10">

```proxsh
let work = (tempdir --new build)
"draft" | save (join-path $work draft.txt)
ls $work | get name
rm -r $work
exists $work
link src/main.rs main-link.rs | ignore
cat main-link.rs
```

```text:Output
draft.txt
false
fn main() {}
```

`tempfile --ext .json` makes an empty temporary file. `link --hard` makes a hard link rather than a symbolic one. Windows may need Developer Mode or an administrator for symbolic links.

</webui-page-segment>
