from rest_framework import serializers

class OrderSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    description = serializers.CharField(required=False, allow_blank=True)
    base_price = serializers.FloatField(required=False)
    is_active = serializers.BooleanField(default=True)

class OrderItemSerializer(serializers.Serializer):
    plato_id = serializers.IntegerField()        
    order_id = serializers.CharField()       
    date = serializers.DateField(required=False)    
    kilometers = serializers.IntegerField(required=False)
    cost = serializers.FloatField(required=False)
    notes = serializers.CharField(required=False, allow_blank=True)