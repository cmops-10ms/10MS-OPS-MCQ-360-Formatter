
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RefreshCw } from "lucide-react";

type FilterDashboardProps = {
  onReset: () => void;
};

const SHEET_ID = '1a_8Fldouy7cYF2c5BPA2XWHO96S0ID_7BIqRns84_gs';
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit?usp=sharing`;

export function FilterDashboard({ onReset }: FilterDashboardProps) {

  return (
    <div className="space-y-6">
      <Card className="shadow-xl">
        <CardContent className="p-2 md:p-4">
          <iframe
            src={SHEET_URL}
            className="w-full h-[75vh] rounded-md border"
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
