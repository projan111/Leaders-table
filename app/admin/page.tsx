"use client";

import { useState } from "react";
import { leaders as initialLeaders } from "@/libs/data";
import EditableTable from "@/components/EditTable/EditableTable";

export default function AdminPage() {
  const [leaders, setLeaders] = useState(initialLeaders);

  const handleSave = (updated: typeof leaders) => {
    setLeaders(updated);
    alert("Scores updated! (This is only local for now)");
    // Here you’d send `updated` to your backend API to store permanently
  };

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Admin - Edit Scores</h1>
      <EditableTable data={leaders} onSave={handleSave} />
    </main>
  );
}
