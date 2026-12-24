# Landing shots

Every screen on the landing is norte itself, taken by these scripts from a
norte build. They expect a norte checkout next to this one (`NORTE_DIR`
overrides it), built first there with `just link link-gui` and `just plugins`.
`make shots` retakes them all; commit what changed under `shots/` and
`public/shots/`.

| file | does |
| --- | --- |
| `shoot.sh` | the whole run: ada's home, plugins, consent, every scene × theme × language |
| `demo-tree.sh` | builds ada's home: fixed names, sizes and dates, so a diff of the shots means the product changed |
| `sandbox.sh` | runs a command as ada under `bwrap`: `/home` holds only her home, passwd says `ada`, the hostname is `norte` |
| `plugins.sh` | installs the official plugins the shots show |
| `tui.sh` | plays a scene against `ntc` in a detached tmux, keeps each screen as `.ansi` |
| `kitty.sh` | plays the same scene against `ntc` in a real kitty on Xvfb, one window per `session`, and keeps PNGs: the terminal as the page shows it, with the panel column's icons and the photos in the viewer that tmux never sees. The `.ansi` stay as the fallback when a scene has no kitty picture. `ONLY=kitty make shots` retakes just these; `ONLY=tui` takes tmux and kitty |
| `gui.sh` | plays the same scene against `norte-gui` on Xvfb, keeps PNGs and, with `RECORD`, a video |
| `scenes/*.scene` | the scripts: `run`, `keys`, `open`, `type`, `wait`, `shot`, `frame`, and for the terminal also `session` and `sh` |
| `serve-s3.sh` | inside the sandbox: an S3 bucket served by `rclone` on `:9000`, throttled, and an `archive` connection to it |
| `serve-sftp.sh` | inside the sandbox: an unprivileged `sshd` on `:2222` playing a Raspberry Pi, a key, and a `raspberry` connection |
| `play-agent.py` | inside the sandbox: a scripted MCP client (not an AI) that asks for a scope and renames four photos through `norte mcp serve` |

Needs `bwrap`, `tmux`, `magick`, `zip`, `zstd`, `rclone`, `sshd`; for the
window also `Xvfb`, `xdotool`, `ffmpeg`; for the terminal in kitty, `kitty`
and the JetBrains Mono font.

The assistant scene uses `type-en` and `type-es` to leave localized
requests in the input field without submitting them. It only runs in kitty.
If kitty produces 2377×1521 instead of the expected 2377×1483, use
`KITTY_CELL_ADJUST=-1px` to reduce each of the 38 rows by one pixel.

**Two clients on one daemon.** `sh <cmd>` runs a daemon or a server as ada in
the background, and `session <name>` points the steps after it at a second
tmux session, where a `run` starts a second `ntc`. Every sandbox of a scene
shares one runtime dir (`RUN_DIR`), so they all meet on the daemon's socket.
`scenes/daemon.scene` is the example. `term <cmd>` starts any other program
in a session, a shell or the agent: `scenes/agent.scene` puts ntc, ada's
shell and `play-agent.py` on one daemon, with `[[rule]] action = "ask"` for
agents. `ONLY=extra make shots` retakes just the scenes with servers
(`daemon`, `sftp`, `archive`, `compare`, `jump`, `agent`).

**Why a sandbox and not `HOME=`.** Setting `HOME` does not isolate norte: the
session, the config and the runtime dir each have their own XDG variable. One
left pointing at the real home showed its folders in a shot and wrote the
shot's panes into the real `session.json`. `bwrap` hides `/home` entirely.

**Consent is given, not forged.** `scenes/approve.scene` approves the plugins
in the extension manager the way a person does. `y` on an approved row
REVOKES, which is why it runs once per fresh home, and why media-info is
left unapproved: `scenes/grant.scene` photographs the question.

**Never edit `shoot.sh` while a run is going**: bash reads a script as it
runs it. The scene files are read per step too; edit them between runs.

**A scene that steps around a bug says so, with the issue.** One does
today: the terminal's disk map paints its rectangles in the text colour
(#423), so the page keeps its text capture and leaves the kitty one out
(`TEXT_ONLY` in `lib/shots.ts`). The disk map (#372), the highlighted code
(#373, #379), the marks and the docked viewer in the window (#377, #378)
were all put back once fixed. Shooting found nine bugs; look at the shots as a user would.
