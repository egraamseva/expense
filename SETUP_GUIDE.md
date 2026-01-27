# Quick Setup Guide

## Backend Setup Issues

If you're getting "No module named 'django'" error, follow these steps:

### Option 1: Install Python Properly (Recommended)

1. **Download Python 3.11+ from https://www.python.org/downloads/**
   - Make sure to check "Add Python to PATH" during installation

2. **Verify installation:**
   ```powershell
   python --version
   # Should show Python 3.11.x or higher
   ```

3. **Create virtual environment:**
   ```powershell
   cd backend
   python -m venv venv
   ```

4. **Activate virtual environment:**
   ```powershell
   # Windows PowerShell:
   .\venv\Scripts\Activate.ps1
   
   # If you get execution policy error, run:
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

5. **Install dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

6. **Set up environment variables:**
   ```powershell
   # Copy the example file
   copy .env.example .env
   # Then edit .env with your database credentials
   ```

7. **Run migrations:**
   ```powershell
   python manage.py makemigrations
   python manage.py migrate
   ```

8. **Start server:**
   ```powershell
   python manage.py runserver
   ```

### Option 2: Use Existing Python (If Python is installed but venv doesn't work)

If you have Python installed but venv module is missing:

1. **Install packages globally (not recommended for production):**
   ```powershell
   cd backend
   pip install -r requirements.txt
   ```

2. **Then run:**
   ```powershell
   python manage.py makemigrations
   python manage.py migrate
   python manage.py runserver
   ```

### Database Setup

**Using Supabase (Easiest):**

1. Go to https://supabase.com and create a free account
2. Create a new project
3. Go to Project Settings > Database
4. Copy the connection string
5. Update `backend/.env`:
   ```
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```

**Using Local PostgreSQL:**

1. Install PostgreSQL from https://www.postgresql.org/download/
2. Create database:
   ```sql
   CREATE DATABASE expense_tracker;
   ```
3. Update `backend/.env`:
   ```
   DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/expense_tracker
   ```

### Frontend Setup

1. **Navigate to frontend:**
   ```powershell
   cd frontend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Set up environment:**
   ```powershell
   copy .env.example .env.local
   # Edit .env.local with your backend URL
   ```

4. **Start development server:**
   ```powershell
   npm run dev
   ```

## Troubleshooting

### "python is not recognized"
- Install Python from python.org
- Make sure to check "Add Python to PATH" during installation
- Restart your terminal after installation

### "venv module not found"
- Your Python installation might be incomplete
- Reinstall Python with "Add Python to PATH" checked
- Or use Option 2 above to install packages globally

### "ModuleNotFoundError: No module named 'django'"
- Make sure you've activated the virtual environment
- Run `pip install -r requirements.txt` in the activated venv
- Verify with `pip list` that Django is installed

### Database Connection Errors
- Check your DATABASE_URL in .env file
- Ensure PostgreSQL is running (if using local)
- Verify database credentials are correct

### CORS Errors
- Make sure CORS_ALLOWED_ORIGINS in backend/.env includes your frontend URL
- Default should be: `CORS_ALLOWED_ORIGINS=http://localhost:3000`
