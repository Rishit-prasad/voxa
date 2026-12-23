# Voxa: free voice dictation for Windows

**Hold a key. Speak. Let go.** Clean text lands wherever your cursor is.
Use it for essays, code, and talking to your AI. You speak about 3x faster than you type.

## [⬇ Download for Windows](../../releases/latest)

Click the link, then download **Voxa-Windows.zip** under *Assets*.

## Features

Hold to talk · Hands-free (double-tap to lock) · Auto clean-up · Backtrack ("2, actually 3") · Smart lists · Voice commands ("new line", "press enter") · Command Mode ("Hey Voxa, make this formal") · Styles · Dictionary · Snippets · Any language · Mic picker · Usage bar

## Setup (2 minutes)

1. **Unzip** the download and open `Voxa.exe`.
   If Windows shows a blue warning, click **More info**, then **Run anyway**. It shows because the app isn't code-signed.
2. **Paste a free Groq key** into Settings. Get one at [console.groq.com/keys](https://console.groq.com/keys).
3. **Pick your talk key.** Click the Talk key box and press the key you want. That key stops typing while it's bound, so choose one you never use.
4. **Hold the key, speak, release.** Your text pastes at the blinking cursor in any app.

Closing the window keeps Voxa running in the system tray. Right-click the tray icon to quit.

## Privacy

Voxa runs on your PC. Audio is sent to Groq only to be transcribed, using your own key.

## Linux (Mint/Ubuntu, X11)

This fork adds Linux support. It targets X11 sessions (e.g. Linux Mint 27 with Cinnamon on X11).

1. **Install the runtime helpers** Voxa uses to paste text and watch for your talk key:

   ```
   sudo apt install xdotool xclip python3
   ```

2. **Download a build** from *Releases* — either the `.AppImage`
   (`chmod +x Voxa-*.AppImage && ./Voxa-*.AppImage`) or the `.deb`
   (`sudo apt install ./Voxa-*.deb`).
3. **Talk-key permissions (first run only):** the key watcher reads `/dev/input`.
   If the status line says the key listener is not running, add your user to the
   `input` group and log out/in once:

   ```
   sudo usermod -aG input "$USER"
   ```

4. Paste a free Groq key into Settings, pick your talk key, then hold it, speak,
   and release. Modifier combos (like Ctrl+Alt) work best as a talk key on Linux:
   the key is watched globally but not swallowed, so a normal letter key would
   also type into the focused app.

Wayland sessions are not supported yet.

## Build it yourself

```
npm install
npm start          # run
npm run dist       # build Windows (run on Windows)
npm run dist:linux # build Linux AppImage + deb (run on Linux, or via GitHub Actions)
```
