# Quick Start Guide - Backend Setup

## If Python is installed but pip is missing:

### Option 1: Install pip manually

1. Download get-pip.py:
   ```powershell
   curl https://bootstrap.pypa.io/get-pip.py -o get-pip.py
   ```

2. Run it:
   ```powershell
   python get-pip.py
   ```

3. Then install requirements:
   ```powershell
   python -m pip install -r requirements.txt
   ```

### Option 2: Reinstall Python (Recommended)

1. Download Python 3.11+ from https://www.python.org/downloads/
2. **IMPORTANT**: During installation, check "Add Python to PATH"
3. After installation, restart your terminal
4. Verify:
   ```powershell
   python --version
   pip --version
   ```

5. Install dependencies:
   ```powershell
   cd backend
   pip install -r requirements.txt
   ```

### Option 3: Use the setup script

1. Double-click `setup_backend.bat` in the backend folder
2. Follow the prompts

## After installing dependencies:

1. **Create .env file:**
   ```powershell
   copy .env.example .env
   ```

2. **Edit .env** with your database credentials:
   ```
   DATABASE_URL=postgresql://postgres:Gem12345@localhost:5432/expense_tracker
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   ALLOWED_HOSTS=localhost,127.0.0.1
   EXCHANGE_RATE_API_KEY=your-api-key-here
   CORS_ALLOWED_ORIGINS=http://localhost:3000
   ```

3. **Run migrations:**
   ```powershell
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Start the server:**
   ```powershell
   python manage.py runserver
   ```

## Database Setup

You have two options:

### Option A: Use Supabase (Easiest - Free)

1. Go to https://supabase.com
2. Create free account
3. Create new project
4. Go to Project Settings > Database
5. Copy the connection string
6. Update DATABASE_URL in .env

### Option B: Use Local PostgreSQL

1. Install PostgreSQL from https://www.postgresql.org/download/
2. Create database:
   ```sql
   CREATE DATABASE expense_tracker;
   ```
3. Update DATABASE_URL in .env with your credentials

## Troubleshooting

- **"python is not recognized"**: Install Python and check "Add Python to PATH"
- **"pip is not recognized"**: Use `python -m pip` instead, or reinstall Python
- **"No module named django"**: Run `pip install -r requirements.txt`
- **Database connection error**: Check your DATABASE_URL in .env file
