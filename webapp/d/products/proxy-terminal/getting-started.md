<webui-data data-page-title="Proxy Terminal: Getting Started" data-page-subtitle="Install it with Cargo" data-page-description="Get started with Proxy Terminal: what you need, how to install it from crates.io with Cargo, and how it works beside Task Proxy."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: PowerShell Scripts","href":"/products/proxy-terminal/powershell"}'></webui-data>

## What you need

<webui-page-segment elevation="10">

- A computer running Windows, macOS, or Linux.
- [Rust](https://www.rust-lang.org/tools/install), which gives you `cargo`, the tool that installs Proxy Terminal.
- Nothing else: Proxy Terminal doesn't need Task Proxy or any other app.

</webui-page-segment>

## Install Proxy Terminal

<webui-page-segment elevation="10">

Proxy Terminal is published on [crates.io](https://crates.io/crates/proxsh) as `proxsh`. Install it with Cargo:

```bash
cargo install proxsh
```

This installs the `proxsh` command, which runs `.proxsh` files:

```bash
proxsh your-file.proxsh
```

To update it later, run `cargo install proxsh` again.

`proxsh` can also run PowerShell scripts without PowerShell installed, by translating them:

```bash
proxsh your-script.ps1
```

This isn't a one-to-one match for PowerShell: some PowerShell isn't translated, and some behaves differently. See [PowerShell Scripts](/products/proxy-terminal/powershell) for what changes before you rely on it.

<webui-flex justify="center" gap="var(--padding)" wrap>
<webui-button theme="primary" start-icon="cube" href="https://crates.io/crates/proxsh">Proxy Terminal on crates.io</webui-button>
<webui-button theme="shade" start-icon="github" href="https://github.com/StoicDreams/Terminal">Proxy Terminal on GitHub</webui-button>
</webui-flex>

</webui-page-segment>

## Proxy Terminal and Task Proxy

<webui-page-segment elevation="10">

Task Proxy already has terminals of its own, where it runs your project's scripts. Proxy Terminal takes those terminals and makes them an app of their own, for when you want a terminal without the rest of Task Proxy.

<webui-link href="https://www.taskproxy.com/tutorials/run-scripts" icon="terminal">Run scripts in Task Proxy's terminals</webui-link>

</webui-page-segment>
