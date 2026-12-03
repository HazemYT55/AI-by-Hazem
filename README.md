# AI by Hazem (`.abh` & `.prompt`) — Full Documentation

Welcome to **AI by Hazem**! This is a super-easy, human-readable format for building small AI bots. 

You use two main files:
1. **`.prompt`** = The Bot's Brain (Tokens, triggers, responses)
2. **`.abh`** = The Bot's Body (UI, name, colors, links)

---

## 🛠️ Syntax Rules

- **Comments**: Start with `#` (Anything after `#` is ignored by the AI).
- **Variables**: Use `=` to assign values.
- **Lists**: Separate items with commas `,`.
- **Strings**: Wrap text in `"double quotes"`.
- **Indentation**: Use spaces for sections like `ui:` and `behavior:`.
- **A1Z26 Encoding**: `a=1, b=2 ... z=26`. Use `0` for a space and `-` to separate letters.
  - *Example: `8-5-12-12` = "Hello"*

---

## 🧠 1. The `.prompt` File (The Brain)

This file holds the logic. 
**How the numbering works:** The number `1` links the user input to the AI output. 
If the user types something from `1user.respond`, the bot will reply with `1ai.respond`. 
You can use `2`, `3`, `4`, etc., to create as many lists as you want!

### 1.1 Tokens (Number Codes)
You can save phrases as "tokens" to use them later.

```prompt
# Format: tok.NUMBER = "Text" -> A1Z26-CODE
tok.1 = "Hello"        -> 8-5-12-12
tok.2 = "there!"       -> 20-8-5-18-5-0-20-8-5-18-5-33
tok.3 = "I am fine"    -> 9-0-1-13-0-6-9-14-5
```

### 1.2 Trigger Lists (User vs. AI)
This is where the magic happens. You pair the user's words with the bot's reply.

```prompt
# List 1
1user.respond = "Hello", "hi", "hey", "yo"
1ai.respond = tok.1 tok.2   # The bot replies "Hello there!" using the tokens above.

# List 2
2user.respond = "how are you", "how r u", "hru"
2ai.respond = tok.3         # The bot replies "I am fine" using the token above.

# List 3
3user.respond = "bye", "goodbye", "see ya"
3ai.respond = "Goodbye! 👋"  # You can also just type the text directly.
```

### 1.3 Fallback (If the bot doesn't know what to say)

```prompt
*ai.respond = "I don't understand yet. Try saying 'hi'."
```

### 1.4 Matching Rules
Tell the bot how strict it should be when reading user input.

```prompt
match.case    = insensitive   # insensitive (ignores uppercase/lowercase) or sensitive
match.strip   = true          # true = removes punctuation (like "Hi!" becomes "Hi")
match.partial = false         # true = allows partial matches
```

### 1.5 Personality
Give your bot some attitude.

```prompt
persona.name = Mean
persona.tone = sarcastic
persona.rules:
  - "Always reply in one short sentence."
  - "Never apologize."
```

---

## 🤖 2. The `.abh` File (The Body)

This file controls the bot's identity and how it looks on the screen.

### 2.1 Linking and Identity

```abh
# Link the brain to the body
link .prompt from MyPrompts/Good.prompt

name    = My Bot
char    = Mean
version = 1.0.0
author  = Hazem
```

### 2.2 User Interface (UI)

```abh
ui:
  chatbox.color  = black
  chatbox.font   = monospace
  bg.color       = blue
  username       = Hazem
  bot.label      = My Bot
  theme          = dark
```

### 2.3 Behavior & Logging

```abh
behavior:
  typing.indicator = true
  typing.speed     = 40     # characters per second
  startup.greeting = tok.1  # Says "Hello" when the bot starts

log:
  enabled = true
  level   = info            # debug | info | warn | error
  file    = logs/bot.log
```

---

## 📂 3. Full Working Example

Here is how your folder and files should look.

**Folder Structure:**

```text
MyBot/
├── MyAiBot.abh
└── MyPrompts/
    └── Good.prompt
```

**File 1: `MyPrompts/Good.prompt`**

```prompt
# --- TOKENS ---
tok.1 = "Hello"        -> 8-5-12-12
tok.2 = "there!"       -> 20-8-5-18-5-0-20-8-5-18-5-33
tok.3 = "I am fine"    -> 9-0-1-13-0-6-9-14-5

# --- RESPONSES ---
1user.respond = "Hello", "hi", "hey", "yo", "sup"
1ai.respond   = tok.1 tok.2

2user.respond = "how are you", "how r u", "hru"
2ai.respond   = tok.3

3user.respond = "bye", "goodbye", "see ya", "later"
3ai.respond   = "Goodbye! 👋"

*ai.respond   = "I don't understand yet. Try saying 'hi'."

# --- SETTINGS ---
match.case    = insensitive
match.strip   = true

persona.name  = Mean
persona.tone  = sarcastic
persona.rules:
  - "Always reply in one short sentence."
```

**File 2: `MyAiBot.abh`**

```abh
link .prompt from MyPrompts/Good.prompt

name    = My Bot
char    = Mean
version = 1.0.0

ui:
  chatbox.color  = black
  bg.color       = blue
  username       = Hazem
  bot.label      = My Bot

behavior:
  typing.indicator = true
  typing.speed     = 40
  startup.greeting = tok.1
```

---

## 📖 4. Quick Keyword Cheat Sheet

| Keyword | File | What it does |
| :--- | :--- | :--- |
| `tok.N` | `.prompt` | Creates a word token using A1Z26 numbers |
| `Nuser.respond` | `.prompt` | What the user types (e.g., `1user.respond`) |
| `Nai.respond` | `.prompt` | What the AI replies (e.g., `1ai.respond`) |
| `*ai.respond` | `.prompt` | Fallback message if nothing matches |
| `match.case` | `.prompt` | Ignore capital letters? (`true`/`false`) |
| `persona.*` | `.prompt` | Sets the bot's personality and rules |
| `link .prompt from`| `.abh` | Connects the brain file to the body file |
| `ui:` | `.abh` | Starts the design section (colors, fonts) |
| `behavior:` | `.abh` | Starts the behavior section (typing speed) |