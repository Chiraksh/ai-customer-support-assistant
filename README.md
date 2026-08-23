# AI Customer Support Assistant

An AI-powered customer support chatbot built as a full-stack web application using React.js, Node.js, Express.js, MongoDB Atlas, and Google Gemini AI.

The application provides a responsive chat interface where users can enter their name and interact with an AI-powered customer support assistant.


## Features

- Responsive customer support chat interface
- User name entry before starting a conversation
- AI-powered customer support responses
- Chat history during the active conversation
- Loading state while waiting for an AI response
- User-friendly error handling
- REST API using Express.js
- MongoDB Atlas integration
- Google Gemini AI integration
- Environment-based configuration
- Production deployment

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- Mongoose
- CORS
- dotenv

### Database
- MongoDB Atlas

### AI
- Google Gemini API

### Deployment
- Netlify — Frontend
- Render — Backend
- MongoDB Atlas — Database

### Version Control
- Git
- GitHub

## Project Architecture

The application follows a client-server architecture where the React frontend communicates with the Node.js and Express.js backend through a REST API.

```text
User
  |
  v
React Frontend
  |
  | POST /api/chat
  v
Node.js + Express Backend
  |
  +-----------> Google Gemini AI
  |
  +-----------> MongoDB Atlas
  |
  v
AI Response
  |
  v
React Chat Interface

## Project Structure

```text
AI-CUSTOMER-SUPPORT-ASSISTANT/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── chatController.js
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   │   └── chatRoutes.js
│   ├── services/
│   │   └── aiService.js
│   ├── validators/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md

## How the Application Works

1. The user enters their name.
2. The user starts a conversation.
3. The user enters a customer support message.
4. The React frontend sends the message to the backend using `POST /api/chat`.
5. The Express.js backend receives and processes the request.
6. The chat controller handles the request.
7. The AI service communicates with Google Gemini.
8. The generated AI response is returned to the frontend.
9. The response is displayed in the chat interface.
10. Conversation-related data is handled using MongoDB Atlas.

## API

### POST /api/chat

The main API endpoint receives a customer message and generates an AI-powered customer support response.

**Production Endpoint:**

```text
https://ai-customer-support-assistant-92sz.onrender.com/api/chat
Example Request:
{
  "name": "John",
  "conversationId": "conversation-001",
  "message": "Hi, I need help with my order."
}
Example Response:
{
  "response": "Hello! How can I help you today?"
}
For complete API details, refer to the separate API Documentation included with the project.

## Database

MongoDB Atlas is used as the cloud database for the application.

The database supports conversation-related information such as:

- User information
- Conversation information
- Chat messages
- Message timestamps

MongoDB is accessed from the backend using Mongoose.

## AI Integration

Google Gemini is used to generate AI-powered customer support responses.

The AI integration is handled through a dedicated AI service in the backend.

The assistant is designed to:

- Understand customer support questions
- Provide relevant and helpful responses
- Maintain a customer-support focused tone
- Process the current conversation context
- Handle AI service failures gracefully

## Environment Variables

The backend uses environment variables for sensitive configuration.

Create a `.env` file inside the `server` directory:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model
MONGO_URI=your_mongodb_connection_string
PORT=5000
A .env.example file is included in the repository as a template.

## Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Chiraksh/ai-customer-support-assistant.git
### 2. OPEN the PROJECT
cd ai-customer-support-assistant
### 3. Install Backend Dependencies
 cd server
npm install
### 4. Configure Environment Variables
Create the following file:
server/.env
Add your Gemini API key, Gemini model, MongoDB connection string, and server port.
### 5. Start the Backend
npm start
The backend runs on:
http://localhost:5000
### Install Frontend Dependencies
Open another terminal and run:
cd client
npm install
### Start the Frontend
npm run dev
Open the local URL provided by Vite in your browser.

## Error Handling

The application handles common failures such as:

- Invalid requests
- Empty or invalid messages
- AI service failures
- Database connection failures
- Backend/server errors
- Network communication failures

The frontend displays a user-friendly error message instead of exposing technical errors directly to the customer.

Example:

```text
Sorry, I couldn't process your request. Please try again.

## Deployment

The application is deployed using separate services for the frontend and backend.

### Frontend

Netlify

### Backend

Render

### Database

MongoDB Atlas

### Production Flow

```text
Netlify
React Frontend
      |
      | POST /api/chat
      v
Render
Node.js + Express
      |
      +------> Google Gemini API
      |
      +------> MongoDB Atlas


## Live Application

### Frontend

https://ai-customer-support-assistant-chiraks.netlify.app

### Backend

https://ai-customer-support-assistant-92sz.onrender.com

### API

https://ai-customer-support-assistant-92sz.onrender.com/api/chat

## Testing

The application has been tested for the following functionality:

- User name entry
- Chat message submission
- AI response generation
- Loading state
- Error handling
- Frontend-to-backend communication
- `POST /api/chat` endpoint
- MongoDB Atlas connectivity
- Production deployment

The production `POST /api/chat` request was successfully verified with an HTTP `200` response, and an AI-generated response was displayed successfully in the deployed frontend.

## Screenshots / Demo

### Initial User Screen

![Initial User Screen](screenshots/name_asking_ss.png)

### Working Chat Interface

![Working Chat Interface](screenshots/chat_screen_ss.png)

## GitHub Repository

The complete source code for the project is available on GitHub:

https://github.com/Chiraksh/ai-customer-support-assistant

## Author

**Chiraksh Jain**

GitHub:

https://github.com/Chiraksh


## Project Status

The AI Customer Support Assistant has been successfully implemented and deployed.
The production frontend, backend, MongoDB Atlas connection, Google Gemini integration, and `POST /api/chat` communication have been successfully tested.
The deployed application is available through the live frontend and backend links provided above.
