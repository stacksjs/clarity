# Config

The config module provides functionality for configuring the ts-logs logging system, including default settings and configuration loading.

## Default Configuration

ts-logs comes with sensible default settings that work out of the box. The default configuration is defined in the `defaultConfig` object:

```ts
import { defaultConfig } from '@stacksjs/ts-logs'

// Default config includes:
// - Log level: info
// - Default logger name: ts-logs
// - Timestamps enabled
// - Colors enabled
// - Text format
// - 10MB max log size
// - Daily rotation
// - Logs stored in <project_root>/logs
```

## Configuration Structure

The configuration follows the `TsLogsConfig` interface, which includes:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `level` | `LogLevel` | `'info'` | Default log level for all loggers |
| `defaultName` | `string` | `'ts-logs'` | Default name for new loggers |
| `timestamp` | `boolean` | `true` | Whether to include timestamps in logs |
| `colors` | `boolean` | `true` | Whether to use colors in console output |
| `format` | `'text'` \| `'json'` | `'text'` | Default output format |
| `maxLogSize` | `number` | `10485760` (10MB) | Maximum size of individual log files |
| `logDatePattern` | `string` | `'YYYY-MM-DD'` | Date pattern for log files |
| `logDirectory` | `string` | `'<project_root>/logs'` | Directory where logs are stored |
| `rotation` | `boolean` \| `RotationConfig` | See below | Log rotation settings |
| `verbose` | `boolean` | `false` | Whether to enable verbose output |
| `writeToFile` | `boolean` | `false` | If `true`, logs are written to disk. If `false`, logs are console-only |

### Default Rotation Configuration

The default rotation configuration is:

```ts
const config = {
  frequency: 'daily',
  maxSize: 10 _ 1024 _ 1024, // 10MB
  maxFiles: 5,
  compress: false,
  rotateHour: 0,
  rotateMinute: 0,
  rotateDayOfWeek: 0,
  rotateDayOfMonth: 1,
  encrypt: false,
}
```

## Loading Configuration

ts-logs automatically loads configuration from various sources, with the following priority (highest to lowest):

1. Environment variables (e.g., `TS_LOGS_LOG_DIR`)
2. Configuration file (`ts-logs.config.js`, `ts-logs.config.ts`, etc.)
3. Default configuration

The configuration is loaded using the Bunfig library:

```ts
import { config } from '@stacksjs/ts-logs'

// Access the loaded configuration
console.log(`Log level: ${config.level}`)
console.log(`Log directory: ${config.logDirectory}`)
```

## Project Root Detection

The module includes a utility function to detect the project root:

```ts
function getProjectRoot(filePath?: string, options: { relative?: boolean } = {}): string
```

This function is used internally to resolve the default log directory and can be used to resolve paths relative to the project root.

## Environment Variables

You can use environment variables to override configuration:

| Environment Variable | Description |
|----------------------|-------------|
| `TS_LOGS_LOG_DIR` | Overrides the log directory |
| `TS_LOGS_VERBOSE` | Set to `'true'` to enable verbose mode |

## API Reference

### config

The loaded configuration object:

```ts
import { config } from '@stacksjs/ts-logs'

// Example usage
const logger = new Logger('myapp', {
  level: config.level,
  logDirectory: config.logDirectory,
})
```

### defaultConfig

The default configuration object:

```ts
import { defaultConfig } from '@stacksjs/ts-logs'

// Example: Create a custom config based on defaults
const customConfig = {
  ...defaultConfig,
  level: 'debug',
  format: 'json',
}
```

## Custom Configuration File

You can create a `ts-logs.config.js` or `ts-logs.config.ts` file in your project root to customize the configuration:

```ts
// ts-logs.config.ts
import type { TsLogsConfig } from '@stacksjs/ts-logs'

const config: Partial<TsLogsConfig> = {
  level: 'debug',
  format: 'json',
  logDirectory: './custom-logs',
  rotation: {
    frequency: 'daily',
    maxSize: 5 _ 1024 _ 1024, // 5MB
    maxFiles: 10,
    compress: true,
  },
}

export default config
```
