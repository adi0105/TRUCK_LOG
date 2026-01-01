from django.db import models


class Trip(models.Model):
    current_location = models.CharField(max_length=255)
    pickup_location = models.CharField(max_length=255)
    dropoff_location = models.CharField(max_length=255)
    total_miles = models.FloatField(default=0)
    estimated_days = models.IntegerField(default=0)
    current_cycle_hours_used = models.FloatField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Trip {self.id}: {self.pickup_location} → {self.dropoff_location}"


class LogSegment(models.Model):
    STATUS_CHOICES = [
        ('DRIVING', 'Driving'),
        ('ON_DUTY', 'On Duty'),
        ('OFF_DUTY', 'Off Duty'),
        ('SLEEPER', 'Sleeper'),
    ]
    trip = models.ForeignKey(Trip, related_name='segments', on_delete=models.CASCADE)
    day_index = models.IntegerField()
    start_hour = models.FloatField()
    duration_hours = models.FloatField()
    status = models.CharField(max_length=32, choices=STATUS_CHOICES)

    def __str__(self):
        return f"Trip {self.trip_id} Day {self.day_index} {self.status} {self.start_hour}-{self.start_hour + self.duration_hours}"
