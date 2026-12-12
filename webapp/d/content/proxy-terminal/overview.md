Proxy Terminal is a desktop terminal app from Stoic Dreams, built in Rust for Windows, Mac, and Linux.

It grew out of the terminals in [Task Proxy](https://www.taskproxy.com), and runs on its own: you don't need Task Proxy to use it. Each terminal is a real pseudo-terminal, so your tools keep their colors, progress bars, and prompts, and the screen is drawn natively rather than in a web page.

Install it from [crates.io](https://crates.io/crates/proxsh) with `cargo install proxsh`, which gives you the `proxsh` command for running `.proxsh` files. It runs PowerShell scripts too, by translating them, with [differences from PowerShell](https://www.stoicdreams.com/products/proxy-terminal/powershell) you should know about first. Its code is on [GitHub](https://github.com/StoicDreams/Terminal).
