import requests
import os
from django.core.cache import cache
from django.conf import settings


class CurrencyService:
    CACHE_TIMEOUT = 3600  # 1 hour cache
    
    @staticmethod
    def get_exchange_rates(base_currency='USD'):
        """Get exchange rates from API with caching"""
        cache_key = f'exchange_rates_{base_currency}'
        rates = cache.get(cache_key)
        
        if rates:
            return rates
        
        api_key = settings.EXCHANGE_RATE_API_KEY
        if not api_key:
            # Fallback to free API without key
            url = f'https://api.exchangerate-api.com/v4/latest/{base_currency}'
        else:
            url = f'https://v6.exchangerate-api.com/v6/{api_key}/latest/{base_currency}'
        
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            data = response.json()
            
            if 'rates' in data:
                rates = data['rates']
            elif 'conversion_rates' in data:
                rates = data['conversion_rates']
            else:
                rates = data
            
            # Validate rates
            if not isinstance(rates, dict) or not rates:
                raise ValueError("Invalid rates data from API")
            
            # Cache the rates
            cache.set(cache_key, rates, CurrencyService.CACHE_TIMEOUT)
            return rates
        except requests.exceptions.RequestException as e:
            # Log error but return default rates
            print(f"Currency API error: {e}")
            return {base_currency: 1.0}
        except (ValueError, KeyError) as e:
            print(f"Currency API data error: {e}")
            return {base_currency: 1.0}
        except Exception as e:
            # Return default rates if API fails
            print(f"Unexpected currency API error: {e}")
            return {base_currency: 1.0}
    
    @staticmethod
    def convert_amount(amount, from_currency, to_currency):
        """Convert amount from one currency to another"""
        if from_currency == to_currency:
            return float(amount)
        
        rates = CurrencyService.get_exchange_rates(from_currency)
        
        if to_currency in rates:
            return float(amount) * rates[to_currency]
        else:
            # Try reverse conversion
            reverse_rates = CurrencyService.get_exchange_rates(to_currency)
            if from_currency in reverse_rates:
                return float(amount) / reverse_rates[from_currency]
            return float(amount)
