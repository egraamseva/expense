# Expense Tracker Full Stack Application

A full-stack expense tracking application built with Django REST API backend and Next.js frontend, featuring complete CRUD operations, data visualization, and currency conversion.

## Tech Stack

### Backend
- **Django 5.0** - Python web framework
- **Django REST Framework** - REST API framework
- **PostgreSQL** - Database
- **django-cors-headers** - CORS handling
- **ExchangeRate-API** - Currency conversion

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **Recharts** - Data visualization

## Features

- ✅ **Full CRUD Operations** - Create, Read, Update, Delete expenses via UI and REST API
- ✅ **Data Visualization** - Dashboard with category breakdown charts and monthly trends
- ✅ **Currency Conversion** - Real-time currency conversion using ExchangeRate-API
- ✅ **Responsive Design** - Mobile-first, minimal UI using shadcn/ui components

## Project Structure

```
proj/
├── backend/                 # Django REST API
│   ├── expense_tracker/     # Django project settings
│   ├── expenses/            # Expenses app
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/                # Next.js application
│   ├── app/                 # Next.js app router pages
│   ├── components/          # React components
│   ├── lib/                 # API client and utilities
│   └── .env.example
└── README.md
```

## Local Setup

### Prerequisites

- Python 3.8+ and pip
- Node.js 18+ and npm
- PostgreSQL 12+ (or use Supabase)
- ExchangeRate-API key (free tier available at https://exchangerate-api.com)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/expense_tracker
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   ALLOWED_HOSTS=localhost,127.0.0.1
   EXCHANGE_RATE_API_KEY=your-api-key-here
   CORS_ALLOWED_ORIGINS=http://localhost:3000
   ```

5. **Set up PostgreSQL database:**
   ```sql
   CREATE DATABASE expense_tracker;
   ```

6. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. **Create superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

8. **Run development server:**
   ```bash
   python manage.py runserver
   ```
   
   Backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_EXCHANGE_RATE_API_KEY=your-api-key-here
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```
   
   Frontend will be available at `http://localhost:3000`

## Database Setup

### Using Local PostgreSQL

1. Install PostgreSQL and create a database:
   ```sql
   CREATE DATABASE expense_tracker;
   ```

2. Update `.env` with your database credentials:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/expense_tracker
   ```

### Using Supabase (Recommended for Quick Setup)

1. Create a free account at https://supabase.com
2. Create a new project
3. Get your database connection string from Project Settings > Database
4. Update `.env` with the Supabase connection string:
   ```
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```

## API Endpoints

### Expenses

- `GET /api/expenses/` - List all expenses (supports query params: category, currency, start_date, end_date)
- `POST /api/expenses/` - Create new expense
- `GET /api/expenses/{id}/` - Get expense details
- `PUT /api/expenses/{id}/` - Update expense
- `PATCH /api/expenses/{id}/` - Partial update expense
- `DELETE /api/expenses/{id}/` - Delete expense
- `GET /api/expenses/stats/` - Get dashboard statistics

### Currency

- `GET /api/currency/convert/?amount={amount}&from={from}&to={to}` - Convert currency

### Example API Usage

**Create Expense:**
```bash
curl -X POST http://localhost:8000/api/expenses/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Groceries",
    "amount": 50.00,
    "currency": "USD",
    "category": "Food",
    "date": "2026-01-27"
  }'
```

**Get Statistics:**
```bash
curl http://localhost:8000/api/expenses/stats/
```

**Convert Currency:**
```bash
curl "http://localhost:8000/api/currency/convert/?amount=100&from=USD&to=EUR"
```

## Testing Guide

### UI Flow Testing

1. **Create Expense:**
   - Navigate to `/expenses/new`
   - Fill in the form (title, amount, currency, category, date)
   - Click "Create"
   - Verify expense appears in the list

2. **View Expenses:**
   - Navigate to `/expenses`
   - Verify all expenses are displayed in a table
   - Check that amounts, categories, and dates are shown correctly

3. **Update Expense:**
   - Click the edit button (pencil icon) on any expense
   - Modify the expense details
   - Click "Update"
   - Verify changes are reflected in the list

4. **Delete Expense:**
   - Click the delete button (trash icon) on any expense
   - Confirm deletion
   - Verify expense is removed from the list

5. **Dashboard/Visualization:**
   - Navigate to `/` (home page)
   - Verify summary cards show total expenses, total amount, and current month spending
   - Check category breakdown pie chart displays correctly
   - Verify monthly trends line chart shows spending over time
   - Charts should update when expenses are added/updated/deleted

6. **Currency Conversion:**
   - On the dashboard, scroll to the Currency Converter widget
   - Enter an amount (e.g., 100)
   - Select "From" currency (e.g., USD)
   - Select "To" currency (e.g., EUR)
   - Click "Convert"
   - Verify converted amount is displayed correctly

### API Endpoint Testing

Use the API endpoints directly with curl or Postman:

1. **Test CRUD via API:**
   ```bash
   # Create
   POST /api/expenses/
   
   # Read
   GET /api/expenses/
   GET /api/expenses/{id}/
   
   # Update
   PUT /api/expenses/{id}/
   
   # Delete
   DELETE /api/expenses/{id}/
   ```

2. **Test Statistics:**
   ```bash
   GET /api/expenses/stats/
   ```

3. **Test Currency Conversion:**
   ```bash
   GET /api/currency/convert/?amount=100&from=USD&to=EUR
   ```

## Deployment

### Backend Deployment

**Option 1: Railway (Recommended)**
1. Create account at https://railway.app
2. Create new project
3. Connect GitHub repository
4. Add PostgreSQL service
5. Set environment variables in Railway dashboard
6. Deploy

**Option 2: Render**
1. Create account at https://render.com
2. Create new Web Service
3. Connect GitHub repository
4. Add PostgreSQL database
5. Set environment variables
6. Deploy

**Option 3: AWS Elastic Beanstalk**
1. Install EB CLI
2. Initialize: `eb init`
3. Create environment: `eb create`
4. Set environment variables
5. Deploy: `eb deploy`

### Frontend Deployment

**Option 1: Vercel (Recommended)**
1. Create account at https://vercel.com
2. Import GitHub repository
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL` - Your backend URL
   - `NEXT_PUBLIC_EXCHANGE_RATE_API_KEY` - Your API key
4. Deploy

**Option 2: Netlify**
1. Create account at https://netlify.com
2. Import GitHub repository
3. Set environment variables
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Deploy

### Database Deployment

- **Supabase** (Free tier available) - Recommended for quick setup
- **AWS RDS** - For production use
- **Railway PostgreSQL** - Included with Railway deployment

## Environment Variables

### Backend (.env)

```env
DATABASE_URL=postgresql://user:password@host:port/database
SECRET_KEY=your-django-secret-key
DEBUG=True
ALLOWED_HOSTS=your-domain.com,localhost
EXCHANGE_RATE_API_KEY=your-exchange-rate-api-key
CORS_ALLOWED_ORIGINS=https://your-frontend-domain.com
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=https://your-backend-url.com
NEXT_PUBLIC_EXCHANGE_RATE_API_KEY=your-api-key
```

## Troubleshooting

### Backend Issues

- **Database connection error:** Check DATABASE_URL and ensure PostgreSQL is running
- **CORS errors:** Verify CORS_ALLOWED_ORIGINS includes your frontend URL
- **Migration errors:** Run `python manage.py migrate` again

### Frontend Issues

- **API connection error:** Verify NEXT_PUBLIC_API_URL is correct
- **Build errors:** Run `npm install` again and check for TypeScript errors
- **Currency conversion not working:** Check EXCHANGE_RATE_API_KEY is set correctly

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on the GitHub repository.
