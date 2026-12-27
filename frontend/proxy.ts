import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const BACKEND_URL = process.env.BACKEND_URL;

    const session = await fetch(`${BACKEND_URL}/auth/me`, {
        headers: { cookie: request.headers.get("cookie") ?? "" },
        cache: "no-store",
    });

    if (session.status === 401 || session.status === 403) {
        const login = new URL("/login", request.url);
        login.searchParams.set("returnUrl", pathname + search);
        return NextResponse.redirect(login);
    }

    if (!session.ok) {
        return new NextResponse("Unable to verify sign-in.", { status: 503 });
    }

    const response = NextResponse.next();
    // Keeps the backend's sliding expiration working
    for (const value of session.headers.getSetCookie()) {
        response.headers.append("set-cookie", value);
    }
    return response;
}

export const config = {
    matcher: ["/quotes/:path*", "/materials/:path*"],
};