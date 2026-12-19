
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";

export default function AuthGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        let active = true;

        if (pathname === "/login") {
            setChecking(false);
            return;
        }

        async function checkAuthentication() {
            try {
                const response = await fetch(
                    `${API_URL}/auth/me`,
                    {
                        credentials: "include",
                    }
                );

                if (!active) return;

                if (response.ok) {
                    setChecking(false);
                } else {
                    router.replace("/login");
                }
            } catch {
                if (active) {
                    router.replace("/login");
                }
            }
        }

        setChecking(true);
        checkAuthentication();

        return () => {
            active = false;
        };
    }, [pathname, router]);

    if (pathname === "/login") {
        return <>{children}</>;
    }

    if (checking) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-zinc-50">
                <p className="text-sm text-zinc-500">
                    Checking authentication...
                </p>
            </main>
        );
    }

    return <>{children}</>;
}
