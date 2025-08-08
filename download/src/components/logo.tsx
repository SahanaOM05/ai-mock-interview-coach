import { Compass } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2 font-headline text-lg font-semibold">
      <Compass className="h-6 w-6 text-primary" />
      <span className="text-primary-foreground">CareerCompass</span>
    </div>
  );
}
