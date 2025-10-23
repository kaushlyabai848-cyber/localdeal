# LocalDeal Pro

This is a Next.js application for **LocalDeal Pro**, a platform for discovering and promoting local deals.

## Core Features

- **User Authentication**: Sign up and log in as a regular user or a shop owner.
- **Offer Management**: Shop owners can create, and view their offers.
- **Deal Discovery**: Users can browse a feed of local deals.
- **AI-Powered Recommendations**: Shop owners can get AI-generated suggestions to boost their offers' performance.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Set up environment variables**:
   Create a `.env.local` file in the root of the project and add your Genkit/Google AI credentials.
   ```
   GOOGLE_API_KEY=your_google_ai_api_key
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at [http://localhost:9002](http://localhost:9002).

4. **Run the Genkit development server (in a separate terminal)**:
   ```bash
   npm run genkit:watch
   ```

## Project Structure

- `src/app/`: Contains all the routes for the application (App Router).
- `src/components/`: Reusable React components.
- `src/hooks/`: Custom React hooks, including a mock authentication hook.
- `src/lib/`: Utility functions, mock data, and type definitions.
- `src/ai/`: Genkit AI flows and configuration. **Do not modify files in this directory.**
- `public/`: Static assets.
