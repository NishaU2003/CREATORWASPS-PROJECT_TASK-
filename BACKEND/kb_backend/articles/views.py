from rest_framework import viewsets
from .models import Article
from .serializers import ArticleSerializer
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
import requests
import os
class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.all().order_by('-created_at')
    serializer_class = ArticleSerializer

    # Publish / Unpublish
    @action(detail=True, methods=['patch'])
    def toggle_publish(self, request, pk=None):
        article = self.get_object()
        article.is_published = not article.is_published
        article.save()
        return Response({"is_published": article.is_published})
    

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

@api_view(['POST'])
def improve_text(request):
    text = request.data.get("text")

    response = requests.post(
        "https://api.groq.com/openai/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": "llama-3.1-8b-instant",
            "messages": [
                {"role": "user", "content": f"Rewrite the following text clearly and professionally. Return only the improved version without explanation:\n{text}"}
            ]
        }
    )

    result = response.json()
    print(result)
    if "choices" not in result:
        return Response({
            "error": "AI failed",
            "details": result
        }, status=400)
    improved_text = result["choices"][0]["message"]["content"]

    return Response({"improved_text": improved_text})