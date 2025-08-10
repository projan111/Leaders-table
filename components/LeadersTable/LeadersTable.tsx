"use client";
import Image from "next/image";
import React from "react";

export type Leader = {
  rank: number;
  name: string;
  motivation: boolean;
  discipline: boolean;
  punctuality: boolean;
  works: boolean;
  knowledge: number;
  achievement: number;
  total: number;
};

const DATA: Leader[] = [
  {
    rank: 1,
    name: "Rojan",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 35.5,
  },
  {
    rank: 2,
    name: "Allen",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 33.5,
  },
  {
    rank: 3,
    name: "Sunil",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 33.5,
  },
  {
    rank: 4,
    name: "Sijan",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 27,
  },
  {
    rank: 5,
    name: "Bibek",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 26,
  },
  {
    rank: 6,
    name: "Krishna",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 26,
  },
  {
    rank: 7,
    name: "Rewant",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 25,
  },
  {
    rank: 8,
    name: "Shyam",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 15,
  },
  {
    rank: 9,
    name: "Bishnu",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 5,
  },
  {
    rank: 10,
    name: "Aakash",
    motivation: true,
    discipline: true,
    punctuality: true,
    works: true,
    knowledge: 10,
    achievement: 5,
    total: 0,
  },
];

export default function LeadersTable({ data }: { data: Leader[] }) {
  
  return (
    <div className="min-h-screen bg-[#1d1a1b] flex items-start justify-center p-6">
      <div className="w-full max-w-6xl p-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <Image
              src={"/main-logo.png"}
              alt="Leaders Table"
              height={500}
              width={500}
              className="h-16 object-contain"
            />
          </div>
          <div className="bg-[#e7bf57] rounded-b-full rounded-t-xl px-12 py-2">
            <span className="text-2xl font-bold text-black">
              Leaders <span className="font-normal text-2xl">Table</span>
            </span>
          </div>
        </div>

        {/* Table */}
        <div className="mt-8 border border-[#b58f3a] rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#231f20]">
              <tr>
                <th className="py-3 px-4 text-[#e7bf57] text-left">#</th>
                <th className="py-3 px-4 text-[#e7bf57] text-left">Name</th>
                <th className="py-3 px-4 text-[#e7bf57]">Motivation</th>
                <th className="py-3 px-4 text-[#e7bf57]">Discipline</th>
                <th className="py-3 px-4 text-[#e7bf57]">Punctuality</th>
                <th className="py-3 px-4 text-[#e7bf57]">Works</th>
                <th className="py-3 px-4 text-[#e7bf57]">Knowledge</th>
                <th className="py-3 px-4 text-[#e7bf57]">Achievement</th>
                <th className="py-3 px-4 text-[#e7bf57] text-right">
                  Total Score
                </th>
              </tr>
            </thead>
            <tbody>
              {DATA.map((d) => (
                <tr
                  key={d.rank}
                  className="bg-[#3a3538] border-t border-[#524f53]"
                >
                  <td className="py-3 px-4 text-[#e7bf57] font-bold">
                    {d.rank}
                  </td>
                  <td className="py-3 px-4 text-white font-medium">{d.name}</td>
                  <td className="py-3 px-4 text-center text-white">
                    {d.motivation ? "+" : "-"}
                  </td>
                  <td className="py-3 px-4 text-center text-white">
                    {d.discipline ? "+" : "-"}
                  </td>
                  <td className="py-3 px-4 text-center text-white">
                    {d.punctuality ? "+" : "-"}
                  </td>
                  <td className="py-3 px-4 text-center text-white">
                    {d.works ? "+" : "-"}
                  </td>
                  <td className="py-3 px-4 text-center text-[#e7bf57] font-semibold">
                    +{d.knowledge}
                  </td>
                  <td className="py-3 px-4 text-center text-[#e7bf57] font-semibold">
                    +{d.achievement}
                  </td>
                  <td className="py-3 px-4 text-right text-white font-bold">
                    {d.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-4 text-center text-2xl italic text-white font-semibold">
          ⭐ Push Hard Or Stay Behind. ⭐
        </div>
      </div>
    </div>
  );
}
