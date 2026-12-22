# MailFlow – Bulk Email Sender

MailFlow is a bulk email-sending web application built using React, Node.js, Express, MongoDB, and Nodemailer.

It allows users to send emails to multiple recipients through a simple and responsive dashboard.

## Features

- Send emails to multiple recipients.
- Enter email subject and message.
- Validate email addresses before sending.
- Send emails using Nodemailer and Gmail SMTP.
- Store email campaign records in MongoDB.
- Track email status: Pending, Sent, or Failed.
- Use BCC to protect recipient privacy.
- Responsive dashboard design.

## Technologies Used

### Frontend
- React
- Vite
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer
- dotenv
- CORS

## Project Structure

```text
week-13-bulk-mail-app/
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── backend/
│   ├── controllers/
│   │   └── emailController.js
│   ├── models/
│   │   └── Email.js
│   ├── routes/
│   │   └── emailRoutes.js
│   ├── server.js
│   ├── .env
│   └── .gitignore
│
└── README.md
```

## Requirements

Before running this project, install:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Gmail account

For Gmail SMTP, create a Google App Password. Your Google account must have 2-Step Verification enabled.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_google_app_password
```

Replace the placeholder values with your own credentials.

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal (usually):

```text
http://localhost:5173
```

## API Endpoint

### Send Bulk Email

**POST**

```text
http://localhost:5000/api/emails/send
```

Request body:

```json
{
  "subject": "Test Email",
  "body": "Hello! This is a test email.",
  "recipients": [
    "example1@gmail.com",
    "example2@gmail.com"
  ]
}
```

## Database

MongoDB stores the email campaign details:

- Subject
- Message body
- Recipient list
- Sending status
- Created and updated timestamps

Possible statuses:

- `pending`
- `sent`
- `failed`

## Security Notes

- Keep your `.env` file private.
- Never upload Gmail App Passwords or MongoDB credentials to GitHub.
- Use `.gitignore` to exclude `.env` and `node_modules`.

## Current Limitations

- No user authentication.
- Campaign statistics are maintained in the current frontend session.
- Historical campaign analytics are not yet displayed in the dashboard.

## Author

Developed as part of the Error Makes Clever Full Stack Web Development learning program.