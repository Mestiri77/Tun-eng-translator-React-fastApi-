# Derja Translation Web Application

A modern web application for translating between Derja (Tunisian Arabic) and English, built with React, TypeScript, FastAPI, and Hugging Face Transformers.

![Project Preview](https://img.shields.io/badge/status-active-success) 
![Frontend](https://img.shields.io/badge/frontend-React-61DAFB?logo=react&logoColor=white)
![Backend](https://img.shields.io/badge/backend-FastAPI-009688?logo=fastapi&logoColor=white)
![AI](https://img.shields.io/badge/ai-Hugging%20Face-FFD21F?logo=huggingface&logoColor=black)

## 🚀 Features

- Real-time translation between Derja and English
- Clean and responsive user interface
- Powered by Hugging Face's state-of-the-art translation models
- Built with TypeScript for type safety
- Modern React with functional components and hooks
- FastAPI backend for efficient request handling

## 🛠️ Prerequisites

- Node.js (v16 or higher)
- Python (3.8 or higher)
- npm or yarn
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/derja-translation-app.git
cd derja-translation-app
```

### 2. Set Up Backend

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Create a virtual environment and activate it:
   ```bash
   # Windows
   python -m venv venv
   .\venv\Scripts\activate // or source venv/Scripts/activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   Create a `.env` file in the server directory with your Hugging Face API token:
   ```
   HUGGINGFACE_API_KEY=your_api_key_here
   ```

5. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://localhost:8000`

### 3. Set Up Frontend

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```
   The application will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
derja-translation-app/
├── client/                  # Frontend React application
│   ├── public/              # Static files
│   ├── src/                 # Source files
│   │   ├── components/      # React components
│   │   ├── App.tsx          # Main application component
│   │   └── ...
│   └── package.json         # Frontend dependencies
│
├── server/                  # Backend FastAPI application
│   ├── app/                 # Application code
│   │   ├── main.py          # FastAPI application
│   │   └── ...
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment variables
│
└── README.md                # This file
```

## 🌐 API Endpoints

- `POST /api/translate` - Translate text between Derja and English
  - Request body: `{ "text": "Your text here", "source_lang": "der", "target_lang": "en" }`
  - Response: `{ "translation": "Translated text" }`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Hugging Face](https://huggingface.co/) for their amazing translation models
- [FastAPI](https://fastapi.tiangolo.com/) for the lightning-fast API framework
- [React](https://reactjs.org/) for the frontend library
- [Lucide React](https://lucide.dev/) for the beautiful icons

---

Made with ❤️ by [Your Name] | [GitHub Profile](https://github.com/mestiri77)