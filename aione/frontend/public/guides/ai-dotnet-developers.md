# AI for .NET Developers

How to use AI assistants in your C# and .NET workflow—practical tips and prompts.

---

## Where AI helps in .NET

- **Boilerplate** – DTOs, mapping, configuration, minimal APIs
- **Tests** – xUnit/NUnit tests, mocking with Moq or NSubstitute
- **Documentation** – XML docs, READMEs, API summaries
- **Debugging** – explaining stack traces, suggesting fixes for compiler or runtime errors

Use AI as a fast first draft; you stay the reviewer and decision-maker.

---

## Getting started

1. **Editor support** – GitHub Copilot or similar in VS Code / Visual Studio. Use for completions and “generate test for this method.”

2. **Chat for code** – Paste a small snippet (one method or one error) and ask for a fix, a test, or an explanation. Narrow context gives better answers.

3. **API and docs** – Generate OpenAPI or XML doc comments from your controllers and models. Always align with your team’s conventions.

---

## Example prompts

- *“Write an xUnit test for this service, mocking IRepository.”*
- *“Convert this to a minimal API endpoint with proper status codes.”*
- *“Explain what this middleware does in plain English.”*
- *“Suggest a fix for this NullReferenceException stack trace.”*

Keep one concern per prompt (one class, one method, one error).

---

## Security and quality

- Never send secrets, connection strings, or real user data to public AI services.
- Check generated code for target framework and package versions (e.g. .NET 6 vs 8).
- Use internal or on-prem tools when your policy requires it.

Start with tests and docs, then try refactors and small features as you get used to the workflow.
