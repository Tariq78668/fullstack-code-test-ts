# Users: Ombori code test

A list of users that shows a pulsing loader for 3 seconds and loads more users while you scroll.
Built with React, TypeScript and Vite.

## Run it

You need Node 22.22 or newer.

```
npm install
npm start
```

The app opens on http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm start` | runs the app while you work on it |
| `npm test` | runs the tests once |
| `npm run lint` | checks the code with ESLint |
| `npm run build` | checks the types and builds the app into `dist` |

## Layout

- `src/App.tsx`: shows the loader first and the list after 3 seconds
- `src/components/Loader.tsx`: the loader from `design/pulse.mp4`, made with CSS only
- `src/components/UserList.tsx`: the list. It asks for more users when its end is on the screen
- `src/hooks/useUsers.ts`: loads the pages and keeps track of loading, errors and the end of the list
- `src/api`: the request to https://reqres.in and its types

## Choices

- **Vite instead of Create React App**, which is no longer maintained.
- **No library for scrolling or styling.** The browser can tell when the end of the list is visible
  (`IntersectionObserver`), and the design only needs a little CSS.
- **The first users are fetched while the loader is shown**, so nobody waits longer than the 3 seconds.
- People who asked their device for less motion see a still loader.

___

# The task

Hi there, we're really excited that you've made it this far in our interview process and look forward to getting to know you better.

At Ombori, we strive to build fantastic apps using well structured and efficient code.
The purpose of this task is to see how you solve problems and to make sure that you follow our linting rules as well as industry best practices.

We've scaffolded a very basic project using create-react-app that will serve as your starting point for the task.

___

What the test app should do:

* Display a custom loading component for 3 seconds
* Fetch user data from https://reqres.in/
* Display those users in a scrollable view that lazy loads more users when you've reached the bottom of the list, if there are no more users to load it should indicate that there are no more users.
* Be responsive, look great and work well on different devices, especially various mobile screens

We've prepared some screenshots in the design folder as well as a video of what the loading component should look like.

___

Those are the requirements. If you wish to show off more of your skillset, feel free to expand upon the app. We encourage you to solve the challenge using your favorite libraries and take the opportunity to present your toolbox, preferences and experience.

We only ask that you be able to motivate your choices.

Before submitting your result please make sure that:
* The code is formatted (including your favorite linter is a good idea); code that does not meet basic readability criteria will be rejected
* The application resembles what is visible on screenshots in the design folder
* The application meets criteria listed above in common desktop and mobile browsers
