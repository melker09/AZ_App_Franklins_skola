# AZ_App_Franklins_skola

## Starting the application

1. Configure the Gemini API key

   ```bash
   export GEMINI_API_KEY="your_actual_api_key_here"
   ```

1. Install the dependencies

   ```bash
   cd frontend
   npm install
   cd ../backend
   pip install -r requirements.txt
   cd ..
   ```

1. Start the backend

   ```bash
   cd backend
   python3 -m uvicorn app.main:app --reload --port 8000
   ```

1. Start the frontend

   ```bash
   cd frontend
   npm run dev
   ```
