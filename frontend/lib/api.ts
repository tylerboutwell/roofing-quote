export const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5077";

export async function apiFetch(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
    const response = await fetch(url, {
        ...options,
        credentials: "include",
    });

    if (
        response.status === 401 &&
        typeof window !== "undefined" &&
        window.location.pathname !== "/login"
    ) {
        window.location.href = "/login";
        return new Promise < Response > (() => { });
    }

    return response;
}