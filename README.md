# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## About
Ordin is my design system. It has React components, documented in Storybook.

## Project structure
- `src/` – All the main code. Components like Button live here.
- `.storybook/` – Storybook settings. It finds stories inside `src/`.
- `public/` – Files sent to the browser as they are, like the favicon.
- `docs/` – Decision log: what I decided and why.
- `practice/` – My HTML and CSS practice files.
- `package.json` – List of packages and scripts (dev, build, storybook).
- `package-lock.json` – Exact package versions, so every computer installs the same.
- `vite.config.js` – Settings for Vite, the tool that runs and builds the app.

## Git branches
- New branch is for testing
- Testing in branch does not change anything in main
- After finishing work, branch is merged with main and branch is deleted after merging is done

## Pull requests
- A pull request is a request to reviewer to see my work in github on a branch. If it is approved, then it is merged into the main. 
- We use a PR instead of pushing directly to main to keep it safe. Senior or team leads approve. Without proper review, if it is merged with the main, the main can be broken. 
- The review is done in the Files Changed tab, line by line. 

For day 7 test, this line has been added.

To learn git restore this line is being added