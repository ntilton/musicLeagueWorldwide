from django.http import JsonResponse
from rest_framework import generics

from .models import League
from .serializers import LeagueSerializer


def health(request):
	return JsonResponse({'status': 'ok', 'service': 'musicLeagueWorldwide-api'})


class LeagueListCreateView(generics.ListCreateAPIView):
	queryset = League.objects.all()
	serializer_class = LeagueSerializer
