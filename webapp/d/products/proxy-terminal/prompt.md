<webui-data data-page-title="Proxy Terminal: The Prompt" data-page-subtitle="Type, complete, and repeat commands" data-page-description="Use the Proxy Terminal prompt: editing keys, Tab completion, history kept between sessions, and blocks typed over several lines."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Language","href":"/products/proxy-terminal/language"}'></webui-data>

## What the prompt shows

<webui-page-segment elevation="10">

```text
~/app > rm old.txt
rm: old.txt: no such file or folder
~/app >
```

The prompt is your folder, with your home folder as `~`. A long path shows only its last two folders. The `>` is green after a command that worked and red after one that failed.

</webui-page-segment>

## Keys

<webui-page-segment elevation="10">

| Key | What it does |
|:---|:---|
| Tab | Completes the command or path. When several match, lists them. |
| Up, Down | The commands before and after. Ctrl+P and Ctrl+N do the same. |
| Left, Right | Move one character. With Ctrl, one word. |
| Home, End | Start and end of the line. Ctrl+A and Ctrl+E do the same. |
| Ctrl+W | Deletes the word before the cursor. |
| Ctrl+U, Ctrl+K | Deletes to the start, or to the end, of the line. |
| Ctrl+L | Clears the screen. |
| Ctrl+C | Drops the line you're typing, or stops the command that's running. |
| Ctrl+D | Leaves, when the line is empty. |

</webui-page-segment>

## Tab completion

<webui-page-segment elevation="10">

The first word completes to a built-in command, a function you defined, a program on your PATH, or a path. Every other word completes to a path.

```text
~/app > cat src/m<Tab>
~/app > cat src/main.rs
```

</webui-page-segment>

## Type over several lines

<webui-page-segment elevation="10">

Leave a `{`, a quote, or a `|` open and the prompt asks for the rest with `...`:

```text
~/app > for file in (ls --files) {
...     echo $file.name
... }
Cargo.toml
config.json
people.csv
```

Variables and functions you set stay until you leave.

</webui-page-segment>

## History

<webui-page-segment elevation="10">

The Up key and `history` show what you ran before, in this session and earlier ones:

```text
~/app > history
    1  ls
    2  cat Cargo.toml
    3  history
```

A line that names a password, token, API key, or secret isn't saved to the history file, so `export API_TOKEN=...` is gone when you leave. On Linux and macOS, only you can read the file.

| Computer | History file |
|:---|:---|
| Linux | `~/.local/share/proxsh/history` |
| macOS | `~/Library/Application Support/proxsh/history` |
| Windows | `%APPDATA%\proxsh\history` |

</webui-page-segment>

## Get help

<webui-page-segment elevation="10">

`help` lists every built-in command, and `--help` after most commands says how to use one:

```proxsh
cat --help
```

```text:Output
cat [--lines] [--bytes] [--head n] [--tail n] [files]
  A file's text, or its lines (or bytes)
```

</webui-page-segment>
