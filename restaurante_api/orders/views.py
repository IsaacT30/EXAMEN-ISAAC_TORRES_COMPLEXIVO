from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Categoria, Plato
from .serializers import CategoriaSerializer, PlatoSerializer
from .permissions import IsAdminOrReadOnly

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all().order_by("id")
    serializer_class = CategoriaSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["nombre"]
    ordering_fields = ["id", "nombre"]

class PlatoViewSet(viewsets.ModelViewSet):
    queryset = Plato.objects.select_related("categoria").all().order_by("-id")
    serializer_class = PlatoSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["categoria"]
    search_fields = ["nombre", "codigo", "descripcion", "categoria__nombre"]
    ordering_fields = ["id", "precio", "nombre", "codigo", "creado_en"]

    def get_queryset(self):
        qs = super().get_queryset()
        precio_min = self.request.query_params.get("precio_min")
        precio_max = self.request.query_params.get("precio_max")
        if precio_min:
            qs = qs.filter(precio__gte=int(precio_min))
        if precio_max:
            qs = qs.filter(precio__lte=int(precio_max))
        return qs

    def get_permissions(self):
        # Público: SOLO listar
        if self.action == "list":
            return [AllowAny()]
        return super().get_permissions()