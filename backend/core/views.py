import math
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Trip, LogSegment
from .serializers import TripSerializer


def haversine(lat1, lon1, lat2, lon2):
    """Calculate distance between two points using Haversine formula."""
    R = 3958.8  # miles
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    return 2 * R * math.asin(math.sqrt(a))


# Geocode common US cities
CITY_COORDS = {
    'new york': (40.7128, -74.0060),
    'new york, ny': (40.7128, -74.0060),
    'chicago': (41.8781, -87.6298),
    'chicago, il': (41.8781, -87.6298),
    'los angeles': (34.0522, -118.2437),
    'los angeles, ca': (34.0522, -118.2437),
    'denver': (39.7392, -104.9903),
    'denver, co': (39.7392, -104.9903),
    'dallas': (32.7767, -96.7970),
    'dallas, tx': (32.7767, -96.7970),
    'seattle': (47.6062, -122.3321),
    'seattle, wa': (47.6062, -122.3321),
    'houston': (29.7604, -95.3698),
    'houston, tx': (29.7604, -95.3698),
    'phoenix': (33.4484, -112.0742),
    'phoenix, az': (33.4484, -112.0742),
}


class PlanTripView(APIView):
    """
    Plan a trip considering Hours of Service (HOS) regulations.
    
    POST /api/plan-trip/
    Expects: {
        currentLocation: str,
        pickupLocation: str,
        dropoffLocation: str,
        currentCycleHoursUsed: float (0-70)
    }
    """
    
    def post(self, request):
        try:
            data = request.data
            
            # Validate required fields
            required_fields = ['currentLocation', 'pickupLocation', 'dropoffLocation']
            for field in required_fields:
                if not data.get(field):
                    return Response(
                        {'error': f'{field} is required'},
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            cur = data.get('currentLocation', '').strip()
            pickup = data.get('pickupLocation', '').strip()
            dropoff = data.get('dropoffLocation', '').strip()
            current_cycle = float(data.get('currentCycleHoursUsed', 0))
            
            # Validate cycle hours
            if current_cycle < 0:
                return Response(
                    {'error': 'Cycle hours cannot be negative'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            if current_cycle >= 70:
                return Response(
                    {'error': 'Already at maximum cycle hours (70). Take a 34-hour break first.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Geocode locations
            def geocode(q):
                if not q:
                    return (0.0, 0.0)
                return CITY_COORDS.get(q.lower(), CITY_COORDS.get(q.split(',')[0].lower(), (0.0, 0.0)))

            c1 = geocode(cur)
            c2 = geocode(pickup)
            c3 = geocode(dropoff)

            # Calculate total distance
            miles = 0.0
            miles += haversine(c1[0], c1[1], c2[0], c2[1])
            miles += haversine(c2[0], c2[1], c3[0], c3[1])

            if miles == 0:
                return Response(
                    {'error': 'Could not geocode provided locations. Try cities like "Chicago, IL"'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            avg_speed = 55.0
            travel_hours = max(0.0, miles / avg_speed)

            # Create trip record
            trip = Trip.objects.create(
                current_location=cur or '',
                pickup_location=pickup or '',
                dropoff_location=dropoff or '',
                total_miles=round(miles, 1),
                estimated_days=max(1, math.ceil((miles / (11 * avg_speed)) * 1)),
                current_cycle_hours_used=current_cycle,
            )

            # Generate HOS-compliant segments
            segments = []
            abs_hour = 0.0
            miles_done = 0.0
            remaining_driving = travel_hours
            fuel_next_at = 900.0
            cycle_hours = current_cycle
            day_on_duty = {}
            day_driving = {}

            def append_segment(seg_status, duration):
                nonlocal abs_hour, miles_done, cycle_hours
                d = duration
                while d > 0:
                    day_index = int(abs_hour // 24) + 1
                    day_start = (day_index - 1) * 24
                    day_end = day_start + 24
                    space = day_end - abs_hour
                    part = min(d, space)
                    start_hour = round(abs_hour - day_start, 3)
                    seg = {
                        'day_index': day_index,
                        'start_hour': start_hour,
                        'duration_hours': round(part, 3),
                        'status': seg_status
                    }
                    segments.append(seg)
                    
                    # Update daily counters
                    day_on_duty[day_index] = day_on_duty.get(day_index, 0.0)
                    day_driving[day_index] = day_driving.get(day_index, 0.0)
                    
                    if seg_status in ('ON_DUTY', 'SLEEPER'):
                        day_on_duty[day_index] += part
                        cycle_hours += part
                    
                    if seg_status == 'DRIVING':
                        day_driving[day_index] += part
                        day_on_duty[day_index] += part
                        cycle_hours += part
                        miles_done += part * avg_speed
                    
                    abs_hour += part
                    d -= part

            # Pickup: 1 hour on-duty
            append_segment('ON_DUTY', 1.0)

            # Driving loop with HOS compliance
            while remaining_driving > 0.001:
                day_index = int(abs_hour // 24) + 1
                on_duty_used = day_on_duty.get(day_index, 0.0)
                driving_used = day_driving.get(day_index, 0.0)
                allowed_on_duty = max(0.0, 14.0 - on_duty_used)
                allowed_driving = max(0.0, 11.0 - driving_used)
                allowed = min(allowed_on_duty, allowed_driving)
                
                if allowed <= 0.001:
                    # Take 10 hours off-duty to reset daily window
                    append_segment('OFF_DUTY', 10.0)
                    continue

                chunk = min(remaining_driving, allowed)
                
                # Ensure 30-minute break after 8 hours of driving
                if driving_used < 8.0 and driving_used + chunk > 8.0:
                    first_leg = 8.0 - driving_used
                    append_segment('DRIVING', first_leg)
                    remaining_driving -= first_leg
                    append_segment('ON_DUTY', 0.5)
                    continue

                append_segment('DRIVING', chunk)
                remaining_driving -= chunk

                # Fueling stops every 900 miles
                if miles_done >= fuel_next_at:
                    append_segment('ON_DUTY', 0.5)
                    fuel_next_at += 900.0

                # Cycle hours enforcement: 70-hour limit
                if cycle_hours >= 70.0:
                    append_segment('SLEEPER', 34.0)
                    cycle_hours = 0.0

            # Dropoff: 1 hour on-duty
            append_segment('ON_DUTY', 1.0)

            # Save segments to database
            for s in segments:
                LogSegment.objects.create(
                    trip=trip,
                    day_index=s['day_index'],
                    start_hour=s['start_hour'],
                    duration_hours=s['duration_hours'],
                    status=s['status'],
                )

            # Build response
            serializer = TripSerializer(trip)
            route = [
                {'lat': c1[0], 'lng': c1[1]},
                {'lat': c2[0], 'lng': c2[1]},
                {'lat': c3[0], 'lng': c3[1]},
            ]

            return Response(
                {'trip': serializer.data, 'route': route},
                status=status.HTTP_201_CREATED
            )

        except ValueError as e:
            return Response(
                {'error': f'Invalid input: {str(e)}'},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            return Response(
                {'error': 'An error occurred while planning the trip'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class TripListView(APIView):
    """Get list of recent trips."""
    
    def get(self, request):
        try:
            qs = Trip.objects.all().order_by('-created_at')[:50]
            data = []
            for t in qs:
                data.append(TripSerializer(t).data)
            return Response({'trips': data})
        except Exception as e:
            return Response(
                {'error': 'Failed to retrieve trips'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

