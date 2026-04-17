from rest_framework.routers import DefaultRouter
from .views import ArticleViewSet, improve_text
from django.urls import path

router = DefaultRouter()
router.register(r'articles', ArticleViewSet)

urlpatterns = router.urls + [
    path('ai/improve/', improve_text),
]