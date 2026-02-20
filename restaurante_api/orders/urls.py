from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import CategoriaViewSet, PlatoViewSet
from .orders_views import orders_list_create, orders_detail
from .order_items_views import order_items_list_create, order_items_detail

router = DefaultRouter()
router.register(r"categorias", CategoriaViewSet, basename="categorias")
router.register(r"platos", PlatoViewSet, basename="platos")

urlpatterns = [
    # Mongo
    path("orders/", orders_list_create),
    path("orders/<str:id>/", orders_detail),
    path("order_items/", order_items_list_create),
    path("order_items/<str:id>/", order_items_detail),
]

urlpatterns += router.urls


