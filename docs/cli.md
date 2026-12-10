# CLI Guide

ts-logs's CLI provides powerful tools for log management, monitoring, and analysis. This guide covers all available commands and their usage.

## Quick Reference

```bash
ts-logs <command> [options]

Commands:
  watch    Monitor logs in real-time
  log      Send one-off log messages
  export   Save logs to a file
  tail     Show and follow log output
  search   Search through logs
  clear    Clear log history
  config   Manage configuration
```

## Watch Command

Monitor logs in real-time with powerful filtering:

```bash
ts-logs watch [options]

Options:
  --level <level>     Filter by log level (debug|info|warning|error)
  --name <pattern>    Filter by logger name (e.g., "api:*")
  --json             Output in JSON format
  --timestamp        Include timestamps
  --color           Enable colored output
  --verbose         Show detailed information

Examples:
# Watch all error logs
ts-logs watch --level error

# Watch specific domain with JSON output
ts-logs watch --name "api:auth" --json

# Watch multiple patterns
ts-logs watch --name "api:*,db:*" --level warning

# Watch with timestamp and colors
ts-logs watch --timestamp --color
```

## Log Command

Send log messages directly from the CLI:

```bash
ts-logs log <message> [options]

Options:
  --level <level>    Log level (default: info)
  --name <name>      Logger name
  --json            Use JSON format
  --meta <json>     Add metadata as JSON

Examples:
# Simple log message
ts-logs log "Deployment started"

# Error with metadata
ts-logs log "Deploy failed" --level error --meta '{"env":"prod","version":"1.2.3"}'

# Domain-specific logging
ts-logs log "Cache cleared" --name "system:cache" --level info
```

## Export Command

Export logs with flexible filtering and formatting:

```bash
ts-logs export [options]

Options:
  --format <format>   Output format (json|text|csv)
  --output <file>     Output file path
  --level <level>     Filter by log level
  --name <pattern>    Filter by logger name
  --start <date>      Start date (ISO format)
  --end <date>        End date (ISO format)
  --compress         Compress output file

Examples:
# Export all errors to JSON
ts-logs export --level error --format json --output errors.json

# Export specific date range
ts-logs export --start 2024-01-01 --end 2024-01-31 --output january-logs.json

# Export with compression
ts-logs export --output logs.json.gz --compress

# Export specific domains
ts-logs export --name "api:*" --format csv --output api-logs.csv
```

## Tail Command

View and follow log output:

```bash
ts-logs tail [options]

Options:
  --lines <n>        Number of lines (default: 10)
  --follow          Follow log output
  --level <level>    Filter by log level
  --name <pattern>   Filter by logger name
  --color          Enable colored output

Examples:
# Show last 50 lines and follow
ts-logs tail --lines 50 --follow

# Follow error logs with color
ts-logs tail --level error --follow --color

# Follow specific domain
ts-logs tail --name "api:auth" --follow
```

## Search Command

Search through logs with powerful filtering:

```bash
ts-logs search <pattern> [options]

Options:
  --level <level>      Filter by log level
  --name <pattern>     Filter by logger name
  --start <date>       Start date
  --end <date>         End date
  --case-sensitive    Enable case-sensitive search
  --context <n>       Show n lines of context

Examples:
# Search for errors
ts-logs search "connection failed" --level error

# Search with date range
ts-logs search "deploy" --start 2024-01-01 --end 2024-01-31

# Search with context
ts-logs search "exception" --context 5

# Complex search
ts-logs search "timeout" --name "api:*" --level error --case-sensitive
```

## Clear Command

Manage log history:

```bash
ts-logs clear [options]

Options:
  --level <level>    Clear specific log level
  --name <pattern>   Clear specific logger
  --before <date>    Clear logs before date
  --dry-run         Show what would be deleted
  --force           Skip confirmation

Examples:
# Clear old logs
ts-logs clear --before 2024-01-01

# Clear specific logger
ts-logs clear --name "temp:*"

# Clear with dry run
ts-logs clear --before 2024-01-01 --dry-run
```

## Config Command

Manage ts-logs configuration:

```bash
ts-logs config <action> [options]

Actions:
  get     Get config value
  set     Set config value
  list    List all config
  reset   Reset to defaults

Options:
  --key <key>       Configuration key
  --value <value>   Configuration value
  --format <fmt>    Output format (json|yaml)

Examples:
# View all settings
ts-logs config list

# Get specific setting
ts-logs config get maxLogSize

# Update setting
ts-logs config set --key level --value debug

# Reset configuration
ts-logs config reset
```

## Global Options

These options work with all commands:

```bash
ts-logs [command] [options]

Global Options:
  --config <file>    Use specific config file
  --quiet           Suppress output
  --debug           Enable debug output
  --no-color        Disable colored output
  --help            Show help
  --version         Show version
```

## Environment Variables

The CLI respects these environment variables:

```bash
TS_LOGS_LEVEL=debug        # Default log level
TS_LOGS_LOG_DIR=/logs      # Log directory
TS_LOGS_COLORS=false       # Disable colors
TS_LOGS_FORMAT=json        # Output format
TS_LOGS_TIMESTAMP=true     # Include timestamps
```

## Tips & Tricks

1. **Command Composition**

   ```bash
# Pipe search results to export
   ts-logs search "error" | ts-logs export --output errors.json

# Watch filtered logs
   ts-logs watch --level error --name "api:*" | grep "timeout"
   ```

2. **Automated Monitoring**

   ```bash
# Watch and notify on errors
   ts-logs watch --level error --json | jq -r '.message' | xargs -I {} notify-send "Error: {}"
   ```

3. **Log Rotation Management**

   ```bash
# Clear old logs daily
   0 0 * * * ts-logs clear --before "$(date -d '7 days ago' -I)" --force
   ```

## Next Steps

- Check out the [Configuration Guide](./config) for setup options
- See the [Library Guide](./library) for programmatic usage
- Visit our [GitHub](https://github.com/stacksjs/ts-logs) for more examples
