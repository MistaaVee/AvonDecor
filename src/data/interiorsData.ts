export type Product = {
  id: string;
  modelNumber: string;
  title: string;
  category: "Bunk Beds" | "Canteen Furniture" | "School Benches" | "Workstation Legs";
  image: string;
};

const BUNK_BED_IMAGE = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80";
const CANTEEN_IMAGE = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80";
const SCHOOL_BENCH_IMAGE = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80";
const WORKSTATION_IMAGE = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80";

const workstationModels = [
  "AD-01", "AD-08", "AD-50", "AD-55", "AD-60", "AD-65", "AD-70", "AD-71", "AD-72", 
  "AD-73", "AD-74", "AD-75", "AD-76", "AD-77", "AD-78X", "AD-78", "AD-79", "AD-80", 
  "AD-81", "AD-82", "AD-83X", "AD-83Y", "AD-84", "AD-90", "AD-95", "AD-98", "AD-99", 
  "AD-110", "AD-120", "AD-125", "AD-130", "AD-140", "AD-150", "AD-155", "AD-170", 
  "AD-188", "AD-200"
];

export const interiorsData: Product[] = [
  // Bunk Beds
  ...Array.from({ length: 24 }).map((_, i) => {
    const num = String(i + 1).padStart(3, '0');
    return {
      id: `AD-BB-${num}`,
      modelNumber: `AD-BB-${num}`,
      title: `Eco Bunk Bed ${num}`,
      category: "Bunk Beds" as const,
      image: BUNK_BED_IMAGE
    };
  }),

  // Canteen Furniture
  ...Array.from({ length: 20 }).map((_, i) => {
    const num = String(i + 1).padStart(3, '0');
    return {
      id: `AD-CT-${num}`,
      modelNumber: `AD-CT-${num}`,
      title: `Canteen Table ${num}`,
      category: "Canteen Furniture" as const,
      image: CANTEEN_IMAGE
    };
  }),

  // School Benches
  ...Array.from({ length: 29 }).map((_, i) => {
    const num = String(i + 1).padStart(3, '0');
    return {
      id: `AD-SB-${num}`,
      modelNumber: `AD-SB-${num}`,
      title: `School Bench ${num}`,
      category: "School Benches" as const,
      image: SCHOOL_BENCH_IMAGE
    };
  }),

  // Workstation Legs
  ...workstationModels.map((model) => ({
    id: model,
    modelNumber: model,
    title: `Workstation Series ${model}`,
    category: "Workstation Legs" as const,
    image: WORKSTATION_IMAGE
  }))
];
