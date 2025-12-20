import React from "react";
import { Card, Skeleton } from "@heroui/react";

export default function SingleLoading() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-2xl px-4 py-8">
        <Card className="p-4 space-y-4 w-full shadow-lg" radius="lg">
          
          {/* Header skeleton */}
          <div className="flex items-center gap-3">
            <Skeleton className="rounded-full">
              <div className="w-12 h-12 rounded-full bg-default-300" />
            </Skeleton>
            <div className="flex-1 space-y-2">
              <Skeleton className="w-1/3 rounded-lg">
                <div className="h-4 w-1/3 bg-default-200 rounded-lg" />
              </Skeleton>
              <Skeleton className="w-1/4 rounded-lg">
                <div className="h-3 w-1/4 bg-default-200 rounded-lg" />
              </Skeleton>
            </div>
          </div>

          {/* Post image */}
          <Skeleton className="rounded-lg">
            <div className="h-64 w-full bg-default-300 rounded-lg" />
          </Skeleton>

          {/* Text */}
          <div className="space-y-2">
            <Skeleton className="w-full rounded-lg">
              <div className="h-4 w-full bg-default-200 rounded-lg" />
            </Skeleton>
            <Skeleton className="w-4/5 rounded-lg">
              <div className="h-4 w-4/5 bg-default-200 rounded-lg" />
            </Skeleton>
          </div>

        </Card>
      </div>
    </div>
  );
}
