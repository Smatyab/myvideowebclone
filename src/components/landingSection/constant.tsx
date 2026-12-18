export interface IStepItem {
  title: string;
  description: string;
  numberBg: string;
  numberText: string;
}

export const steps: IStepItem[] = [
  {
    title: "Pick a Template",
    description: "Browse our collection and choose your favorite style.",
    numberBg: "bg-pink-100",
    numberText: "text-pink-500",
  },
  {
    title: "Add Details",
    description: "Upload photos and enter event details easily.",
    numberBg: "bg-orange-100",
    numberText: "text-orange-500",
  },
  {
    title: "Download in HD",
    description: "Get your high-quality video instantly and share.",
    numberBg: "bg-green-100",
    numberText: "text-green-500",
  },
];

