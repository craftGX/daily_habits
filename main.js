const habitudes = [
  { nom: "prieres", priorite: 1 },
  { nom: "travail", priorite: 4 },
  { nom: "sport", priorite: 3 },
];
console.log(habitudes);
habitudes.sort((a, b) => b.priorite - a.priorite);
console.log(habitudes);
