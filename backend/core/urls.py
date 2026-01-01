from django.urls import path
from . import views

urlpatterns = [
    path('plan-trip/', views.PlanTripView.as_view(), name='plan-trip'),
    path('trips/', views.TripListView.as_view(), name='trip-list'),
]
