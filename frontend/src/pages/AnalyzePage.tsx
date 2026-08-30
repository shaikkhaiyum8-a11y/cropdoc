import { useState } from 'react';
import ImageCapture from '../components/ImageCapture';
import ResultsDisplay from '../components/ResultsDisplay';
import { useIdentifyDisease } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { DiseaseResult } from '../backend';

export default function AnalyzePage() {
  const [capturedImage, setCapturedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const { mutate: identifyDisease, isPending } = useIdentifyDisease();

  const handleImageCapture = (file: File, preview: string) => {
    setCapturedImage(file);
    setImagePreview(preview);
    setResult(null);
  };

  const handleAnalyze = () => {
    if (!capturedImage) return;

    identifyDisease(capturedImage.name, {
      onSuccess: (data) => {
        setResult(data);
      },
    });
  };

  const handleReset = () => {
    setCapturedImage(null);
    setImagePreview(null);
    setResult(null);
  };

  return (
    <div className="min-h-[calc(100vh-200px)] py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {!result ? (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Analyze Your Crop
              </h1>
              <p className="text-muted-foreground text-lg">
                Capture or upload an image to identify diseases
              </p>
            </div>

            <ImageCapture onImageCapture={handleImageCapture} />

            {capturedImage && imagePreview && (
              <div className="space-y-4">
                <div className="bg-card border-2 border-border rounded-lg p-4">
                  <h3 className="font-semibold text-lg mb-3 text-foreground">Image Preview</h3>
                  <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                      src={imagePreview}
                      alt="Captured crop"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={handleAnalyze}
                    disabled={isPending}
                    size="lg"
                    className="min-w-[200px]"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      'Analyze Image'
                    )}
                  </Button>
                  <Button onClick={handleReset} variant="outline" size="lg" disabled={isPending}>
                    Reset
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <ResultsDisplay result={result} imagePreview={imagePreview} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}
