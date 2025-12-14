'use client'

import { useEffect } from 'react'
import { useScheduledPosts } from '@/hooks/scheduledPosts/useScheduledPosts'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Loader2, Plus, Edit, Trash2, Clock } from 'lucide-react'
import { format } from 'date-fns'

export default function ScheduledPostsPage() {
  const { posts, total, isLoading, error, list, deletePost } = useScheduledPosts()

  useEffect(() => {
    list({ platform: 'linkedin', status: 'scheduled', limit: 20, offset: 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleDelete = async (postId: string) => {
    if (confirm('Are you sure you want to delete this scheduled post?')) {
      try {
        await deletePost(postId)
        // Refresh the list to ensure consistency
        setTimeout(() => list({ platform: 'linkedin', status: 'scheduled', limit: 20, offset: 0 }), 500)
      } catch (error) {
        // Error handled by reducer
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Scheduled Posts</h1>
          <p className="text-muted-foreground mt-1">
            {isLoading ? 'Loading...' : `Manage your scheduled LinkedIn posts (${total} total)`}
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Button>
      </div>

      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-sm text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {isLoading && posts.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      ) : posts.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No scheduled posts found</h3>
              <p className="text-sm text-muted-foreground mb-4 max-w-sm">
                You're all caught up! Schedule a new post to see it appear here in your timeline.
              </p>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Schedule a post
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Card key={post.scheduled_post_id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">
                      {post.post_data?.text?.substring(0, 100) || 'Scheduled Post'}
                      {post.post_data?.text && post.post_data.text.length > 100 && '...'}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {format(new Date(post.scheduled_time), 'PPP p')}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          post.status === 'scheduled' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          post.status === 'posted' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          post.status === 'failed' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                          'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                        }`}>
                          {post.status}
                        </span>
                      </div>
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(post.scheduled_post_id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              {post.post_data?.media_id && (
                <CardContent>
                  <img
                    src={post.post_data.media_id}
                    alt="Post media"
                    className="rounded-lg max-w-sm"
                  />
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
