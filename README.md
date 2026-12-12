<div align="center">

<img src="https://h.uguu.se/glPqTFCcrFgw.jpeg" alt="T3-baileys banner" width="100%" />

### Modded Baileys — Interactive Messages, AI Rich Responses, Albums & More

[![version](https://img.shields.io/github/v/tag/t3rri-1/Baileys?color=CB3837&logo=github&logoColor=white&style=for-the-badge)](https://github.com/t3rri-1/Baileys/tags)
[![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-339933?logo=node.js&logoColor=white&style=for-the-badge)](https://nodejs.org)
[![ESM](https://img.shields.io/badge/ESM-only-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge)](#)

---

**A modded build of [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys)**
with native support for interactive messages, album messages, unified rich responses, newsletter helpers, status mentions, and additional business/community utilities.

This repository is a **distribution/build repo** for `Baileys`.
It ships compiled runtime files in `lib/` and protobuf artifacts in `WAProto/`, and is published on npm as [`t3-baileys`](https://www.npmjs.com/package/t3-baileys). It can also be installed from the GitHub tag tarball or used as a vendored dependency inside the **T3bot** ecosystem.

</div>

---

## 🆕 Changelog / Updates

**v1.1.17**
- The 1.1.16 builder stack (`message_builder.js`, `extras`, `a2ui`, `metaai`, `bot-signature`, `html-app`) is untouched.
- New: `makeMcpServer()` (MCP server), RoseDB encrypted auth (`useRoseDBAuthState`), multi-session (`createMultiSessionManager`), security guards, Stealth Guard, channel status (`sendNewsletterStatus` and friends), `sendStickerAudio()`, `sendStatusMentions()`, `makeHelper()`, `createSocketCaller()`, `signalConvert`. See [RoseDB, Multi-Session & Security](#-rosedb-multi-session--security).
- Opt-in connection options: `noiseBackend: 'zapo'` (+ `noiseResume`), `historySink`, `idleTtlMs`, optional `@zapo-js/native`. Defaults are unchanged. See [Connection options](#connection-options-opt-in).
- Auth state: atomic writes, one write per batch, SQLite WAL / transactions / `close()`, `getAuthStateStats()` and `pruneAuthState()`.
- Calls: call by number, JID or LID, `audio` as a Buffer, `loop`, `endCall()`, `mute()`, `autoRejectIncoming`, leak fixes after reconnect, richer `call` events.
- WAProto updated to WhatsApp `2.3000.1057193885`. Everything 1.1.16 had is kept (the 103 types that newer builds dropped and the `MediaKeyDomain` / `avatarMetadata` patches are restored). The fallback web version is `2.3000.1056643362`, and the bundled version wins over a stale upstream one.
- `rosedb` and `@zapo-js/native` are optional dependencies and are only loaded when used.
- Published on npm: `npm install t3-baileys` (the GitHub tag tarball still works); see [Installation](#-installation).
- Existing `sendMessage` / `relayMessage` output is unchanged. Only AI stickers (`isAiSticker`) use the new `genai_sticker` media type, and newsletter media uploads send two extra upload parameters.

**v1.1.16**
- `message_builder.js` now includes the baileys-mbuilder additions. New modules in `lib/Modded/`: `extras.js`, `a2ui.js`, `metaai.js`, `bot-signature.js`, `html-app.js` (HTML apps, A2UI / Bloks widgets, Meta AI maps and widgets, signature helpers). Everything is exported from the package root and attached to `AIRich`, `Button`, `ButtonV2`, `Carousel` and `Toolkit`.
- New `AIRich` methods: `addMap`, `addWidget`, `addFooterSection`, `addEmbeddedScreen`, `setBotMetadata`, `setResponseMeta`. New `[text](>url)` deeplinks in `addText` / `addTable`. New `build` / `send` options: `forwardWrapper`, `botJid`, `disclaimerText`, `verification`.
- Install from the GitHub tag tarball (not uploaded to npm); see [Installation](#-installation).
- Existing `sendMessage` / `relayMessage` output is unchanged.

**v1.1.15**
- New `wrapToBotForwardedMessage(richResponseMessage)` (with `botMetadataSignature()` and `botMetadataCertificate()`) in `message_builder.js`: wraps a `richResponseMessage` in `botForwardedMessage` with `botMetadata.verificationMetadata.proofs` (ported from Baileys 0.4.2).
- New sticker annotation in `message_builder.js`: `attachAssetStickerToMessage()`, `attachMenuSticker()`, `getAssetSticker()` and `STICKER_ANNOTATION` attach a sticker to a message through `messageContextInfo.messageAssociation`.
- Install from the GitHub tag tarball (not uploaded to npm); see [Installation](#-installation).
- Existing `sendMessage` / `relayMessage` output is unchanged.

**v1.1.14**
- `sendMetaStep` fix: v1.1.13 showed a plain forwarded text without "View details". The message is now a `richResponseMessage` wrapped in `botForwardedMessage` (Meta AI reply format), and step edits are wrapped the same way.

**v1.1.13**
- `sendMetaStep` fix: v1.1.12 messages did not show up. No `botForwardedMessage` wrapper anymore; the text message carries the AI bot forwarded flag, and edits carry the `edit="1"` attribute.

**v1.1.12**
- `sendMetaStep` fix: message is wrapped in `botForwardedMessage` and edits are sent as bot-forwarded edits, so the client shows the steps details. New `meta.done(text)`.

**v1.1.11**
- New `sock.sendMetaStep(jid, { title, body, disabled })` with `meta.step()`, `meta.finish()`, `meta.update()`: step/progress indicator message (`proto.BotProgressIndicatorMetadata`).

**v1.1.10**
- WAProto updated to WhatsApp `2.3000.1054022738`: 9 new types, 16 new fields, 12 new enum values; nothing removed.

**v1.1.9**
- New `sock.sendPrivateRelay()`: relay a raw message to only some devices (`include` / `exclude` by number, PN, LID or `:device`).
- New `sendMessage` content: `richMessage` (with `editrich`), `rawMessage`, `photoPoll`, `buttonLocation`.
- New `ai` option on `relayMessage()`; `encryptGroupMessage()` accepts `resetSenderKey`.
- New `makeInMemoryStore()` export (needs `@adiwajshing/keyed-db`, now a dependency).
- WAProto: `proto.Message.MediaKeyDomain`, `mediaKeyDomain` on media messages, `proto.BotAvatarMetadata`, `BotMetadata.avatarMetadata`.
- WAProto updated to WhatsApp `2.3000.1053411851`: 44 new types, 92 new fields, 95 new enum values; nothing removed.
- Existing send paths are unchanged.

**v1.1.8**
- `message_builder.js` → `4.8-alpha`: `AIRich` node system (`id` / `replace` / `insertAt`), `loadFrom()`, `buildEdit()` / `sendEdit()`, typed errors, new `add*` helpers.
- WhatsApp Web version fetched live at import (fallback to bundled build); `getUrlInfo` redirect limit fixed; `downloadHistory` now streams; `close()` / `destroy()` cleanup on socket end.
- `music-metadata` bumped to `^11.12.3`.

**v1.1.7** — Removed auto-follow newsletter on connect (manual `newsletterFollow` only).

**v1.1.42** — New `WAProto/index.js` (361 types), `recipientFilter` hook in `sendMessage` / `relayMessage`.

**v1.1.4 and earlier** — See [CHANGELOG.md](CHANGELOG.md).

---

## Table of Contents

- [t3-baileys](#t3-baileys)
  - [Modded Baileys v7 — Interactive Messages, AI Rich Responses, Albums & More](#modded-baileys-v7--interactive-messages-ai-rich-responses-albums--more)
  - [Table of Contents](#table-of-contents)
  - [✨ Features](#-features)
  - [✅ Requirements](#-requirements)
  - [🗂️ What’s Inside This Repo](#-whats-inside-this-repo)
  - [📦 Installation](#-installation)
    - [From npm](#from-npm)
    - [Using Alias (Recommended for T3bot Bots)](#using-alias-recommended-for-T3bot-bots)
    - [From GitHub](#from-github)
  - [🛠️ Quick Start](#️-quick-start)
    - [1. Project Setup](#1-project-setup)
    - [2. Install Dependencies](#2-install-dependencies)
    - [3. Create `index.js`](#3-create-indexjs)
    - [4. Run](#4-run)
    - [5. Pairing Code Example](#5-pairing-code-example)
    - [8. Private Relay (Device Targeting)](#8-private-relay-device-targeting)
    - [9. MCP Server (opt-in)](#9-mcp-server-opt-in)
  - [🔐 RoseDB, Multi-Session \& Security](#-rosedb-multi-session--security)
    - [RoseDB Auth State](#rosedb-auth-state)
    - [Multi-Session Manager](#multi-session-manager)
    - [Security Guards](#security-guards)
    - [Stealth Guard](#stealth-guard)
    - [Helper \& Caller](#helper--caller)
  - [🏗️ Architecture](#️-architecture)
    - [Socket Layer Chain](#socket-layer-chain)
    - [Key Modules](#key-modules)
    - [Build Repo Layout](#build-repo-layout)
    - [Connection Flow](#connection-flow)
  - [📡 Socket API Reference](#-socket-api-reference)
    - [Connection \& Authentication](#connection--authentication)
    - [VoIP (Voice Calls)](#voip-voice-calls)
    - [Keeping the Session Light](#keeping-the-session-light)
    - [Connection Options (opt-in)](#connection-options-opt-in)
    - [Message Sending](#message-sending)
    - [Interactive Messages](#interactive-messages)
    - [Album Messages](#album-messages)
    - [AI Rich Response Messages](#ai-rich-response-messages)
    - [Code Block V2 (Unified Response)](#code-block-v2-unified-response)
    - [Other Message Types](#other-message-types)
    - [More Message Types (v1.1.9)](#more-message-types-v119)
    - [Step Planner (sendMetaStep)](#step-planner-sendmetastep)
    - [Channel Status (sendNewsletterStatus)](#channel-status-sendnewsletterstatus)
    - [Newsletter Methods](#newsletter-methods)
    - [Group Methods](#group-methods)
    - [Community Methods](#community-methods)
    - [Business Methods](#business-methods)
    - [Chat \& Profile Methods](#chat--profile-methods)
    - [Privacy Settings](#privacy-settings)
  - [📡 Event Reference](#-event-reference)
  - [🔧 Utility Exports](#-utility-exports)
  - [🏗️ Building This Package](#️-building-this-package)
    - [Running Tests](#running-tests)
  - [🔀 Differences from Official Baileys](#-differences-from-official-baileys)
  - [🤝 Contributing](#-contributing)
  - [🙏 Credits](#-credits)
  - [📄 License](#-license)

---

## ✨ Features

| Feature                     | Description                                                                            | Status |
| --------------------------- | -------------------------------------------------------------------------------------- | ------ |
| **VoIP Voice Calls**        | Native VoIP engine (WASM/WebRTC) via `VoipClient`, single shared socket                | ✅     |
| **Interactive Messages**    | Native flow buttons, list/select menus, button wrappers, carousel support via `Dugong` | ✅     |
| **Album Messages**          | Multi-image/video album relay with count metadata and grouped delivery                 | ✅     |
| **Rich Response Helpers**   | `sendTable`, `sendList`, `sendCodeBlock`, `sendRichMessage`, `sendUnifiedResponse`     | ✅     |
| **Unified Response V2**     | `sendTableV2`, `sendCodeBlockV2`, `sendLinkV2` with Meta-AI-style unified sections     | ✅     |
| **Link Messages**           | Rich inline links with citations, proofs, and forwarded bot context                    | ✅     |
| **Latex Rendering Hooks**   | `sendLatex`, `sendLatexImage`, `sendLatexInlineImage` helper APIs                      | ✅     |
| **Payment Messages**        | Request payment messages with note/sticker support                                     | ✅     |
| **Product / Catalog**       | Business product messages, catalog fetch/create/update/delete, cover photo helpers     | ✅     |
| **Event / Poll Result**     | Event message builders and poll result snapshots                                       | ✅     |
| **Newsletter Extras**       | URL resolve, metadata fetch, create/update, bulk follow, admin utilities, live updates | ✅     |
| **Communities & Groups**    | Community CRUD, linked groups, invite workflows, join approval, labels                 | ✅     |
| **Status Mention**          | `sendStatusMention()` / `sendStatusMentions()` helper to mention users/groups in status flows | ✅     |
| **Channel Status**          | `sendNewsletterStatus()` plus reaction, revoke and list helpers for channel statuses   | ✅     |
| **Audio Sticker**           | `sendStickerAudio()` experimental sticker with audio (needs `ffmpeg`)                  | ✅     |
| **LID & Session Handling**  | LID↔PN mapping, session migration, retry/session recreation helpers                    | ✅     |
| **Private Relay**           | `sendPrivateRelay()` sends a raw message to selected devices only                      | ✅     |
| **Image Poll / Location Buttons** | `photoPoll` and `buttonLocation` content in `sendMessage()`                      | ✅     |
| **In-Memory Store**         | `makeInMemoryStore()` for chats, contacts, messages, labels                             | ✅     |
| **RoseDB Auth State**       | Encrypted auth storage with backup, key rotation, pruning and integrity checks         | ✅     |
| **Multi-Session Manager**   | `createMultiSessionManager()` runs many sessions from one RoseDB store                 | ✅     |
| **Security Guards**         | Reconnect/pairing limits, message validation, memory quota, panic recovery             | ✅     |
| **Stealth Guard**           | Opt-in per-chat guard against undecryptable-message bursts (warn, or remove the sender) | ✅     |
| **Caller / Helper**         | `createSocketCaller()` voice calls and `makeHelper()` extra send helpers               | ✅     |
| **MCP Server**              | `makeMcpServer()` exposes the socket to MCP clients (read-only by default)             | ✅     |
| **Opt-in Transport**        | `noiseBackend: 'zapo'`, `historySink` streaming, optional native crypto                | ✅     |
| **Build Output Ready**      | Published runtime in `lib/` and protobuf artifacts in `WAProto/`                       | ✅     |
| **TypeScript Declarations** | Included `.d.ts` files for exported APIs and socket methods                            | ✅     |

---

## ✅ Requirements

- **Node.js** `>= 20.0.0`
- **ESM project** (`"type": "module"` in your `package.json`)
- A persistent auth store implementation for production use
- Optional helpers depending on your use case:
  - `pino` for logging
  - `qrcode-terminal` if you want to render QR codes in the terminal yourself
  - `sharp`, `jimp`, `audio-decode`, `link-preview-js` for optional media/rich utilities
  - `rosedb` for `useRoseDBAuthState` / multi-session (optional dependency, loaded only when used)
  - `@zapo-js/native` for faster native crypto (optional dependency, falls back to JS)
  - `ffmpeg` in `PATH` for `sendStickerAudio()` and for audio in VoIP calls

> [!IMPORTANT]
> `t3-baileys` is **ESM-only**. CommonJS projects will need migration or dynamic import wrappers.

---

## 📁 What’s Inside This Repo

This package is not the TypeScript source workspace. It contains the compiled distributable files you actually publish/use.

| Path                  | Purpose                                                |
| --------------------- | ------------------------------------------------------ |
| `lib/`                | Main compiled runtime, types, socket layers, utilities |
| `lib/assets/wasm/`    | WASM + loader files shared by `VoIP/` and `Utils/caller/` |
| `WAProto/`            | Generated protobuf runtime and typings                 |
| `test/`               | Node built-in test runner smoke tests                  |
| `CHANGELOG.md`        | Release history                                        |
| `package.json`        | Published package metadata, dependencies, build script |
| `tsconfig.json`       | TypeScript config used for authoring/build pipeline    |
| `tsconfig.build.json` | Build-specific TS emit config targeting `lib/`         |
| `proto-extract/`      | Protobuf-related extraction/build assets               |

If you are documenting or integrating this project, treat `lib/index.js` and `lib/index.d.ts` as the primary public surface.

---

## 📦 Installation

`t3-baileys` is published on [npm](https://www.npmjs.com/package/t3-baileys). You can also install it from the GitHub tag tarball.

### From npm

```bash
npm install t3-baileys
```

This installs the package as `t3-baileys`, so `import ... from "t3-baileys"` works as in the examples below.

Recommended companion packages for examples in this README:

```bash
npm install pino qrcode-terminal
```

### Using Alias (Recommended for T3bot Bots)

npm aliases let existing imports keep working without touching any code. Add to `package.json`:

```json
{
  "dependencies": {
    "baileys": "npm:t3-baileys@latest",
    "T3": "npm:t3-baileys@latest",
    "@whiskeysockets/baileys": "npm:t3-baileys@latest"
  }
}
```

Then run:

```bash
npm install
```

or add a single alias from the command line:

```bash
npm install baileys@npm:t3-baileys
```

> [!TIP]
> The name you import is the dependency key, so `import ... from 'baileys'`, `'T3'` and `'@whiskeysockets/baileys'` all work without changing existing code. Keep only the aliases you need: every alias is installed as its own copy.

### From GitHub

Use the tag tarball when you want to pin an exact release:

```bash
npm install https://github.com/t3rri-1/Baileys/archive/refs/tags/v1.1.17.tar.gz
```

The same tarball URL works as the value of any alias key in `package.json`:

```json
{
  "dependencies": {
    "baileys": "https://github.com/t3rri-1/Baileys/archive/refs/tags/v1.1.17.tar.gz"
  }
}
```

> [!NOTE]
> To update from npm, run `npm update t3-baileys` (or `npm install t3-baileys@latest`). For the GitHub tarball, change the tag in the URL (for example `v1.1.18`) and run `npm install` again.

> [!NOTE]
> Peer dependencies such as `sharp`, `jimp`, `audio-decode`, and `link-preview-js` are optional. Install only what your bot features need.

---

## 🛠️ Quick Start

### 1. Project Setup

```bash
mkdir my-bot && cd my-bot
npm init -y
```

Ensure `package.json` has `"type": "module"`:

```json
{
  "name": "my-bot",
  "type": "module",
  "dependencies": {
    "t3-baileys": "latest"
  }
}
```

> [!IMPORTANT]
> **Required**: `"type": "module"` — t3-baileys is ESM-only. Without this, imports will fail.

### 2. Install Dependencies

```bash
npm install pino qrcode-terminal
```

### 3. Create `index.js`

```js
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  Browsers,
} from "t3-baileys";
import pino from "pino";
import qrcode from "qrcode-terminal";

const logger = pino({ level: "silent" });

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("./session");

  const sock = makeWASocket({
    auth: state,
    logger,
    browser: Browsers.ubuntu("Chrome"),
    syncFullHistory: false,
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      qrcode.generate(qr, { small: true });
    }

    if (connection === "close") {
      const shouldReconnect =
        lastDisconnect?.error?.output?.statusCode !==
        DisconnectReason.loggedOut;
      if (shouldReconnect) startBot();
    }
    if (connection === "open") console.log("Connected!");
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg?.message || msg.key.fromMe) return;

    const text =
      msg.message.conversation || msg.message.extendedTextMessage?.text || "";

    if (text === ".ping") {
      await sock.sendMessage(msg.key.remoteJid, { text: "Pong!" });
    }
  });
}

startBot();
```

### 4. Run

```bash
node index.js
```

Scan the QR code, wait until the socket reaches `connection: "open"`, then send `.ping` to test.

### 5. Pairing Code Example

If you prefer pairing code over QR:

```js
import { fetchLatestWaWebVersion } from "t3-baileys";

// WhatsApp rotates its web build number frequently. Fetching it live avoids
// "Couldn't link device — An error occurred" caused by a stale bundled default.
const { version } = await fetchLatestWaWebVersion({});

const sock = makeWASocket({
  auth: state,
  logger,
  version,
  browser: Browsers.windows("Chrome"),
});

sock.ev.on("connection.update", async ({ connection }) => {
  if (connection === "connecting") {
    const code = await sock.requestPairingCode("6281234567890");
    console.log("Pairing code:", code);
  }
});
```

You can also provide your own custom pairing code:

```js
const code = await sock.requestPairingCode("6281234567890", "A1B2C3D4");
console.log("Custom pairing code:", code);
```

Custom pairing codes must be exactly `8` characters.

> [!WARNING]
> `printQRInTerminal` still exists in the type surface for compatibility, but it is **deprecated** in the current build. Prefer handling the `qr` value from `connection.update` yourself.

### 6. Sending a Targeted ("Whisper") Group Message

New in `v1.1.34`: send a group message that's only encrypted/delivered to a subset of members, instead of the whole group.

```js
await sock.sendMessage(groupJid, { text: "Hey, just you two" }, {
  specificRecipient: ["628123456789@s.whatsapp.net", "628987654321@s.whatsapp.net"],
});
```

- Has no effect on 1:1 chats — the destination jid is already the sole recipient.
- If the target is `status@broadcast`, it's treated as an extra viewer list and the stanza gets an `audience: "only"` attribute.

### 6.1 Per-Recipient Content Overrides

`sendMessage()` also accepts `recipientOverrides`: an array of `{ jid, message }` pairs for sending different content to specific people, alongside a normal (group or 1:1) send. Note `message` here is a raw `WAMessageContent` object (e.g. `{ conversation: "..." }`), not the friendly `sendMessage()` shorthand (e.g. `{ text: "..." }`) — it's passed straight through to `relayMessage()`.

```js
await sock.sendMessage(groupJid, { text: "Hi everyone!" }, {
  recipientOverrides: [
    {
      jid: userJid,
      message: { conversation: "🔒 This text only shown on specific user" },
    },
  ],
});
```

- The main `content` still goes out to `jid` exactly as normal — this option never changes that send.
- Each `jid` in `recipientOverrides` instead receives its own separate, personal message built from its own `message`.
- WhatsApp group messages are encrypted once for the whole group (sender-key), so there's no protocol-level way to give individual members different content *inside* one group broadcast — that's why overrides are delivered as separate personal messages rather than folded into the group send.

> [!CAUTION]
> **Experimental Features:** `recipientOverrides` and `specificRecipient` are still experimental and strongly discouraged for continuous or frequent use. These features may cause session instability or potentially break/corrupt the Baileys session, especially when used excessively.
>
> Please use these features only when necessary and at your own risk. If these features are found to cause widespread or significant issues, they may be removed or withdrawn in a future release.

> [!NOTE]
> Currently only available on `sendMessage()`. The other helpers in [📨 Sending Messages](#sending-messages) (`sendTable`, `sendList`, `sendCodeBlock`, `sendLink`, `sendRichMessage`, etc.) don't accept `recipientOverrides` yet.

---

### 7. Filtering Recipient Devices

Added in `v1.1.42`: decide per device whether it should receive the message.

```js
await sock.sendMessage(jid, { text: "Hello" }, {
  // return false to skip that device
  recipientFilter: (deviceJid, { user, isMe }) => !isMe,
});
```

- `deviceJid` is the individual device JID; `isMe` is `true` for your own other devices.
- Works for 1:1, group and status sends. If omitted, nothing changes.

---

### 8. Private Relay (Device Targeting)

Added in `v1.1.9`: send a raw `proto.IMessage` to only some devices. Returns the message id.

```js
// every device except device 2 of 628xxx
await sock.sendPrivateRelay("628xxx@s.whatsapp.net", { conversation: "Hello" }, {
  mode: "exclude",        // "exclude" (default) | "include"
  target: ["628xxx:2"],   // number, PN JID, LID JID, optional ":device"
});

// only the recipient's main phone
await sock.sendPrivateRelay(jid, message, { mode: "include", target: ["628xxx"], deviceMode: "primary" });

// group: the target member does not receive this message
await sock.sendPrivateRelay("1203...@g.us", message, { target: ["628yyy"] });
```

| Option            | Default     | Description                                                     |
| ----------------- | ----------- | --------------------------------------------------------------- |
| `mode`            | `"exclude"` | `include` = only targets, `exclude` = everyone except targets   |
| `target`          | `[]`        | Numbers / JIDs. PN ↔ LID aliases are matched too                |
| `deviceMode`      | `"all"`     | `all`, `primary` (device 0), `secondary` (companion devices)     |
| `targetMe`        | —           | `true` / `false` forces your own devices in or out              |
| `hideDecryptFail` | `true`      | Adds `decrypt-fail="hide"`                                      |
| `ai`              | `false`     | Adds `<bot biz_bot="1"/>`                                       |
| `statusJidList`   | —           | Required for `status@broadcast`                                 |

- Polls and events get their `<meta>` node automatically; buttons, lists, products, orders and `payment_key_info` get a `<biz>` node.
- In groups a fresh sender key is used, then that group's `sender-key-memory` is cleared, so the next normal group message re-sends the sender key to every member.

### 9. MCP Server (opt-in)

Expose the socket to MCP clients. Read-only by default, never touches auth state.

```js
import makeWASocket, { makeMcpServer } from 't3-baileys'

const sock = makeWASocket({ /* ... */ })
const mcp = makeMcpServer(sock, {
  bufferMessages: 50,            // 0 (default) = do not keep incoming messages
  allowSend: false,              // true enables whatsapp_send_text
  // allowedJids: ['628123456789'], maxSendsPerMinute: 10
})
await mcp.serveHttp({ token: process.env.MCP_TOKEN, port: 3333 }) // 127.0.0.1, POST /mcp, Bearer token
```

Tools: `whatsapp_status`, `whatsapp_check_numbers`, `whatsapp_list_groups`, `whatsapp_group_info`, `whatsapp_profile_picture`, `whatsapp_recent_messages`, `whatsapp_send_text` (needs `allowSend: true`). `serveStdio()` is for a separate process only.

## 🔐 RoseDB, Multi-Session & Security

New in **v1.1.17**. Everything below is exported from the package root.

| Module | Exports | Purpose |
| ------ | ------- | ------- |
| **RoseDB auth** | `useRoseDBAuthState` | Encrypted auth state stored in [RoseDB](https://www.npmjs.com/package/rosedb), with backup, key rotation, pruning and integrity checks |
| **Multi-session** | `createRoseDBStore`, `createMultiSessionManager` | Run many WhatsApp sessions from one store, with auto-reconnect |
| **Security guards** | `ConnectionSecurityGuard`, `MessageSecurityGuard`, `ResourceQuotaGuard` | Reconnect/pairing throttling, message validation, memory quotas |
| **Safety helpers** | `redactCredentials`, `formatSafeError`, `withPanicRecovery`, `runSecurityDiagnostics` | Log-safe errors and crash recovery |
| **Stealth Guard** | `attachStealthGuard`, `createSocketStealth`, `stealthInspect`, `setStealthMode` | Detects bursts of undecryptable messages per chat |
| **Helper** | `makeHelper`, `StickerPack`, `HelperA2UI`, `sendHelperA2UIWidget` | Extra send helpers attached to a socket. `A2UI` / `sendA2UIWidget` at the package root are the message-builder ones |
| **Caller** | `BaileysCaller`, `createSocketCaller` | Voice calls on an existing socket (shares the WASM assets with `VoIP/`) |

> [!NOTE]
> RoseDB features need the `rosedb` package. It is an optional dependency and is only loaded when you call `useRoseDBAuthState` / `createRoseDBStore`. If your install skipped optional dependencies, run `npm install rosedb`.

### RoseDB Auth State

```js
import makeWASocket, { useRoseDBAuthState } from 't3-baileys'

const { state, saveCreds, security, stats } = await useRoseDBAuthState({
  sessionId: 'main',
  dbPath: './auth/main.rose',
  encryptionKey: process.env.AUTH_KEY // string or Buffer
})

const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)

console.log(await stats())               // { totalKeys, preKeys, sessions, ... }
await security.createEncryptedBackup('./auth/main.backup')
await security.verifyIntegrity()
```

| Option | Description |
| ------ | ----------- |
| `sessionId` | **Required.** Unique name for this session |
| `encryptionKey` | **Required.** Key used to encrypt stored credentials |
| `dbPath` / `db` | Database file path, or an existing RoseDB instance |
| `backupIntervalMs`, `backupDir` | Automatic encrypted backups |
| `autoPrune`, `maxPreKeys` | Keep the pre-key count under control |
| `autoCompact`, `compactThresholdBytes` | Compact the database when it grows |
| `lockFilePath` | Prevents two processes from opening the same session |

The returned `security` object has `createEncryptedBackup`, `restoreEncryptedBackup`, `rotateEncryptionKey`, `verifyIntegrity`, `verifyFingerprint`, `prune`, `compact`, `checkpoint`, `stats`, `clearSession`, `close` and `getLockStatus`.

### Multi-Session Manager

```js
import { createRoseDBStore, createMultiSessionManager } from 't3-baileys'

const store = await createRoseDBStore({
  dbPath: './auth/all.rose',
  defaultEncryptionKey: process.env.AUTH_KEY
})

const manager = createMultiSessionManager({ store, maxSessions: 5, autoReconnect: true })

const client = await manager.spawn('bot-1', {
  onConnectionUpdate: (update, c) => console.log(c.sessionId, update.connection)
})

manager.list()                 // ['bot-1']
await manager.logout('bot-1')  // log out and wipe credentials
await manager.destroyAll()     // disconnect everything
```

### Security Guards

```js
import {
  ConnectionSecurityGuard, MessageSecurityGuard, ResourceQuotaGuard,
  formatSafeError, withPanicRecovery
} from 't3-baileys'

const conn = new ConnectionSecurityGuard()
const { allowed, delayMs } = conn.nextReconnectDelay()   // exponential backoff with limits
conn.canRequestPairing('628123456789')                    // pairing rate limit

const msgs = new MessageSecurityGuard({ maxMessageBytes: 5_000_000 })
msgs.guardEvent('messages.upsert', { eventId: msg.key.id, message: msg })

new ResourceQuotaGuard({ maxRssBytes: 1.5e9 }).checkQuota()

await withPanicRecovery(() => riskyTask(), (err) => console.error(formatSafeError(err)))
```

### Stealth Guard

Opt-in and per chat, for groups only. It counts messages that fail to decrypt, per sender. When one sender produces **3 or more within 30 seconds** and the bot is an admin of that group, the chat's mode decides what happens:

| Mode | What happens |
| ---- | ------------ |
| `MODE_OFF` (`0`, default) | Nothing |
| `MODE_WARN` (`2`) | A notice is posted in the group. Nobody is removed |
| `MODE_ON` (`1`) | **The sender is removed from the group**, their undecryptable messages are deleted and a notice is posted |

Nothing is attached automatically and every chat starts in `MODE_OFF`. Group admins, the bot itself and the numbers returned by `protectedNumbers` (owners from `globalThis.owner` by default) are never punished. A 3 minute warm-up after connecting and a circuit breaker (3 or more senders failing at once usually means your own session is out of sync) help avoid false positives.

```js
import { createSocketStealth, MODE_WARN, MODE_ON } from 't3-baileys'

const stealth = createSocketStealth(sock)          // also attaches the guard to this socket
stealth.setMode('1203630xxxx@g.us', MODE_WARN)     // try WARN first
// stealth.setMode('1203630xxxx@g.us', MODE_ON)    // removes the sender, use with care
```

Modes are kept in memory (`setMode`), or read from `globalThis.db.data.chats[jid].antistealth` if you use that convention. Tune it with `globalThis.antiStealth = { threshold, windowMs, warmupMs, ... }` (`false` turns it off globally) or `stealth.setDeps({ getGroup, protectedNumbers })`.

### Helper & Caller

```js
import { makeHelper, createSocketCaller } from 't3-baileys'

makeHelper(sock)                         // attaches extra send helpers to `sock`

const caller = createSocketCaller(sock)
await caller.init()
const call = await caller.call('628123456789')
await call.waitForEnd()
```

> [!WARNING]
> `makeHelper(sock)` replaces several socket methods with its own versions (`sendMessage`, `sendButtons`, `sendList`, `sendAlbum`, `sendAIRich`, `sendStatusMentions`, ...). t3-baileys already ships native versions of these, so only call `makeHelper` if you want the blckrose behaviour.

---

---

## 🏗️ Architecture

### Socket Layer Chain

Each socket layer extends the previous via composition, adding functionality from bottom to top:

```
makeSocket          → WebSocket + Noise protocol + pre-key management
  makeChatsSocket   → App state sync + chat modifications + profile
    makeGroupsSocket → Group CRUD + participant management
      makeMessagesSendSocket → Message sending + rich messages + relay
        makeMessagesRecvSocket → Message receiving + decryption + notifications
          makeBusinessSocket   → Product catalog + business profile
            makeCommunitiesSocket → Community CRUD + sub-groups
              makeNewsletterSocket → Newsletter follow/unfollow/metadata
                makeWASocket      ← TOP LEVEL EXPORT
```

### Key Modules

| Module       | Path            | Description                                                      |
| ------------ | --------------- | ---------------------------------------------------------------- |
| **Socket**   | `lib/Socket/`   | Connection, messaging, groups, newsletter, business, communities |
| **Signal**   | `lib/Signal/`   | Signal protocol: 1:1 encryption, group SenderKey, LID mapping    |
| **WABinary** | `lib/WABinary/` | Binary node encoding/decoding, JID utilities                     |
| **Utils**    | `lib/Utils/`    | Crypto, auth state, noise handler, rich messages, media          |
| **WAProto**  | `WAProto/`      | Compiled protobuf encode/decode                                  |
| **WAUSync**  | `lib/WAUSync/`  | User sync protocol (contact, device, LID)                        |
| **WAM**      | `lib/WAM/`      | WhatsApp analytics binary encoding                               |
| **Types**    | `lib/Types/`    | Full TypeScript type definitions                                 |

### Build Repo Layout

This repository does **not** currently expose a `src/` directory in the checked-in package tree.

That means:

- Documentation should reference **`lib/` as the public implementation**
- API discovery is best done through:
  - `lib/index.js`
  - `lib/index.d.ts`
  - `lib/Socket/*.d.ts`
  - `lib/Utils/*.d.ts`
- Consumers should treat this repo as a **ready-to-install runtime artifact**, not the authoring source tree

### Connection Flow

1. WebSocket connect → Noise XX handshake (Curve25519 + AES-256-GCM)
2. QR code or Pairing Code authentication
3. `CB:success` → upload pre-keys → send passive IQ → emit `connection: 'open'`
4. Store own LID↔PN mapping, migrate own session
5. Buffer events → process offline notifications → flush → `receivedPendingNotifications: true`

---

## 📡 Socket API Reference

### Connection & Authentication

```js
const sock = makeWASocket({
  auth: state, // AuthenticationState from useMultiFileAuthState
  logger, // pino logger instance
  browser: Browsers.ubuntu("Chrome"), // Browser identity
  version: [2, 3000, 1035194821], // WA version
  connectTimeoutMs: 20_000, // Connection timeout
  defaultQueryTimeoutMs: 60_000, // Query timeout
  retryRequestDelayMs: 250, // Retry delay
  maxMsgRetryCount: 5, // Max message retry count
  enableRecentMessageCache: true, // Enable message retry manager
  enableAutoSessionRecreation: true,
  syncFullHistory: false, // Sync full chat history
  shouldIgnoreJid: (jid) => false, // Filter specific JIDs
  qrTimeout: 60_000,
  generateHighQualityLinkPreview: false,
});
```

**Pairing Code Authentication:**

```js
const sock = makeWASocket({
  auth: state,
  logger,
  browser: Browsers.windows("Chrome"),
});

sock.ev.on("connection.update", async ({ connection, qr, isNewLogin }) => {
  if (qr) {
    // QR code available (fallback)
  }
});

// Request pairing code
const code = await sock.requestPairingCode("6281234567890");
console.log("Pairing code:", code); // e.g. "A1B2-C3D4"
```

**Authentication State:**

```js
import { useMultiFileAuthState } from "t3-baileys";

const { state, saveCreds } = await useMultiFileAuthState("./session");
// state.creds → credentials (me, platform, noise keys, etc.)
// state.keys → SignalKeyStore (pre-keys, sessions, identity keys, etc.)
// saveCreds() → persist credentials to disk
```

**Custom Data Store / Memory Store Pattern:**

```js
import {
  BufferJSON,
  initAuthCreds,
  makeCacheableSignalKeyStore,
} from "t3-baileys";

const credsStore = new Map();
const keyStoreData = new Map();

const creds = credsStore.get("creds") || initAuthCreds();

const keys = makeCacheableSignalKeyStore({
  get: async (type, ids) => {
    const data = {};
    for (const id of ids) {
      data[id] = keyStoreData.get(`${type}:${id}`);
    }
    return data;
  },
  set: async (data) => {
    for (const category in data) {
      for (const id in data[category]) {
        const value = data[category][id];
        const key = `${category}:${id}`;
        if (value == null) keyStoreData.delete(key);
        else keyStoreData.set(key, value);
      }
    }
  },
});

const state = { creds, keys };

const saveCreds = async () => {
  credsStore.set(
    "creds",
    JSON.parse(
      JSON.stringify(state.creds, BufferJSON.replacer),
      BufferJSON.reviver,
    ),
  );
};
```

This package does **not** currently ship a built-in `makeInMemoryStore()` helper.

Use these patterns instead:

- `useMultiFileAuthState()` for bot/local usage
- `initAuthCreds()` + custom `SignalKeyStore` for DB/Redis/in-memory persistence
- `makeCacheableSignalKeyStore()` when you want faster repeated key access with caching

> [!WARNING]
> `useMultiFileAuthState()` is convenient for bots and local testing, but the package itself warns against using it as your long-term production persistence layer. For production, write your own SQL/NoSQL-backed auth store.

**SQLite auth state (optional, needs `better-sqlite3`):**

```js
import {
  useSingleFileSQLiteAuthState,
  useMultiFileSQLiteAuthState,
} from "t3-baileys";

const { state, saveCreds, close } = await useSingleFileSQLiteAuthState("./session/auth.db");
```

- `useSingleFileSQLiteAuthState()` keeps everything in one database (WAL, one transaction per `keys.set` batch). Call `close()` on shutdown to checkpoint and close the file.
- `useMultiFileSQLiteAuthState()` keeps one small database per key and uses a low per-connection cache.

**Useful companion helpers:**

```js
import {
  Browsers,
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeCacheableSignalKeyStore,
} from "t3-baileys";

const { version, isLatest } = await fetchLatestBaileysVersion();
console.log(version, isLatest);
```

---

### VoIP (Voice Calls)

Modul VoIP kini terintegrasi langsung di `t3-baileys` menggunakan `VoipClient` dan memanfaatkan *shared socket* (tanpa double pairing). Aset WebAssembly sudah built-in.

**Inisiasi VoIP Client:**

```js
import { VoipClient, CallState } from "t3-baileys";

// Lakukan ini SETELAH connection === "open"
if (!global.voipClient) {
  global.voipClient = new VoipClient();
  await global.voipClient.connectWithSocket(sock);
  console.log("VoIP engine aktif!");
}
```

**Melakukan Panggilan:**

```js
try {
  // `to` boleh nomor (digit), JID @s.whatsapp.net, atau LID @lid
  const call = await global.voipClient.call("6281234567890", {
    durationMs: 60000,        // timeout dalam ms (default 120000)
    audio: "./voice.mp3",     // "silence" (default) | path file | URL | Buffer | "lavfi:<filter>"
    loop: false,              // ulang audio sampai panggilan selesai (butuh ffmpeg)
  });
  // Bentuk objek juga bisa: voipClient.call({ to: "6281234567890", audio, loop })

  call.on("ringing", () => console.log("Berdering..."));
  call.on("connected", () => console.log("Terhubung!"));
  call.on("ended", (reason) => console.log("Panggilan berakhir:", reason));

  await call.waitForEnd();
} catch (e) {
  console.error("Gagal menelpon:", e);
}

global.voipClient.endCall();     // tutup panggilan aktif
global.voipClient.mute(true);    // mute / unmute
```

Setelah panggilan selesai, `call()` bisa dipakai lagi tanpa `disconnect()`.
Kalau socket ditutup (`connection === "close"`), VoIP otomatis dibersihkan (engine, worker, relay).
Setelah reconnect, panggil lagi `await global.voipClient.connectWithSocket(newSock)`.

**Auto-reject panggilan masuk:**

```js
global.voipClient = new VoipClient({ autoRejectIncoming: true });
await global.voipClient.connectWithSocket(sock);
```

Atau manual lewat event:

```js
sock.ev.on("call", async ([call]) => {
  if (call.status === "offer") await sock.rejectCall(call.id, call.from);
  // call.reason / call.durationSec terisi saat status terminate
});
```

---

### Keeping the Session Light

A multi-file auth-state folder can grow into thousands of small files. Two helpers keep it in check:

```js
import { getAuthStateStats, pruneAuthState } from "t3-baileys";

// See what takes the most space
console.log(await getAuthStateStats("./session"));

// Preview first (deletes nothing)
console.log(await pruneAuthState("./session", { dryRun: true }));

// Remove the safe stuff (default): leftover *.tmp-* files from interrupted writes,
// and sender-key-memory-* / device-list-* files untouched for more than 7 days
await pruneAuthState("./session");

// Opt-in (off by default): old sessions / sender keys are recreated through retries
await pruneAuthState("./session", { sessionMaxAgeDays: 60, senderKeyMaxAgeDays: 60 });
```

Never deleted: `creds.json`, `pre-key-*`, `identity-key-*`, `app-state-sync-*`, `lid-mapping-*`.
It is safe to run while the bot is online (for example from a daily `setInterval`), because it only touches files that have not been written for a long time.

---

### Connection Options (opt-in)

All of these are off by default, so existing bots behave exactly as before.

```js
import makeWASocket, { makeCacheableSignalKeyStore } from "t3-baileys";

const sock = makeWASocket({
  auth: { creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, logger, undefined, { idleTtlMs: 5 * 60_000 }) },

  // Noise transport: "legacy" (default) or "zapo" (strict certificate chain check)
  noiseBackend: "zapo",
  noiseResume: true, // only with "zapo": remember the server static key and use the IK resume handshake

  // Stream history sync to your own callbacks instead of buffering it in memory
  // (when set, `messaging-history.set` is not emitted)
  historySink: {
    async item({ kind, value }, chunk) { /* kind: 'conversations.messages' | 'conversations' | 'pushnames' ... */ },
    async commit(summary) { /* chunk finished */ },
    async abort(chunk, error) { /* chunk failed: the primary may resend, dedupe by key.id */ },
  },
});
```

| Option | Description |
| ------ | ----------- |
| `noiseBackend` | `"legacy"` (default) or `"zapo"`. Does not change how auth state is stored or read |
| `noiseResume` | With `"zapo"`: store `creds.serverStaticKey` and resume with the IK handshake (falls back to a full handshake automatically) |
| `noiseRootCa` | With `"zapo"`: override the pinned root CA (tests / private servers) |
| `historySink` | Receive history sync records one by one (`item` / `commit` / `abort`) instead of one big buffer |
| `idleTtlMs`, `maxEntries` | 4th argument of `makeCacheableSignalKeyStore()`: idle-TTL LRU cache for signal keys. `makeIdleTtlCache()` is exported too |

If `@zapo-js/native` is installed, X25519 / XEdDSA run natively; otherwise the JavaScript implementation is used. `signalConvert` (exported from the package root) converts libsignal sessions and sender keys to and from zapo-js records.

---

### Message Sending

```js
// Text
await sock.sendMessage(jid, { text: "Hello!" });

// Text with mention
await sock.sendMessage(jid, {
  text: "Hello @628xxx!",
  mentions: ["628xxx@s.whatsapp.net"],
});

// Image
await sock.sendMessage(jid, {
  image: { url: "./photo.jpg" },
  caption: "A photo",
});

// Video
await sock.sendMessage(jid, {
  video: { url: "./video.mp4" },
  caption: "A video",
  gifPlayback: false,
});

// Audio
await sock.sendMessage(jid, {
  audio: { url: "./audio.ogg" },
  mimetype: "audio/ogg; codecs=opus",
  ptt: true, // voice note
});

// Sticker
await sock.sendMessage(jid, {
  sticker: { url: "./sticker.webp" },
});

// Sticker pack
await sock.sendMessage(
  jid,
  makeStickerPack({
    name: "T3 Starter Pack",
    publisher: "Terri",
    description: "Starter sticker pack",
    stickers: [
      { url: "./stickers/1.webp", emojis: ["🔥"] },
      { url: "./stickers/2.webp", emojis: ["😎"] },
    ],
    cover: { url: "./stickers/cover.webp" },
  }),
);

// Document
await sock.sendMessage(jid, {
  document: { url: "./file.pdf" },
  fileName: "document.pdf",
  mimetype: "application/pdf",
});

// Reaction
await sock.sendMessage(jid, {
  react: { key: msg.key, text: "👍" },
});

// Location
await sock.sendMessage(jid, {
  location: {
    degreesLatitude: -6.2,
    degreesLongitude: 106.8,
    name: "Jakarta",
  },
});

// Contact
await sock.sendMessage(jid, {
  contacts: {
    displayName: "Contacts",
    contacts: [
      { vcard: "BEGIN:VCARD\nVERSION:3.0\nFN:John\nTEL:+628xxx\nEND:VCARD" },
    ],
  },
});

// Poll
await sock.sendMessage(jid, {
  poll: {
    name: "Vote!",
    values: ["Option A", "Option B", "Option C"],
    selectableCount: 1,
  },
});

// Forward message
await sock.sendMessage(jid, {
  forward: msg,
  forwardingScore: 1,
  isForwarded: true,
});

// Delete message
await sock.sendMessage(jid, { delete: msg.key });

// Edit message
await sock.sendMessage(jid, {
  text: "Edited text",
  edit: msg.key,
});
```

---

### Interactive Messages

**Native Flow Buttons:**

```js
await sock.sendMessage(jid, {
  interactiveMessage: {
    title: "Welcome!",
    footer: "Powered by Terri",
    buttons: [
      {
        name: "quick_reply",
        buttonParamsJson: JSON.stringify({
          display_text: "Menu",
          id: "menu",
        }),
      },
      {
        name: "cta_url",
        buttonParamsJson: JSON.stringify({
          display_text: "Website",
          url: "https://example.com",
        }),
      },
      {
        name: "cta_copy",
        buttonParamsJson: JSON.stringify({
          display_text: "Copy Code",
          copy_code: "T3RRI2024",
        }),
      },
    ],
    header: "Choose an option",
    image: { url: "https://example.com/banner.jpg" },
  },
});
```

**List Menu (single_select):**

```js
await sock.sendMessage(jid, {
  interactiveMessage: {
    title: "Select Category",
    footer: "Powered by Terri",
    buttons: [
      {
        name: "single_select",
        buttonParamsJson: JSON.stringify({
          title: "Menu",
          sections: [
            {
              title: "Games",
              rows: [
                { title: "Quiz", id: ".quiz" },
                { title: "Tebak Gambar", id: ".tebakgambar" },
              ],
            },
            {
              title: "Tools",
              rows: [
                { title: "Sticker", id: ".sticker" },
                { title: "TTS", id: ".tts" },
              ],
            },
          ],
        }),
      },
    ],
    header: "Bot Menu",
  },
});
```

---

### Album Messages

```js
await sock.sendMessage(jid, {
  albumMessage: [
    { image: { url: "./photo1.jpg" }, caption: "First" },
    { image: { url: "./photo2.jpg" }, caption: "Second" },
    { video: { url: "./clip.mp4" }, caption: "Video" },
  ],
});
```

> [!NOTE]
> Albums automatically set `expectedImageCount` and `expectedVideoCount` based on array content.

---

### AI Rich Response Messages

Send messages styled like Meta AI — tables, code blocks, and rich text. All rendered via `botForwardedMessage` > `richResponseMessage`.

**Table (with heading):**

```js
await sock.sendTable(
  jid,
  "Java vs JavaScript",
  ["Feature", "Java", "JavaScript"],
  [
    ["Type", "Compiled", "Interpreted"],
    ["Typing", "Static", "Dynamic"],
    ["Main Use", "Enterprise", "Web, Full-stack"],
  ],
  quoted,
  {
    headerText: "Comparison:",
    footer: "Hope this helps!",
  },
);
```

**List (without heading):**

```js
await sock.sendList(
  jid,
  "Bot Info",
  [
    ["Name", "Terri AI"],
    ["Version", "2.4.0"],
    ["Developer", "Terri"],
  ],
  quoted,
  { footer: "© Terri AI" },
);
```

**Code Block V1 (basic syntax highlighting):**

```js
await sock.sendCodeBlock(
  jid,
  `const greeting = "Hello World"
function sayHello(name) {
    return greeting + " " + name
}
sayHello("terri")`,
  quoted,
  {
    language: "javascript",
    title: "Example Code",
    footer: "Powered by Terri",
  },
);
```

**Supported V1 languages:** `javascript`, `typescript`, `python`

**Table V2 (Unified Response):**

The V2 table uses the **unified response** format with `GenATableUXPrimitive` typename and base64-encoded data, matching the Meta AI rich response protocol.

**Features over V1:**

- String-based table input with flexible delimiters (`|` or `,` for columns, `;;` for rows)
- Unified response sections with `GenATableUXPrimitive` / `GenAIMarkdownTextUXPrimitive` typenames
- Dual output: `rows` (for submessages) + `unified_rows` (for sections)
- Enhanced `contextInfo` with `botMessageSharingInfo`

```js
await sock.sendTableV2(
  jid,
  [
    "Java vs JavaScript", // title
    "Feature | Java | JavaScript", // header (pipe-delimited)
    "Type | Compiled | Interpreted;;Typing | Static | Dynamic;;Main Use | Enterprise | Web, Full-stack", // rows (;; separated, | or , delimited)
  ],
  quoted,
  {
    headerText: "Comparison:",
    text: "Here is a comparison table:",
    footer: "Hope this helps!",
  },
);
```

**Input format:**

- `table[0]` — title string
- `table[1]` — header row (columns separated by `|` or `,`)
- `table[2+]` — data rows (rows separated by `;;`, columns by `|` or `,`)

**V2 Options:**

| Option       | Type     | Default | Description                                          |
| ------------ | -------- | ------- | ---------------------------------------------------- |
| `title`      | `string` | —       | Title (used if `headerText` not set)                 |
| `headerText` | `string` | —       | Text shown before the table                          |
| `text`       | `string` | —       | Markdown text section (GenAIMarkdownTextUXPrimitive) |
| `footer`     | `string` | —       | Text shown after the table                           |

---

### Code Block V2 (Unified Response)

The V2 code block uses the **unified response** format with `sections/view_model/primitive` structure and base64-encoded data, matching the Meta AI rich response protocol exactly.

**Features over V1:**

- 6 language families with keyword detection
- `/* */` block comment support
- `#` comment support for python/bash/lua
- Hex/binary/octal number literals
- Dual token output: numeric `codeBlock` + string-typed `unified_codeBlock`
- Unified response sections with `GenAICodeUXPrimitive` / `GenAIMarkdownTextUXPrimitive` typenames
- Enhanced `contextInfo` with `botMessageSharingInfo`

```js
await sock.sendCodeBlockV2(
  jid,
  `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
  quoted,
  {
    language: "go",
    title: "Go Example",
    text: "Here is a Go code snippet:",
    footer: "Powered by Terri",
  },
);
```

**Supported V2 languages:**

| Language Key | Aliases                  |
| ------------ | ------------------------ |
| `javascript` | `js`, `typescript`, `ts` |
| `python`     | `py`                     |
| `go`         | `golang`                 |
| `lua`        | —                        |
| `bash`       | `sh`, `shell`            |

**V2 Options:**

| Option     | Type     | Default        | Description                                          |
| ---------- | -------- | -------------- | ---------------------------------------------------- |
| `language` | `string` | `'javascript'` | Programming language for syntax highlighting         |
| `title`    | `string` | —              | Title text shown before the code block               |
| `text`     | `string` | —              | Markdown text section (GenAIMarkdownTextUXPrimitive) |
| `footer`   | `string` | —              | Footer text shown after the code block               |

**V2 Token Types:**

| Code | V1 Name   | V2 Name   | Description                                        |
| ---- | --------- | --------- | -------------------------------------------------- |
| 0    | `DEFAULT` | `DEFAULT` | Normal text, whitespace, operators                 |
| 1    | `KEYWORD` | `KEYWORD` | Language keywords (`const`, `func`, `if`, etc.)    |
| 2    | `METHOD`  | `METHOD`  | Function/method calls (identifier followed by `(`) |
| 3    | `STRING`  | `STR`     | String literals (`"..."`, `'...'`, `` `...` ``)    |
| 4    | `NUMBER`  | `NUMBER`  | Numeric values (int, float, hex, binary, octal)    |
| 5    | `COMMENT` | `COMMENT` | Comments (`//`, `/* */`, `#`)                      |

---

### Link Message (Inline Embeds)

Send rich text with inline clickable links using `{{IE_N}}display_text{{/IE_N}}` placeholders, with optional citation metadata and verification proofs.

```js
await sock.sendLink(
  jid,
  "Upload results:\n✅ Freeimage\n🔗 Klik: {{IE_0}}link disini{{/IE_0}}\n✅ Yardsansh\n🔗 Klik: {{IE_1}}link disini{{/IE_1}}",
  ["https://example.com/upload1", "https://example.com/upload2"],
  quoted,
  {
    headerText: "📁 Media Uploader V3",
    footer: "✨ Selesai!",
    botJid: "867051314767696@bot",
    forwardingScore: 3,
    citations: [
      {
        sourceTitle: "Freeimage",
        citationNumber: 1,
        faviconCdnUrl: "https://cdn.example.com/favicon.ico",
      },
      { sourceTitle: "Yardsansh", citationNumber: 2 },
    ],
    proofs: [
      {
        version: 1,
        useCase: 1,
        signature: "base64signature==",
        certificateChain: ["base64cert1", "base64cert2"],
      },
    ],
  },
);
```

**Link Options:**

| Option            | Type         | Default                 | Description                           |
| ----------------- | ------------ | ----------------------- | ------------------------------------- |
| `headerText`      | `string`     | —                       | Text shown before the link content    |
| `footer`          | `string`     | —                       | Text shown after the link content     |
| `botJid`          | `string`     | `'867051314767696@bot'` | Bot JID for forwardedAiBotMessageInfo |
| `forwardingScore` | `number`     | `3`                     | Forward score for context info        |
| `citations`       | `Citation[]` | `[]`                    | Citation metadata entries             |
| `proofs`          | `Proof[]`    | `[]`                    | Verification proof entries            |

**Citation object:**

| Field            | Type     | Description                                  |
| ---------------- | -------- | -------------------------------------------- |
| `sourceQuery`    | `string` | Source query text                            |
| `faviconCdnUrl`  | `string` | CDN URL for favicon                          |
| `citationNumber` | `number` | Citation index (auto-incremented if omitted) |
| `sourceTitle`    | `string` | Title of the source                          |

**Proof object:**

| Field              | Type       | Description              |
| ------------------ | ---------- | ------------------------ |
| `version`          | `number`   | Proof version            |
| `useCase`          | `number`   | Use case identifier      |
| `signature`        | `string`   | Base64 signature         |
| `certificateChain` | `string[]` | Base64 certificate chain |

**Link V2 (search-result style):**

```js
await sock.sendLinkV2(
  jid,
  "Search results:\n- {{IE_0}}Official docs{{/IE_0}}\n- {{IE_1}}GitHub repo{{/IE_1}}",
  [
    {
      url: "https://www.npmjs.com/package/t3-baileys",
      displayName: "Official docs",
      sourceDisplayName: "npm",
      sourceSubtitle: "package registry",
    },
    {
      url: "https://github.com/t3rri-1/Baileys",
      displayName: "GitHub repo",
      sourceDisplayName: "github",
      sourceSubtitle: "source hosting",
    },
  ],
  quoted,
  {
    headerText: "t3-baileys",
    footer: "Reference links",
    searchEngine: "MAME",
  },
);
```

---

### Other Message Types

**Payment Request:**

```js
await sock.sendMessage(jid, {
  requestPaymentMessage: {
    amount: 50000,
    currency: "IDR",
    note: "Payment for order #123",
    from: "628xxx@s.whatsapp.net",
  },
});
```

**Event:**

```js
await sock.sendMessage(jid, {
  eventMessage: {
    name: "Community Meetup",
    description: "Join us for the monthly meetup!",
    startTime: Date.now() + 86400000,
    endTime: Date.now() + 90000000,
    location: {
      name: "Jakarta",
      degreesLatitude: -6.2,
      degreesLongitude: 106.8,
    },
  },
});
```

**Poll Result:**

```js
await sock.sendMessage(jid, {
  pollResultMessage: {
    name: "Favorite Color?",
    pollVotes: [
      { optionName: "Red", optionVoteCount: 42 },
      { optionName: "Blue", optionVoteCount: 38 },
      { optionName: "Green", optionVoteCount: 25 },
    ],
  },
});
```

**Status with Mentions:**

```js
await sock.sendStatusMention({ text: "Big update coming!" }, [
  "628xxx@s.whatsapp.net",
  "groupid@g.us",
]);
```

`sendStatusMentions()` is an alias with the same arguments.

**Audio Sticker (experimental):**

```js
await sock.sendStickerAudio(jid, {
  audio: audioBuffer, // Buffer, local path or http(s) URL
  sticker: "https://example.com/image.jpg", // optional, defaults to ./media/menu.jpg
  ptt: true, // optional, default true
  maxSeconds: 300, // optional, audio longer than this is trimmed (default 300)
});
```

Requires `ffmpeg` in `PATH`. The image is converted to a 512x512 WebP (transparency is kept) and the audio to Opus. The audio message carries `seconds`, `ptt` and a 64-point `waveform`; the result includes `audio.seconds`.

**Product Message:**

```js
await sock.sendMessage(jid, {
  productMessage: {
    title: "Wireless Headphones",
    description: "High quality bluetooth headphones",
    productId: "WH-001",
    retailerId: "terri-shop",
    url: "https://example.com/product",
    priceAmount1000: 299000,
    currencyCode: "IDR",
    thumbnail: { url: "https://example.com/product.jpg" },
    body: "Check out this product!",
    footer: "terri Shop",
    buttons: [
      {
        name: "quick_reply",
        buttonParamsJson: JSON.stringify({
          display_text: "Buy Now",
          id: "buy_wh001",
        }),
      },
    ],
  },
});
```

**Mixed Rich Message (custom submessages):**

```js
await sock.sendRichMessage(
  jid,
  [
    { messageType: 2, messageText: "Here is some info:" },
    {
      messageType: 4,
      tableMetadata: {
        title: "Stats",
        rows: [
          { items: ["Metric", "Value"], isHeading: true },
          { items: ["Users", "1000"] },
          { items: ["Uptime", "99.9%"] },
        ],
      },
    },
    { messageType: 2, messageText: "And some code:" },
    {
      messageType: 5,
      codeMetadata: {
        codeLanguage: "javascript",
        codeBlocks: [{ highlightType: 0, codeContent: 'console.log("OK")' }],
      },
    },
  ],
  quoted,
);
```

**SubMessage Types:**

| messageType | Name          | Payload Field          |
| ----------- | ------------- | ---------------------- |
| 0           | UNKNOWN       | —                      |
| 1           | GRID_IMAGE    | `gridImageMetadata`    |
| 2           | TEXT          | `messageText`          |
| 3           | INLINE_IMAGE  | `imageMetadata`        |
| 4           | TABLE         | `tableMetadata`        |
| 5           | CODE          | `codeMetadata`         |
| 6           | DYNAMIC       | `dynamicMetadata`      |
| 7           | MAP           | `mapMetadata`          |
| 8           | LATEX         | `latexMetadata`        |
| 9           | CONTENT_ITEMS | `contentItemsMetadata` |

---

### Step Planner (sendMetaStep)

Added in `v1.1.11`: a message with a step/progress indicator (`proto.BotProgressIndicatorMetadata`). Each step has a title, a body and a status: `PLANNED`, `EXECUTING` or `FINISHED`. The same message is edited each time a step is added.

```js
const meta = await sock.sendMetaStep(jid, { title: "Processing", body: "please wait", disabled: false });
await meta.step({ title: "Step 2", body: "almost done" });
await meta.done("done");
```

- `disabled: true` makes the step `FINISHED` right away. Default is `false` (`EXECUTING`). `status: "PLANNED"` also works.
- `meta.done(text)` marks every step `FINISHED`; `text` becomes `progressDescription`, the message text stays the last step title. `meta.done({ title, body })` adds a closing step. `meta.finish` is an alias.
- The message uses the Meta AI reply format: `richResponseMessage` wrapped in `botForwardedMessage`, with `botMetadata.progressIndicatorMetadata`, so the client shows "View details" with the steps list. Message text is the title of the last step. New steps are sent as edits, also wrapped in `botForwardedMessage`.
- `meta.step()` marks older steps `FINISHED`, then adds the new one. Use `meta.step(x, { keepPrevious: true })` to leave older statuses as they are.
- More step options: `reasoning`, `sections: [{ title, body }]`, `sources: [{ title, url }]`, `description`, `text`.
- How the receiving client shows it is up to WhatsApp. The field is meant for AI bot replies, so display on a normal account is not guaranteed.

---

### Channel Status (sendNewsletterStatus)

post a status on a WhatsApp channel (not a normal channel post). The bot must be a channel admin, and the channel must have the status feature enabled by WhatsApp; otherwise the server rejects it with `403` / `not-authorized`.

```js
const jid = "120363xxxxxxxxxx@newsletter";

// text
const st = await sock.sendNewsletterStatus(jid, { text: "Hello followers!" });
console.log(st.key.id, st.newsletterStatusServerId);

// image / video / audio
await sock.sendNewsletterStatus(jid, { image: { url: "./photo.jpg" }, caption: "News" });
await sock.sendNewsletterStatus(jid, { video: buffer, caption: "Video" });

// react to a status (server id from the send result or getNewsletterStatuses); no emoji = remove
await sock.sendNewsletterStatusReaction(jid, st.newsletterStatusServerId, "🔥");

// delete a status
await sock.revokeNewsletterStatus(jid, st.key.id);

// list statuses and updates (views, reactions)
const { statuses } = await sock.getNewsletterStatuses(jid, { count: 20 });
const updates = await sock.getNewsletterStatusUpdates(jid, { count: 20 });
```

- Supported content: text, image, video, gif, audio. Documents and stickers are rejected.
- WhatsApp Web itself only posts image and video statuses; audio and gif may be rejected by the server.
- Media is uploaded through the channel upload path automatically. The result has `newsletterStatusServerId` and `newsletterStatusAck`.
- Options: `ackTimeoutMs` (default 20000), `resolveServerId: false`, `statusAttribution: false`, `mediaId` (already-uploaded media handle).

---

### More Message Types (v1.1.9)

**Rich message (AI rich response):**

```js
await sock.sendMessage(jid, {
  richMessage: {
    title: "Answer",
    text: "See [Google](https://google.com)",
    code: { language: "javascript", code: "const a = 1" },
    footer: "t3-baileys",
    // optional: edit the message after it is sent
    editrich: { delay: 2000, text: "Updated answer" },
  },
});
```

Other `richMessage` fields: `table`, `html`, `image`, `images`, `imageV2`, `video`, `productSingle`, `productMultiple`, `post`, `reels`, `hscroll`, `hscrollV2`, `footerActionV2`, `sources`, `suggestions`, `tip`, `inline_entities`, `response_id`.

**Raw message** (sent as-is):

```js
await sock.sendMessage(jid, { rawMessage: { conversation: "raw text" } });
```

**Image poll:**

```js
await sock.sendMessage(jid, {
  photoPoll: {
    name: "Pick a menu",
    selectableCount: 1,
    values: [
      { name: "Fried rice", image: { url: "./rice.jpg" } },
      { name: "Noodles", image: { url: "./noodles.jpg" } },
    ],
  },
});
```

**Buttons with a location header** (thumbnail is a URL or Buffer; needs the optional `jimp` package):

```js
await sock.sendMessage(jid, {
  buttonLocation: {
    text: "Our office",
    footer: "Terri",
    title: "Head office",
    address: "Example St. 1",
    thumbnail: "https://example.com/map.jpg",
    buttons: [
      { id: "route", text: "Route" },
      { id: "menu", text: "Menu", type: "single_select", params: { title: "Menu", sections: [] } },
    ],
  },
});
```

**`ai` option on `relayMessage()`:**

```js
await sock.relayMessage(jid, message, { messageId, ai: true }); // adds <bot biz_bot="1"/>
```

**In-memory store:**

```js
import { makeInMemoryStore } from "t3-baileys";

const store = makeInMemoryStore({});
store.bind(sock.ev);
store.writeToFile("./store.json");
```

---

### Newsletter Methods

```js
// Resolve channel URL to metadata
const info = await sock.cekIDSaluran("https://whatsapp.com/channel/xxxxx");
console.log(info.name, info.subscribers);

// Bulk follow multiple channels
await sock.newsletterMultipleFollow("id1@newsletter id2@newsletter");

// Fetch all subscribed channels
const channels = await sock.newsletterFetchAllSubscribe();

// Generic action (follow/unfollow/mute/unmute)
await sock.newsletterAction("id@newsletter", "follow");

// Create newsletter
const nl = await sock.newsletterCreate("My Channel", "Description");

// Update newsletter
await sock.newsletterUpdate("id@newsletter", { name: "New Name" });

// Get subscriber count
const { subscribers } = await sock.newsletterSubscribers("id@newsletter");

// Get metadata
const meta = await sock.newsletterMetadata("jid", "id@newsletter");

// Follow / Unfollow
await sock.newsletterFollow("id@newsletter");
await sock.newsletterUnfollow("id@newsletter");

// Mute / Unmute
await sock.newsletterMute("id@newsletter");
await sock.newsletterUnmute("id@newsletter");

// Update name / description / picture
await sock.newsletterUpdateName("id@newsletter", "New Name");
await sock.newsletterUpdateDescription("id@newsletter", "New Desc");
await sock.newsletterUpdatePicture("id@newsletter", mediaUpload);
await sock.newsletterRemovePicture("id@newsletter");

// React to message
await sock.newsletterReactMessage("id@newsletter", serverId, "👍");

// Fetch messages
const msgs = await sock.newsletterFetchMessages("id@newsletter", 50, 0, 0);

// Admin operations
const count = await sock.newsletterAdminCount("id@newsletter");
await sock.newsletterChangeOwner("id@newsletter", newOwnerJid);
await sock.newsletterDemote("id@newsletter", userJid);
await sock.newsletterDelete("id@newsletter");
```

---

### Group Methods

```js
// Fetch group metadata
const meta = await sock.groupMetadata("id@g.us");

// Create group
const group = await sock.groupCreate("My Group", ["628xxx@s.whatsapp.net"]);

// Leave group
await sock.groupLeave("id@g.us");

// Update subject / description
await sock.groupUpdateSubject("id@g.us", "New Subject");
await sock.groupUpdateDescription("id@g.us", "New Description");

// Participant actions: add, remove, promote, demote
const result = await sock.groupParticipantsUpdate(
  "id@g.us",
  ["628xxx@s.whatsapp.net"],
  "add", // 'remove' | 'promote' | 'demote'
);

// Handle join requests
const requests = await sock.groupRequestParticipantsList("id@g.us");
await sock.groupRequestParticipantsUpdate(
  "id@g.us",
  ["628xxx@s.whatsapp.net"],
  "approve",
);

// Invite code
const code = await sock.groupInviteCode("id@g.us");
await sock.groupRevokeInvite("id@g.us");
await sock.groupAcceptInvite("ABCDE12345");
const info = await sock.groupGetInviteInfo("ABCDE12345");

// Settings: announcement, not_announcement, locked, unlocked
await sock.groupSettingUpdate("id@g.us", "announcement");
await sock.groupSettingUpdate("id@g.us", "locked");

// Member add mode / Join approval
await sock.groupMemberAddMode("id@g.us", "admin_add");
await sock.groupJoinApprovalMode("id@g.us", "on");

// Toggle disappearing messages
await sock.groupToggleEphemeral("id@g.us", 86400); // 24h

// Fetch all participating groups
const groups = await sock.groupFetchAllParticipating();

// Update member label
await sock.updateMemberLabel("id@g.us", "VIP");
```

---

### Community Methods

```js
// Fetch community metadata
const meta = await sock.communityMetadata("communityid@g.us");

// Create community
const community = await sock.communityCreate(
  "Our Community",
  "Community description",
);

// Create a subgroup under a community
const subgroup = await sock.communityCreateGroup(
  "Announcements",
  ["628xxx@s.whatsapp.net"],
  "communityid@g.us",
);

// Link / unlink an existing group
await sock.communityLinkGroup("groupid@g.us", "communityid@g.us");
await sock.communityUnlinkGroup("groupid@g.us", "communityid@g.us");

// Fetch linked groups
const linked = await sock.communityFetchLinkedGroups("communityid@g.us");

// Invite handling
const code = await sock.communityInviteCode("communityid@g.us");
await sock.communityRevokeInvite("communityid@g.us");
await sock.communityAcceptInvite(code);
const inviteInfo = await sock.communityGetInviteInfo(code);

// Requests / participants
const requests =
  await sock.communityRequestParticipantsList("communityid@g.us");
await sock.communityRequestParticipantsUpdate(
  "communityid@g.us",
  ["628xxx@s.whatsapp.net"],
  "approve",
);
await sock.communityParticipantsUpdate(
  "communityid@g.us",
  ["628xxx@s.whatsapp.net"],
  "add",
);

// Settings
await sock.communityUpdateSubject("communityid@g.us", "New Subject");
await sock.communityUpdateDescription("communityid@g.us", "New Description");
await sock.communityToggleEphemeral("communityid@g.us", 86400);
await sock.communitySettingUpdate("communityid@g.us", "announcement");
await sock.communityMemberAddMode("communityid@g.us", "admin_add");
await sock.communityJoinApprovalMode("communityid@g.us", "on");

// Leave / list all
await sock.communityLeave("communityid@g.us");
const communities = await sock.communityFetchAllParticipating();
```

---

### Business Methods

```js
// Catalog
const { products, nextPageCursor } = await sock.getCatalog({
  jid: "628xxx@s.whatsapp.net",
  limit: 10,
});

const { collections } = await sock.getCollections("628xxx@s.whatsapp.net", 10);

// Orders
const order = await sock.getOrderDetails(orderId, tokenBase64);

// Product CRUD
const product = await sock.productCreate({
  name: "Premium Package",
  description: "Official premium plan",
  price: 150000,
  currency: "IDR",
  originCountryCode: "ID",
  images: [mediaUpload],
});

await sock.productUpdate(product.id, {
  name: "Premium Package Plus",
  description: "Official premium plan plus",
  price: 175000,
  currency: "IDR",
  images: [mediaUpload],
});

await sock.productDelete([product.id]);

// Business profile
await sock.updateBusinessProfile({
  address: "Jakarta, Indonesia",
  description: "Official store",
  websites: ["https://example.com"],
  email: "hello@example.com",
  hours: {
    timezone: "Asia/Jakarta",
    days: [{ day: "mon", mode: "open_24h" }],
  },
});

// Legacy alias is still available for backward compatibility
await sock.updateBussinesProfile({
  description: "Legacy alias still works",
});

await sock.updateCoverPhoto(mediaUpload);
await sock.removeCoverPhoto(coverId);

// Quick replies
await sock.addOrEditQuickReply({
  shortcut: "hello",
  message: "Hello from business account",
});

await sock.removeQuickReply(timestamp);
```

---

### Chat & Profile Methods

```js
// Profile picture
const url = await sock.profilePictureUrl(jid, "image");
await sock.updateProfilePicture(jid, mediaUpload);
await sock.removeProfilePicture(jid);

// Profile name / status
await sock.updateProfileName("My Name");
await sock.updateProfileStatus("Available");

// Presence
await sock.sendPresenceUpdate("available", jid);
await sock.presenceSubscribe(jid);

// Read receipts
await sock.readMessages([msg.key]);
await sock.sendReceipt(jid, participant, [msgId], "read");

// Block / Unblock
await sock.updateBlockStatus(jid, "block");
await sock.updateBlockStatus(jid, "unblock");

// Fetch blocklist
const list = await sock.fetchBlocklist();

// Chat modifications
await sock.chatModify(
  {
    archive: true,
    lastMessageOrig: msg,
    lastMessage: msg,
  },
  jid,
);

// Star messages
await sock.star(jid, [{ id: msgId, fromMe: true }], true);

// Contact management
await sock.addOrEditContact(jid, { displayName: "Name" });
await sock.removeContact(jid);

// Labels
await sock.addChatLabel(jid, labelId);
await sock.removeChatLabel(jid, labelId);
await sock.addMessageLabel(jid, messageId, labelId);

// App state sync
await sock.resyncAppState(["regular", "critical_block"], true);

// Business profile
const biz = await sock.getBusinessProfile(jid);
```

---

### Privacy Settings

```js
await sock.updateLastSeenPrivacy("all"); // 'all' | 'contacts' | 'contact_blacklist' | 'nobody'
await sock.updateOnlinePrivacy("all"); // 'all' | 'match_last_seen'
await sock.updateProfilePicturePrivacy("contacts");
await sock.updateStatusPrivacy("contacts");
await sock.updateReadReceiptsPrivacy("all"); // 'all' | 'none'
await sock.updateGroupsAddPrivacy("all"); // 'all' | 'contacts'
await sock.updateMessagesPrivacy("all"); // 'all' | 'contacts' | 'nobody'
await sock.updateCallPrivacy("everyone");
await sock.updateDefaultDisappearingMode(86400);
await sock.updateDisableLinkPreviewsPrivacy(true);
```

---

## 📡 Event Reference

```js
sock.ev.on('connection.update', ({ connection, lastDisconnect, qr, isNewLogin, receivedPendingNotifications, isOnline }) => {})
sock.ev.on('creds.update', (update) => {})
sock.ev.on('messaging-history.set', ({ chats, contacts, messages, isLatest }) => {})
sock.ev.on('chats.upsert', (chats) => {})
sock.ev.on('chats.update', (updates) => {})
sock.ev.on('chats.delete', (jids) => {})
sock.ev.on('contacts.upsert', (contacts) => {})
sock.ev.on('contacts.update', (updates) => {})
sock.ev.on('messages.upsert', ({ messages, type }) => {})
sock.ev.on('messages.update', (updates) => {})
sock.ev.on('messages.delete', (keys) => {})
sock.ev.on('messages.reaction', (reactions) => {})
sock.ev.on('message-receipt.update', (updates) => {})
sock.ev.on('groups.update', (updates) => {})
sock.ev.on('group-participants.update', (update) => {})
sock.ev.on('group.join-request', (update) => {})
sock.ev.on('call', (calls) => {})
sock.ev.on('labels.edit', (label) => {})
sock.ev.on('labels.associations', ({ associated, label, type }) => {})
sock.ev.on('newsletter.update', (updates) => {})
sock.ev.on('newsletter.follow', (jid) => {})
sock.ev.on('newsletter.unfollow', (jid) => {})
sock.ev.on('settings.update', ({ isAutoEmojiEnabled, isReadReceiptsEnabled, ... }) => {})
```

---

## 🔧 Utility Exports

```js
import {
  // Auth
  useMultiFileAuthState,
  makeCacheableSignalKeyStore,
  makeIdleTtlCache,
  initAuthCreds,
  BufferJSON,
  fetchLatestBaileysVersion,
  getAuthStateStats,
  pruneAuthState,

  // RoseDB / security / helpers (v1.1.17)
  useRoseDBAuthState,
  createRoseDBStore,
  createMultiSessionManager,
  ConnectionSecurityGuard,
  MessageSecurityGuard,
  ResourceQuotaGuard,
  attachStealthGuard,
  makeHelper,
  createSocketCaller,
  makeMcpServer,
  signalConvert,

  // Code tokenization
  tokenizeCode,
  tokenizeCodeV2,
  CodeHighlightType,
  RichSubMessageType,

  // Rich message generators
  generateTableContent,
  generateTableContentV2,
  toTableMetadataV2,
  generateListContent,
  generateCodeBlockContent,
  generateCodeBlockContentV2,
  generateLinkContent,
  generateLinkContentV2,
  generateRichMessageContent,
  generateLatexContent,
  generateLatexImageContent,
  generateLatexInlineImageContent,
  generateUnifiedResponseContent,
  captureUnifiedResponse,

  // Rich message builders
  buildRichContextInfo,
  buildBotForwardedMessage,

  // Sticker pack helper
  makeStickerPack,

  // Media processing helpers
  transcodeAudioToOggOpus,
  compressImageIfNeeded,
  compressVideoIfNeeded,

  // Language keyword sets
  JS_KEYWORDS,
  PYTHON_KEYWORDS,
  GO_KEYWORDS,
  LUA_KEYWORDS,
  BASH_KEYWORDS,
  LANGUAGE_KEYWORDS,

  // Crypto
  Curve,
  signedKeyPair,
  aesEncryptGCM,
  aesDecryptGCM,

  // JID utilities
  jidEncode,
  jidDecode,
  jidNormalizedUser,
  areJidsSameUser,
  isJidGroup,
  isJidNewsletter,
  isLidUser,
  isPnUser,
  isJidBot,
  isJidMetaAI,
  isJidBroadcast,
  isJidStatusBroadcast,

  // Connection
  DisconnectReason,
  Browsers,

  // Dugong (advanced message types)
  Dugong,

  // Types
  WASocket,
} from "t3-baileys";
```

> [!NOTE]
> In this build, some advanced helper typings may appear first in `lib/Socket/messages-send.d.ts` before they are reflected everywhere else in aggregated socket declarations. If your editor autocomplete lags behind runtime behavior, inspect `lib/Socket/messages-send.js` and `lib/Utils/rich-messages.d.ts` for the most complete helper surface.

---

## 🏗️ Building This Package

This repository ships compiled files, but it still includes the build script used to emit/update `lib/`.

```bash
npm install
npm run build
```

What the build does:

- runs TypeScript with `tsconfig.build.json`
- emits JavaScript and declaration files into `lib/`
- runs `tsc-esm-fix` so generated ESM imports resolve cleanly

Important build notes:

- `tsconfig.json` is authoring-oriented and uses `noEmit: true`
- `tsconfig.build.json` flips emit back on and excludes test files
- published package files are limited to `lib/**/*` and `WAProto/**/*`

### Running Tests

```bash
npm install
npm test
```

This runs the smoke tests in `test/` using Node's built-in test runner (`node --test`) — no extra test framework dependency required. Covers the interactive message builders (`Button`, `ButtonV2`, `Carousel`; the `Carousel` test stubs the media-upload path so it runs without `sharp`, `ffmpeg`, or network access), atomic writes, auth-state pruning, the Signal converter, the MCP server, the noise session and the zapo infrastructure helpers.

---

## 🔀 Differences from Official Baileys

| Area                 | Official Baileys v7 | t3-baileys                            |
| -------------------- | ------------------- | ---------------------------------------- |
| Interactive messages | No native support   | Full support via Dugong                  |
| Album messages       | Not supported       | Multi-media albums                       |
| AI Rich Response     | Not available       | Table, code block, rich text             |
| Table V1             | Not available       | Basic table with headers                 |
| Table V2             | Not available       | Unified response + GenATableUXPrimitive  |
| Code Block V1        | Not available       | Syntax highlighting (JS/TS/Python)       |
| Code Block V2        | Not available       | Unified response + 6 languages           |
| Link Message         | Not available       | Inline embeds + citations + verification |
| Business nodes       | Manual injection    | Auto-inject on relay                     |
| Newsletter extras    | Basic only          | Auto-follow, bulk follow, URL resolve    |
| Button detection     | Not available       | `getButtonType()` auto-detect            |
| Payment messages     | Not supported       | Full support                             |
| Event messages       | Basic               | Enhanced all fields                      |
| Status mentions      | Not available       | `sendStatusMention()` / `sendStatusMentions()` |
| Product messages     | Not supported       | Catalog + buttons                        |
| LID support          | Basic               | Full LID↔PN mapping + session migration  |
| Identity changes     | No handling         | Debounced session refresh                |
| Message retry        | Basic               | `MessageRetryManager` with cache         |
| Auth storage         | JSON files          | + encrypted RoseDB, SQLite, single-file  |
| Multi-session        | Manual              | `createMultiSessionManager()`            |
| Security guards      | Not available       | Connection / message / quota guards      |
| MCP                  | Not available       | `makeMcpServer()`                        |

---

## 🤝 Contributing

1. Fork this repo
2. Create a branch (`git checkout -b feature/name`)
3. Commit changes (`git commit -m 'feat: add feature'`)
4. Run `npm test` and make sure it passes (see [Running Tests](#running-tests))
5. Push to branch (`git push origin feature/name`)
6. Open a Pull Request

---

## 🙏 Credits

`t3-baileys` is built on top of [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys), the open-source WhatsApp Web API library. This package is a modded/rebranded distribution with additional features (interactive messages, VoIP, AI Rich responses, and more) layered on top of that core.

## 📄 License

MIT © [Terri](https://github.com/t3rri-1)

> [!CAUTION]
> This library is for **educational purposes**. Ensure compliance with WhatsApp Terms of Service.

---

<div align="center">

**Made by Terri**

[⭐ Star this repo](https://github.com/t3rri-1/Baileys) · [🐛 Report Bug](https://github.com/t3rri-1/Baileys/issues)

</div>
