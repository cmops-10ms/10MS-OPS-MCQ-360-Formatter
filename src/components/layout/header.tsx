import { FileText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home as HomeIcon } from "lucide-react";

export function Header() {
  const handleRefresh = () => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  return (
    <header className="py-4 px-4 sm:px-6 md:px-8 border-b bg-card shadow-sm">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4 invisible">
          {/* This is a placeholder to balance the flexbox */}
          <Button size="icon" variant="outline">
            <HomeIcon className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-2 bg-primary/10 rounded-lg">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <Link href="/" className="group">
            <h1 className="text-xl md:text-2xl font-headline font-semibold text-foreground group-hover:text-primary transition-colors">
              MCQ Data Streamliner
            </h1>
          </Link>
        </div>
        <div>
          <Button onClick={handleRefresh} variant="outline" className="gap-2">
            <HomeIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Home</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
