[fde](../README.md) › **Talk to an agent**

# Talk to an agent about the FDE role

Besides reading the guide, you can **ask questions to an AI assistant that has it at hand**: "What is an FDE, explained for someone who doesn't code?", "How does Palantir interview?", "I come from technical support, which profile is closest to me?". The assistant looks for the answer in these same pages, tells you which one it comes from, and you follow up on whatever wasn't clear, like in a conversation. It can also play the interviewer so you can practice.

It works with the assistant you already use: ChatGPT, Claude, Gemini, Copilot, Cursor, Codex or another. There are two ways, depending on how you use it: in the browser or on your phone (option 1), or with an agent installed on your computer (option 2).

> [!NOTE]
> The guide was written in Spanish, but the assistant answers in the language you write in. We're working on translating the whole guide into English.

## Option 1: in any chat, nothing to install

Works with ChatGPT, Claude, Gemini or any chat that accepts files.

1. **Download the file with the guide:** <a href="https://fde-guia.vercel.app/llms-full.txt" download>llms-full.txt</a>. It has the main pages (what an FDE is, the glossary, interviews by company, real questions and the practice map) in a single text file, with instructions for the assistant at the top.
2. **Upload it to the chat** with the attach-file button.
3. **Ask your first question.** For example:

   > Use the file I uploaded to answer me, in English. What is a Forward Deployed Engineer, explained for someone who doesn't code?

Why a file and not the link to the site? Because not every chat can open web pages, and the ones that can sometimes read only part of them. With the file, the assistant has all the text in front of it.

The name `llms-full.txt` follows a web convention: `llms.txt` is an index of a site meant to be read by AI models (LLMs, *large language models*), and `llms-full.txt` is the full content. The index is published too: [llms.txt](https://fde-guia.vercel.app/llms.txt).

## Option 2: with an agent on your computer

Works with agents that read files on your computer: Codex, Cursor, GitHub Copilot, Claude Code, Gemini CLI and others. It has one advantage over option 1: the agent can read **the whole** repository, including every practice exercise with its rubric.

1. **Download the guide.** To download all exercises and skills, you need a GitHub account with access to the [private fde-guia repository](https://github.com/Nicolopez603/fde-guia). To ask questions, you can open [the public guide file](https://fde-guia.vercel.app/llms-full.txt) in your agent. With Git configured for that account, pick one installation method:

   ```bash
   # With git
   git clone https://github.com/Nicolopez603/fde-guia.git fde

   # With the installer on macOS or Linux
   curl -fsSL https://fde-guia.vercel.app/install.sh | bash
   ```

   On Windows, in PowerShell:

   ```powershell
   irm https://fde-guia.vercel.app/install.ps1 -OutFile install.ps1
   .\install.ps1
   ```

   Each method places the guide in a folder called `fde`. Without Git or Node, download [the source archive](https://github.com/Nicolopez603/fde-guia/archive/refs/heads/main.tar.gz) while signed in and extract it into a folder named `fde`.

2. **Open the `fde` folder in your agent.** In an editor like Cursor or VS Code with Copilot, open the folder. With a terminal agent, go into the folder and start it there (for example, `cd fde` and then `codex`, `claude` or `gemini`).

3. **Ask whatever you want**, in English or Spanish.

The folder includes an `AGENTS.md` file, which is an open standard: a file of instructions that many agents read on their own when they open a folder. This guide's file tells the agent where each topic is, to answer with what the guide says and name the page it comes from, to say so when something isn't there instead of making it up, and how to run a mock interview. If your agent doesn't read it on its own, start the conversation with "Read AGENTS.md".

## Questions to get started

- What is an FDE, explained for someone who doesn't code?
- How is it different from a regular software engineer or a sales engineer?
- What are the four FDE profiles? I come from technical support, which one is closest to me?
- What does Palantir's interview look like? And OpenAI's?
- What is a "decomposition interview"?
- Why do candidates get rejected, and what do interviewers praise?
- I have two weeks: make me a plan to practice with this guide.

## Practicing with the agent

Ask it to play the interviewer or the customer. Some requests that work well:

- "Play the interviewer in a level 1 case study. Don't show me the rubric until I'm done."
- "Give me a 15-minute recruiter screen, like the level 4 mock."
- "Here's my answer to this exercise. Grade it with the exercise's rubric, without rewriting it for me."

With option 2, the agent finds the exercise and its rubric on its own. With option 1, the file has the map of the rounds but not the full exercises, so the mock will be looser. The exercises are in Spanish for now; the agent can run them in English.

> [!TIP]
> **Extra for Claude Code and Cursor:** the `skills/` folder has three detailed sets of instructions for practicing (case study, decomposition interview and grading with a rubric) in the "skills" format those two tools use. To install them, add `--skills claude` or `--skills cursor` to the installer (on Windows, `-Skills claude` or `-Skills cursor`). Other agents can use them anyway: `AGENTS.md` tells them to read those files.

## What to expect from the assistant

- **It answers with what the guide says.** If something isn't there, it tells you before giving its own opinion.
- **It's not official information.** Like the guide, it relies on candidates' reports, and interview processes change often.
- **It can be wrong.** If an answer matters to you (for example, to prepare for a specific interview), open the page it cites and read it in full.
