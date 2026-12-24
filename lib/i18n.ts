/**
 * Every word the page says, in both languages. The Spanish object is typed
 * against the English one, so a sentence added to one and forgotten in the
 * other does not build.
 */

export const LANGS = ["en", "es"] as const;
export type Lang = (typeof LANGS)[number];

/** The terminal scenes the tour walks, as named in scripts/shots/scenes/tour.scene. */
export type Scene =
  | "panes"
  | "viewer"
  | "markdown"
  | "code"
  | "disk-map"
  | "copy-dialog"
  | "timeline"
  | "goto"
  | "palette"
  | "terminal"
  | "settings"
  | "menu"
  | "help";

/** The shots outside the tour: grant.scene, and the scenes shoot.sh's `extra` takes. */
export type Extra =
  | "grant"
  | "daemon-a"
  | "daemon-b"
  | "s3"
  | "sftp-trust"
  | "sftp"
  | "archive"
  | "compare"
  | "sync"
  | "jump"
  | "jobs-paused"
  | "agent-scope"
  | "agent-ask"
  | "agent-timeline"
  | "agent-undone"
  | "assistant"
  | "assistant-space"
  | "assistant-invoices";

const en = {
  meta: {
    title: "norte — open-source two-pane file manager for terminal & desktop",
    description:
      "Open-source two-pane file manager in Rust for terminal and desktop: SFTP, S3, archives, background copies, a journal, and AI agents under your rules.",
  },
  nav: {
    links: [
      ["File transfers", "#core"],
      ["AI assistant", "#why"],
      ["External agents", "#agents"],
      ["Features", "/features"],
      ["Compare", "/compare"],
    ],
    download: "Download",
    menu: "Menu",
    menuClose: "Close menu",
    contact: "Write to me",
    other: "Español",
    otherHref: "/es",
  },
  paths: { home: "/", features: "/features", compare: "/compare", privacy: "/privacy" },
  viewer: { close: "Close", fit: "Fit to screen", zoom: "Actual size", enlarge: "Enlarge" },
  hero: {
    eyebrow: "Open source · AGPL-3.0",
    title: "A two-pane file manager with a built-in AI assistant",
    subtitle: "Use norte in its own window with a mouse and keyboard, or type ntc to open it in your terminal, even over SSH.",
    example: "Start a transfer in the desktop app and check on it from the terminal. The copy keeps going even after you close the window.",
    cta: {
      install: "Install norte",
      demo: "Watch demo · 20 s",
      available: "Linux · Windows (preview) · macOS (from source)",
    },
    secondary: "Read the docs",
    install: {
      label: "Install",
      os: { linux: "Linux", macos: "macOS", windows: "Windows" },
      tuiTitle: "In a terminal · ntc",
      tuiBody: "The two-pane file manager for any terminal. No desktop or background service required.",
      tuiNote: "Linux x86_64, {size}, no root, installs into ~/.cargo/bin · then open a new terminal",
      guiTitle: "Desktop app · norte-gui",
      guiBody: "The native desktop app. Each package also includes ntc and norte.",
      windowsNote: "x86_64 · first preview · unsigned, so SmartScreen will ask · installs per user, no admin",
      otherTitle: "No {os} binaries yet.",
      otherBody: "Build it from source with Rust 1.95 or newer — or hear about it the day a release ships.",
      notify: "Notify me when {os} ships",
      copy: "copy",
      copied: "copied",
    },
    views: {
      label: "Product view",
      window: "Desktop app",
      terminal: "In a terminal",
      panes: "Two photos selected in the right pane of norte",
      film: "How an MCP client adds the date to four filenames",
      steps: "Read the steps",
      theme: "Theme",
      use: "Use this theme",
      close: "Close theme settings",
    },
  },
  duo: {
    eyebrow: "One core, two screens",
    title: "Desktop app and terminal interface",
    body: "On a machine with a desktop, start ntc --daemon. Press Ctrl+P and choose “Carry on in the other frontend” to open the session in norte-gui with your selection intact.",
    terminal: "ntc — in any terminal, core embedded, nothing to start first",
    window: "norte-gui — a native window that brings its own daemon",
    missing: "Window captures are taken on a machine with Xvfb: run make shots.",
    galleryTabs: { terminal: "In a terminal", window: "Desktop app" },
    gallery: [
      ["viewer", "The viewer, pixel for pixel"],
      ["disk-map", "The disk map, as a treemap"],
      ["goto", "Go anywhere"],
      ["palette", "Every command, by name"],
      ["terminal", "A shell in a panel"],
      ["settings", "Settings and shortcuts"],
    ] as [Scene, string][],
  },
  core: {
    title: "Close the window and the transfer continues",
    body: "Start downloading a video from S3 on the desktop. Open ntc --daemon in a terminal to check progress or pause the transfer. Both connect to the same norte service.",
    daemon: "norte daemon",
    daemonNote: "connections · tasks · journal · policy",
    socket: "local socket",
    clients: [
      ["ntc", "terminal"],
      ["norte-gui", "window"],
      ["norte", "CLI · scripts"],
      ["MCP", "agents"],
    ] as [string, string][],
    tryIt: "Try it",
    commands: [
      ["Start the core", "norte daemon run"],
      ["Attach a terminal", "ntc --daemon"],
      ["…and another one", "ntc --daemon ~/Backup"],
      ["Or script it", "norte --daemon cp ~/big.iso /mnt/nas/"],
    ] as [string, string][],
    points: [
      ["Background jobs", "Pause, resume or cancel a copy, move or sync without leaving a partial file behind."],
      ["Operation journal", "The journal lists operations in order, including those started by a script or an AI agent."],
      ["Switching to the terminal", "When you hand a session over from the desktop, norte launches ntc with --attach to keep your selection. Starting ntc normally leaves files unmarked."],
    ] as [string, string][],
    local: "A Unix socket in your runtime directory, checked against your user. No port is opened.",
  },
  transfers: {
    title: "Copy files between your computer and a server",
    body: "Open the source in one pane and the destination in the other. Browse a remote folder or a ZIP just like a folder on your own disk.",
    more: "Explore remote connections and sync",
    items: [
      ["sftp", "SFTP server", "The left pane shows photos on the laptop. The right pane shows the originals on a Raspberry Pi connected over SFTP."],
      ["daemon-a", "Amazon S3", "Download a video from S3 to the Backup folder. The jobs panel shows the transfer speed and time remaining."],
      ["archive", "Archive", "Open a ZIP, TAR or RAR and copy out just the files you want."],
      ["compare", "Folder sync", "Compare two folders and review which files are missing on each side before syncing."],
    ] as [Extra, string, string][],
  },
  remotes: {
    title: "A server in one pane, your laptop in the other",
    body: "Use the same keys to browse a local disk, an FTP or SFTP server, an S3 bucket or an archive. All clients share the connections the daemon keeps open.",
    tiles: [
      ["sftp-trust", "SFTP", "Check the server’s key fingerprint the first time you connect."],
      ["sftp", "SFTP", "The left pane shows local photos. The right pane shows RAW files on a Raspberry Pi."],
      ["s3", "S3", "Browse buckets and prefixes as folders on AWS, MinIO or another S3 service."],
      ["archive", "Archives", "Open ZIP, TAR and RAR files as read-only folders and copy out just the files you need."],
      ["compare", "Compare and sync", "Review the differences between two folders before approving the sync plan."],
    ] as [Extra, string, string][],
  },
  tour: {
    title: "Using norte from the keyboard",
    steps: [
      {
        scene: "panes",
        kicker: "Two panes",
        title: "Choose the destination in the other pane.",
        body: "Use Tab to switch panes and Insert to mark files. Press F5 and the copy dialog opens with the destination already filled in.",
        keys: ["Tab", "Insert", "F5"],
      },
      {
        scene: "viewer",
        kicker: "The viewer",
        title: "Preview photos in the terminal.",
        body: "Press F3 on aurora-001.jpg to see the photo in your terminal. Press Esc to return to the list. The viewer uses the image plugin you enabled.",
        keys: ["F3"],
      },
      {
        scene: "markdown",
        kicker: "Read without leaving",
        title: "Preview a Markdown file.",
        body: "Headings, emphasis, code, lists and quotes, from a sandboxed previewer that never sees the path of what it renders.",
        keys: ["F3"],
      },
      {
        scene: "code",
        kicker: "Code",
        title: "Source code, highlighted.",
        body: "Rust, Python, Go, C, Java, shell, YAML, JSON and more through syntect, running as a WASM plugin that reads that one file and nothing else.",
        keys: ["F3"],
      },
      {
        scene: "disk-map",
        kicker: "The disk map",
        title: "Where did the space go?",
        body: "Every folder and file is a rectangle as big as what it holds, coloured by type. The arrows walk them, Enter goes in, and a folder norte could not read in full is marked as such instead of looking smaller.",
        keys: ["Alt+Z"],
      },
      {
        scene: "copy-dialog",
        kicker: "Operations",
        title: "Copy to the other pane.",
        body: "The destination comes filled in from the other pane. Once started, the copy shows its progress in the status bar and the jobs list, where it can be paused, queued or cancelled.",
        keys: ["F5", "Ctrl+Alt+K", "Ctrl+Alt+Q"],
      },
      {
        scene: "timeline",
        kicker: "The journal",
        title: "Who changed what, and when.",
        body: "The timeline lists every entry in the journal with its author — you, the window, a script or an agent — in the order it happened.",
        keys: ["Ctrl+P timeline"],
      },
      {
        scene: "goto",
        kicker: "Go anywhere",
        title: "Frequent places, bookmarks and history in one list.",
        body: "Type three letters and jump. Names show correctly whatever encoding their disk uses.",
        keys: ["Ctrl+G"],
      },
      {
        scene: "palette",
        kicker: "The palette",
        title: "Every command, found by name.",
        body: "All {commands} commands are in the palette, the F9 menus and the help, each with the key your preset gives it.",
        keys: ["Ctrl+P", "F9"],
      },
      {
        scene: "terminal",
        kicker: "Terminal in a panel",
        title: "A shell under your files.",
        body: "Ctrl+Alt+S opens a real terminal in the focused directory — colour, alternate screen, vim and less. Press it again to get the keyboard back; the shell keeps running.",
        keys: ["Ctrl+Alt+S"],
      },
      {
        scene: "settings",
        kicker: "Settings",
        title: "Change your theme and keyboard shortcuts.",
        body: "Theme, keys, columns, stripes, icons, the status bar. Changes apply live and are written to the norte.toml you already have.",
        keys: ["F11"],
      },
      {
        scene: "help",
        kicker: "Help",
        title: "A manual that knows your keys.",
        body: "The help is written for your preset and your language, and every plugin brings its own page.",
        keys: ["F1"],
      },
    ] as { scene: Scene; kicker: string; title: string; body: string; keys: string[] }[],
  },
  compare: {
    eyebrow: "Comparison",
    title: "How norte compares to mc, Far, Total Commander and yazi",
    body: "The table shows which features come built in, which need a plugin and where support is partial. You’ll find platforms, licences and sources below.",
    versus: "Compare norte with",
    more: "See the full table and sources",
    feature: "Feature",
    legend: { yes: "Yes", plugin: "Via plugin", partial: "Partly", no: "No" },
    platforms: "Platforms",
    license: "License",
    checked: "Checked against each project's own documentation on {date}. Something wrong or out of date?",
    report: "Tell us in an issue",
    sources: "Sources",
    notFor: "When norte is not the one for you",
    notForItems: [
      ["You need macOS binaries today.", "Far Manager's far2l and yazi ship them; on macOS norte builds from source for now."],
      ["You prefer a long track record.", "Midnight Commander has been in use for decades. norte is still in beta."],
      ["You like Miller columns and a big Lua ecosystem.", "That is yazi, and it is excellent at it."],
    ] as [string, string][],
  },
  news: {
    eyebrow: "New in {version}",
    title: "The norte assistant and other new features",
    items: [
      ["Work with open panes", "Type @ to choose a folder, file or pane. For example, “Extract viaje.zip into @2” uses the folder open in the second pane as the destination.", "Assistant", "tui:assistant"],
      ["A disk map you can read", "A real treemap: rectangles coloured by type, with name, size and share inside, and a legend. In the terminal too.", "Alt+Z", "gui:disk-map"],
      ["Turn invoices into a table", "Ask the assistant for the date and total of each invoice with /extract-fields. Review the rows and use /export to save a CSV, Excel or Markdown file.", "Assistant", undefined, "invoices"],
      ["Pause and resume", "A copy stops at the end of its chunk and carries on where it left off.", "Ctrl+Alt+K", "tui:jobs-paused"],
      ["Type to jump", "In the Krusader preset a letter jumps to the first name that starts with it.", "ADR 0155", "tui:jump"],
      ["Faster copies", "Small files go four at a time, and on btrfs or XFS a local copy is an instant reflink.", "ADR 0165–0166"],
      ["Big icons in the terminal", "On kitty, Ghostty, WezTerm, Konsole or a sixel terminal, the panel column draws the window's icons.", "ADR 0169"],
      ["A journal that stops growing", "norte journal compact drops old entries and the chain stays verifiable.", "ADR 0167"],
      ["Panels to the edge", "Drop a panel on the window's edge and it takes the whole side.", "ADR 0172"],
    ] as [string, string, string, string?, string?][],
    more: "What's new, in captures",
  },
  themes: {
    title: "Ten themes for the terminal and desktop",
    body: "Both use the same theme file. The desktop app can also switch between light and dark themes with your system.",
    pick: "Choose a theme",
    window: "Desktop app",
    terminal: "Terminal",
    group: "Theme",
    setting: "In norte.toml",
    alt: "norte in the {theme} theme, {mode}",
    importTitle: "Import a VS Code theme",
    importBody: "Replace dracula.json with the path to your VS Code theme. The --use flag applies it as soon as you import it.",
  },
  agents: {
    eyebrow: "External agents · MCP",
    title: "Choose what an agent can do with your files",
    body: "Connect Claude Code or Codex to norte via MCP. Give it access to just one folder for an hour and have it ask before renaming each photo.",
    steps: [
      ["agent-scope", "Grant access to one folder", "In this example, photo-helper asks for an hour of access to rename photos in one folder.", "photo-helper · MCP"],
      ["agent-ask", "Review a proposed name", "norte shows the current name and the new one with the date added. You can accept or decline each change.", "ada@norte · ntc"],
      ["agent-timeline", "See what the agent changed", "The journal lists all four photos renamed by photo-helper, along with their previous names.", "ada@norte · journal"],
      ["agent-undone", "Undo the batch", "Run norte undo photo-helper to restore the original names of all four photos from that session.", "ada@norte · journal"],
    ] as [Extra, string, string, string][],
    stepsCaption: "This demo uses photo-helper, a scripted MCP client. The dates come from each file’s last modification time.",
    hookup: "Connect Claude Code via MCP",
    hookupCommand: "claude mcp add norte -- norte mcp serve --session claude",
  },
  plugins: {
    eyebrow: "Plugins, sandboxed",
    title: "Plugins can do what you allow, and nothing else.",
    body: "A plugin is a WebAssembly component. It runs in a sandbox with no filesystem, no network and no way to start a program: it gets exactly the capabilities its manifest declares, and a person approves them before anything runs.",
    grant: "The extension manager (F12): a plugin arrives unapproved and says what it wants.",
    points: [
      ["Installing is not consenting", "A new plugin is discovered, not trusted. You see each capability it asks for, approve it, and switching it on is a separate step."],
      ["A new binary asks again", "The approval is tied to the manifest and to the .wasm. Rebuild it, replace it or force-install it, and the consent is withdrawn."],
      ["norte does the I/O","norte reads the file and hands over the bytes, opens sockets only to the addresses listed, and lets a hook write only the files it named — through the policy and the journal."],
    ] as [string, string][],
    kindsTitle: "Eight ways to plug in",
    kinds: [
      ["previewer", "Renders a file in the viewer, plain or styled.", "markdown · image-ansi · syntect"],
      ["thumbnail", "A small, verified raster for the window's viewer.", "image-thumb"],
      ["decorator", "An icon or a badge on every row of a listing.", "file-icons"],
      ["columns", "A value per entry, in a column you add.", "git-status · size-bar · media-info · age"],
      ["renamer", "Proposes new names, reviewed before anything moves.", "date-prefix"],
      ["hook", "Reacts after the journal records a change; never vetoes it.", "rename-log"],
      ["provider", "A backend behind a URL scheme of its own.", "webdav://, yours"],
      ["command", "A verb in the palette, run with an argument.", "template"],
    ] as [string, string, string][],
    atWork: "At work, in these captures",
    shots: [
      ["viewer", "image-ansi: a photo as half-block cells, in any terminal"],
      ["markdown", "markdown: headings, emphasis, code, lists and quotes"],
      ["code", "syntect: highlighting, reading that one file and nothing else"],
    ] as [Scene, string][],
    limits: "Every call has 10 seconds, the plugin 64 MiB of memory, and an answer over its caps is rejected whole, never silently cut.",
    build: "Write your own",
    buildSteps: [
      ["Start from the template", "cp -r plugins/template my-plugin"],
      ["Build it for WASI", "cargo build --release --target wasm32-wasip2"],
      ["Install it (it arrives unapproved)", "norte plugin install ./stage"],
    ] as [string, string][],
    guide: "Read the plugin author guide",
    more: "Plugins at work, and how to write one",
  },
  assistant: {
    title: "Built-in AI assistant",
    body: "Open a folder and type what you need. The assistant can work with the files in both panes.",
    setup: "Enable it in Settings → AI. Choose a local model or a remote provider.",
    result: "Example result",
    show: "See the request in norte",
    more: "How to export the table to Excel",
    cases: {
      invoices: {
        label: "Invoices to Excel",
        prompt: "Make a table with the date and total of each invoice.",
        detail: "Review the figures from your PDFs in norte, then save the table as Excel, CSV or Markdown.",
        columns: ["File", "Date", "Total"],
        amounts: ["€84.50", "€126.00"],
      },
      space: {
        label: "Disk usage",
        prompt: "Which three files take up the most space in Downloads?",
        detail: "The assistant checks the folder and lists the files from largest to smallest.",
      },
      zip: {
        label: "Unpack ZIP",
        prompt: "Extract viaje.zip into @2",
        detail: "Open the destination folder in the second pane. Use @2 to refer to it without typing the path.",
        from: "First pane",
        to: "Second pane",
      },
    },
  },
  open: {
    eyebrow: "Free and open source",
    title: "Read it, change it, share it.",
    body: "norte is free software, built in the open, like the file managers it learned from. The code, the specification and every design decision are public, and the license keeps them that way. If an idea here is worth having elsewhere, take it.",
    items: [
      ["AGPL-3.0", "The core and the official frontends. Use them, study them, change them. Whoever ships a modified norte, or runs one for others over a network, must offer them its source."],
      ["MIT / Apache-2.0", "The protocol, the VFS providers, the test kit and the plugin SDK. Build your own client, backend or plugin on them, with no copyleft attached."],
      ["Built in the open", "The specification, the architecture map and {decisions} decision records sit in the repository, next to the code they explain. Most of the code is written with AI coding agents, mostly Claude Code, and the commits say so."],
      ["Come and help","Issues and pull requests are open on GitHub, and the contributing guide says where to start."],
    ] as [string, string][],
    source: "Source on GitHub",
    license: "How norte is licensed",
    contributing: "Contributing",
  },
  join: {
    title: "Help me test the beta",
    body: "I could use a hand testing norte on macOS and Windows. If something breaks, tell me which version you tried and how to reproduce it.",
    repo: "compilando/norte",
    repoBody: "Follow releases on GitHub or start a discussion about a feature you’d like to see.",
    star: "Star on GitHub",
    items: [
      ["Collaborators", "You can help with Rust, the desktop app, packaging, documentation or translations. Have a look at the open issues or email me.", "Open issues", "issues"],
      ["Sponsors", "Sponsorship would help pay for development time, automated builds on macOS and Windows, and code signing.", "Write about sponsoring", "email"],
    ] as [string, string, string, string][],
    write: "Email me at",
  },
  cta: {
    title: "Download norte",
    body: "The Linux beta includes a terminal file manager (ntc) and a desktop app (norte-gui). On Windows you can try the preview. On macOS, build from source.",
    terminal: "Terminal · Linux x86_64",
    tui: "ntc — the file manager",
    cli: "norte — daemon, CLI, MCP",
    copy: "copy",
    copied: "copied",
    all: "All downloads",
    source: "Build from source",
    window: "Linux desktop app · includes ntc and norte",
    packages: [
      [".deb", "Debian · Ubuntu", "sudo apt install ./norte_….deb"],
      [".rpm", "Fedora · openSUSE", "sudo dnf install ./norte-….rpm"],
      [".AppImage", "Anything else", "chmod +x · needs FUSE 2"],
    ] as [string, string, string][],
    after: "Then open a new terminal, so the shell sees ~/.cargo/bin, and check with: ntc --version",
    windows: "Windows · first preview, unsigned",
    windowsPackages: [
      ["setup.exe", "Windows 10 · 11 x64", "installs per user, no admin"],
      [".zip", "Portable", "unzip, run norte-gui.exe"],
    ] as [string, string, string][],
    carries: "Each package carries norte and ntc with it, so a clean install always has a daemon to talk to.",
    requires: "Needs glibc 2.35 or newer: Ubuntu 22.04, Debian 12, Fedora 36 or later. The window also needs WebKitGTK 4.1, which apt and dnf install for you. Windows 10 needs the WebView2 runtime (Windows 11 has it).",
    sums: "Checksums (SHA256SUMS)",
    trouble: {
      title: "If something goes wrong",
      items: [
        ["“could not connect to the daemon”", "Open the window again. If it keeps saying it, run norte daemon run in a terminal: it prints what it is waiting for."],
        ["“a daemon from another norte version is running” after an upgrade", "An old daemon is still running. Close every norte window and terminal, or run norte daemon stop, then open it again."],
        ["ntc: command not found", "Open a new terminal, or add ~/.cargo/bin to your PATH."],
        ["Anything else", "norte doctor says what it found and where each file lives. Paste its output in an issue."],
      ] as [string, string][],
    },
    platforms: "Linux x86_64, and a first Windows x86_64 preview. macOS builds from source; binaries come the day releases are built in CI.",
  },
  footer: {
    tagline: "An open-source file manager for your terminal, your desktop and your AI agents.",
    promise: "Written in Rust, with no telemetry.",
    thanks: "Made with love, and in debt to Midnight Commander, Far Manager, Total Commander, Double Commander, Krusader, yazi and every orthodox file manager that came first.",
    groups: [
      ["Product", [["AI assistant", "#why"], ["External agents", "#agents"], ["Plugins", "/features#plugins"], ["All features", "/features"], ["Themes", "/features#themes"], ["Comparison", "/compare"], ["Download", "#download"]]],
      ["Build", [["Documentation", "docs"], ["Architecture map", "architecture"], ["Specification", "spec"], ["Decision records", "adr"], ["Plugin authoring", "plugins"]]],
      ["Open source", [["Source code", "repo"], ["Releases", "releases"], ["Changelog", "changelog"], ["Contributing", "contributing"], ["Discussions", "discussions"], ["Sponsor or collaborate", "#join"], ["Security", "security"]]],
    ] as [string, [string, string][]][],
    license: "AGPL-3.0 · Protocol & providers MIT / Apache-2.0",
    guides: "Guides",
    contact: "Contact",
    privacy: ["Privacy", "/privacy"] as [string, string],
  },
  features: {
    title: "norte features: the two-pane file manager, in real captures",
    description:
      "Every norte feature in real captures: two panes, viewer, disk map, background jobs, the journal, SFTP/S3 and archives, ten themes and sandboxed plugins.",
    eyebrow: "Features",
    h1: "A guide to norte",
    lede: "Try the keyboard shortcuts, compare the terminal and desktop views, or jump straight to setting up remote folders and plugins.",
    jump: [
      ["Tour", "#tour"],
      ["Terminal and window", "#duo"],
      ["Remotes", "#remotes"],
      ["Background work", "#core"],
      ["Themes", "#themes"],
      ["Plugins", "#plugins"],
      ["What's new", "#new"],
    ] as [string, string][],
    galleryTitle: "The same screens, in the terminal and in the window",
  },
  comparePage: {
    title: "norte vs Midnight Commander, Far, Total Commander and yazi",
    description:
      "norte vs Midnight Commander, Far Manager, Total Commander and yazi, feature by feature: SFTP, S3, journal, AI agents, plugins, platforms and licenses.",
    h1: "Five file managers compared",
  },
  privacyPage: {
    title: "Privacy policy — norte",
    description:
      "What norte and getnorte.dev collect: the program, nothing; the website, anonymous page counts. Who sees what, and how to write about it.",
    eyebrow: "Privacy",
    h1: "norte collects nothing about you.",
    lede: "This page covers the norte program — ntc in the terminal, the norte-gui window, and the norte CLI and daemon — and this website, getnorte.dev.",
    updated: "Last updated: {date}",
    sections: [
      ["The program", [
        "This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.",
        "norte has no account, no telemetry and no crash reporting, not even opt-in. It connects only to the places you point it at — an SFTP or FTP server, an S3 bucket, a remote norte daemon — and talks to them directly from your machine.",
        "Your settings, the journal of changes, the policy and the credentials you save stay on your computer, in norte's configuration and data folders. Diagnostics and logs are written there too and never leave it.",
      ]],
      ["Updates", [
        "Today norte does not check for updates; you install new versions yourself. If a future version learns to update itself, it will ask you before it ever checks, it will send only what the check needs (the installed version and the platform) to the release server, and this page will say so first.",
      ]],
      ["AI agents and plugins", [
        "norte can use an AI model for three things: proposing new names, proposing how to organise a folder, and semantic search. All three are off until you turn them on in the [ai] section of norte.toml, with a provider you choose — a local one such as Ollama, or a remote one such as Anthropic or an OpenAI-compatible service — and your own key, read from your environment or keyring.",
        "Even then, norte calls the model only when you start one of those actions, and sends only what it needs, straight to that provider under its privacy policy: the file names and your instruction to propose names or an arrangement; for semantic search, the first 32 KiB of the text files you choose to index. Never a path. Local-only mode refuses every remote provider, and folders you list as denied never leave your machine. A proposed rename moves nothing until you review it.",
        "An agent such as Claude or Codex is a separate program you connect through MCP; what it reads goes wherever that program sends it, under its own privacy policy. norte's policy decides what it may touch, and the journal records what it did.",
        "Plugins run sandboxed and get only the permissions you grant them.",
      ]],
      ["Signed releases", [
        "The Windows packages will be signed through SignPath Foundation; today's previews are still unsigned. Signing proves the files came from this project; it adds no data collection. Your operating system may check the certificate with its issuer, as it does for any signed program.",
        "Downloads are served by GitHub Releases, under GitHub's privacy statement.",
      ]],
      ["This website", [
        "getnorte.dev is hosted on Vercel and uses Vercel Web Analytics: anonymous, aggregated counts of page views and of a few clicks (opening the install panel, copying an install command, downloading a package). It sets no cookies and builds no profile of you.",
        "Like any web host, Vercel processes your IP address to serve the page. Fonts are served from this site itself; no other third party is loaded.",
      ]],
      ["Writing to us", [
        "If you write to {email}, the message is kept only to answer it and is never shared or sold. Issues and pull requests on GitHub are public, by GitHub's design.",
      ]],
      ["Your rights", [
        "You can ask what we hold about you, have it corrected or deleted, or object to it, by writing to {email}. If this policy changes, this page will say so, with a new date.",
      ]],
    ] as [string, string[]][],
  },
};

export type Copy = typeof en;

const es: Copy = {
  meta: {
    title: "norte — gestor de ficheros libre de dos paneles",
    description:
      "Gestor de ficheros libre de dos paneles, en Rust, para terminal y escritorio: SFTP, S3, comprimidos, copias en segundo plano, un diario y agentes con reglas.",
  },
  nav: {
    links: [
      ["Transferencias", "#core"],
      ["Asistente de IA", "#why"],
      ["Agentes externos", "#agents"],
      ["Funciones", "/es/funciones"],
      ["Comparar", "/es/comparar"],
    ],
    download: "Descargar",
    menu: "Menú",
    menuClose: "Cerrar el menú",
    contact: "Escríbeme",
    other: "English",
    otherHref: "/",
  },
  paths: { home: "/es", features: "/es/funciones", compare: "/es/comparar", privacy: "/es/privacidad" },
  viewer: { close: "Cerrar", fit: "Ajustar", zoom: "Tamaño real", enlarge: "Ampliar" },
  hero: {
    eyebrow: "Software libre · AGPL-3.0",
    title: "Gestor de ficheros de dos paneles con asistente de IA",
    subtitle: "Usa norte en una ventana con ratón y teclado o escribe ntc para abrirlo en tu terminal, incluso por SSH.",
    example: "Puedes empezar una copia en la aplicación de escritorio, cerrar la ventana y ver desde la terminal cuánto falta.",
    cta: {
      install: "Instalar norte",
      demo: "Ver demo · 20 s",
      available: "Linux · Windows (preview) · macOS (compilación local)",
    },
    secondary: "Leer la documentación",
    install: {
      label: "Instalar",
      os: { linux: "Linux", macos: "macOS", windows: "Windows" },
      tuiTitle: "Dentro de la terminal · ntc",
      tuiBody: "El gestor de dos paneles para cualquier terminal. No necesita escritorio ni un servicio en segundo plano.",
      tuiNote: "Linux x86_64, {size}, sin root, se instala en ~/.cargo/bin · después abre una terminal nueva",
      guiTitle: "Aplicación de escritorio · norte-gui",
      guiBody: "La aplicación nativa de escritorio. Cada paquete incluye también ntc y norte.",
      windowsNote: "x86_64 · primera preview · sin firmar, SmartScreen preguntará · se instala por usuario, sin administrador",
      otherTitle: "Aún no hay binarios para {os}.",
      otherBody: "Compílalo desde el código con Rust 1.95 o posterior, o entérate el día que salga una release.",
      notify: "Avísame cuando salga para {os}",
      copy: "copiar",
      copied: "copiado",
    },
    views: {
      label: "Vista de norte",
      window: "App de escritorio",
      terminal: "En la terminal",
      panes: "Dos fotos marcadas en el panel derecho de norte",
      film: "Cómo añadir la fecha al nombre de cuatro fotos con un cliente MCP",
      steps: "Ver los pasos",
      theme: "Tema",
      use: "Usar este tema",
      close: "Cerrar los ajustes del tema",
    },
  },
  duo: {
    eyebrow: "Un núcleo, dos pantallas",
    title: "Aplicación de escritorio y versión para terminal",
    body: "Abre ntc --daemon en un equipo con escritorio. Pulsa Ctrl+P y busca «Seguir en la otra ventana» para pasar la sesión a norte-gui con los ficheros que hayas marcado.",
    terminal: "ntc — en cualquier terminal, con el núcleo dentro: nada que arrancar antes",
    window: "norte-gui — una ventana nativa que trae su propio daemon",
    missing: "Las capturas de la ventana se sacan en una máquina con Xvfb: ejecuta make shots.",
    galleryTabs: { terminal: "En la terminal", window: "App de escritorio" },
    gallery: [
      ["viewer", "El visor, píxel a píxel"],
      ["disk-map", "El mapa de disco, como treemap"],
      ["goto", "Ir a cualquier sitio"],
      ["palette", "Cada orden, por su nombre"],
      ["terminal", "Un shell en un panel"],
      ["settings", "Ajustes y atajos de teclado"],
    ],
  },
  core: {
    title: "La copia sigue aunque cierres la ventana",
    body: "Empieza a descargar un vídeo de S3 en el escritorio. Abre ntc --daemon en la terminal para ver cuánto falta o pausar la descarga. El mismo servicio de norte se encarga de la copia en ambos casos.",
    daemon: "norte daemon",
    daemonNote: "conexiones · tareas · diario · política",
    socket: "socket local",
    clients: [
      ["ntc", "terminal"],
      ["norte-gui", "ventana"],
      ["norte", "CLI · scripts"],
      ["MCP", "agentes"],
    ],
    tryIt: "Pruébalo",
    commands: [
      ["Arranca el núcleo", "norte daemon run"],
      ["Engancha una terminal", "ntc --daemon"],
      ["…y otra más", "ntc --daemon ~/Backup"],
      ["O hazlo desde un script", "norte --daemon cp ~/big.iso /mnt/nas/"],
    ],
    points: [
      ["Tareas en segundo plano", "Puedes pausar, reanudar o cancelar una copia, un traslado o una sincronización sin dejar ficheros a medias."],
      ["Diario de operaciones", "El diario muestra las operaciones en orden, incluidas las que inició un script o un agente de IA."],
      ["Pasar la sesión a la terminal", "Al pasar la sesión desde la ventana, norte abre ntc con --attach para conservar la selección. Al abrir ntc por tu cuenta, los ficheros empiezan sin marcar."],
    ],
    local: "Un socket Unix en tu directorio de ejecución, comprobado contra tu usuario. No se abre ningún puerto.",
  },
  transfers: {
    title: "Copia entre tu equipo y un servidor",
    body: "Abre el origen en un panel y el destino en el otro. Puedes entrar en una carpeta remota o en un ZIP igual que en una carpeta de tu disco.",
    more: "Ver conexiones y sincronización",
    items: [
      ["sftp", "Servidor SFTP", "A la izquierda, las fotos del portátil. A la derecha, los originales de una Raspberry Pi conectada por SFTP."],
      ["daemon-a", "Amazon S3", "Descarga un vídeo de S3 a la carpeta Backup. La barra inferior muestra la velocidad y el tiempo que falta."],
      ["archive", "Fichero comprimido", "Entra en un ZIP, TAR o RAR y copia solo los ficheros que te interesan."],
      ["compare", "Sincronización", "Compara dos carpetas y revisa qué ficheros faltan en cada una antes de sincronizarlas."],
    ],
  },
  remotes: {
    title: "Tu portátil a un lado y el servidor al otro",
    body: "Con las mismas teclas puedes recorrer un disco local, un servidor FTP o SFTP, un bucket de S3 o un archivo comprimido. El daemon mantiene las conexiones abiertas para todos los clientes.",
    tiles: [
      ["sftp-trust", "SFTP", "Comprueba la huella de la clave del servidor la primera vez que te conectes."],
      ["sftp", "SFTP", "A la izquierda están las fotos del equipo. A la derecha, los ficheros RAW de una Raspberry Pi."],
      ["s3", "S3", "Los buckets y prefijos de AWS, MinIO y otros servicios compatibles aparecen como carpetas."],
      ["archive", "Comprimidos", "Los ZIP, TAR y RAR se abren como carpetas de solo lectura. Puedes copiar solo los ficheros que necesites."],
      ["compare", "Comparar y sincronizar", "Revisa las diferencias entre dos carpetas antes de aprobar el plan de sincronización."],
    ],
  },
  tour: {
    title: "Cómo usar norte con el teclado",
    steps: [
      {
        scene: "panes",
        kicker: "Dos paneles",
        title: "Abre la carpeta de destino en el otro panel.",
        body: "Cambia de panel con Tab y marca los ficheros con Insert. Al pulsar F5 se abre el diálogo de copia con el destino ya seleccionado.",
        keys: ["Tab", "Insert", "F5"],
      },
      {
        scene: "viewer",
        kicker: "El visor",
        title: "Ver fotos en la terminal.",
        body: "Abre aurora-001.jpg con F3 para ver la foto sin salir de la terminal. Pulsa Esc para volver a la lista. El visor usa el plugin de imágenes que hayas activado.",
        keys: ["F3"],
      },
      {
        scene: "markdown",
        kicker: "Leer sin salir",
        title: "Leer un fichero Markdown.",
        body: "Títulos, énfasis, código, listas y citas, desde un previsualizador aislado que nunca conoce la ruta de lo que pinta.",
        keys: ["F3"],
      },
      {
        scene: "code",
        kicker: "Código",
        title: "El código fuente, resaltado.",
        body: "Rust, Python, Go, C, Java, shell, YAML, JSON y más con syntect, que corre como plugin WASM y lee ese fichero y nada más.",
        keys: ["F3"],
      },
      {
        scene: "disk-map",
        kicker: "El mapa de disco",
        title: "¿Dónde se fue el espacio?",
        body: "Cada carpeta y cada fichero es un rectángulo tan grande como lo que ocupa, con el color de su tipo. Las flechas los recorren, Intro entra, y una carpeta que norte no pudo leer entera se marca como tal en vez de parecer más pequeña.",
        keys: ["Alt+Z"],
      },
      {
        scene: "copy-dialog",
        kicker: "Operaciones",
        title: "Copiar al otro panel.",
        body: "El destino llega relleno con el otro panel. Una vez en marcha, la copia enseña su progreso en la barra de estado y en la lista de tareas, donde se pausa, se pone en cola o se cancela.",
        keys: ["F5", "Ctrl+Alt+K", "Ctrl+Alt+Q"],
      },
      {
        scene: "timeline",
        kicker: "El diario",
        title: "Quién cambió qué, y cuándo.",
        body: "La línea de tiempo lista cada entrada del diario con su autor —tú, la ventana, un script o un agente— en el orden en que ocurrió.",
        keys: ["Ctrl+P timeline"],
      },
      {
        scene: "goto",
        kicker: "Ir a cualquier sitio",
        title: "Sitios frecuentes, favoritos e historia en una lista.",
        body: "Teclea tres letras y salta. Los nombres se ven bien sea cual sea la codificación de su disco.",
        keys: ["Ctrl+G"],
      },
      {
        scene: "palette",
        kicker: "La paleta",
        title: "Cada orden, por su nombre.",
        body: "Las {commands} órdenes están en la paleta, en los menús de F9 y en la ayuda, cada una con la tecla que le da tu preset.",
        keys: ["Ctrl+P", "F9"],
      },
      {
        scene: "terminal",
        kicker: "Terminal en un panel",
        title: "Un shell debajo de tus ficheros.",
        body: "Ctrl+Alt+S abre una terminal de verdad en el directorio del panel: color, pantalla alternativa, vim y less. Púlsalo otra vez y recuperas el teclado; el shell sigue vivo.",
        keys: ["Ctrl+Alt+S"],
      },
      {
        scene: "settings",
        kicker: "Ajustes",
        title: "Cambiar el tema y los atajos de teclado.",
        body: "Tema, teclas, columnas, bandas, iconos, la barra de estado. Los cambios se aplican al momento y se escriben en el norte.toml que ya tienes.",
        keys: ["F11"],
      },
      {
        scene: "help",
        kicker: "Ayuda",
        title: "Un manual que sabe tus teclas.",
        body: "La ayuda está escrita para tu preset y tu idioma, y cada plugin trae su propia página.",
        keys: ["F1"],
      },
    ],
  },
  compare: {
    eyebrow: "Comparativa",
    title: "norte frente a mc, Far, Total Commander y yazi",
    body: "La tabla indica qué funciones incluye cada gestor, cuáles necesitan un plugin y cuáles tienen soporte parcial. Al final encontrarás las plataformas, las licencias y las fuentes.",
    versus: "Comparar norte con",
    more: "Ver la tabla completa y las fuentes",
    feature: "Función",
    legend: { yes: "Sí", plugin: "Con plugin", partial: "En parte", no: "No" },
    platforms: "Plataformas",
    license: "Licencia",
    checked: "Comprobado contra la documentación de cada proyecto el {date}. ¿Algo está mal o desactualizado?",
    report: "Dínoslo en un issue",
    sources: "Fuentes",
    notFor: "Cuándo norte no es para ti",
    notForItems: [
      ["Necesitas binarios para macOS hoy.", "far2l (de Far Manager) y yazi los tienen; en macOS norte, de momento, se compila desde el código."],
      ["Prefieres un gestor con años de rodaje.", "Midnight Commander lleva décadas en uso. norte sigue en beta."],
      ["Te gustan las columnas Miller y un gran ecosistema en Lua.", "Eso es yazi, y lo hace de maravilla."],
    ],
  },
  news: {
    eyebrow: "Nuevo en {version}",
    title: "El asistente de norte y otras novedades",
    items: [
      ["Trabajar con los paneles abiertos", "Escribe @ para elegir una carpeta, un fichero o un panel. Por ejemplo, «Extrae viaje.zip en @2» usa como destino la carpeta abierta en el segundo panel.", "Asistente", "tui:assistant"],
      ["Un mapa de disco que se entiende", "Un treemap de verdad: rectángulos con el color de su tipo, con nombre, tamaño y porcentaje dentro, y una leyenda. También en la terminal.", "Alt+Z", "gui:disk-map"],
      ["Pasar facturas a una tabla", "Pide al asistente la fecha y el importe de cada factura con /extract-fields. Revisa las filas y usa /export para guardarlas en CSV, Excel o Markdown.", "Asistente", undefined, "invoices"],
      ["Pausar y reanudar", "Una copia para al final de su bloque y sigue donde lo dejó.", "Ctrl+Alt+K", "tui:jobs-paused"],
      ["Teclear para saltar", "En el preset Krusader, una letra salta al primer nombre que empieza por ella.", "ADR 0155", "tui:jump"],
      ["Copias más rápidas", "Los ficheros pequeños van de cuatro en cuatro, y en btrfs o XFS una copia local es un reflink instantáneo.", "ADR 0165–0166"],
      ["Iconos grandes en la terminal", "En kitty, Ghostty, WezTerm, Konsole o una terminal con sixel, la columna de paneles pinta los iconos de la ventana.", "ADR 0169"],
      ["Un diario que deja de crecer", "norte journal compact borra las entradas antiguas y la cadena sigue siendo verificable.", "ADR 0167"],
      ["Paneles hasta el borde", "Suelta un panel en el borde de la ventana y ocupa todo ese lado.", "ADR 0172"],
    ],
    more: "Las novedades, con capturas",
  },
  themes: {
    title: "Diez temas para la terminal y el escritorio",
    body: "La terminal y la aplicación de escritorio leen el mismo fichero de tema. En el escritorio puedes cambiar entre claro y oscuro según la configuración del sistema.",
    pick: "Elige un tema",
    window: "App de escritorio",
    terminal: "Terminal",
    group: "Tema",
    setting: "En norte.toml",
    alt: "norte con el tema {theme}, en la {mode}",
    importTitle: "Importar un tema de VS Code",
    importBody: "Sustituye dracula.json por la ruta a tu tema de VS Code. Con --use, norte lo aplica al importarlo.",
  },
  agents: {
    eyebrow: "Agentes externos · MCP",
    title: "Elige qué puede hacer un agente con tus ficheros",
    body: "Conecta Claude Code o Codex a norte por MCP. Puedes darle acceso a una sola carpeta durante una hora y pedir que te consulte antes de cambiar el nombre de cada foto.",
    steps: [
      ["agent-scope", "Dar acceso a una carpeta", "En este ejemplo, photo-helper solicita permiso para renombrar las fotos de una carpeta durante una hora.", "photo-helper · MCP"],
      ["agent-ask", "Revisar el nombre propuesto", "norte te enseña el nombre actual y el nuevo, con la fecha delante. Puedes aceptar o rechazar cada propuesta.", "ada@norte · ntc"],
      ["agent-timeline", "Ver qué cambió el agente", "El historial identifica las cuatro fotos que renombró photo-helper y conserva los nombres anteriores.", "ada@norte · historial"],
      ["agent-undone", "Deshacer el lote", "La orden norte undo photo-helper devuelve el nombre original a las cuatro fotos de esa sesión.", "ada@norte · historial"],
    ],
    stepsCaption: "La demo usa photo-helper, un cliente MCP controlado por un script. La fecha es la de última modificación de cada fichero.",
    hookup: "Conecta Claude Code por MCP",
    hookupCommand: "claude mcp add norte -- norte mcp serve --session claude",
  },
  plugins: {
    eyebrow: "Plugins, aislados",
    title: "Los plugins hacen lo que les permites, y nada más.",
    body: "Un plugin es un componente WebAssembly. Corre en un entorno aislado sin sistema de ficheros, sin red y sin poder lanzar programas: obtiene exactamente los permisos que declara su manifiesto, y una persona los aprueba antes de que nada se ejecute.",
    grant: "El gestor de extensiones (F12): un plugin llega sin aprobar y dice lo que quiere.",
    points: [
      ["Instalar no es consentir", "Un plugin nuevo queda descubierto, no confiado. Ves cada permiso que pide, lo apruebas, y activarlo es otro paso aparte."],
      ["Un binario nuevo vuelve a preguntar", "La aprobación va atada al manifiesto y al .wasm. Recompílalo, sustitúyelo o fuerza su instalación, y el consentimiento se retira."],
      ["El acceso lo hace norte","norte lee el fichero y le pasa los bytes, abre conexiones solo a las direcciones listadas, y deja que un hook escriba solo los ficheros que nombró, a través de la política y del diario."],
    ],
    kindsTitle: "Ocho maneras de enchufarse",
    kinds: [
      ["previewer", "Pinta un fichero en el visor, plano o con estilo.", "markdown · image-ansi · syntect"],
      ["thumbnail", "Una miniatura verificada para el visor de la ventana.", "image-thumb"],
      ["decorator", "Un icono o una insignia en cada fila del listado.", "file-icons"],
      ["columns", "Un valor por entrada, en una columna que añades tú.", "git-status · size-bar · media-info · age"],
      ["renamer", "Propone nombres nuevos, revisados antes de mover nada.", "date-prefix"],
      ["hook", "Reacciona cuando el diario registra un cambio; nunca lo veta.", "rename-log"],
      ["provider", "Un backend detrás de un esquema de URL propio.", "webdav://, el tuyo"],
      ["command", "Un verbo en la paleta, con un argumento.", "template"],
    ],
    atWork: "En acción, en estas capturas",
    shots: [
      ["viewer", "image-ansi: una foto en celdas de medio bloque, en cualquier terminal"],
      ["markdown", "markdown: títulos, énfasis, código, listas y citas"],
      ["code", "syntect: resaltado, leyendo ese fichero y nada más"],
    ],
    limits: "Cada llamada tiene 10 segundos, el plugin 64 MiB de memoria, y una respuesta que supera sus límites se rechaza entera, nunca se recorta en silencio.",
    build: "Escribe el tuyo",
    buildSteps: [
      ["Parte de la plantilla", "cp -r plugins/template my-plugin"],
      ["Compílalo para WASI", "cargo build --release --target wasm32-wasip2"],
      ["Instálalo (llega sin aprobar)", "norte plugin install ./stage"],
    ],
    guide: "Lee la guía para autores de plugins",
    more: "Los plugins en acción, y cómo escribir uno",
  },
  assistant: {
    title: "Asistente de IA integrado",
    body: "Abre la carpeta que te interesa y escribe lo que necesitas. El asistente puede trabajar con los ficheros de los dos paneles.",
    setup: "Se activa en Ajustes → IA. Puedes usar un modelo local o elegir un proveedor remoto.",
    result: "Ejemplo de resultado",
    show: "Ver la petición en norte",
    more: "Cómo exportar la tabla a Excel",
    cases: {
      invoices: {
        label: "Facturas a Excel",
        prompt: "Saca la fecha y el total de cada factura en una tabla.",
        detail: "Revisa los importes de los PDF en norte y guarda la tabla como Excel, CSV o Markdown.",
        columns: ["Fichero", "Fecha", "Total"],
        amounts: ["84,50 €", "126,00 €"],
      },
      space: {
        label: "Uso del disco",
        prompt: "¿Qué tres ficheros ocupan más espacio en Descargas?",
        detail: "El asistente revisa la carpeta y te muestra los ficheros de mayor a menor tamaño.",
      },
      zip: {
        label: "Extraer ZIP",
        prompt: "Extrae viaje.zip en @2",
        detail: "Elige la carpeta de destino en el segundo panel. Con @2 puedes referirte a ella sin copiar la ruta.",
        from: "Primer panel",
        to: "Segundo panel",
      },
    },
  },
  open: {
    eyebrow: "Software libre y de código abierto",
    title: "Léelo, cámbialo, compártelo.",
    body: "norte es software libre, hecho a la vista, como los gestores de ficheros de los que aprendió. El código, la especificación y cada decisión de diseño son públicos, y la licencia los mantiene así. Si alguna idea de aquí merece estar en otro sitio, llévatela.",
    items: [
      ["AGPL-3.0", "El núcleo y los frontends oficiales. Úsalos, estúdialos, cámbialos. Quien distribuya un norte modificado, o lo ofrezca a otros por la red, debe darles también su código."],
      ["MIT / Apache-2.0", "El protocolo, los proveedores del VFS, el kit de pruebas y el SDK de plugins. Construye sobre ellos tu propio cliente, backend o plugin, sin copyleft."],
      ["Hecho a la vista", "La especificación, el mapa de arquitectura y {decisions} registros de decisiones están en el repositorio, junto al código que explican. La mayor parte del código se escribe con agentes de IA, sobre todo Claude Code, y los commits lo dicen."],
      ["Ven a echar una mano","Los issues y los pull requests están abiertos en GitHub, y la guía de contribución dice por dónde empezar."],
    ],
    source: "Código en GitHub",
    license: "Cómo se licencia norte",
    contributing: "Contribuir",
  },
  join: {
    title: "¿Me ayudas a probar la beta?",
    body: "Me vendría bien ayuda para probar norte en macOS y Windows. Si algo falla, cuéntame qué versión usaste y cómo puedo reproducirlo.",
    repo: "compilando/norte",
    repoBody: "En GitHub puedes seguir las versiones y proponer mejoras en Discussions.",
    star: "Dar una estrella",
    items: [
      ["Colaboradores", "Puedes ayudar con Rust, la aplicación de escritorio, los paquetes, la documentación o las traducciones. Mira los issues abiertos o escríbeme.", "Issues abiertos", "issues"],
      ["Patrocinio", "El patrocinio ayudaría a pagar horas de desarrollo, las compilaciones automáticas en macOS y Windows y la firma de las versiones.", "Escribir para patrocinar", "email"],
    ],
    write: "Puedes escribirme a",
  },
  cta: {
    title: "Descargar norte",
    body: "La beta de Linux incluye el gestor de terminal (ntc) y la aplicación de escritorio (norte-gui). Para Windows hay una versión preliminar. En macOS puedes compilar norte desde el código.",
    terminal: "Terminal · Linux x86_64",
    tui: "ntc — el gestor de ficheros",
    cli: "norte — daemon, CLI, MCP",
    copy: "copiar",
    copied: "copiado",
    all: "Todas las descargas",
    source: "Compilar desde el código",
    window: "Aplicación de escritorio para Linux · incluye ntc y norte",
    packages: [
      [".deb", "Debian · Ubuntu", "sudo apt install ./norte_….deb"],
      [".rpm", "Fedora · openSUSE", "sudo dnf install ./norte-….rpm"],
      [".AppImage", "Cualquier otra", "chmod +x · necesita FUSE 2"],
    ],
    after: "Después abre una terminal nueva, para que el shell vea ~/.cargo/bin, y compruébalo con: ntc --version",
    windows: "Windows · primera preview, sin firmar",
    windowsPackages: [
      ["setup.exe", "Windows 10 · 11 x64", "por usuario, sin administrador"],
      [".zip", "Portable", "descomprime y abre norte-gui.exe"],
    ],
    carries: "Cada paquete lleva norte y ntc dentro, así que una instalación limpia siempre tiene un daemon con el que hablar.",
    requires: "Necesita glibc 2.35 o posterior: Ubuntu 22.04, Debian 12, Fedora 36 o más nuevos. La ventana necesita además WebKitGTK 4.1, que apt y dnf instalan solos. Windows 10 necesita el runtime WebView2 (Windows 11 ya lo trae).",
    sums: "Sumas de comprobación (SHA256SUMS)",
    trouble: {
      title: "Si algo falla",
      items: [
        ["«could not connect to the daemon»", "Vuelve a abrir la ventana. Si lo sigue diciendo, ejecuta norte daemon run en una terminal: dice a qué está esperando."],
        ["«a daemon from another norte version is running» tras actualizar", "Sigue vivo un daemon antiguo. Cierra todas las ventanas y terminales de norte, o ejecuta norte daemon stop, y vuelve a abrirlo."],
        ["ntc: command not found", "Abre una terminal nueva, o añade ~/.cargo/bin a tu PATH."],
        ["Cualquier otra cosa", "norte doctor dice qué ha encontrado y dónde vive cada fichero. Pega su salida en un issue."],
      ],
    },
    platforms: "Linux x86_64 y una primera preview para Windows x86_64. En macOS se compila desde el código; los binarios llegarán el día que las versiones se construyan en CI.",
  },
  footer: {
    tagline: "Un gestor de ficheros libre para tu terminal, tu escritorio y tus agentes de IA.",
    promise: "Escrito en Rust, sin telemetría.",
    thanks: "Hecho con cariño, y en deuda con Midnight Commander, Far Manager, Total Commander, Double Commander, Krusader, yazi y cada gestor ortodoxo que vino antes.",
    groups: [
      ["Producto", [["Asistente de IA", "#why"], ["Agentes externos", "#agents"], ["Plugins", "/es/funciones#plugins"], ["Todas las funciones", "/es/funciones"], ["Temas", "/es/funciones#themes"], ["Comparación", "/es/comparar"], ["Descargar", "#download"]]],
      ["Construir", [["Documentación", "docs"], ["Mapa de arquitectura", "architecture"], ["Especificación", "spec"], ["Decisiones (ADR)", "adr"], ["Escribir plugins", "plugins"]]],
      ["Código abierto", [["Código fuente", "repo"], ["Versiones", "releases"], ["Cambios", "changelog"], ["Contribuir", "contributing"], ["Discusiones", "discussions"], ["Patrocinar o colaborar", "#join"], ["Seguridad", "security"]]],
    ],
    license: "AGPL-3.0 · Protocolo y proveedores MIT / Apache-2.0",
    guides: "Guías",
    contact: "Contacto",
    privacy: ["Privacidad", "/es/privacidad"],
  },
  features: {
    title: "Funciones de norte, el gestor de ficheros de dos paneles",
    description:
      "Cada función de norte en capturas reales: dos paneles, visor, mapa de disco, tareas en segundo plano, el diario, SFTP/S3, comprimidos, diez temas y plugins.",
    eyebrow: "Funciones",
    h1: "Guía de norte",
    lede: "Consulta los atajos de teclado, compara la terminal con la aplicación de escritorio o ve directamente a las carpetas remotas y los plugins.",
    jump: [
      ["Recorrido", "#tour"],
      ["Terminal y ventana", "#duo"],
      ["Remotos", "#remotes"],
      ["Segundo plano", "#core"],
      ["Temas", "#themes"],
      ["Plugins", "#plugins"],
      ["Novedades", "#new"],
    ],
    galleryTitle: "Compara la aplicación de escritorio con la versión para terminal",
  },
  comparePage: {
    title: "norte frente a Midnight Commander, Far, Total Commander y yazi",
    description:
      "norte frente a Midnight Commander, Far Manager, Total Commander y yazi, función a función: SFTP, S3, diario, agentes de IA, plugins y licencias.",
    h1: "Comparativa de cinco gestores de ficheros",
  },
  privacyPage: {
    title: "Política de privacidad — norte",
    description:
      "Qué recogen norte y getnorte.dev: el programa, nada; la web, recuentos anónimos de visitas. Quién ve qué, y cómo escribirnos.",
    eyebrow: "Privacidad",
    h1: "norte no recoge nada sobre ti.",
    lede: "Esta página cubre el programa norte —ntc en la terminal, la ventana norte-gui, y el CLI y el daemon norte— y esta web, getnorte.dev.",
    updated: "Última actualización: {date}",
    sections: [
      ["El programa", [
        "Este programa no transfiere ninguna información a otros sistemas en red salvo que lo pida expresamente el usuario o la persona que lo instala o lo opera.",
        "norte no tiene cuenta, ni telemetría, ni informes de fallos, ni siquiera opcionales. Solo se conecta a donde tú le indicas —un servidor SFTP o FTP, un bucket S3, un daemon norte remoto— y habla con ellos directamente desde tu máquina.",
        "Tu configuración, el diario de cambios, la política y las credenciales que guardas se quedan en tu ordenador, en las carpetas de configuración y datos de norte. Los diagnósticos y registros también se escriben ahí y nunca salen de ahí.",
      ]],
      ["Actualizaciones", [
        "Hoy norte no busca actualizaciones; las nuevas versiones las instalas tú. Si una versión futura aprende a actualizarse sola, te preguntará antes de comprobar nada, enviará solo lo que la comprobación necesita (la versión instalada y la plataforma) al servidor de versiones, y esta página lo dirá antes.",
      ]],
      ["Agentes de IA y plugins", [
        "norte puede usar un modelo de IA para tres cosas: proponer nombres nuevos, proponer cómo ordenar una carpeta y la búsqueda semántica. Las tres están apagadas hasta que las enciendes en la sección [ai] de norte.toml, con un proveedor que eliges tú —uno local como Ollama, o uno remoto como Anthropic o un servicio compatible con OpenAI— y tu propia clave, leída de tu entorno o de tu llavero.",
        "Aun así, norte solo llama al modelo cuando lanzas una de esas acciones, y envía solo lo que necesita, directamente a ese proveedor y bajo su política de privacidad: los nombres de los ficheros y tu instrucción para proponer nombres o un orden; para la búsqueda semántica, los primeros 32 KiB de los ficheros de texto que decidas indexar. Nunca una ruta. El modo solo local rechaza cualquier proveedor remoto, y las carpetas que marques como denegadas nunca salen de tu máquina. Un renombrado propuesto no mueve nada hasta que lo revisas.",
        "Un agente como Claude o Codex es un programa aparte que conectas por MCP; lo que lee va a donde ese programa lo envíe, bajo su propia política de privacidad. La política de norte decide qué puede tocar, y el diario anota lo que hizo.",
        "Los plugins se ejecutan aislados y solo reciben los permisos que tú les concedes.",
      ]],
      ["Versiones firmadas", [
        "Los paquetes de Windows se firmarán a través de SignPath Foundation; las previews de hoy aún van sin firmar. La firma demuestra que los ficheros salen de este proyecto; no añade ninguna recogida de datos. Tu sistema operativo puede comprobar el certificado con su emisor, como con cualquier programa firmado.",
        "Las descargas las sirve GitHub Releases, bajo la declaración de privacidad de GitHub.",
      ]],
      ["Esta web", [
        "getnorte.dev está alojada en Vercel y usa Vercel Web Analytics: recuentos anónimos y agregados de visitas y de unos pocos clics (abrir el panel de instalación, copiar un comando de instalación, descargar un paquete). No pone cookies ni construye un perfil tuyo.",
        "Como cualquier alojamiento web, Vercel procesa tu dirección IP para servir la página. Las fuentes se sirven desde esta misma web; no se carga ningún otro tercero.",
      ]],
      ["Si nos escribes", [
        "Si escribes a {email}, el mensaje se guarda solo para responderte y nunca se comparte ni se vende. Los issues y pull requests en GitHub son públicos, por diseño de GitHub.",
      ]],
      ["Tus derechos", [
        "Puedes pedir qué guardamos sobre ti, corregirlo, borrarlo u oponerte a su uso escribiendo a {email}. Si esta política cambia, esta página lo dirá, con una fecha nueva.",
      ]],
    ],
  },
};

export const COPY: Record<Lang, Copy> = { en, es };

/** `{name}` placeholders, filled from `vars`. */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}
