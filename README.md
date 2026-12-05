# RNode Web Flasher - Arduino Nesso N1

Web flasher for the Arduino Nesso N1 (ESP32-C6 + SX1262) running the
community RNode Firmware port.

This is a fork of [liamcottle/rnode-flasher](https://github.com/liamcottle/rnode-flasher)
(MIT) reduced to a Nesso-only deployment. The flasher code and the network
tools are upstream work by Liam Cottle. Firmware, source and support:
[chinderdelis/rnode-arduino-nesso-n1](https://github.com/chinderdelis/rnode-arduino-nesso-n1).

Live flasher: https://nesso-rnode-flasher.pages.dev

> This is an unofficial community project. It is not affiliated with,
> sponsored by, or endorsed by Arduino, Reticulum, or the RNode authors.

## What it does

- Detects a connected RNode over Web Serial.
- Updates the RNode application image on the Arduino Nesso N1 at `0x10000`.
- Keeps the bootloader, partition table and provisioning data intact.
- Exposes the upstream RNode tools: Detect, reboot, read display, dump/wipe
  EEPROM, Bluetooth controls, TNC settings and display rotation.

The flasher writes the application partition only. The device must already run
RNode firmware and be provisioned. First-time installation or conversion from
another firmware requires a factory flash and the provisioning tool, which are
documented in the firmware repository.

## Firmware

The deployment pins firmware `1.86` and serves a hash-verified copy from
`firmware/1.86/rnode_firmware_nesso_n1.zip` (same origin). The source of truth
is the release:

- https://github.com/chinderdelis/rnode-arduino-nesso-n1/releases/tag/nesso-n1-fw-1.86

The zip SHA-256 is
`7666de1e118ed34cc9a19b351c92b773a9a0b4aef3cd647296015acc96f1fe91`.

Downloading GitHub release assets directly from the browser is blocked by CORS,
which is why the file is synced at build time and served same-origin.

## Requirements

- Chrome or Edge with Web Serial support (or a browser with
  `web-serial-polyfill`).
- An Arduino Nesso N1 already running and provisioned with RNode firmware.

## Usage

1. Open the deployed flasher in Chrome or Edge.
2. Select `Arduino Nesso N1`.
3. Select the model (`868 MHz / 915 MHz` or `433 MHz`). This is informational
   for application updates; the EEPROM model is not changed.
4. Leave the file input empty to use the bundled firmware, or select a
   compatible `.zip`.
5. Click `Flash Now` and choose the serial port.

## Update the firmware

Edit `scripts/sync-firmware.mjs` to change `RELEASE_TAG`, `VERSION`, `ASSET`
and `SHA256`, then run:

```bash
node scripts/sync-firmware.mjs
```

Commit the updated `firmware/<version>/` asset and deploy again with
`npm run deploy`.

## Local development

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in Chrome or Edge.

## Deploy on Cloudflare Pages

The deployment is a static site. Build a clean tree containing only the files
needed by the flasher, then deploy it:

```bash
npm run build:static
wrangler pages deploy dist --project-name nesso-rnode-flasher --branch master
```

`npm run deploy` runs both steps. The project name is `nesso-rnode-flasher`
and the production URL is https://nesso-rnode-flasher.pages.dev.

Do not deploy the repository root: it also contains `.git`, scripts and
developer files. Make sure `firmware/1.86/rnode_firmware_nesso_n1.zip` is
present in `dist/`.

## License

The flasher code is MIT, see `LICENSE`. The RNode firmware is
GPL-3.0-or-later; see `NOTICE` and the firmware repository. `esptool-js` is
Apache-2.0, see `js/esptool-js@0.5.7/LICENSE`.

## Credits

- [liamcottle/rnode-flasher](https://github.com/liamcottle/rnode-flasher) by
  Liam Cottle (MIT).
- [RNode_Firmware](https://github.com/markqvist/RNode_Firmware) by Mark Qvist
  (GPL-3.0-or-later).
- [esptool-js](https://github.com/espressif/esptool-js) by Espressif
  (Apache-2.0).

## Italiano

Flasher web non ufficiale per l'Arduino Nesso N1 con il port community del
firmware RNode. E' un fork di `liamcottle/rnode-flasher` limitato al solo
Nesso; firmware e supporto sono in `chinderdelis/rnode-arduino-nesso-n1`.

- Aggiorna solo l'applicazione a `0x10000` e conserva bootloader, tabella
  partizioni e provisioning.
- Il dispositivo deve eseguire gia' RNode ed essere provisionato. La prima
  installazione richiede un flash factory e lo strumento di provisioning
  descritti nel repository del firmware.
- Firmware `1.86` bloccato e verificato con SHA-256, servito same-origin.
- Per aggiornare il firmware modificare `scripts/sync-firmware.mjs` e lanciare
  `node scripts/sync-firmware.mjs`, poi rideployare.
- Uso: aprire la pagina in Chrome/Edge, scegliere `Arduino Nesso N1`, scegliere
  il modello, lasciare vuoto il campo file e premere `Flash Now`.
- Deploy statico su Cloudflare Pages con `npm run deploy` (progetto
  `nesso-rnode-flasher`, URL https://nesso-rnode-flasher.pages.dev). Viene
  pubblicata solo la cartella `dist/`, non la root del repository.
- Progetto non affiliato ad Arduino, Reticulum o agli autori di RNode.
