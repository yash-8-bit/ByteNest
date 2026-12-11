# Byte-Nest (File Uploader App)

A full-stack web application for securely uploading, downloading, sharing, and managing files. Users can sign in with Google, upload standard or client-side password-encrypted files, generate share links, and manage files from a responsive Apple-inspired interface.

## Features

- **Authentication & Google OAuth:** sign in seamlessly with Google.
- **Standard & Encrypted File Upload:** Upload normal files or encrypt files client-side with a user-provided password before storage.
- **Share Links:** Generate links to share files easily.
- **File Management:** Upload, download, and delete files anytime.
- **Apple-Inspired Responsive UI:** Clean, modern interface built exclusively with **Tailwind CSS**.

---

## Tech Stack

### Frontend

- **React** with **TypeScript**
- **Tailwind CSS** (Apple-inspired UI)

### Backend

- **Node.js** with **TypeScript** 
- **Express.js**
- **MongoDB** with **Mongoose**
- **Cloudinary** for storing files (images, raw files, and more)
- **dotenv** for environment variable management

---


## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yash-8-bit/ByteNest.git
cd ByteNest
```

### 2. Setup Backend

```bash
cd backend
pnpm install
pnpm build
pnpm start
```

### 3. Setup Frontend

```bash
cd frontend
pnpm install
pnpm build
pnpm start
```

---

## Environment Variables

Ensure the following environment variables are set in your backend (`backend/.env`) file:

| Variable | Description |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID (e.g., `527045473749-hun3365f4if1a3fgvgiucm1m49f63c4m.apps.googleusercontent.com`) |
| `PORT` | Port on which the backend server runs |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for file storage |
| `CLOUDINARY_API_KEY` | Cloudinary API key for authentication |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret for file management |
| `ORIGIN_URL` | Allowed frontend origin URL for CORS |

Ensure the following environment variables are set in your frontend (`frontend/.env`) file:

| Variable | Description |
| --- | --- |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth Client ID for frontend sign-in |
| `VITE_API_BASE_URL` | Base URL of the backend API |

---

## License

This project is licensed under the [MIT License](https://github.com/yash-8-bit/ByteNest/blob/main/LICENSE).