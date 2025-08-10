import { Leader } from "./data";

export function sortAndRank(data: Leader[]) {
  return [...data]
    .sort((a, b) => b.totalScore - a.totalScore)
    .map((leader, index) => ({
      ...leader,
      position: index + 1,
    }));
}
