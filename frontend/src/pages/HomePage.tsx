import { Link } from '@tanstack/react-router';
import { Camera, Upload, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/20 p-4 rounded-full">
                <Leaf className="w-16 h-16 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Welcome to CropDoc
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              AI-powered crop disease identification for rice, millet, wheat, and tomato. 
              Get instant diagnosis and prevention recommendations right from your field.
            </p>
            <div className="pt-4">
              <Link to="/analyze">
                <Button size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
                  Start Analysis
                  <Camera className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Camera className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Capture or Upload</CardTitle>
                <CardDescription className="text-base">
                  Take a photo with your camera or upload an existing image of your crop
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Leaf className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">AI Analysis</CardTitle>
                <CardDescription className="text-base">
                  Our AI identifies diseases in rice, millet, wheat, and tomato crops instantly
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Upload className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">Get Recommendations</CardTitle>
                <CardDescription className="text-base">
                  Receive detailed prevention strategies and treatment options for identified diseases
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Supported Crops Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Supported Crops
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { name: 'Rice', icon: '/assets/generated/icon-rice.dim_128x128.png' },
              { name: 'Millet', icon: '/assets/generated/icon-millet.dim_128x128.png' },
              { name: 'Wheat', icon: '/assets/generated/icon-wheat.dim_128x128.png' },
              { name: 'Tomato', icon: '/assets/generated/icon-tomato.dim_128x128.png' },
            ].map((crop) => (
              <Card key={crop.name} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 pb-6">
                  <img
                    src={crop.icon}
                    alt={crop.name}
                    className="w-20 h-20 mx-auto mb-3 object-contain"
                  />
                  <p className="font-semibold text-lg text-foreground">{crop.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
