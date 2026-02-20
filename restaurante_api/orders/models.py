from django.db import models
from django.utils import timezone

class Categoria(models.Model):
    nombre = models.CharField(max_length=120, unique=True)

    def __str__(self):
        return self.nombre

class Plato(models.Model):
    categoria = models.ForeignKey(Categoria, on_delete=models.PROTECT, related_name="platos")
    nombre = models.CharField(max_length=120)
    precio = models.IntegerField()
    codigo = models.CharField(max_length=20, unique=True)
    descripcion = models.CharField(max_length=60, null=True, blank=True)
    creado_en = models.DateTimeField(default=timezone.now)
    
    def __str__(self):
        return f"{self.categoria.nombre} {self.nombre} ({self.codigo})"
