"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-4xl mx-auto mb-12">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-semibold mb-2 text-foreground">
          Which video would you like to explore?
        </h2>
        <p className="text-muted-foreground text-sm">
          Search through popular tutorials and technical content
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search videos, channels, topics..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>
        <Button size="lg" className="h-12 gap-2">
          <Plus className="h-4 w-4" />
          Add Video
        </Button>
      </div>
    </div>
  );
}
