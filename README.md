# AI Website Builder

AI Website Builder is a full-stack application that turns natural-language ideas into responsive, production-ready websites. Users can authenticate with Google, generate HTML/CSS/JavaScript websites with AI, edit and regenerate them, preview live sites, deploy them, and purchase additional credits through Stripe.

## Features

- AI-powered website generation using OpenRouter
- Responsive HTML, CSS, and JavaScript output
- Website editor with regeneration support
- Live website previews and deployment URLs
- Google authentication with Firebase
- Credit-based usage system
- Stripe checkout for paid credit plans
- MongoDB persistence through Mongoose

## Project Structure

- `client/`: React frontend powered by Vite and Tailwind CSS
- `server/`: Express API, MongoDB models, OpenRouter integration, and Stripe billing

## Requirements

- Node.js 18 or newer
- npm
- MongoDB Atlas or a local MongoDB instance
- Firebase project with Google sign-in enabled
- OpenRouter API key
- Stripe account for billing features

## Configuration

Create `server/.env` with the following values:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openrouter/free
FRONTEND_URL=http://localhost:5173
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Configure the Firebase client values in `client/src/firebase.js` according to your Firebase project.

## Installation

Install dependencies for both applications:

```powershell
cd client
npm install
cd ..\server
npm install
```

## Running Locally

Start the API server in one terminal:

```powershell
cd server
npm run dev
```

Start the frontend in another terminal:

```powershell
cd client
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Build

Build the frontend for production:

```powershell
cd client
npm run build
```

## Security

Never commit `.env` files or API keys. Rotate any credential that has been exposed and keep production secrets in a managed secret store.
