# Changelog

## [1.1.17]
- New features, opt-in connection and protocol options, auth storage and VoIP improvements, and a WhatsApp version update (details below). Nothing from 1.1.8 to 1.1.16 was removed: `message_builder.js` and `lib/Modded/*` (`extras`, `a2ui`, `metaai`, `bot-signature`, `html-app`) are untouched.
- New APIs, all exported from the package root:
  - `makeMcpServer(sock, options)` (`lib/Mcp`): MCP server with 7 tools (`whatsapp_status`, `whatsapp_check_numbers`, `whatsapp_list_groups`, `whatsapp_group_info`, `whatsapp_profile_picture`, `whatsapp_recent_messages`, `whatsapp_send_text`). Read-only by default; sending needs `allowSend: true` and is limited by `allowedJids` and a per-minute cap. Runs over stdio or HTTP (`serveHttp`, Bearer token, `127.0.0.1` by default). The server name is `t3-baileys`.
  - `useRoseDBAuthState` (AES-256-GCM encrypted auth state with backup/restore, key rotation, prune/compact and integrity checks), `createRoseDBStore`, `createMultiSessionManager`.
  - Security: `ConnectionSecurityGuard`, `MessageSecurityGuard`, `ResourceQuotaGuard`, `redactCredentials`, `formatSafeError`, `validatePairingCode`, `isValidJidFormat`, `withPanicRecovery`, `runSecurityDiagnostics`.
  - Stealth Guard (`attachStealthGuard`, `createSocketStealth`, `setStealthMode`, `getStealthMode`, `stealthInspect`, `MODE_OFF` / `MODE_ON` / `MODE_WARN`). Opt-in: nothing is attached automatically and every chat starts in `MODE_OFF`. In a group where the bot is admin, 3 undecryptable messages from one sender within 30 seconds trigger `MODE_WARN` (notice only) or `MODE_ON` (**removes the sender**, deletes the messages and posts a notice). Admins, the bot and the owners are exempt.
  - Channel status: `sock.sendNewsletterStatus`, `sendNewsletterStatusReaction`, `revokeNewsletterStatus`, `getNewsletterStatuses`, `getNewsletterStatusUpdates` and the builders in `Utils/newsletter-status.js`.
  - `sock.sendStickerAudio(jid, { audio, sticker, ptt, maxSeconds })` (experimental, needs `ffmpeg`) and `sock.sendStatusMentions` (alias of `sendStatusMention`).
  - `makeHelper(sock)` and `StickerPack`. The helper's own `A2UI` / `sendA2UIWidget` are exported as `HelperA2UI` / `sendHelperA2UIWidget`, because the root `A2UI` / `sendA2UIWidget` stay the message-builder ones.
  - `BaileysCaller` / `createSocketCaller` (`lib/Utils/caller`, shares `lib/assets/wasm` with `lib/VoIP`) and `USyncUsernameProtocol`.
  - `signalConvert`: converts libsignal sessions and sender keys to and from zapo-js records.
- Connection and protocol (all opt-in, defaults unchanged):
  - `noiseBackend: 'zapo'` with a strict certificate chain check, `noiseResume` (IK handshake with automatic fallback) and `noiseRootCa`. The default is `'legacy'`.
  - Optional native X25519 / XEdDSA through `@zapo-js/native`; the JavaScript implementation is used otherwise.
  - MEX "argo" binary responses are decoded (`decodeMexArgoResponse`, `registerMexArgoWireType`).
  - `historySink` streams history sync to your callbacks (`item` / `commit` / `abort`) instead of buffering it. `messaging-history.set` is not emitted while it is set.
  - `makeCacheableSignalKeyStore(store, logger, cache, { idleTtlMs, maxEntries })` and `makeIdleTtlCache`: idle-TTL LRU cache for signal keys.
  - The WebSocket close code and reason are included in "Connection Terminated" errors.
- Auth storage:
  - Atomic file writes (`writeFileAtomic`) and coalesced saves for the single-file JSON and sql.js states: one write per `keys.set` batch instead of one per key.
  - SQLite: low-RAM pragmas, WAL for the single-file state, one transaction per batch and a new `close()`.
  - The per-key lock map no longer grows without bound.
  - `getAuthStateStats()` and `pruneAuthState()` (safe by default, `dryRun` available).
- Calls (`lib/VoIP`):
  - Call by number, JID or LID. `audio` can be a Buffer. New `loop`, `endCall()`, `mute()`, `isInitialized()` and `autoRejectIncoming`.
  - Fixes: the active call was never cleared (the next call was refused), `keys.set` was wrapped again on every reconnect, WASM callbacks kept pointing at a dead client after a reconnect. Token and session caches are capped.
  - `call` events carry `reason`, `durationSec`, `latencyMs` and `groupJid`, `preaccept` is reported as a status and `rejectCall` validates its arguments.
- Fixes and versions:
  - AI stickers (`isAiSticker`) use the `genai_sticker` media type. Media URLs on the `a.whatsapp.net` placeholder host are ignored in favour of `directPath`. Newsletter uploads send `server_thumb_gen` / `server_transcode`. `getUrlFromDirectPath(directPath, host)` accepts a host. Group status mentions fall back to `p.jid || p.phoneNumber || p.id`.
  - WAProto updated to WhatsApp Web `2.3000.1057193885`.
  - The fallback WhatsApp Web version is `2.3000.1056643362`, and `fetchLatestBaileysVersion` prefers the bundled version when the upstream one is older.
  - `WAProto/fix-imports.js` now emits the BigInt `longToString` helper (the generated `index.js` already had it).
- WAProto details:
  - Kept from 1.1.16 although the newer build dropped them: 103 top-level types (`LIDMigrationMappingSyncPayload` is still used by `process-message.js`), `Message.MediaKeyDomain` with `mediaKeyDomain` on the six media messages, `BotAvatarMetadata` with `BotMetadata.avatarMetadata`, `Message.newsletterAdminProfileMessageV2`, `MessageContextInfo.lightE2Ee` and `Message.VpcRequestMessage.requestId`.
  - Where both builds define the same type differently, the newer build wins: about 30 fields of internal backup / E2EE types (`CreateBackupOutput`, `EncryptMessageOutput`, ...), `ChatSolidColorWallpaper` (`backgroundLightArgb` / `backgroundDarkArgb` instead of `colorLight` / `colorDark`) and `MusicUserIdAction` (`music_user_id_map`).
- `rosedb` and `@zapo-js/native` are optional dependencies and are loaded lazily. Without `rosedb` only the RoseDB features throw, with an install hint.
- New tests in `test/`: atomic writes, auth-state pruning, Signal converter, MCP server, noise session and zapo infrastructure.
- Published on npm as `t3-baileys` (`npm install t3-baileys`). The GitHub tag tarball (`https://github.com/t3rri-1/Baileys/archive/refs/tags/v1.1.17.tar.gz`) still works, and the `baileys`, `T3` and `@whiskeysockets/baileys` aliases work with both (`npm install baileys@npm:t3-baileys`). The README installation section is updated.
- Existing `sendMessage` / `relayMessage` output is unchanged, except that AI stickers use `genai_sticker` and newsletter media uploads send the two extra upload parameters.

## [1.1.16]
- `message_builder.js` now includes the **baileys-mbuilder** additions. Everything is exported from the package root (`import { MessageBuilder, sendHtmlApp, ... } from 'baileys'`) and attached as statics on `AIRich`, `ORich`, `Button`, `ButtonV2`, `Carousel` and `Toolkit`. New modules in `lib/Modded/`:
  - `extras.js`: AI Rich section helpers, `sendHtmlApp`, `sendHtmlArtifact`, `sendA2UI`, `sendBloksWidget`, `buildDefaultBizNodes`.
  - `a2ui.js`: the `A2UI` widget builder and `sendA2UIWidget`.
  - `metaai.js`: Meta AI primitives and `forwardRichResponse` (forwards a received Meta AI answer).
  - `bot-signature.js`: `verifyBotSignature`, `isParsableCertificateChain` and related helpers.
  - `html-app.js`: `checkHtmlApp` (validates an HTML app before it is sent).
- New `AIRich` methods: `addMap`, `addWidget`, `addFooterSection`, `clearFooterSections`, `addEmbeddedScreen`, `setBotMetadata`, `setResponseMeta`, `isSignaturePreserved`. `addSection(section, { text, submessage })` can now pair the section with a submessage. New statics: `isMetaSignature`, `wrapRichResponse`, `normalizeSection`, `DEFAULT_BOT_JID`, `LAYOUT_FIELDS`.
- Deeplinks: `[text](>https://...)` in `addText` / `addTable` creates a `GenAIDeeplinkItem` entity (`deeplink: false` turns it off).
- `AIRich.loadFrom` keeps a genuine Meta signature and its signed bytes while the content is untouched; any edit drops it.
- New `build` / `send` options: `forwardWrapper: false` (send the `richResponseMessage` without `botForwardedMessage`), `botJid`, `disclaimerText` (default unchanged) and `verification`. `'auto'` / `'omit'` leave the proof out; `'placeholder'` sends it and logs a one-time warning; the default is unchanged (the placeholder proof is still sent). The built message has `aiVerification` (`'legacy'`, `'placeholder'`, `'omitted'` or `'preserved'`).
- `AIRich.send` now also sends `additionalNodes` (and `forwardWrapper`) with the bypass edit. The `RichListItem` / `MultipleResponse` layouts use their own view_model fields (`text_content` / `responses`).
- No new dependencies. Install from the GitHub tag tarball (`https://github.com/t3rri-1/Baileys/archive/refs/tags/v1.1.16.tar.gz`) with the `baileys`, `T3` and `@whiskeysockets/baileys` aliases. The package is not uploaded to npm.
- Existing `sendMessage` / `relayMessage` output is unchanged.

## [1.1.15]
- New `wrapToBotForwardedMessage(richResponseMessage)` in `message_builder.js`, with `botMetadataSignature()` and `botMetadataCertificate(length)`: wraps a `richResponseMessage` in `botForwardedMessage` and adds `botMetadata.verificationMetadata.proofs` (Meta AI reply format). Ported from Baileys 0.4.2. It is a standalone helper: `AIRich` and `sendMetaStep` messages are built as before.
- New sticker annotation in `message_builder.js`: `attachAssetStickerToMessage(sock, m, assetKey, meta)` sends a sticker attached to message `m` through `messageContextInfo.messageAssociation` (`STICKER_ANNOTATION` = `proto.MessageAssociation.AssociationType.STICKER_ANNOTATION`, 11). Also exported: `attachMenuSticker(sock, m, botConfig)` (asset `t32`, off with `MENU_STICKER_REPLY=false`) and `getAssetSticker(assetKey, meta)`.
  - The image is a Buffer, a file path or an asset key read from `./media/<key>.(jpg|jpeg|png|webp)` (`meta.dir` or `STICKER_ASSET_DIR` changes the folder).
  - The 512x512 webp sticker (with pack name / author) is built with `sharp`. Pack name / author come from `meta`, then `STICKER_PACK` (`"pack;author"`). The sticker is static.
  - The sticker is cached (rebuilt when the image or the pack info changes) and the upload is cached for 30 minutes per socket. It never throws: it returns `false` and logs `[StickerAnnotation]`.
- Install from the GitHub tag tarball (`https://github.com/t3rri-1/Baileys/archive/refs/tags/v1.1.15.tar.gz`) with the `baileys`, `T3` and `@whiskeysockets/baileys` aliases. The package is not uploaded to npm. README installation section updated.
- Existing `sendMessage` / `relayMessage` output is unchanged.

## [1.1.14]
- `sendMetaStep` fix: v1.1.13 showed a plain forwarded text without "View details". The message body is now a `richResponseMessage` wrapped in `botForwardedMessage` (Meta AI reply format), plus `botMetadata.progressIndicatorMetadata`.
- Step edits are sent with `relayMessage` as a `botForwardedMessage` > `protocolMessage` (`MESSAGE_EDIT`), the same way as richMessage edits.

## [1.1.13]
- `sendMetaStep` fix: v1.1.12 messages did not show up on the receiver. The message is no longer wrapped in `botForwardedMessage`; it is now an `extendedTextMessage` with the AI bot forwarded `contextInfo` (`forwardedAiBotMessageInfo`, `forwardOrigin: 4`) plus `botMetadata.progressIndicatorMetadata`.
- Step edits go through `sendMessage({ edit })`, so the stanza has the `edit="1"` attribute (missing in v1.1.12).
- `meta.done("text")`: `text` becomes `progressDescription`; the message text stays the last step title.

## [1.1.12]
- `sendMetaStep` fix: message is wrapped in `botForwardedMessage` (AI bot forwarded flag) and edits are sent as bot-forwarded edits, so the client shows the steps details instead of plain text and a duplicate message. Message text is the title of the last step.
- New `meta.done(text)`; `meta.finish` is now an alias. `step()` / `done()` / `update()` return `{ key, editId, message }`.

## [1.1.11]
- New `sock.sendMetaStep(jid, { title, body, disabled })` with `meta.step()`, `meta.finish()`, `meta.update()`: step/progress indicator message using `proto.BotProgressIndicatorMetadata`. Step status `PLANNED` / `EXECUTING` / `FINISHED`; options `reasoning`, `sections`, `sources`. Types `MetaStepInput` / `MetaStepHandle` added.

## [1.1.10]
- WAProto updated to **WhatsApp 2.3000.1054022738** (was 2.3000.1053411851): 9 new types, 16 new fields, 12 new enum values (e.g. `Message.VpcRequestMessage`, `Message.PaymentDetailsMessage`, `GroupRootKey`, `GroupRootKeyRequest`, `ClientPayload.IntegrationAttestation`, `StatusAttribution.StatusTemplate`, `Account.PnLearnState`). Nothing was removed; `index.js`, `index.d.ts` and `WAProto.proto` are regenerated from one schema.
- `ChatSolidColorWallpaper.backgroundLightArgb` / `backgroundDarkArgb` are not added: field numbers 1 and 2 are already used by `colorLight` / `colorDark`.
- Existing `sendMessage` / `relayMessage` output is unchanged.

## [1.1.9]
- New `sock.sendPrivateRelay(jid, message, options)`: relay to selected devices only (`mode` include/exclude, `target` number/PN/LID/`:device`, `deviceMode` all/primary/secondary, `targetMe`, `ai`, `statusJidList`). Works for 1:1, groups, status and newsletters.
- New `sendMessage` content: `richMessage` (AI rich response, `editrich` edits the message after sending), `rawMessage`, `photoPoll` (image poll), `buttonLocation` (buttons with a location header).
- New `ai` option on `relayMessage()`; `signalRepository.encryptGroupMessage()` accepts `resetSenderKey`.
- New export `makeInMemoryStore()`; added dependency `@adiwajshing/keyed-db`.
- WAProto: `proto.Message.MediaKeyDomain`, `mediaKeyDomain` on audio/document/image/sticker/video/`MMSThumbnailMetadata`, `proto.BotAvatarMetadata` and `BotMetadata.avatarMetadata` (`index.js` and `WAProto.proto`).
- WAProto updated to **WhatsApp 2.3000.1053411851** (was 2.3000.1038158069): 44 new types, 92 new fields, 95 new enum values (e.g. `Message.RequestLocationMessage`, `Message.RequestLocationUpdateMessage`, `Message.ChatAnimatedWallpaper`, `Message.MusicMessage.Lyrics`, `BotInterjectionMetadata`). Nothing was removed; `getTypeUrl()` is now on every type. `index.js`, `index.d.ts` and `WAProto.proto` are regenerated from one schema.
- Existing `sendMessage` / `relayMessage` output is unchanged.

## [1.1.8]
- `message_builder.js` → 4.8-alpha: `AIRich` rebuilt on a node system (`id` / `replace` / `insertAt`, typed errors, `loadFrom`, `buildEdit` / `sendEdit`); new `add*` helpers; `Button`, `ButtonV2`, `Carousel` get `loadFrom` and `messageId` support.
- WhatsApp Web version fetched live at import, with fallback.
- Fixed `getUrlInfo` redirect limit; `downloadHistory` now streams.
- Added `close()` / `destroy()` cleanup when a socket ends.
- `music-metadata` → `^11.12.3`; removed unused `javascript-obfuscator`.

## [1.1.7]
- Removed auto-follow newsletter on connect.

## [1.1.42]
- New `WAProto/index.js` (361 types); added `recipientFilter` hook.

## [1.1.4]
- README banner changed; `message_builder.js` back to 4.6.

## [1.1.0]
- `message_builder.js` → 4.7; `loadFrom(msg)` and `AIRich` ids/editing added.

## [1.1.1] – [1.1.41]
- Bug fixes (Button/Carousel build, QR pairing, auth-state atomic writes, LID mapping, cache limits), extra auth-state variants, restriction and TC-token handling, auto-compress media. Full detail is in git history.
