import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle, Camera, Leaf } from 'lucide-react';
import ConfidenceIndicator from './ConfidenceIndicator';
import type { DiseaseResult, Crop } from '../backend';

interface ResultsDisplayProps {
  result: DiseaseResult;
  imagePreview: string | null;
  onReset: () => void;
}

const cropIcons: Record<Crop, string> = {
  rice: '/assets/generated/icon-rice.dim_128x128.png',
  millet: '/assets/generated/icon-millet.dim_128x128.png',
  wheat: '/assets/generated/icon-wheat.dim_128x128.png',
  tomato: '/assets/generated/icon-tomato.dim_128x128.png',
  nonCrop: '',
};

const cropNames: Record<Crop, string> = {
  rice: 'Rice',
  millet: 'Millet',
  wheat: 'Wheat',
  tomato: 'Tomato',
  nonCrop: 'Non-Crop',
};

export default function ResultsDisplay({ result, imagePreview, onReset }: ResultsDisplayProps) {
  const disease = result.disease;
  const isHealthy = disease?.id === 'healthy' || disease?.id === 'systemHealthy';
  const isNonPlant = disease?.id === 'nonPlant' || disease?.crop === 'nonCrop';

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Analysis Results</h1>
        <p className="text-muted-foreground">Review the diagnosis and recommendations below</p>
      </div>

      {/* Image Preview */}
      {imagePreview && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Analyzed Image</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src={imagePreview}
                alt="Analyzed crop"
                className="w-full h-full object-contain"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Disease Found */}
      {!disease && (
        <Alert>
          <AlertCircle className="h-5 w-5" />
          <AlertTitle>No Disease Detected</AlertTitle>
          <AlertDescription>
            We couldn't identify any disease in the provided image. Please ensure the image clearly
            shows the crop and try again.
          </AlertDescription>
        </Alert>
      )}

      {/* Non-Plant Detection */}
      {disease && isNonPlant && !isHealthy && (
        <Alert variant="destructive">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle>No Plant Detected</AlertTitle>
          <AlertDescription>
            The image does not appear to contain a recognizable crop. Please capture or upload an
            image that clearly shows rice, millet, wheat, or tomato plants.
          </AlertDescription>
        </Alert>
      )}

      {/* Healthy Plant */}
      {disease && isHealthy && (
        <Alert className="border-green-500 bg-green-50 dark:bg-green-950/20">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <AlertTitle className="text-green-800 dark:text-green-400">Healthy Plant Detected</AlertTitle>
          <AlertDescription className="text-green-700 dark:text-green-300">
            Great news! Your crop appears to be healthy with no signs of disease. Continue with
            regular monitoring and good agricultural practices.
          </AlertDescription>
        </Alert>
      )}

      {/* Disease Information */}
      {disease && !isHealthy && !isNonPlant && (
        <>
          {/* Disease Header */}
          <Card className="border-2 border-destructive/50">
            <CardHeader>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  {disease.crop !== 'nonCrop' && cropIcons[disease.crop] && (
                    <img
                      src={cropIcons[disease.crop]}
                      alt={cropNames[disease.crop]}
                      className="w-16 h-16 object-contain"
                    />
                  )}
                  <div>
                    <CardTitle className="text-2xl mb-2">{disease.name}</CardTitle>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="text-sm">
                        <Leaf className="w-3 h-3 mr-1" />
                        {cropNames[disease.crop]}
                      </Badge>
                    </div>
                  </div>
                </div>
                <ConfidenceIndicator confidence={result.confidence} />
              </div>
            </CardHeader>
          </Card>

          {/* Symptoms */}
          {disease.symptoms && disease.symptoms.length > 0 && disease.symptoms[0] !== '' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Symptoms</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {disease.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span className="text-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Prevention Strategies */}
          {disease.prevention && disease.prevention.length > 0 && disease.prevention[0] !== '' && (
            <Card className="border-2 border-primary/30 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Prevention Strategies</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {disease.prevention.map((prevention, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="bg-primary/20 rounded-full p-1 mt-0.5">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground flex-1">{prevention}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Treatment Options */}
          {disease.treatments && disease.treatments.length > 0 && disease.treatments[0] !== '' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Treatment Options</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {disease.treatments.map((treatment, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-0.5">{index + 1}.</span>
                      <span className="text-foreground flex-1">{treatment}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Recommendations */}
          {disease.recommendations && disease.recommendations.length > 0 && disease.recommendations[0] !== '' && (
            <Card className="bg-accent/10 border-accent">
              <CardHeader>
                <CardTitle className="text-xl">Expert Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {disease.recommendations.map((recommendation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-accent-foreground font-bold mt-0.5">→</span>
                      <span className="text-foreground flex-1">{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </>
      )}

      <Separator />

      {/* Action Buttons */}
      <div className="flex gap-3 justify-center">
        <Button onClick={onReset} size="lg" className="min-w-[200px]">
          <Camera className="w-5 h-5 mr-2" />
          Analyze Another Image
        </Button>
      </div>
    </div>
  );
}
