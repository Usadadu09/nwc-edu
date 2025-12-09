import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

// In-memory cache for countries with 5-minute expiration
let countriesCache: { slugs: Set<string>; timestamp: number } | null = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

/**
 * Fetch active country slugs with in-memory caching
 */
async function getActiveCountrySlugs(): Promise<Set<string>> {
  const now = Date.now();

  // Return cached data if still valid
  if (countriesCache && now - countriesCache.timestamp < CACHE_DURATION) {
    return countriesCache.slugs;
  }

  try {
    // Fetch from database
    const countries = await prisma.country.findMany({
      where: { isActive: true },
      select: { slug: true },
    });

    const slugs = new Set(countries.map((c) => c.slug));

    // Update cache
    countriesCache = {
      slugs,
      timestamp: now,
    };

    return slugs;
  } catch (error) {
    console.error("Error fetching countries in middleware:", error);
    // Return empty set on error, but don't cache the error
    return new Set();
  }
}

/**
 * Detect country from IP address using geo headers
 */
function detectCountryFromIP(request: NextRequest): string | null {
  // Try Vercel geo headers
  const vercelCountry = request.geo?.country?.toLowerCase();
  if (vercelCountry) {
    return vercelCountry;
  }

  // Try Cloudflare headers
  const cloudflareCountry = request.headers
    .get("cf-ipcountry")
    ?.toLowerCase();
  if (cloudflareCountry && cloudflareCountry !== "xx") {
    return cloudflareCountry;
  }

  // Default fallback - no country detected
  return null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for specific paths
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".") || // Static files
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Get active country slugs
  const validCountrySlugs = await getActiveCountrySlugs();

  // Extract first segment (potential country)
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  // Handle homepage redirect
  if (pathname === "/") {
    // Check for existing country cookie
    const cookieCountry = request.cookies.get("user-country")?.value;

    // If cookie exists and is valid, redirect there
    if (cookieCountry && validCountrySlugs.has(cookieCountry)) {
      return NextResponse.redirect(new URL(`/${cookieCountry}`, request.url));
    }

    // Detect country from IP
    const detectedCountry = detectCountryFromIP(request);

    // If detected country is valid, redirect there
    if (detectedCountry && validCountrySlugs.has(detectedCountry)) {
      const response = NextResponse.redirect(
        new URL(`/${detectedCountry}`, request.url)
      );
      // Set cookie for future visits
      response.cookies.set("user-country", detectedCountry, {
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: "/",
      });
      return response;
    }

    // No valid country detected - show global homepage (don't redirect)
    return NextResponse.next();
  }

  // Handle country-specific routes
  if (firstSegment && validCountrySlugs.has(firstSegment)) {
    // Valid country - save to cookie
    const response = NextResponse.next();
    response.cookies.set("user-country", firstSegment, {
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: "/",
    });
    return response;
  }

  // For all other routes (including invalid country slugs), let them pass through
  // The layout will handle 404 for invalid countries
  return NextResponse.next();
}

// Configure which routes use this middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - admin (Admin routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|admin|_next/static|_next/image|favicon.ico).*)",
  ],
};
