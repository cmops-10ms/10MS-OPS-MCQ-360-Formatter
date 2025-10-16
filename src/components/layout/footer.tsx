export function Footer() {
  return (
    <footer className="py-4 px-4 sm:px-6 md:px-8 border-t bg-card/50">
      <div className="container mx-auto text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MCQ Data Streamliner. All rights reserved.</p>
        <p className="mt-1">
          Streamlining educational assessments in Bangladesh with modern technology.
        </p>
      </div>
    </footer>
  );
}
