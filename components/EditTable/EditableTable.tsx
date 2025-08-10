"use client";

import { Leader } from "@/libs/data";
import { sortAndRank } from "@/libs/utils";
import { useState } from "react";

export default function EditableTable({
  data,
  onSave,
}: {
  data: Leader[];
  onSave: (updated: Leader[]) => void;
}) {
  const [leaders, setLeaders] = useState(data);

  const handleScoreChange = (id: number, value: number) => {
    setLeaders((prev) =>
      prev.map((l) => (l.id === id ? { ...l, totalScore: value } : l))
    );
  };

  const ranked = sortAndRank(leaders);

  return (
    <div>
      <table className="min-w-full border border-gray-300 text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Position</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Total Score</th>
          </tr>
        </thead>
        <tbody>
          {ranked.map((leader) => (
            <tr key={leader.id}>
              <td className="p-2 border text-center">{leader.position}</td>
              <td className="p-2 border">{leader.name}</td>
              <td className="p-2 border text-center">
                <input
                  type="number"
                  value={leader.totalScore}
                  onChange={(e) =>
                    handleScoreChange(leader.id, Number(e.target.value))
                  }
                  className="border p-1 w-20 text-center"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={() => onSave(leaders)}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Save Changes
      </button>
    </div>
  );
}
