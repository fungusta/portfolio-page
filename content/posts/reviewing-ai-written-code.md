---
title: "How much should you review AI-written code?"
date: 2026-12-21
description: "My framework for AI software development."
---

The AI coding space still feels torn. In every team I have been in during my short working experience, I have met different people with different views on how much of the software development process we hand off to AI or coding agents:

- People who still write most of their code by hand.
- People who let AI write the code but review it line by line.
- People who are very involved in the planning process, then offload the writing without looking at the code.
- And the psychos who just `/goal` it and let the agent implement it.

I've encountered the same groups of people in different environments, but here are my 2 cents on this polarising topic.

I feel that AI agents have reached a point where they code better than we will ever be able to, and they allow us to move at a velocity that previously could not be reached. Furthermore, a lot of my issues with AI coding come from mismatches between my intent and what the AI interprets my intent to be, which cause a lot of bugs or unintended consequences.

So if you're able to express your intent well, and have a shared understanding with the AI agent good enough that all the edge cases are covered and what you want is what the AI agent implements, then the need for you to review the code it creates becomes less relevant.

But of course, bugs can still be introduced, and that is why I also believe that you don't have to read every line of code, but you need to understand what the code does, especially when it is important and critical: if it has a bug, it affects millions of users, for example. Scale is one thing, but impact is another. So I think of it as a grid of impact and scale:

|                 | Low scale                                                    | High scale                                                |
| --------------- | ------------------------------------------------------------ | --------------------------------------------------------- |
| **Low impact**  | Doesn't have to be reviewed                                  | Can be a bit more lenient                                 |
| **High impact** | Depends on the situation, but usually scrutinise it a bit    | Review it manually, or at least with a lot of scrutiny    |

You can link it back to the risk matrix as well. It's very similar.

This is the mindset I plan to follow. Yes, drawing the line between what is high and what is low is tough, but I think this will give us a good mindset when we're trying to discern when we want to move fast and when we want to be more thorough.
