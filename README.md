<<<<<<< HEAD
# Firebase Studio

# CareerCompass: AI-Powered Interview Coach

CareerCompass is a modern web application built with Next.js designed to help users prepare for job interviews. It leverages AI to provide a realistic and interactive practice experience, complete with dynamic question generation, voice-to-text transcription, and detailed performance analysis.

## Problem Statement

An AI-Powered Interview Coach for Personalized Mock Interviews and Performance Feedback.

## Features

-   **Dynamic Question Generation:** The AI generates tailored interview questions based on the user's selected job role, industry, and experience level.
-   **Voice-to-Text Transcription:** Users can record their answers using their microphone, and the app will transcribe the audio into text in real-time.
-   **AI-Powered Feedback:** After the interview, the AI analyzes the complete transcript to provide scores and constructive feedback on key metrics like clarity, pace, tone, and content relevance.
-   **Performance Analytics:** A dedicated analytics dashboard visualizes user progress over time, tracks average scores, and provides a breakdown of performance in recent sessions.
-   **Custom Question Bank:** Users can create, edit, and delete their own custom questions to practice for specific scenarios.
-   **Interview Scheduler:** A calendar interface allows users to schedule upcoming mock interview sessions to stay organized.
-   **Interactive UI:** A clean, modern, and responsive user interface built with ShadCN UI components and Tailwind CSS.
-   **User Profile & Settings:** Users can customize their profile, including their photo, and adjust application settings like the theme.

## Tech Stack

### Frontend

-   **Framework:** [Next.js](https://nextjs.org/) (with App Router)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **State Management:** React Hooks & Context API

### Backend

-   **Generative AI:** [Google Gemini](https://deepmind.google.com/technologies/gemini/) via [Genkit](https://firebase.google.com/docs/genkit) (Node.js runtime)
-   **Client-Side Storage:** Browser `localStorage` is used to persist user data.

## Usage

To get the project up and running on your local machine, follow these steps:

1.  **Install Dependencies:**
    Open your terminal and run the following command to install all the necessary packages:
    ```bash
    npm install
    ```

2.  **Set Up Environment Variables:**
    This project uses Genkit to connect to the Google Gemini API. You will need to create a `.env` file in the root of the project and add your API key:
    ```
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```
    You can obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

3.  **Run the Development Server:**
    Once the dependencies are installed and the environment variables are set, you can start the development server:
    ```bash
    npm run dev
    ```
    The application should now be running on [http://localhost:9002](http://localhost:9002).

4.  **Run the Genkit Inspector (Optional):**
    To inspect and debug the AI flows, you can run the Genkit developer UI in a separate terminal:
    ```bash
    npm run genkit:dev
    ```
    This will launch a local server (usually on port 4000) where you can see the traces and logs for your AI flows.
## Demo Video:
    https://youtu.be/1qWtP1lKedQ
=======
# ai-mock-interview-react-type
>>>>>>> 189b15dfb6f5fb35bdfa0406a6880eb90f5a8810
