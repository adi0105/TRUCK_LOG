from django.contrib import admin
from .models import Trip, LogSegment


class LogSegmentInline(admin.TabularInline):
    model = LogSegment
    extra = 0


@admin.register(Trip)
class TripAdmin(admin.ModelAdmin):
    list_display = ('id', 'pickup_location', 'dropoff_location', 'total_miles', 'estimated_days', 'created_at')
    inlines = [LogSegmentInline]


@admin.register(LogSegment)
class LogSegmentAdmin(admin.ModelAdmin):
    list_display = ('id', 'trip', 'day_index', 'start_hour', 'duration_hours', 'status')
