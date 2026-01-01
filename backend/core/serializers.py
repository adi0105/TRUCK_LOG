from rest_framework import serializers
from .models import Trip, LogSegment


class LogSegmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = LogSegment
        fields = ('day_index', 'start_hour', 'duration_hours', 'status')


class TripSerializer(serializers.ModelSerializer):
    segments = LogSegmentSerializer(many=True, read_only=True)

    class Meta:
        model = Trip
        fields = ('id', 'current_location', 'pickup_location', 'dropoff_location', 'total_miles', 'estimated_days', 'current_cycle_hours_used', 'segments', 'created_at')
