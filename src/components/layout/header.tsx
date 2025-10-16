import { FileText, Home } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  const handleHomeClick = () => {
    window.location.reload();
  };

  return (
    <header className="py-4 px-4 sm:px-6 md:px-8 border-b bg-card shadow-sm">
      <div className="container mx-auto flex items-center justify-between gap-4">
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
        <Button variant="outline" onClick={handleHomeClick}>
          <Home className="mr-2 h-4 w-4" />
          Home
        </Button>
      </div>
    </header>
  );
}
