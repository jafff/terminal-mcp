# Terminal MCP Server

An MCP (Model Context Protocol) server for the Terminal telematics API (withterminal.com).

## Installation

Using pnpm:
```bash
pnpm install
```

Using npm:
```bash
npm install
```

## Usage

Start the server:
```bash
pnpm start
```

or

```bash
npm start
```

## Build the extension

To pack the extension for Claude desktop, install mcpb and run

```bash
pnpm build-extension
```

## Configuration

Create a `.env` file in the project root with your Terminal API credentials:

```
TERMINAL_API_KEY=your_api_key_here
```

## Development

The project uses TypeScript and ESLint for code quality. Run linting with:

```bash
pnpm lint
```

or

```bash
npm run lint
```
