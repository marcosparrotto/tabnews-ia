# tabnews-ia

[Português (Brasil)](README.pt-BR.md) | **English**

An implementation of TabNews built with the help of AI agents.

## Pre-commit checks

When you install dependencies with `npm ci`, the `prepare` script enables Husky.
The pre-commit hook uses lint-staged to check only staged changes.
ESLint checks JavaScript and JSX, and Prettier checks the formatting of
supported files.

If a check fails, the commit is blocked. Fix the errors and stage your
changes again with `git add`. To test the hook without creating a commit,
run `git hook run pre-commit`.

## HTTP tests

Run `npm test` to build the app for production and run Vitest.
The tests start Next.js on an available local port and verify that the
home page returns HTTP 200 and displays the heading “Em construção”.
They also verify that a nonexistent route returns HTTP 404.
The server shuts down after the tests finish, even if a check fails.
