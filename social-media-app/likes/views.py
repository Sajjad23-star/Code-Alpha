from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .models import Like
from posts.models import Post

class LikeToggleView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, post_id):
        try:
            post = Post.objects.get(id=post_id)
        except Post.DoesNotExist:
            return Response({'error': 'Post not found'}, status=status.HTTP_404_NOT_FOUND)

        like, created = Like.objects.get_or_create(user=request.user, post=post)
        
        if not created:
            like.delete()
            return Response({'liked': False, 'likes_count': post.likes.count()}, status=status.HTTP_200_OK)
        
        return Response({'liked': True, 'likes_count': post.likes.count()}, status=status.HTTP_201_CREATED)
