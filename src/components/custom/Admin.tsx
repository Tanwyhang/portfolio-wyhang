'use client';

import { useState } from "react";
import { ProjectForm } from "@/components/custom/ProjectForm";

export function Admin() {
  const [selectedRepo, setSelectedRepo] = useState(null);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <ProjectForm repo={selectedRepo} />
    </main>
  );
}
