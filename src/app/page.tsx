
"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { InitialView } from "@/components/views/initial-view";
import { ProcessingView } from "@/components/views/processing-view";
import { FilterDashboard } from "@/components/views/filter-dashboard";

const N8N_FORM_URL = "https://stage-n8n.10minuteschool.com/form/77621760-faf8-4432-9494-b758ab13d42e";
const GOOGLE_SHEET_EMBED_URL = "https://docs.google.com/spreadsheets/d/1a_8Fldouy7cYF2c5BPA2XWHO96S0ID_7BIqRns84_gs/edit?usp=sharing";
const PROCESSING_TIME = 10000; // 10 seconds

type ViewState = 'initial' | 'processing' | 'processed';

export default function Home() {
  const [view, setView] = useState<ViewState>('initial');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (view === 'processing') {
      timer = setTimeout(() => {
        setView('processed');
      }, PROCESSING_TIME);
    }
    return () => clearTimeout(timer);
  }, [view]);

  const handleUploadClick = () => {
    window.open(N8N_FORM_URL, '_blank', 'noopener,noreferrer');
    setView('processing');
  };

  const handleReset = () => {
    setView('initial');
  };

  const renderView = () => {
    switch (view) {
      case 'processing':
        return <ProcessingView processingTime={PROCESSING_TIME} />;
      case 'processed':
        return <FilterDashboard onReset={handleReset} baseUrl={GOOGLE_SHEET_EMBED_URL} />;
      case 'initial':
      default:
        return <InitialView onUpload={handleUploadClick} />;
    }
  };

  if (!isClient) {
    return null; // Render nothing on the server
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-6xl animate-in fade-in zoom-in-95 duration-500">
          {renderView()}
        </div>
      </main>
      <Footer />
    </div>
  );
}
