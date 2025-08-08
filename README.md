# 🌟 AuroraAI - Next-Generation AI Assistant

Strategic AI prototype for advanced decision-making processes**

AuroraAI is a cutting-edge AI assistant built with open-source models, featuring hybrid fine-tuning capabilities, RLHF (Reinforcement Learning from Human Feedback), and a stunning neon-gradient UI.

## 🎯 Features

- **🧠 Multiple AI Models**: Support for LLaMA 3, Mistral, DeepSeek, CodeLlama, Qwen, and Gemma
- **⚡ Real-time Chat**: Beautiful, responsive chat interface with typing indicators
- **🎨 Aurora Theme**: Stunning neon gradient design with smooth animations
- **🔄 Model Switching**: Dynamic model selection during conversations
- **👍 Feedback System**: Built-in rating system for RLHF training
- **📊 Analytics**: Usage statistics and performance metrics
- **🔧 Fine-tuning**: LoRA fine-tuning capabilities
- **🔒 Secure**: JWT authentication and secure API endpoints

## 🏗️ Architecture

### Backend (Python/FastAPI)

- **FastAPI** for high-performance API endpoints
- **Ollama** integration for local model serving
- **SQLAlchemy** with SQLite for data persistence
- **JWT** authentication system
- **LoRA** fine-tuning pipeline
- **RLHF** feedback collection

### Frontend (Next.js/React)

- **Next.js 14** with App Router
- **TailwindCSS** with custom Aurora theme
- **Framer Motion** for smooth animations
- **Zustand** for state management
- **React Query** for API caching
- **TypeScript** for type safety

## 🚀 Quick Start

### Prerequisites

1. **Python 3.11+** installed
2. **Node.js 18+** and npm/yarn
3. **Ollama** installed and running locally

### Install Ollama and Models

```bash
# Install Ollama (Windows)
winget install Ollama.Ollama

# Pull required models
ollama pull llama3:latest
ollama pull mistral:latest
ollama pull deepseek-llm:latest
ollama pull deepseek-coder-v2
ollama pull codellama:13b
ollama pull qwen2.5-coder:14b
ollama pull gemma3:27b
```

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Create environment file
copy .env.example .env  # Windows
# cp .env.example .env  # Linux/Mac

# Run the backend
python main.py
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the backend directory:

```env
# Application
DEBUG=true
ENVIRONMENT=development
SECRET_KEY=your-super-secret-key-change-in-production

# Server
HOST=0.0.0.0
PORT=8000

# Database
DATABASE_URL=sqlite:///./auroraai.db

# Ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_TIMEOUT=300

# AI Models
DEFAULT_MODEL=llama3:latest

# Fine-tuning
LORA_RANK=16
LORA_ALPHA=32
LORA_DROPOUT=0.1

# Logging
LOG_LEVEL=INFO
LOG_FILE=logs/auroraai.log
```

### Frontend Configuration

The frontend automatically proxies API requests to the backend. No additional configuration needed for development.

## 📚 API Documentation

Once the backend is running, visit:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Key Endpoints

- `POST /api/v1/chat/` - Send chat messages
- `GET /api/v1/models/` - List available models
- `POST /api/v1/models/switch` - Switch active model
- `POST /api/v1/feedback/` - Submit user feedback
- `POST /api/v1/finetune/lora/start` - Start LoRA fine-tuning

## 🎨 UI Components

### Aurora Theme Colors

```css
--aurora-50: #f0f9f0
--aurora-100: #dcf2dc
--aurora-200: #cfe2be
--aurora-300: #b7caa7
--aurora-400: #9fb28f
--aurora-500: #879978
--aurora-600: #6f8160
```

### Key Components

- **ChatInterface**: Main chat component with message bubbles
- **ModelSelector**: Dynamic model switching sidebar
- **MessageBubble**: Individual message with markdown support
- **TypingIndicator**: Animated typing indicator
- **Header**: Navigation with Aurora branding

## 🧪 Fine-tuning & RLHF

### LoRA Fine-tuning

```python
# Start LoRA training
POST /api/v1/finetune/lora/start
{
    "model_name": "llama3:latest",
    "dataset_file": "training_data.jsonl",
    "rank": 16,
    "alpha": 32,
    "dropout": 0.1
}
```

### RLHF Feedback Collection

The system automatically collects user feedback through:

- 👍/👎 ratings on AI responses
- Text feedback for detailed insights
- Conversation quality metrics

## 🐳 Docker Deployment

### Using Docker Compose

```bash
# Build and run all services
docker-compose up --build

# Run in background
docker-compose up -d
```

### Individual Services

```bash
# Backend only
cd backend
docker build -t auroraai-backend .
docker run -p 8000:8000 auroraai-backend

# Frontend only
cd frontend
docker build -t auroraai-frontend .
docker run -p 3000:3000 auroraai-frontend
```

## 📊 Monitoring & Analytics

### Health Checks

- Backend: `http://localhost:8000/health`
- Ollama: `http://localhost:11434/api/tags`

### Metrics

- Response times and token usage
- Model performance comparisons
- User satisfaction ratings
- Conversation analytics

## 🔒 Security

- JWT-based authentication
- CORS protection
- Input validation and sanitization
- Rate limiting (production)
- HTTPS enforcement (production)

## 🧪 Development

### Running Tests

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Code Quality

```bash
# Backend linting
cd backend
black .
isort .
flake8

# Frontend linting
cd frontend
npm run lint
npm run type-check
```

## 🚀 Production Deployment

### Environment Setup

1. Set `ENVIRONMENT=production` in backend `.env`
2. Configure proper `SECRET_KEY`
3. Use PostgreSQL instead of SQLite
4. Set up reverse proxy (nginx)
5. Enable HTTPS with SSL certificates

### Scaling

- Use multiple Ollama instances for load balancing
- Implement Redis for session storage
- Add monitoring with Prometheus/Grafana
- Use container orchestration (Kubernetes)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Ollama** for local model serving
- **Meta** for LLaMA models
- **Mistral AI** for Mistral models
- **DeepSeek** for coding models
- **FastAPI** and **Next.js** communities

---

### Built with ❤️ by the AuroraAI Team

### Bringing the future of AI assistance to your fingertips
