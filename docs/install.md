# Install

Installing `ts-logs` is easy. Simply pull it in via your package manager of choice, or download the binary directly.

## Package Managers

Choose your package manager of choice:

::: code-group

```sh [npm]
npm install --save-dev ts-logs
# npm i -d ts-logs

# or, install globally via
npm i -g ts-logs
```

```sh [bun]
bun install --dev ts-logs
# bun add --dev ts-logs
# bun i -d ts-logs

# or, install globally via
bun add --global ts-logs
```

```sh [pnpm]
pnpm add --save-dev ts-logs
# pnpm i -d ts-logs

# or, install globally via
pnpm add --global ts-logs
```

```sh [yarn]
yarn add --dev ts-logs
# yarn i -d ts-logs

# or, install globally via
yarn global add ts-logs
```

```sh [brew]
brew install ts-logs # coming soon
```

```sh [pkgx]
pkgx ts-logs # coming soon
```

:::

Read more about how to use it in the Usage section of the documentation.

## Binaries

Choose the binary that matches your platform and architecture:

::: code-group

```sh [macOS (arm64)]
# Download the binary
curl -L https://github.com/stacksjs/ts-logs/releases/latest/download/ts-logs-darwin-arm64 -o ts-logs

# Make it executable
chmod +x ts-logs

# Move it to your PATH
mv ts-logs /usr/local/bin/ts-logs
```

```sh [macOS (x64)]
# Download the binary
curl -L https://github.com/stacksjs/ts-logs/releases/latest/download/ts-logs-darwin-x64 -o ts-logs

# Make it executable
chmod +x ts-logs

# Move it to your PATH
mv ts-logs /usr/local/bin/ts-logs
```

```sh [Linux (arm64)]
# Download the binary
curl -L https://github.com/stacksjs/ts-logs/releases/latest/download/ts-logs-linux-arm64 -o ts-logs

# Make it executable
chmod +x ts-logs

# Move it to your PATH
mv ts-logs /usr/local/bin/ts-logs
```

```sh [Linux (x64)]
# Download the binary
curl -L https://github.com/stacksjs/ts-logs/releases/latest/download/ts-logs-linux-x64 -o ts-logs

# Make it executable
chmod +x ts-logs

# Move it to your PATH
mv ts-logs /usr/local/bin/ts-logs
```

```sh [Windows (x64)]
# Download the binary
curl -L https://github.com/stacksjs/ts-logs/releases/latest/download/ts-logs-windows-x64.exe -o ts-logs.exe

# Move it to your PATH (adjust the path as needed)
move ts-logs.exe C:\Windows\System32\ts-logs.exe
```

::: tip
You can also find the `ts-logs` binaries in GitHub [releases](https://github.com/stacksjs/ts-logs/releases).
:::
