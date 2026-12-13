# Front End

Install the dependencies and run the front end

```cmd
cd front-end
pnpm install
```

Create the env file by renaming the .env.temp into .env
This .env contains all the URL we need to connect to the backend server

Now run the front end

```cmd
pnpm start
```

## FrontEnd Folder Structure

```bash
├───public
└───src
    ├───assets
    ├───components ---> Common components
    ├───hooks ---> Custom hooks for the project
    ├───layout ---> Layout of the page
    ├───models ---> Interface of data getting from the backend
    ├───pages ---> Main page of the project
    ├───routes ---> Define all routes of the project
    ├───section ---> Define children of each page
    │   ├───auth
    │   │   └───login
    │   ├───employee
    │   ├───message
    │   └───tasks
    ├───services ---> API method for connecting to the backend
    ├───store ---> Contain reduxJS store
    │   └───reducer
    ├───style ---> CSS, SCSS styling
    │   └───layout
    └───utils ---> Common function using in the project
```

## Privacy notice

The public page `/privacy` is the application's own personal data notice (ADR-020 and FR-AUTHZ-10 of VTK IAM), in Vietnamese and English (`?lang=vi` or `?lang=en`, otherwise the browser's languages decide). It needs no sign-in and is linked from the footer, the side menu and the sign-in page; the failed sign-in page offers it for `?reason=access_denied`, which VTK IAM sends when someone declines the notice.

- Text: `src/components/pages/privacy/privacy-notice-content.ts`. Every statement must stay true of the backend (tables, the invitation sent through Mailtrap, the anonymization on the IAM's deletion or withdrawal notice).
- Version: `privacyNoticeVersion` in `src/libs/privacy/privacy-notice.ts` (now `2026-12-14`). To change the notice: edit the text, change the version, deploy, and only then set the same version in the IAM console (application `taskmanager-v2`, "Thông báo dữ liệu cá nhân"). The backend side is described in `back-end/docs/IAM-MIGRATION.md`.

## New version dialogs

Two dialogs, never at the same time (ADR-021 of VTK IAM, `src/components/layouts/update-notices.tsx`):

- A personal data notice (of this application or of VTK IAM) has a newer version than the one the signed-in person accepted. Asked when the application opens and when the tab becomes visible again. "Got it" records the consent at the IAM through the backend; "Cancel" records nothing and is remembered in `sessionStorage` until the tab is closed or the session ends.
- A newer build was deployed: `vite build` writes `version.json`, the open tab reads it every 5 minutes and when it becomes visible. "Got it" reloads the page. A page whose code file is gone shows a reload button behind the same dialog. Not checked on the dev server.
