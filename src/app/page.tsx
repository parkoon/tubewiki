"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/header";
import { SearchBar } from "@/components/search-bar";
import { VideoCard } from "@/components/video-card";
import { mockVideos } from "@/data/videos";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVideos = useMemo(() => {
    if (!searchQuery.trim()) {
      return mockVideos;
    }

    const query = searchQuery.toLowerCase();
    return mockVideos.filter(
      (video) =>
        video.title.toLowerCase().includes(query) ||
        video.channel.toLowerCase().includes(query) ||
        video.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {filteredVideos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">
              No videos found matching &quot;{searchQuery}&quot;
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Try searching for different keywords
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
