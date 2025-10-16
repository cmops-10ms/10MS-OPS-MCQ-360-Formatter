import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload } from "lucide-react";

type InitialViewProps = {
  onUpload: () => void;
};

export function InitialView({ onUpload }: InitialViewProps) {
  return (
    <Card className="text-center shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl md:text-4xl">
          Streamline Your MCQ Documents
        </CardTitle>
        <CardDescription className="text-base md:text-lg pt-2">
          Automatically convert your MCQ PDFs into structured data. Click the button below to upload your document and start the process.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center">
            <Button size="lg" onClick={onUpload} className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 shadow-lg hover:shadow-primary/40 transition-shadow duration-300">
              <Upload className="mr-3 h-6 w-6" />
              Upload PDF
            </Button>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center">
          <p className="text-xs text-muted-foreground">You will be redirected to our secure form submission portal.</p>
      </CardFooter>
    </Card>
  );
}
