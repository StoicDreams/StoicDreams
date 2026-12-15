<webui-data data-page-title="Proxy Terminal: Web and System" data-page-subtitle="Requests, ports, and your computer" data-page-description="Use Proxy Terminal for web requests, ports, network addresses, the clipboard, typed input, output colors, transcripts, and Windows."></webui-data>
<webui-data data-page-next-page='{"name":"Proxy Terminal: Recipes","href":"/products/proxy-terminal/recipes"}'></webui-data>

<webui-content src="/d/content/proxy-terminal/sample-folder.md"></webui-content>

## Make web requests

<webui-page-segment elevation="10">

`fetch` gives the response's text. With `--json`, it gives the JSON as values:

```proxsh
let products = (fetch --json https://www.stoicdreams.com/cards/products.json)
$products | each { "$($it.name): $($it.body)" }
```

Send data and headers, with one `-H` for each header:

```proxsh
let body = ({title: "Broken link", labels: ["bug"]} | to-json --compress)
fetch -X POST -H "Content-Type: application/json" -H "Authorization: Bearer $($env.API_TOKEN)" -d $body https://api.example.com/issues
```

Save a file:

```proxsh
fetch -o logo.svg https://www.stoicdreams.com/Logo.svg
```

| Option | What it does |
|:---|:---|
| `--json` | Reads the response as JSON. |
| `--full` | Gives the status code and headers too, as `StatusCode`, `Headers`, and `Content`. |
| `-o file` | Saves the response. |
| `--skip-http-error-check` | Doesn't fail on an error status such as 404. |

</webui-page-segment>

## Handle a failed request

<webui-page-segment elevation="10">

An error status makes `fetch` fail. In `with-stop`, a `catch` takes it, and `$errorstatus` is the status:

```proxsh
try {
    with-stop { fetch https://www.stoicdreams.com/no-such-file.txt }
} catch err {
    if $errorstatus == 404 { "It isn't there" } else { "Failed: $err" }
}
```

</webui-page-segment>

## Ports and addresses

<webui-page-segment elevation="10">

```proxsh
let port = (free-port)
$port > 1024
ip-addresses | where { $it.Loopback && $it.AddressFamily == "InterNetwork" } | get Address
```

```text:Output
true
127.0.0.1
```

See what's listening on a port, and stop it:

```proxsh
for listener in (ports --port 8080) {
    kill $listener.OwningProcess
}
```

`ping-host example.com` pings a host, and `ping-host --tcp-port 443 example.com` tries a port on it.

</webui-page-segment>

## Ask for input

<webui-page-segment elevation="10">

```proxsh
let name = (read-line "Your name")
let password = (read-line --secret "Password")
```

`--secret` hides what's typed.

</webui-page-segment>

## Write to the screen

<webui-page-segment elevation="10">

`echo` outputs a value, which a pipe or a variable can take. `print` only writes to the screen, and `eprint` to the errors:

```proxsh
fn build() {
    print "Building..."
    echo "app.zip"
}
let file = (build)
"Made $file"
```

```text:Output
Building...
Made app.zip
```

Colors are `print -c green "Done"`, with `-b` for the background. `print -n` leaves off the line end.

</webui-page-segment>

## Clipboard

<webui-page-segment elevation="10">

```proxsh
cat Cargo.toml | clip
let copied = (clip --get)
```

</webui-page-segment>

## Keep a transcript

<webui-page-segment elevation="10">

`transcript` writes what the script shows to a file as well:

```proxsh
transcript start session.log > /dev/null
print "Checking the project"
transcript stop > /dev/null
print "The file says: $(cat --tail 1 session.log)"
```

```text:Output
Checking the project
The file says: Checking the project
```

</webui-page-segment>

## About the computer

<webui-page-segment elevation="10">

```proxsh
echo "This is $os on $arch"
if $os == "windows" { "Run setup.exe" } else { "Run setup.sh" }
if (cpu-count) >= 4 { "Build with $(cpu-count) jobs" }
```

`host-name`, `uptime`, `timezone`, and `is-admin` say what their names do.

</webui-page-segment>

## Only on one kind of computer

<webui-page-segment elevation="10">

On Windows, read and change the registry, and read event logs:

```proxsh
registry get "HKCU:\Control Panel\Desktop" Wallpaper
win-events --log System --max 5 | each { $it.Message }
```

On Linux and macOS, set a file's permissions by number or by name:

```proxsh
file-mode build.sh 755
file-mode build.sh "UserRead, UserWrite, UserExecute"
```

</webui-page-segment>
