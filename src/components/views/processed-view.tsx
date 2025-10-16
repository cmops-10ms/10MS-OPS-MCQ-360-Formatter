import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RefreshCw } from "lucide-react";

type ProcessedViewProps = {
  onReset: () => void;
  sheetUrl: string;
};

export function ProcessedView({ onReset, sheetUrl }: ProcessedViewProps) {
  return (
    <div className="space-y-6">
      <Card className="text-center shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-3xl md:text-4xl">
            Your Data is Ready
          </CardTitle>
          <CardDescription className="text-base md:text-lg pt-2">
            View and interact with your structured data in the Google Sheet below.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card className="shadow-xl">
        <CardContent className="p-2 md:p-4">
          <iframe
            src={sheetUrl}
            className="w-full h-[65vh] rounded-md border"
            title="Processed MCQ Data"
            aria-label="Embedded Google Sheet with processed data"
          >
            Loading spreadsheet...
          </iframe>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button variant="outline" onClick={onReset} className="shadow-md text-base">
          <RefreshCw className="mr-2 h-4 w-4" />
          Process Another Document
        </Button>
      </div>
    </div>
  );
}
