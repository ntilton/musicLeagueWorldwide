from django.urls import path

from .views import LeagueListCreateView, health

urlpatterns = [
    path('health/', health, name='health'),
    path('leagues/', LeagueListCreateView.as_view(), name='league-list-create'),
]
