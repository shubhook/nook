// Type-checking stand-in only. Installs get shadcn's own `utils` item through
// registryDependencies, which writes the same `cn` into the host's lib/utils.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
