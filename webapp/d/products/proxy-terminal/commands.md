<webui-data data-page-title="Proxy Terminal: Command Reference" data-page-subtitle="Every built-in command" data-page-description="Every built-in Proxy Terminal command by subject, with its options and what it does, for files, text, data, lists, processes, and the web."></webui-data>
<webui-data data-page-next-page='{"name":"Ap Tul","href":"/products/ap-tul"}'></webui-data>

## Read this reference

<webui-page-segment elevation="10">

Words in `[ ]` are optional, and `...` means one or more. Most commands take their last value from a pipe when you leave it out, so `upper "a"` and `"a" | upper` do the same.

`help` lists these commands in the shell, and `--help` after most of them shows how to use it, such as `sort --help`. (`echo` and `run` take everything after them as it is.)

</webui-page-segment>

## Folders and files

<webui-page-segment elevation="10">

With examples in [Files and Folders](/products/proxy-terminal/files).

| Command | What it does |
|:---|:---|
| `cd [folder]` | Changes the folder. Alone, goes home; `cd -` goes back. |
| `pwd` | The current folder. |
| `pushd folder` | Remembers the current folder and changes to another. |
| `popd` | Goes back to the folder `pushd` remembered. |
| `ls [-a] [-l] [-R] [-d] [--depth n] [--dirs] [--files] [--hidden] [--filter pattern] [--name] [paths]` | Lists files and folders. `-d` lists folders themselves, not what they hold, and `--name` gives only names. |
| `stat paths` | A file value for each path. |
| `cat [--lines] [--bytes] [--head n] [--tail n] files` | A file's text, lines, or bytes. |
| `save [-a] [-n] [-p] [--bytes] file [values]` | Writes to a file. `-a` adds, `-n` leaves off the line end, and `-p` makes its folders. |
| `tee [-a] [--var name] [file]` | Writes a copy to a file or variable and passes the values on. |
| `cp [-r] [-f] [-n] from... to` | Copies files, and folders with `-r`. `-n` won't replace. |
| `mv [-f] [-n] from... to` | Moves or renames. `-n` won't replace. |
| `rm [-r] [-f] paths` | Deletes files, and folders with `-r`. `-f` ignores ones not there. |
| `mkdir [-p] folders` | Makes folders. |
| `touch [-p] files` | Makes empty files, or marks ones there as changed now. |
| `truncate paths` | Empties files. |
| `link [--hard] [-f] target path` | Makes a symbolic link, or a hard one. |
| `exists [--file] [--dir] paths` | Whether every path exists, as `true` or `false`. |
| `test -e path` | Succeeds when a path exists. `-f` is for a file and `-d` for a folder. Outputs nothing. |
| `zip [--update] [--force] [--store] archive paths` | Makes a zip archive, or adds to one with `--update`. |
| `unzip [--force] archive [folder]` | Extracts a zip archive. |
| `tempfile [--ext .txt]` | Makes an empty temporary file and gives its path. |
| `tempdir [--new prefix]` | The temporary folder, or a new folder in it. |
| `file-mode path mode` | Sets a file's permissions on Linux and macOS, by number, such as `755`, or by names such as `"UserRead, UserWrite"`. |
| `unblock paths` | Takes off the mark Windows puts on downloaded files. |

</webui-page-segment>

## Paths

<webui-page-segment elevation="10">

| Command | What it does |
|:---|:---|
| `join-path parts...` | Joins parts with the computer's separator. |
| `basename [--stem] [--ext] path` | The last part, without its extension, or only its extension. |
| `dirname path` | The folder a path is in. |
| `realpath paths` | The whole path of something that exists. |
| `full-path [--is-rooted] [--is-qualified] [--root] [--from folder] path` | The whole path, whether it exists or not, or what kind of path it is. |
| `relative-path from to` | The way from one path to another. |
| `special-folder name` | A folder such as `Desktop` or `MyDocuments`. |

</webui-page-segment>

## Text

<webui-page-segment elevation="10">

With examples in [Text and Data](/products/proxy-terminal/text).

| Command | What it does |
|:---|:---|
| `upper [text]` | In capitals. |
| `lower [text]` | In small letters. |
| `title-case [text]` | With a capital on each word. |
| `trim [chars] [text]` | Without spaces, or the characters you name, at either end. |
| `trim-start [chars] [text]` | The same, at the start only. |
| `trim-end [chars] [text]` | The same, at the end only. |
| `split [-r] [--count n] separator [text]` | Splits at a separator, or a regular expression with `-r`. |
| `join [separator]` | Joins the items into one text. |
| `lines` | Splits text into its lines. |
| `replace [-r] [-i] [-t] [--count n] from to [text]` | Replaces text. `-r` takes a regular expression, `-i` ignores capitals, and `-t` takes the replacement exactly as written. |
| `substr start [length] [text]` | Part of the text. |
| `len [value]` | How many characters, or items in a list. |
| `contains [-i] value [in]` | Whether text or a list has the value. |
| `starts-with [-i] start [text]` | Whether text starts with it. |
| `ends-with [-i] end [text]` | Whether text ends with it. |
| `index-of [--last] [--from n] value [text]` | Where it is, counting from 0, or -1. |
| `like [-c] [--not] pattern [text]` | Whether text matches a pattern with `*` and `?`. `-c` minds capitals. |
| `regex-match [-a] [-i] pattern [text]` | The first match, or all with `-a`, each with its `Value`, `Index`, and `Groups`. |
| `match-lines [-a] [-c] [-s] [-v] [-q] [--show] patterns [--path files]` | The lines that match. `-c` minds capitals, `-s` takes plain text, `-v` gives the lines that don't match, and `-q` says only whether any did. |
| `regex-escape [text]` | Text made safe to use in a regular expression. |
| `format template values` | Fills in `{0}`, `{1,8}`, and `{2:N2}`. |
| `chars [text]` | A list of the characters. |
| `char [--code] number` | The character with a number, or a character's number. |

</webui-page-segment>

## Data formats

<webui-page-segment elevation="10">

| Command | What it does |
|:---|:---|
| `from-json [text]` | Reads JSON. |
| `to-json [--compress] [--depth n] [value]` | Writes JSON. |
| `test-json [--path] [text]` | Whether text, or a file, is JSON. |
| `from-csv [-d delimiter] [--header names] [--path file] [text]` | Reads CSV, a map for each row. |
| `to-csv [-d delimiter] [--no-header] [--path file] [-a]` | Writes CSV. |
| `from-string-data [-d delimiter] [texts]` | Reads `name = value` lines as a map. |
| `select-xml --xpath path [--path] [texts or files]` | What an XPath finds in XML. |
| `to-xml [--depth n] [values]` | Writes values as XML. |
| `to-html [--fragment] [--list] [--property names] [--title t]` | Writes an HTML table or list. |
| `html-encode [-d] [text]` | Escapes text for HTML, or reads it back with `-d`. |
| `url-encode [text]` | Escapes text for an address. |
| `url-decode [text]` | Reads escaped text back. |
| `base64 [-d] [value]` | Writes Base64, or reads it with `-d`. |
| `bytes [-d] [--encoding name] [value]` | Text as bytes, or bytes as text with `-d`. |
| `hex [--path] [--count n] [--offset n] [values]` | Shows bytes in hex. |
| `hash [-a algorithm] [--key bytes] [--file] [values]` | A hash, by `sha256`, `sha512`, `sha384`, `sha1`, or `md5`. |

</webui-page-segment>

## Lists and maps

<webui-page-segment elevation="10">

With examples in [Lists](/products/proxy-terminal/lists).

| Command | What it does |
|:---|:---|
| `where {block}` | The items the block is true for. |
| `each [--begin {block}] [--end {block}] {block}` | Runs the block for each item. |
| `sort [--by fields] [-r] [-u] [-i] [--case-sensitive]` | Sorts. `-r` puts the largest first, and `-u` keeps one of each. |
| `unique` | Each value once, in its order. |
| `first [n]` | The first item, or the first few. |
| `last [n]` | The last item, or the last few. |
| `skip n` | All but the first few. |
| `reverse` | Last to first. |
| `count` | How many items. |
| `sum [--by field]` | The total. |
| `min [--by field]` | The smallest. |
| `max [--by field]` | The largest. |
| `measure [--by field] [--sum] [--average] [--maximum] [--minimum]` | All of those at once. |
| `get field` | One field of each item. |
| `pick [--exclude names] fields` | A map of several fields of each item. |
| `group [--by fields]` | Groups, each with its `Name`, `Count`, and `Group`. |
| `compare [--include-equal] reference [difference]` | What differs between two lists. |
| `range [--up] [--down] from to` | The whole numbers from one to another. |
| `list [values]` | One list, even of one item or none. |
| `entries [map]` | A map's entries, each with a `Key` and `Value`. |
| `map-of key value ...` | A map made from keys and values. |
| `members [value]` | The names of a value's fields. |
| `clone [--to-array] [--names names] [value]` | A copy of a list or map. `--names` writes a map's keys as given, matching them in any case. |
| `var-set name [keys...] += value` | Adds to, or with `=` sets, part of a variable. |
| `var-shift name` | Takes the first item out of a list. |
| `var-pop name` | Takes the last item out of a list. |
| `var-add-unique [-i] name value` | Adds a value unless it's there. |
| `var-remove [-a] [-i] name value` | Takes a value out. |
| `update-list [--add list] [--remove list] list` | A list with items added and removed. |

</webui-page-segment>

## Numbers, dates, and versions

<webui-page-segment elevation="10">

| Command | What it does |
|:---|:---|
| `int [value]` | A whole number. |
| `float [value]` | A number. |
| `str [value]` | Text. |
| `bool [value]` | `true` or `false`. |
| `round [value] [digits]` | Rounds a number. |
| `math name numbers` | `floor`, `ceiling`, `abs`, `min`, `max`, `sqrt`, `pow`, `truncate`, `log`, `log10`, `exp`, or `sign`. |
| `bits name a [b]` | `and`, `or`, `xor`, `shl`, `shr`, or `not`. |
| `random [--min n] [--max n] [--count n] [--secure]` | A random number, or random items from the input. |
| `guid [--v7]` | A new GUID. |
| `date [-u] [--format text] [--parse text] [--unix]` | Now, or a date read from text. |
| `date-add [--years n] [--months n] [--days n] [--hours n] [--minutes n] [--seconds n] [date]` | Moves a date. Negative numbers go back. |
| `date-set [--year n] [--month n] [--day n] [--hour n] [--minute n] [date]` | Changes parts of a date. |
| `span [--days n] [--hours n] [--minutes n] [--seconds n] [text]` | A length of time. |
| `stopwatch new --start` | A stopwatch. `stopwatch elapsed` reads it. |
| `timezone [--id ids] [--list]` | The computer's time zone, or others. |
| `version [text]` | A version, compared number by number. |

</webui-page-segment>

## Scripts and the shell

<webui-page-segment elevation="10">

With examples in [Language](/products/proxy-terminal/language) and [Scripts](/products/proxy-terminal/scripts).

| Command | What it does |
|:---|:---|
| `echo values` | Outputs values. |
| `print [-c color] [-b color] [-n] [--warning] values` | Writes to the screen, not the output. |
| `eprint [-c color] values` | Writes to the errors. |
| `run command [args]` | Runs a block, a script, or a command named by a value. |
| `run-own script [args]` | Runs a script on its own, so an error in it doesn't stop this one. |
| `source file [args]` | Runs a script in this one, keeping its functions and variables. |
| `set [-e] [stop-on-error]` | Chooses what stops the script. `+e` and `+stop-on-error` undo it. Alone, lists the variables. |
| `with-stop {block}` | Runs a block that stops at its first failing command. |
| `error message` | Fails with a message. |
| `true` | Succeeds. |
| `false` | Fails. |
| `ignore` | Discards the input. |
| `sleep seconds` | Waits. |
| `clear` | Clears the screen. |
| `history` | What you ran before. |
| `help [command]` | Lists the commands. |
| `transcript start [-a] file` | Writes what the script shows to a file, until `transcript stop`. |
| `read-line [--secret] [prompt]` | Asks for a line of text. |
| `splat value` | A map's entries as `-name value` words. |

</webui-page-segment>

## Programs and processes

<webui-page-segment elevation="10">

With examples in [Programs and Jobs](/products/proxy-terminal/programs).

| Command | What it does |
|:---|:---|
| `env` | The environment, a `NAME=value` line each. |
| `env-var [--set] [--remove] [--target name] name [value]` | One environment variable, or your account's saved ones on Windows. |
| `which [--info] [--program] names` | Where programs are. |
| `start [--wait] [--no-shell] [--capture] [--dir folder] [--out file] [--err file] [--in file] [--passthru] program [args]` | Starts a program, or opens an address or document. |
| `ps [--id n] [--name pattern]` | The running processes. |
| `kill [-signal] [-s signal] ids` | Stops processes at once, or sends them a signal on Linux and macOS, such as `-TERM` or `-9`. `-- -id` is a process group. |
| `wait-pid [--timeout secs] ids` | Waits for processes to end. |
| `proc-exit process` | A started program's exit code. |
| `proc-exited process` | Whether a process has ended. |
| `proc-output [--errors] process` | What a program started with `--capture` wrote. |
| `job start [--name n] [--dir folder] [--using map] script` | Runs a script in the background. `job get`, `wait`, `receive`, `stop`, and `remove` work with them. |

</webui-page-segment>

## Web and network

<webui-page-segment elevation="10">

With examples in [Web and System](/products/proxy-terminal/system).

| Command | What it does |
|:---|:---|
| `fetch [-o file] [-X method] [-H header] [-d body] [--json] [--full] [--skip-http-error-check] [--max-redirects n] url` | Makes a web request. Needs `curl`. |
| `mail --from address --to addresses [--subject s] [--body text] [--attach files] [--server host]` | Sends an email. Needs `curl`. |
| `ports [--port n]` | The TCP ports being listened on. |
| `free-port` | A TCP port nothing is using. |
| `ping-host [--count n] [--timeout secs] [--tcp-port n] hosts` | Pings hosts, or tries a port on them. |
| `ip-addresses` | The computer's addresses. |
| `net-interfaces` | The computer's network interfaces. |

</webui-page-segment>

## The computer

<webui-page-segment elevation="10">

| Command | What it does |
|:---|:---|
| `clip [--get] [-a] [values]` | Copies to the clipboard, or reads it. |
| `host-name` | The computer's name. |
| `cpu-count` | How many processors it has. |
| `uptime [--since]` | How long it has been on. |
| `is-admin` | Whether the script runs as an administrator, or root. |
| `set-date [--adjust span] [date]` | Sets the clock. Needs an administrator. |
| `registry get path [name]` | Reads the Windows registry. `registry set` and `registry remove` change it. |
| `win-events [--log names] [--max n]` | Entries from the Windows event log. |
| `shortcut link` | Saves a Windows shortcut. |

</webui-page-segment>

## For translated PowerShell

<webui-page-segment elevation="10">

A translated script uses these to act as PowerShell does. You can use them in your own scripts too, but you rarely need to.

| Command | What it does |
|:---|:---|
| `format-table [--list] [--property names] [values]` | Lays values out as PowerShell's tables and lists, in a translated script. |
| `out-string [--stream] [--width n] [values]` | Values as the text they're shown as. |
| `object [map]` | A map as a PowerShell object. |
| `ordered [map]` | A map as an ordered dictionary. |
| `is-type value type` | Whether a value is of a PowerShell type. |
| `type-name [--full] value` | The .NET type a value would be. |
| `to-clixml [--path file] [values]` | Writes PowerShell's CLIXML. |
| `from-clixml [--path] [texts]` | Reads PowerShell's CLIXML. |
| `secure new` | Makes a SecureString. `read`, `plain`, and `save` work with them. |
| `credential [--user name] [--message m]` | Asks for a user name and password. |
| `param-check name given value [--set list] [--range limits] [--pattern regex] ...` | Fails when a parameter was given a value it doesn't take. |
| `psdrive [names]` | PowerShell's drives. |
| `verbs [--verb patterns]` | PowerShell's approved verbs. |

Commands starting with `pester-`, `dotnet-`, `ps-`, and `ref-` are for translated scripts only, and change as the translator does.

</webui-page-segment>
