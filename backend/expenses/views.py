from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from django.db.models import Sum, Count, Q
from django.utils import timezone
from datetime import datetime, timedelta
from dateutil.relativedelta import relativedelta
from .models import Expense
from .serializers import ExpenseSerializer, ExpenseStatsSerializer
from .currency_service import CurrencyService


class ExpenseViewSet(viewsets.ModelViewSet):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer

    def get_queryset(self):
        queryset = Expense.objects.all()
        
        # Filter by category
        category = self.request.query_params.get('category', None)
        if category:
            queryset = queryset.filter(category=category)
        
        # Filter by currency
        currency = self.request.query_params.get('currency', None)
        if currency:
            queryset = queryset.filter(currency=currency)
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date', None)
        end_date = self.request.query_params.get('end_date', None)
        if start_date:
            queryset = queryset.filter(date__gte=start_date)
        if end_date:
            queryset = queryset.filter(date__lte=end_date)
        
        return queryset

    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Get dashboard statistics"""
        queryset = self.get_queryset()
        
        # Total expenses count
        total_expenses = queryset.count()
        
        # Total amount (convert all to USD for now, or use base currency)
        total_amount = queryset.aggregate(total=Sum('amount'))['total'] or 0
        
        # Current month total
        now = timezone.now()
        today = now.date()
        current_month_start = today.replace(day=1)
        current_month_expenses = queryset.filter(date__gte=current_month_start)
        total_amount_current_month = current_month_expenses.aggregate(total=Sum('amount'))['total'] or 0
        
        # Category breakdown
        category_breakdown = {}
        for category, _ in Expense.CATEGORY_CHOICES:
            category_total = queryset.filter(category=category).aggregate(total=Sum('amount'))['total'] or 0
            category_breakdown[category] = float(category_total)
        
        # Monthly totals (last 12 months)
        monthly_totals = []
        for i in range(11, -1, -1):
            # Calculate month start
            month_date = today - relativedelta(months=i)
            month_start = month_date.replace(day=1)
            
            # Calculate month end
            if i == 0:
                # Current month - use today
                month_end = today
            else:
                # Previous months - use last day of that month
                next_month = month_start + relativedelta(months=1)
                month_end = next_month - timedelta(days=1)
            
            month_total = queryset.filter(
                date__gte=month_start,
                date__lte=month_end
            ).aggregate(total=Sum('amount'))['total'] or 0
            
            monthly_totals.append({
                'month': month_start.strftime('%Y-%m'),
                'total': float(month_total)
            })
        
        stats_data = {
            'total_expenses': total_expenses,
            'total_amount': float(total_amount),
            'total_amount_current_month': float(total_amount_current_month),
            'category_breakdown': category_breakdown,
            'monthly_totals': monthly_totals,
        }
        
        serializer = ExpenseStatsSerializer(stats_data)
        return Response(serializer.data)


@api_view(['GET'])
def convert_currency(request):
    """Convert amount from one currency to another"""
    amount = request.query_params.get('amount')
    from_currency = request.query_params.get('from', 'USD')
    to_currency = request.query_params.get('to', 'USD')
    
    if not amount:
        return Response({'error': 'Amount parameter is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        amount = float(amount)
        converted_amount = CurrencyService.convert_amount(amount, from_currency, to_currency)
        return Response({
            'amount': amount,
            'from_currency': from_currency,
            'to_currency': to_currency,
            'converted_amount': converted_amount
        })
    except ValueError:
        return Response({'error': 'Invalid amount'}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
