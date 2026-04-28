"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/lib/storage";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [session] = useState(() => getSession());

  useEffect(() => {
    if (!session) {
      router.replace("/login");
    }
  }, [router, session]);

  if (!session) return null;
  return children;
}

