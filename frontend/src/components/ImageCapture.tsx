import { useState, useRef } from 'react';
import { useCamera } from '../camera/useCamera';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Camera, Upload, X, RotateCcw, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface ImageCaptureProps {
  onImageCapture: (file: File, preview: string) => void;
}

export default function ImageCapture({ onImageCapture }: ImageCaptureProps) {
  const [mode, setMode] = useState<'select' | 'camera' | 'upload'>('select');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    isActive,
    isSupported,
    error,
    isLoading,
    startCamera,
    stopCamera,
    capturePhoto,
    switchCamera,
    retry,
    videoRef,
    canvasRef,
    currentFacingMode,
  } = useCamera({
    facingMode: 'environment',
    quality: 0.9,
  });

  const handleStartCamera = async () => {
    setMode('camera');
    const success = await startCamera();
    if (!success && error) {
      console.error('Failed to start camera:', error);
    }
  };

  const handleStopCamera = async () => {
    await stopCamera();
    setMode('select');
  };

  const handleCapture = async () => {
    const photo = await capturePhoto();
    if (photo) {
      const preview = URL.createObjectURL(photo);
      onImageCapture(photo, preview);
      await stopCamera();
      setMode('select');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const preview = URL.createObjectURL(file);
      onImageCapture(file, preview);
      setMode('select');
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSwitchCamera = async () => {
    await switchCamera();
  };

  if (isSupported === false) {
    return (
      <Alert variant="destructive">
        <AlertDescription>
          Camera is not supported on this device. Please use the upload option instead.
        </AlertDescription>
      </Alert>
    );
  }

  if (mode === 'select') {
    return (
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-2 hover:border-primary/50 transition-all cursor-pointer group">
          <CardContent className="pt-8 pb-8" onClick={handleStartCamera}>
            <div className="text-center space-y-4">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                <Camera className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Use Camera</h3>
                <p className="text-muted-foreground">
                  Capture a live image of your crop
                </p>
              </div>
              <Button className="mt-4" size="lg">
                Open Camera
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/50 transition-all cursor-pointer group">
          <CardContent className="pt-8 pb-8" onClick={handleUploadClick}>
            <div className="text-center space-y-4">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Upload Image</h3>
                <p className="text-muted-foreground">
                  Select an image from your device
                </p>
              </div>
              <Button className="mt-4" size="lg" variant="outline">
                Choose File
              </Button>
            </div>
          </CardContent>
        </Card>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
    );
  }

  if (mode === 'camera') {
    return (
      <Card className="border-2">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-foreground">Camera Preview</h3>
            <Button variant="ghost" size="sm" onClick={handleStopCamera}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription className="flex items-center justify-between">
                <span>{error.message}</span>
                <Button variant="outline" size="sm" onClick={retry}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry
                </Button>
              </AlertDescription>
            </Alert>
          )}

          <div className="relative bg-muted rounded-lg overflow-hidden" style={{ minHeight: '400px', aspectRatio: '4/3' }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-center flex-wrap">
            <Button
              onClick={handleCapture}
              disabled={!isActive || isLoading}
              size="lg"
              className="min-w-[160px]"
            >
              <Camera className="w-5 h-5 mr-2" />
              Capture Photo
            </Button>
            
            {currentFacingMode && (
              <Button
                onClick={handleSwitchCamera}
                disabled={!isActive || isLoading}
                variant="outline"
                size="lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Switch Camera
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}
