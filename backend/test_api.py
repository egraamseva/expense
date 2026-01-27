"""
Simple script to test API endpoints
Run this after starting the Django server to verify all endpoints work
"""

import requests
import json
from datetime import date, timedelta

BASE_URL = "http://localhost:8000/api"

def test_expense_crud():
    """Test CRUD operations for expenses"""
    print("\n=== Testing Expense CRUD Operations ===\n")
    
    # Test CREATE
    print("1. Testing CREATE expense...")
    expense_data = {
        "title": "Test Expense",
        "amount": "50.00",
        "currency": "USD",
        "category": "Food",
        "description": "Test description",
        "date": str(date.today())
    }
    response = requests.post(f"{BASE_URL}/expenses/", json=expense_data)
    if response.status_code == 201:
        expense = response.json()
        expense_id = expense['id']
        print(f"   ✓ Created expense with ID: {expense_id}")
    else:
        print(f"   ✗ Failed to create expense: {response.status_code}")
        print(f"   Response: {response.text}")
        return None
    
    # Test READ (list)
    print("\n2. Testing READ (list) expenses...")
    response = requests.get(f"{BASE_URL}/expenses/")
    if response.status_code == 200:
        expenses = response.json()
        print(f"   ✓ Retrieved {len(expenses.get('results', expenses))} expenses")
    else:
        print(f"   ✗ Failed to list expenses: {response.status_code}")
    
    # Test READ (detail)
    print("\n3. Testing READ (detail) expense...")
    response = requests.get(f"{BASE_URL}/expenses/{expense_id}/")
    if response.status_code == 200:
        print(f"   ✓ Retrieved expense: {response.json()['title']}")
    else:
        print(f"   ✗ Failed to get expense: {response.status_code}")
    
    # Test UPDATE
    print("\n4. Testing UPDATE expense...")
    update_data = {"title": "Updated Test Expense", "amount": "75.00"}
    response = requests.patch(f"{BASE_URL}/expenses/{expense_id}/", json=update_data)
    if response.status_code == 200:
        print(f"   ✓ Updated expense: {response.json()['title']}")
    else:
        print(f"   ✗ Failed to update expense: {response.status_code}")
    
    # Test DELETE
    print("\n5. Testing DELETE expense...")
    response = requests.delete(f"{BASE_URL}/expenses/{expense_id}/")
    if response.status_code == 204:
        print(f"   ✓ Deleted expense successfully")
    else:
        print(f"   ✗ Failed to delete expense: {response.status_code}")
    
    return expense_id

def test_stats():
    """Test statistics endpoint"""
    print("\n=== Testing Statistics Endpoint ===\n")
    
    response = requests.get(f"{BASE_URL}/expenses/stats/")
    if response.status_code == 200:
        stats = response.json()
        print("   ✓ Statistics retrieved successfully")
        print(f"   - Total expenses: {stats['total_expenses']}")
        print(f"   - Total amount: {stats['total_amount']}")
        print(f"   - Current month: {stats['total_amount_current_month']}")
        print(f"   - Categories: {len(stats['category_breakdown'])}")
        print(f"   - Monthly data points: {len(stats['monthly_totals'])}")
    else:
        print(f"   ✗ Failed to get stats: {response.status_code}")
        print(f"   Response: {response.text}")

def test_currency_conversion():
    """Test currency conversion endpoint"""
    print("\n=== Testing Currency Conversion ===\n")
    
    # Test USD to EUR
    print("1. Testing USD to EUR conversion...")
    response = requests.get(f"{BASE_URL}/currency/convert/?amount=100&from=USD&to=EUR")
    if response.status_code == 200:
        result = response.json()
        print(f"   ✓ Conversion successful: {result['amount']} {result['from_currency']} = {result['converted_amount']:.2f} {result['to_currency']}")
    else:
        print(f"   ✗ Failed to convert: {response.status_code}")
        print(f"   Response: {response.text}")
    
    # Test same currency
    print("\n2. Testing same currency (USD to USD)...")
    response = requests.get(f"{BASE_URL}/currency/convert/?amount=100&from=USD&to=USD")
    if response.status_code == 200:
        result = response.json()
        print(f"   ✓ Same currency handled: {result['converted_amount']}")
    else:
        print(f"   ✗ Failed: {response.status_code}")
    
    # Test invalid amount
    print("\n3. Testing invalid amount...")
    response = requests.get(f"{BASE_URL}/currency/convert/?amount=invalid&from=USD&to=EUR")
    if response.status_code == 400:
        print(f"   ✓ Error handling works: {response.json()}")
    else:
        print(f"   ✗ Should return 400 for invalid amount")

def test_filtering():
    """Test filtering options"""
    print("\n=== Testing Filtering ===\n")
    
    # Test category filter
    print("1. Testing category filter...")
    response = requests.get(f"{BASE_URL}/expenses/?category=Food")
    if response.status_code == 200:
        expenses = response.json()
        print(f"   ✓ Category filter works: {len(expenses.get('results', expenses))} expenses")
    else:
        print(f"   ✗ Failed: {response.status_code}")
    
    # Test date range filter
    print("\n2. Testing date range filter...")
    start_date = str(date.today() - timedelta(days=30))
    end_date = str(date.today())
    response = requests.get(f"{BASE_URL}/expenses/?start_date={start_date}&end_date={end_date}")
    if response.status_code == 200:
        expenses = response.json()
        print(f"   ✓ Date range filter works: {len(expenses.get('results', expenses))} expenses")
    else:
        print(f"   ✗ Failed: {response.status_code}")

if __name__ == "__main__":
    print("=" * 60)
    print("Backend API Testing Script")
    print("=" * 60)
    print("\nMake sure the Django server is running on http://localhost:8000")
    print("Press Enter to continue...")
    input()
    
    try:
        # Test basic connectivity
        response = requests.get(f"{BASE_URL}/expenses/")
        if response.status_code not in [200, 404]:
            print(f"Error: Cannot connect to API. Status: {response.status_code}")
            exit(1)
        
        # Run tests
        test_expense_crud()
        test_stats()
        test_currency_conversion()
        test_filtering()
        
        print("\n" + "=" * 60)
        print("Testing Complete!")
        print("=" * 60)
        
    except requests.exceptions.ConnectionError:
        print("\n✗ Error: Cannot connect to Django server.")
        print("   Make sure the server is running: python manage.py runserver")
    except Exception as e:
        print(f"\n✗ Error: {e}")
