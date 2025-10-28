import { Button } from "@/components/ui/button";
import { Youtube } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Youtube className="h-6 w-6 text-red-500" />
          <h1 className="text-xl font-bold">
            Tube<span className="text-primary">Wiki</span>
          </h1>
        </div>
        <Button variant="outline" size="sm">
          Index your videos
        </Button>
      </div>
    </header>
  );
}
