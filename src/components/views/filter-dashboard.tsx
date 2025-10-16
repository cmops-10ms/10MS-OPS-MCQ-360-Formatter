
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Filter, RefreshCw, X, Loader2 } from "lucide-react";
import { format, set, parse, isValid } from "date-fns";
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from '../ui/scroll-area';

type FilterDashboardProps = {
  onReset: () => void;
};

const SHEET_ID = '1a_8Fldouy7cYF2c5BPA2XWHO96S0ID_7BIqRns84_gs';
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY;
const RANGE = 'Sheet1!A:Z';
const SUBMITTED_DATE_COLUMN_INDEX = 5; // Column F is the 6th column, so index is 5

export function FilterDashboard({ onReset }: FilterDashboardProps) {
  const [allData, setAllData] = useState<string[][]>([]);
  const [filteredData, setFilteredData] = useState<string[][]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();
  const [fromTime, setFromTime] = useState("00:00");
  const [toTime, setToTime] = useState("23:59");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!API_KEY) {
          throw new Error("API key is not configured. Please add NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY to your environment variables.");
        }
        const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error.message || "Failed to fetch data from Google Sheets.");
        }
        const result = await response.json();
        const values = result.values || [];
        setAllData(values);
        setFilteredData(values);
      } catch (e: any) {
        setError(e.message);
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFilter = () => {
    if (!allData || allData.length < 2) return;

    const header = allData[0];
    const rows = allData.slice(1);

    const hasFilter = fromDate || toDate;

    if (!hasFilter) {
      setFilteredData(allData);
      return;
    }

    const startDateTime = fromDate ? set(fromDate, { hours: Number(fromTime.split(':')[0]), minutes: Number(fromTime.split(':')[1]) }) : null;
    const endDateTime = toDate ? set(toDate, { hours: Number(toTime.split(':')[0]), minutes: Number(toTime.split(':')[1]) }) : null;

    const filteredRows = rows.filter(row => {
      const dateString = row[SUBMITTED_DATE_COLUMN_INDEX];
      if (!dateString) return false;
      
      const submittedDate = parse(dateString, "M/d/yyyy H:mm:ss", new Date());
      
      if (!isValid(submittedDate)) {
        // Try another common format if the first one fails
        const altDate = parse(dateString, "yyyy-MM-dd HH:mm:ss", new Date());
        if (!isValid(altDate)) return false;
        
        let inRange = true;
        if (startDateTime && altDate < startDateTime) inRange = false;
        if (endDateTime && altDate > endDateTime) inRange = false;
        return inRange;
      }
      
      let inRange = true;
      if (startDateTime && submittedDate < startDateTime) inRange = false;
      if (endDateTime && submittedDate > endDateTime) inRange = false;
      return inRange;
    });

    setFilteredData([header, ...filteredRows]);
  };


  const clearFilters = () => {
    setFromDate(undefined);
    setToDate(undefined);
    setFromTime("00:00");
    setToTime("23:59");
    setFilteredData(allData);
  };

  const header = filteredData.length > 0 ? filteredData[0] : [];
  const body = filteredData.length > 1 ? filteredData.slice(1) : [];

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
          <ScrollArea className="h-[60vh] w-full rounded-md border">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Loading data...</p>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-full text-destructive">
                <p>Error: {error}</p>
              </div>
            ) : (
            <Table>
              <TableHeader className="sticky top-0 bg-muted/50">
                <TableRow>
                  {header.map((cell, index) => <TableHead key={index}>{cell}</TableHead>)}
                </TableRow>
              </TableHeader>
              <TableBody>
                {body.map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <TableCell key={cellIndex}>{cell}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
            {!loading && !error && body.length === 0 && (
              <div className="text-center p-8 text-muted-foreground">
                No data found for the selected filters.
              </div>
            )}
          </ScrollArea>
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
