# Voxa: free voice dictation for Windows, Linux Mint, and Bazzite

**Hold a key. Speak. Let go.** Clean text lands wherever your cursor is.
Use it for essays, code, and talking to your AI. You speak about 3x faster than you type.

## [⬇ Download for Windows](../../releases/latest)

Click the link, then download **Voxa-Windows.zip** under *Assets*.

## [⬇ Download for Linux](../../releases/latest)

Click the link, then download the Linux build under *Assets* — `.AppImage`,
`.deb` (Mint/Ubuntu), or `.rpm` (Bazzite/Fedora). See the Linux sections
below for setup.

## Features

Hold to talk · Hands-free (double-tap to lock) · Auto clean-up · Backtrack ("2, actually 3") · Smart lists · Voice commands ("new line", "press enter") · Command Mode ("Hey Voxa, make this formal") · Styles · Dictionary · Snippets · Any language · Mic picker · Usage bar

## Setup (Windows, 2 minutes)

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

Wayland sessions: see the Bazzite section below.

## Linux (Bazzite, GNOME Wayland)

Voxa also runs on Bazzite (Fedora-based, immutable) under GNOME/Wayland. On
Wayland there is no X11 `xdotool` pasting into native apps, so Voxa detects
the session at runtime and switches automatically: on X11 it keeps using
`xdotool`, on Wayland it puts text on the clipboard with `wl-copy` and sends
Ctrl+V with `ydotool` (real keystrokes via `/dev/uinput`). The tray icon
works out of the box (Bazzite ships the AppIndicator extension).

1. **Enable the key-injection daemon as your user (once).** `ydotool`,
   `xdotool`, `wl-clipboard` and `python3` already ship with Bazzite. Do
   **not** use the packaged system service (`sudo systemctl enable ydotool`):
   it runs as root and listens on `/tmp/.ydotool_socket` with mode 0600,
   which your user cannot reach. Run `ydotoold` as a user service instead so
   its socket lands in your runtime dir where Voxa looks for it:

   ```
   sudo systemctl disable --now ydotool 2>/dev/null
   mkdir -p ~/.config/systemd/user
   cat > ~/.config/systemd/user/ydotool.service <<'EOF'
   [Unit]
   Description=ydotoold (Voxa user service)

   [Service]
   ExecStart=/usr/bin/ydotoold
   Restart=always

   [Install]
   WantedBy=default.target
   EOF
   systemctl --user daemon-reload
   systemctl --user enable --now ydotool
   ls -l "$XDG_RUNTIME_DIR/.ydotool_socket"   # expect a socket owned by you
   ```

   This relies on logind's `/dev/uinput` uaccess ACL for your active
   session, so no `input` group or root daemon is needed for pasting.

2. **Download a build** from *Releases* — either the `.AppImage`
   (`chmod +x Voxa-*.AppImage && ./Voxa-*.AppImage`) or the `.rpm`
   (`rpm-ostree install ./Voxa-*.rpm`, then reboot once).

3. **Talk-key permissions (first run only):** the key watcher reads
   `/dev/input`. On Bazzite the `input` group is served by systemd's user
   database and `usermod` does not stick (its `/etc/group` is a stub), so
   grant your session access with a udev rule instead:

   ```
   echo 'SUBSYSTEM=="input", KERNEL=="event*", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/99-voxa-input.rules
   sudo udevadm control --reload-rules
   sudo udevadm trigger --subsystem-match=input
   getfacl /dev/input/event* 2>/dev/null | grep yourusername   # expect an ACL entry
   ```

   logind then grants your active desktop session read access — no
   logout/login needed. (On Mint/Ubuntu the classic `sudo usermod -aG
   input "$USER"` + re-login works instead; Voxa also retries through
   `sg input` automatically when your session predates a group change.)

4. Paste a free Groq key into Settings, pick your talk key, then hold it,
   speak, and release. Modifier combos (like Ctrl+Alt) work best as a talk
   key, as on X11: the key is watched globally but not swallowed.

## Build it yourself

```
npm install
npm start          # run
npm run dist       # build Windows (run on Windows)
npm run dist:linux # build Linux AppImage + deb + rpm (run on Linux, or via GitHub Actions)
```
