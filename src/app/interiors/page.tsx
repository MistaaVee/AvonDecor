import ProductGrid from "@/components/ui/ProductGrid";
import { interiorsData } from "@/data/interiorsData";

export default function InteriorsPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary tracking-tight">
          Interiors & Furniture
        </h1>
        <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
          Premium solutions for commercial, educational, and residential spaces. 
          Discover our durable, expertly crafted catalog.
        </p>
      </div>
      
      <ProductGrid products={interiorsData} />
    </div>
  );
}
