<webui-data data-page-title="Proxy Terminal: Rust Library" data-page-subtitle="Build the shell into your program" data-page-description="Use the proxsh crate in a Rust program: run scripts, capture their output, and translate PowerShell, with complete examples."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Command Reference","href":"/products/proxy-terminal/commands"}'></webui-data>

## Add the crate

<webui-page-segment elevation="10">

The shell is a Rust library too, for programs that run scripts of their own:

```bash
cargo add proxsh
```

</webui-page-segment>

## Run a script

<webui-page-segment elevation="10">

`run_source` runs a script's text and gives its exit code. Output goes where your program's does:

```rust
use proxsh::{Config, Shell};

fn main() {
    let mut shell = Shell::new(Config::this_process());
    shell.set_args(vec!["Ada".into()]);
    let code = shell.run_source("echo \"Hello, $1\"");
    std::process::exit(code);
}
```

</webui-page-segment>

## Capture the output

<webui-page-segment elevation="10">

Give the shell a writer in place of the terminal:

```rust
use proxsh::system::{Captured, SharedWriter};
use proxsh::{Config, Shell, Term};

fn main() {
    let output = Captured::default();
    let mut config = Config::this_process();
    config.stdout = Term::Writer(SharedWriter::new(output.clone()));

    let mut shell = Shell::new(config);
    let code = shell.run_source("1..3 | each { $it * 2 } | join \",\"");

    assert_eq!((code, output.text().as_str()), (0, "2,4,6\n"));
}
```

`Config` also holds the folder the script starts in (`cwd`), its environment (`env`), and whether errors are in color (`color`).

</webui-page-segment>

## Translate PowerShell

<webui-page-segment elevation="10">

`translate::powershell` gives the translation, or what it can't translate and on which line:

```rust
fn main() {
    match proxsh::translate::powershell("Get-ChildItem -Directory | Select-Object -First 3") {
        Ok(translated) => println!("{}", translated.text),
        Err(refused) => eprintln!("can't translate: {refused}"),
    }
}
```

This prints `ls --dirs | first 3`. Use `translated.script()` for a script to save, marked to run by PowerShell's rules.

</webui-page-segment>

## Leave out Pester

<webui-page-segment elevation="10">

The Pester runner is a feature, on by default. To build without it:

```toml
[dependencies]
proxsh = { version = "0.1", default-features = false }
```

The crate is licensed under MIT or Apache-2.0, as you choose.

</webui-page-segment>
