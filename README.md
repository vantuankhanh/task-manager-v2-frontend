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
- Version: `privacyNoticeVersion` in `src/libs/privacy/privacy-notice.ts` (now `2026-11-22`). To change the notice: edit the text, change the version, deploy, and only then set the same version in the IAM console (application `taskmanager-v2`, "Thông báo dữ liệu cá nhân"). The backend side is described in `back-end/docs/IAM-MIGRATION.md`.
