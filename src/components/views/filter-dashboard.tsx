
"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Filter, RefreshCw, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from '@/lib/utils';

type FilterDashboardProps = {
  onReset: () => void;
};

const SHEET_ID = '1a_8Fldouy7cYF2c5BPA2XWHO96S0ID_7BIqRns84_gs';
const BASE_SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit?usp=sharing`;
const BASE_VIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:html`;

export function FilterDashboard({ onReset }: FilterDashboardProps) {
  const [sheetUrl, setSheetUrl] = useState(BASE_SHEET_URL);
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();
  const [fromTime, setFromTime] = useState("00:00");
  const [toTime, setToTime] = useState("23:59");

  const handleFilter = () => {
    let query = `select *`;
    const conditions = [];

    const formatForQuery = (date: Date, time: string) => {
      const [hours, minutes] = time.split(':');
      const combinedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), parseInt(hours), parseInt(minutes));
      return `datetime '${format(combinedDate, "yyyy-MM-dd HH:mm:ss")}'`;
    };
    
    // Column F is the 6th column, so we use Col6 in the query
    if (fromDate) {
      conditions.push(`F >= ${formatForQuery(fromDate, fromTime)}`);
    }
    if (toDate) {
      conditions.push(`F <= ${formatForQuery(toDate, toTime)}`);
    }

    if (conditions.length > 0) {
      query += ` where ${conditions.join(' and ')}`;
    }
    
    setSheetUrl(`${BASE_VIZ_URL}&tq=${encodeURIComponent(query)}`);
  };

  const clearFilters = () => {
    setFromDate(undefined);
    setToDate(undefined);
    setFromTime("00:00");
    setToTime("23:59");
    setSheetUrl(BASE_SHEET_URL);
  };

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
            
            <div className="flex items-end gap-2 col-span-1 lg:col-span-2">
               <Button onClick={handleFilter} className="w-full">
                <Filter className="mr-2 h-4 w-4" /> Filter
              </Button>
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
                View and interact with your structured data from the Google Sheet below.
            </CardDescription>
        </CardHeader>
        <CardContent className="p-2 md:p-4">
          <iframe
            src={sheetUrl}
            className="w-full h-[60vh] rounded-md border"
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
