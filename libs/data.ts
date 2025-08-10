export type Leader = {
  id: number;
  name: string;
  totalScore: number;
};

export let leaders: Leader[] = [
  { id: 1, name: "John Doe", totalScore: 85 },
  { id: 2, name: "Jane Smith", totalScore: 78 },
  { id: 3, name: "David Johnson", totalScore: 90 },
];
