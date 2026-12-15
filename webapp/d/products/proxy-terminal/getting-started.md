<webui-data data-page-title="Proxy Terminal: Getting Started" data-page-subtitle="Install it and run your first script" data-page-description="Install Proxy Terminal with Cargo on Windows, macOS, or Linux, try a command, write your first .proxsh script, and run it."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: The Prompt","href":"/products/proxy-terminal/prompt"}'></webui-data>

## Install Proxy Terminal

<webui-page-segment elevation="10">

Proxy Terminal is published on [crates.io](https://crates.io/crates/proxsh) as `proxsh`. You need [Rust](https://www.rust-lang.org/tools/install), which gives you `cargo`, on Windows, macOS, or Linux. Then:

```bash
cargo install proxsh
```

Check that it works:

```bash
proxsh --version
```

To update it later, run `cargo install proxsh` again.

The commands for files, text, JSON, and processes are all built in, so there are no other tools to install. Two commands use `curl`, which Windows, macOS, and most Linux systems already have: `fetch` for web requests and `mail` for email.

</webui-page-segment>

## Try one command

<webui-page-segment elevation="10">

`proxsh -c` runs one line. This lists the files in a folder, largest first:

```bash
proxsh -c 'ls --files | sort --by size -r | each { "$($it.name): $($it.size) bytes" }'
```

```text:Output
config.json: 62 bytes
people.csv: 49 bytes
Cargo.toml: 23 bytes
```

`ls` hands over files, not lines of text, so `sort` can read each one's `size` and nothing has to be cut out of columns.

</webui-page-segment>

## Write a script

<webui-page-segment elevation="10">

Save this as `hello.proxsh`:

```proxsh:hello.proxsh
params(name = "world", --loud)

let greeting = "Hello, $name!"
if $loud {
    upper $greeting
} else {
    $greeting
}
```

Run it, with or without its arguments:

```bash
proxsh hello.proxsh
proxsh hello.proxsh Ada --loud
```

```text:Output
Hello, world!
HELLO, ADA!
```

The `params` line names the script's arguments and their defaults. A line that is only a value, such as `$greeting`, is output.

</webui-page-segment>

## Open the prompt

<webui-page-segment elevation="10">

Run `proxsh` by itself for an interactive prompt, with history and Tab completion:

```text
~/app > ls --dirs
docs
logs
src
~/app > exit
```

See [The Prompt](/products/proxy-terminal/prompt) for its keys and history.

</webui-page-segment>

## Ways to run proxsh

<webui-page-segment elevation="10">

| Command | What it does |
|:---|:---|
| `proxsh` | Opens the prompt. When input is piped in, runs that input as a script. |
| `proxsh build.proxsh a b` | Runs a script with its arguments. |
| `proxsh -c 'echo $1' hi` | Runs one line, with any arguments after it. |
| `proxsh build.ps1 -Fast` | Runs a PowerShell script, translated as it starts. |
| `proxsh translate build.ps1` | Writes the PowerShell script in Proxy Terminal's language, without running it. |
| `proxsh -NoProfile -File build.ps1` | Takes PowerShell's own arguments, for tools that call `pwsh`. |
| `proxsh -Command 'Get-Date'` | Runs a line of PowerShell. |
| `proxsh --help` | Shows these. |

Colors are only used in a terminal, never in a file or another program's input. Set the `NO_COLOR` environment variable to leave them out of the terminal too.

</webui-page-segment>

## Where to go next

<webui-page-segment elevation="10">

- [Language](/products/proxy-terminal/language): variables, conditions, loops, and functions.
- [Recipes](/products/proxy-terminal/recipes): whole scripts to copy and change.
- [PowerShell Scripts](/products/proxy-terminal/powershell): run the `.ps1` files you already have.
- [Command Reference](/products/proxy-terminal/commands): every built-in command.

</webui-page-segment>
