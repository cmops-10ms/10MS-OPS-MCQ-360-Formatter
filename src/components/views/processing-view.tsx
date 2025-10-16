"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

type ProcessingViewProps = {
  processingTime: number;
};

export function ProcessingView({ processingTime }: ProcessingViewProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const intervalTime = 50; // ms
    const increments = processingTime / intervalTime;
    
    setProgress(1);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        const nextProgress = prev + (100 / increments);
        if (nextProgress >= 100) {
          clearInterval(interval);
          return 100;
        }
        return nextProgress;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [processingTime]);
  
  return (
    <Card className="text-center shadow-xl">
      <CardHeader>
        <div className="flex justify-center items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <CardTitle className="font-headline text-3xl md:text-4xl">
            Processing Your Document
          </CardTitle>
        </div>
        <CardDescription className="text-base md:text-lg pt-2">
          Please wait while we extract the data. The results will appear shortly.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-10 md:px-20">
        <Progress value={progress} className="w-full" />
        <p className="text-sm text-muted-foreground mt-2">{Math.round(progress)}%</p>
      </CardContent>
    </Card>
  );
}
