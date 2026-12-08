# Post Explorer

Air University Islamabad · CS-301L Full Stack Web Development Lab · Lab 12

**Shahmir Khan · 242837 · BSCS-5C**

A JavaScript application built with Vite and React. The task manager uses local state. The Posts and Users sections use JSONPlaceholder.

## Run locally

Use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+.

1. Open a terminal in the `lab12` folder.
2. Run `npm ci`.
3. Copy `.env.example` to `.env` with `Copy-Item .env.example .env` in PowerShell or `cp .env.example .env` on macOS/Linux.
4. Run `npm run dev` and open the URL Vite prints.
5. Run `npm run build` for the production build. Run `npm run preview` to serve that build locally.

The runtime uses `VITE_API_URL` from `.env`. Restart Vite after editing the file. JSONPlaceholder simulates writes, so the app keeps added posts and successful deletions in React state. Reloading also resets the local task manager.

## Component tree

```text
App
├── TaskManager
│   └── Card → SearchInput, Button, ButtonGroup → Button
├── PostsPage (useFetch)
│   ├── Card → SearchInput, Spinner, ErrorMessage
│   │   ├── Accordion → AccordionItem
│   │   │   ├── Button, ErrorMessage
│   │   │   └── PostComments (useFetch) → Spinner, ErrorMessage
│   │   └── ButtonGroup → Button
│   └── Card → AddPostForm → SearchInput, Button, ErrorMessage
└── UsersSection (useFetch)
    ├── Spinner, ErrorMessage
    └── UserCard → Card

ErrorMessage → Button (when retry is available)
```

## Component props

| Component | Prop | Type | Default | Purpose |
| --- | --- | --- | --- | --- |
| Button | `variant` | `'primary' ∣ 'secondary' ∣ 'danger'` | `'primary'` | Controls the button colors. |
| Button | `size` | `'sm' ∣ 'md'` | `'md'` | Controls padding and text size. |
| Button | `children` | React node | None | Renders the label. |
| Button | `className` | string | `''` | Appends a caller-supplied CSS class. |
| Button | Native button props | Native attributes | `type="button"` | Passes attributes and handlers through, including `type`, `onClick`, `disabled` and `aria-*`. |
| Card | `title` | React node | Omitted | Shows a heading when supplied. |
| Card | `children` | React node | None | Renders the main content. |
| Card | `footer` | React node | Omitted | Renders optional JSX at the bottom of the card. |
| Spinner | `label` | string | `'Loading...'` | Provides loading text alongside the animation. |
| ErrorMessage | `message` | string | Required | Shows the request error. |
| ErrorMessage | `onRetry` | `() => void` | Omitted | Adds a Try again button that calls this function. |
| SearchInput | `value` | string | Required | Displays the text supplied by the parent. |
| SearchInput | `onChange` | `(newText: string) => void` | Required | Sends edited text to the parent. |
| SearchInput | `label` | string | Required | Gives the input its visible and accessible name. |
| SearchInput | `placeholder` | string | Omitted | Displays a short hint while the field is empty. |
| Accordion | `children` | AccordionItem nodes | None | Supplies the headers and the content for each item. |
| AccordionItem | `title` | React node | Required | Supplies the header through `child.props.title`. |
| AccordionItem | `children` | React node | None | Supplies the content displayed when open. |
| ButtonGroup | `size` | `'sm' ∣ 'md'` | Button default | Applies the same size to every child Button. |
| ButtonGroup | `variant` | Button variant | Keeps each child's variant | Optionally applies the same variant to every child Button. |
| ButtonGroup | `children` | Button nodes | None | Supplies the buttons to clone. |
| UserCard | `user` | object | Required | Supplies the name, email and optional address and company. |
| PostComments | `postId` | number or string | Required | Identifies the post whose comments are requested. |
| PostComments | `isLocal` | boolean | Omitted | Shows the empty state for posts added during this session. |
| AddPostForm | `onAdd` | `(post: object) => void` | Required | Passes the new local post to its parent after a successful request. |

## Reflection questions

1. **Why use state instead of a normal variable?** A local variable is recreated when the component renders, and changing it by itself does not ask React to render again. The setter queues an update, and React uses the new state to render the component.
2. **Why is `tasks.push(x); setTasks(tasks);` wrong?** `push()` mutates the original array and hands React back the same reference, so React can skip the update. Use `setTasks((current) => [...current, x])` to create a new array from the latest state.
3. **What does the effect dependency array do?** React reruns an effect after a commit when a dependency changes. Without an array it runs after every commit, and with an empty array it runs on mount. Development Strict Mode also runs an extra setup-and-cleanup cycle.
4. **What are `...rest` and a slot prop?** The Button collects unused props in `...rest` and spreads them onto its HTML button. A slot like `footer` lets a caller supply JSX to render in a particular part of a component.
5. **Why use React’s `Children` utilities?** The `children` value can be a single element, an array, or empty. `Children.toArray(children)` provides a list the parent can inspect, and `child.props.title` reads the element’s supplied title.
6. **Does `fetch` throw on a 404?** The promise normally resolves with an HTTP response even when the status is 404. Check `response.ok` and handle an unsuccessful status explicitly, while using `catch` for thrown errors and network failures.

## Demo and screenshots

- **Task 1** — Add a few tasks, check one, then switch between All, Active, and Done. Clear the completed task.
- **Task 2** — The Task Manager shows the three Button variants, both sizes, and a Card footer. This README documents the props.
- **Task 3** — Check five posts on page 1 and a disabled Next button on page 4. Search for `qui`, then `zzzz`. Use Slow 4G to see loading. Go offline, reload the posts request, then go online and choose Try again.
- **Task 4** — Verify the example user's fallback fields. On a fresh load, filter the Network tab for `comments`, then open a post to see the request and its result.
- **Task 5** — Create a post, then delete a post. The Network tab shows a POST with 201 and DELETE with 200. Go offline and submit a draft to verify that the error leaves the text intact.
- **Task 6** — Run the production build and check the browser console during a normal online run.

Open the `screenshots/` folder for the evidence files. Chrome’s development Network panel can show an initial canceled request because Strict Mode intentionally tests effect cleanup.
