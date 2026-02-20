from rest_framework import serializers
from .models import Categoria, Plato

class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ["id", "nombre"]

class PlatoSerializer(serializers.ModelSerializer):
    categoria_nombre = serializers.CharField(source="categoria.nombre", read_only=True)

    class Meta:
        model = Plato
        fields = ["id", "categoria", "categoria_nombre", "nombre", "precio", "codigo", "descripcion", "creado_en"]