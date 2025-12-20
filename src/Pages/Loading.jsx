import React from 'react';
import { Card, Skeleton } from "@heroui/react";

export default function Loading() {
  return (
    <div className="min-h-[80vh] flex justify-center">
      <div className="w-full max-w-xl px-3 py-6 space-y-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="p-4 space-y-4 w-full" radius="lg">
            
            {/* Header skeleton */}
            <div className="flex items-center gap-3">
              <Skeleton className="rounded-full">
                <div className="w-10 h-10 rounded-full bg-default-300" />
              </Skeleton>
              <div className="flex-1 space-y-2">
                <Skeleton className="w-1/3 rounded-lg">
                  <div className="h-3 w-1/3 bg-default-200 rounded-lg" />
                </Skeleton>
                <Skeleton className="w-1/4 rounded-lg">
                  <div className="h-2 w-1/4 bg-default-200 rounded-lg" />
                </Skeleton>
              </div>
            </div>

            {/* Post image */}
            <Skeleton className="rounded-lg">
              <div className="h-40 w-full bg-default-300 rounded-lg" />
            </Skeleton>

            {/* Text */}
            <div className="space-y-2">
              <Skeleton className="w-full rounded-lg">
                <div className="h-3 w-full bg-default-200 rounded-lg" />
              </Skeleton>
              <Skeleton className="w-4/5 rounded-lg">
                <div className="h-3 w-4/5 bg-default-200 rounded-lg" />
              </Skeleton>
            </div>

          </Card>
        ))}
      </div>
    </div>
  );
}
