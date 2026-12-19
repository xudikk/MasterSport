from django.urls import path
from core.auth.views import login





urlpatterns = [
    path('login/', login, name='login')

]





