---
sidebar_position: 3
---

# Command Launcher

Press `Ctrl+Shift+P` to open the command launcher. It's one box for jumping around Aerion and for searching all of your mail at once. Press `Esc` or `Ctrl+Shift+P` again to close it.

## What You Can Do

Start typing and the launcher filters as you go:

- **Commands** - **Settings** and **Compose new message**
- **Accounts** - Type an account name or e-mail address. `Enter` jumps to that account's inbox. **Unified Inbox** is listed too.
- **Folders** - Once you scope to an account (see below), its folders show up. `Enter` opens the folder.

Matching is forgiving. Case and accents don't matter, and partial words work.

## Scoping

- Highlight an account or folder and press `Tab` to scope to it. A chip like **Work › Archive** appears in the box.
- Or type `@work invoice` to scope to the account "work" and search for "invoice" in one go.
- With a scope set, typing filters that account's folders and searches inside the scope only.
- `Backspace` on an empty box steps back out one level. Clicking the chip does the same.

## Search

Type 2 or more characters and matching e-mails from every folder of every account show up under **Results · local**. This is the same local full-text index as the search bar, just not limited to one folder. 30 results are shown at a time. Pick **Show 30 more** to keep going. `Enter` on a result opens it in its account and folder.

If the local results don't have what you need, press `Ctrl+Enter` (or `Enter` on the **Search on server** row) to run an IMAP search on your mail servers. It searches everywhere, or only inside your scope if you set one. Results stream in as each folder finishes, grouped by account and folder under **Results · server**. Things to know:

- Up to 10 results per folder, and the run stops after 45 seconds
- Gmail accounts are searched once through **All Mail**
- Messages that aren't downloaded yet are fetched when you open them

## Keys

| Shortcut | Action |
|----------|--------|
| `Ctrl+Shift+P` | Open / close the launcher |
| `Down` / `Alt+J` | Move down |
| `Up` / `Alt+K` | Move up |
| `Enter` | Run the command, jump to the account or folder, or open the message |
| `Tab` | Scope to the highlighted account or folder |
| `@name` | Scope to an account by typing |
| `Backspace` | Step back one scope level (empty box only) |
| `Ctrl+Enter` | Search on the server |
| `Esc` | Close |

These live in the `[launcher]` section of `keybindings.toml` and can be changed like any other shortcut. See [Customizing Shortcuts](/docs/features/keyboard-shortcuts#customizing-shortcuts).
