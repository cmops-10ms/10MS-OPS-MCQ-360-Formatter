"use client";

import { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Filter, RefreshCw, X } from "lucide-react";
import { format, set } from "date-fns";
import { cn } from '@/lib/utils';

type FilterDashboardProps = {
  onReset: () => void;
  baseUrl: string;
};

// Assuming the 'submitted_date' column is the 6th column (F) in the sheet.
// Google Sheet columns are 1-indexed, so F is 6. In queries it's `Col6`
const SUBMITTED_DATE_COLUMN = 'Col6';

export function FilterDashboard({ onReset, baseUrl }: FilterDashboardProps) {
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();
  const [fromTime, setFromTime] = useState("00:00");
  const [toTime, setToTime] = useState("23:59");

  const constructQuery = () => {
    let query = "select *";
    const conditions = [];

    if (fromDate) {
      const [hours, minutes] = fromTime.split(':').map(Number);
      const dateTime = set(fromDate, { hours, minutes });
      conditions.push(`${SUBMITTED_DATE_COLUMN} >= datetime '${format(dateTime, "yyyy-MM-dd HH:mm:ss")}'`);
    }

    if (toDate) {
      const [hours, minutes] = toTime.split(':').map(Number);
      const dateTime = set(toDate, { hours, minutes });
      conditions.push(`${SUBMITTED_DATE_COLUMN} <= datetime '${format(dateTime, "yyyy-MM-dd HH:mm:ss")}'`);
    }

    if (conditions.length > 0) {
      query += " where " + conditions.join(" and ");
    }
    return encodeURIComponent(query);
  };
  
  const sheetUrl = useMemo(() => {
    const tq = constructQuery();
    // The public URL for gviz is different from the /edit URL
    const sheetId = new URL(baseUrl).pathname.split('/')[3];
    const gid = new URL(baseUrl).searchParams.get('gid') || '0';
    const vizUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?gid=${gid}&tq=${tq}`;
    return vizUrl;
  }, [fromDate, toDate, fromTime, toTime, baseUrl]);

  const clearFilters = () => {
    setFromDate(undefined);
    setToDate(undefined);
    setFromTime("00:00");
    setToTime("23:59");
  };

  const embedUrl = useMemo(() => {
    const sheetId = new URL(baseUrl).pathname.split('/')[3];
    return `https://docs.google.com/spreadsheets/d/${sheetId}/edit?rm=minimal#gid=0`;
  }, [baseUrl]);

  const displayUrl = fromDate || toDate ? sheetUrl : embedUrl;

  return (
    <div className="space-y-6">
       <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <CardTitle className="text-xl font-headline">Filters & Search</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <Label htmlFor="from-date">From Date</Label>
              <div className="flex gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !fromDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {fromDate ? format(fromDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={fromDate}
                      onSelect={setFromDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <Input
                  id="from-time"
                  type="time"
                  value={fromTime}
                  onChange={(e) => setFromTime(e.target.value)}
                  className="w-[120px]"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="to-date">To Date</Label>
               <div className="flex gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !toDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {toDate ? format(toDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={toDate}
                      onSelect={setToDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                 <Input
                    id="to-time"
                    type="time"
                    value={toTime}
                    onChange={(e) => setToTime(e.target.value)}
                    className="w-[120px]"
                  />
              </div>
            </div>
            
            <div className="flex items-end gap-2 col-span-1 lg:col-start-4">
              <Button onClick={clearFilters} variant="outline" className="w-full">
                <X className="mr-2 h-4 w-4" /> Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-xl">
        <CardHeader>
            <CardTitle className="font-headline text-3xl md:text-4xl">
                All Requisitions
            </CardTitle>
            <CardDescription className="text-base md:text-lg pt-2">
                View and interact with your structured data in the Google Sheet below.
            </CardDescription>
        </CardHeader>
        <CardContent className="p-2 md:p-4">
          <iframe
            key={displayUrl}
            src={displayUrl}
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
