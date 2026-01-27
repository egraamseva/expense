from django.contrib import admin
from .models import Expense


@admin.register(Expense)
class ExpenseAdmin(admin.ModelAdmin):
    list_display = ('title', 'amount', 'currency', 'category', 'date', 'created_at')
    list_filter = ('category', 'currency', 'date')
    search_fields = ('title', 'description')
    date_hierarchy = 'date'
