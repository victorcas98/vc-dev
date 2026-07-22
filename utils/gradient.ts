const GRADIENTS = [
  "from-violet-500 to-fuchsia-500",
  "from-cyan-500 to-blue-500",
  "from-orange-400 to-rose-500",
  "from-emerald-400 to-teal-600",
  "from-yellow-400 to-orange-500",
  "from-pink-500 to-rose-400",
  "from-indigo-500 to-purple-600",
];

export function getArticleGradient(seed: string): string {
  const index = seed
    .split("")
    .reduce((acc, char, i) => acc + char.charCodeAt(0) * (i + 1), 0) % GRADIENTS.length;

  return GRADIENTS[index];
}