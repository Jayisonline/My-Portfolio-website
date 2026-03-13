# If you want to run it on your own machine:
Prerequisites: Node.js 18+, Python 3.10+, MongoDB

# 1. Frontend
cd frontend
yarn install
yarn start          # Runs on localhost:3000

# 2. Backend
cd backend
pip install -r requirements.txt
uvicorn server:app --host 0.0.0.0 --port 8001

# 3. Set environment variables
  frontend/.env → REACT_APP_BACKEND_URL=http://localhost:8001
  backend/.env  → MONGO_URL=mongodb://localhost:27017  DB_NAME=portfolio
