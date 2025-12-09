"use client"

import Link from "next/link";
import { useCountry } from "./nav-link-wrapper";
import { ReactNode } from "react";

interface CountryAwareLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  [key: string]: any;
}

/**
 * A Link component that automatically preserves country slug in URLs
 * Usage: <CountryAwareLink href="/about">About</CountryAwareLink>
 * If on /bn, it will link to /bn/about
 * If on global route, it will link to /about
 */
export function CountryAwareLink({ href, children, className, ...props }: CountryAwareLinkProps) {
  const country = useCountry();
  
  // Build country-aware URL
  const finalHref = country && !href.startsWith(`/${country}`) 
    ? `/${country}${href}` 
    : href;

  return (
    <Link href={finalHref} className={className} {...props}>
      {children}
    </Link>
  );
}
