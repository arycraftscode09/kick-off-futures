import { useCallback } from "react";

export function useToast() {
  const toast = useCallback(({ title, description, variant }: { title: string; description?: string; variant?: string }) => {
    // Simple browser alert for demonstration. Replace with your own toast logic.
    if (variant === "destructive") {
      alert(`❌ ${title}\n${description ?? ""}`);
    } else {
      alert(`✅ ${title}\n${description ?? ""}`);
    }
  }, []);
  return { toast };
}
