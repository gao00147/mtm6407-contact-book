# Contact Book

A single page contact book app built with Vue 3, Vue Router 4 and Vite. All contacts are saved in the browser's local storage.

## Features

- Contacts listed alphabetically by last name, grouped by letter
- Search by first name, last name or full name
- Click a contact to see all of their details
- Add a new contact (first name, last name and email are required)
- Edit an existing contact
- Delete a contact

## Routes

| Path | View |
| --- | --- |
| `/` | Contact list and search |
| `/contacts/new` | New contact form |
| `/contacts/:id` | Contact details |
| `/contacts/:id/edit` | Edit contact form |

## Run locally

```bash
npm install
npm run dev
```

## Author

Yijia Gao
