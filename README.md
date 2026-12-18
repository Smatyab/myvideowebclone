This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


//new

# 🎬 Video Invitation Maker

A modern web application built with **Next.js (App Router) + TypeScript** that allows users to create, customize, and download video invitations.

---

## 🚀 Tech Stack

- Next.js 14 (App Router)
- React
- TypeScript
- Firebase Authentication
- REST API Services
- Tailwind CSS
- Lottie (for animations)
- React Hot Toast

---

## 📁 Project Structure

```
VIDEOINVITATIONMAKER/
│
├── public/                 # Static assets
├── src/
│   ├── app/                # App router pages
│   ├── components/         # Reusable UI components
│   ├── firebase/           # Firebase configuration
│   ├── interface/          # TypeScript interfaces
│   ├── services/           # API service logic
│   ├── styles/             # Global styles
│   └── utils/              # Utility functions
│
├── .env.local              # Environment variables
├── next.config.js
├── package.json
└── tsconfig.json
```

---

# 🔄 Application Flow (Full Code Flow)

## 1️⃣ User Visits Website

- App loads via `src/app/layout.tsx`
- Global styles and providers initialized
- Firebase authentication initialized

---

## 2️⃣ Authentication Flow

- Firebase handles login/signup
- `getIdToken()` is used to fetch user token
- Token is attached to API requests for secure backend communication

Flow:
```
User → Firebase Auth → ID Token → API Requests
```

---

## 3️⃣ Template Fetching

Templates are fetched from backend:

```
src/services/api.ts
```

- API call made using axios or fetch
- Data stored in component state
- Templates displayed on page

---

## 4️⃣ Load More Functionality

- Initially 25 templates shown
- On clicking "Load More"
- Remaining templates rendered from state

---

## 5️⃣ Video Generation Flow

User selects template → Customizes content → Generates video

Flow:
```
User Input
   ↓
Lottie Animation
   ↓
Canvas Render
   ↓
Video Export
   ↓
Download
```

---

## 6️⃣ Video Export Logic

- Lottie animation rendered on canvas
- Canvas frames captured
- Converted into video file
- User downloads final MP4

---

## 7️⃣ Toast Notifications

Using:
```
react-hot-toast
```

- Success message
- Error handling
- Upload status

---

# 🔐 Environment Variables

Create `.env.local`

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
```

---

# 🛠 Installation

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build project:

```bash
npm run build
```

Start production:

```bash
npm run start
```

---

# 📦 Features

✔ Firebase Authentication  
✔ Dynamic Template Rendering  
✔ Load More Pagination  
✔ Lottie Video Rendering  
✔ Canvas Video Export  
✔ Responsive UI  
✔ Toast Notifications  

---

# 🚧 Future Improvements

- Video export performance optimization
- Server-side rendering for templates
- Payment integration
- Template categories filter
- Video preview optimization

---


---

# 📄 License

This project is for educational and production use.
