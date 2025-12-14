'use client'

import { useEffect, useState } from 'react'
import { useMedia } from '@/hooks/media/useMedia'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, Image as ImageIcon, Video, Trash2, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'

export default function StoragePage() {
  const { media, total, isLoading, uploading, uploadProgress, error, upload, list, deleteMedia } = useMedia()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image')

  useEffect(() => {
    list({ platform: 'linkedin', limit: 50, offset: 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setMediaType(file.type.startsWith('image/') ? 'image' : 'video')
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) return
    
    try {
      await upload(selectedFile, mediaType, 'linkedin')
      setSelectedFile(null)
      // Refresh the list
      list({ platform: 'linkedin', limit: 50, offset: 0 })
    } catch (error) {
      // Error handled by reducer
    }
  }

  const handleDelete = async (mediaId: string) => {
    if (confirm('Are you sure you want to delete this media?')) {
      try {
        await deleteMedia(mediaId)
        // List will be updated automatically by the reducer
      } catch (error) {
        // Error handled by reducer
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Storage</h1>
          <p className="text-muted-foreground mt-1">
            {isLoading ? 'Loading...' : `Showing ${media.length} of ${total} media items`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload">
            <Button asChild variant="outline">
              <span>
                <Upload className="mr-2 h-4 w-4" />
                Select File
              </span>
            </Button>
          </label>
          {selectedFile && (
            <Button onClick={handleUpload} disabled={uploading}>
              {uploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading {uploadProgress}%
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-sm text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {isLoading && media.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      ) : media.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No media found</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload your first image or video to get started
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {media.map((item) => (
            <Card key={item.media_id} className="overflow-hidden">
              <div className="relative aspect-video bg-muted">
                {item.media_type === 'image' ? (
                  <img
                    src={item.public_url}
                    alt={item.file_name || 'Media'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <video
                    src={item.public_url}
                    className="w-full h-full object-cover"
                    controls
                  />
                )}
                <div className="absolute top-2 right-2">
                  <Button
                    size="icon"
                    variant="destructive"
                    className="h-8 w-8"
                    onClick={() => handleDelete(item.media_id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-2 left-2">
                  <span className="bg-black/60 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    {item.media_type === 'image' ? (
                      <ImageIcon className="h-3 w-3" />
                    ) : (
                      <Video className="h-3 w-3" />
                    )}
                    {item.media_type}
                  </span>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-sm font-medium truncate mb-2">
                  {item.file_name || item.media_id}
                </h3>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  {item.file_size && (
                    <span>{(item.file_size / 1024).toFixed(2)} KB</span>
                  )}
                  <span>
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
