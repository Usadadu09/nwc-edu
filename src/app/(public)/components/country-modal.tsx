"use client"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { setCookie } from "cookies-next";
import Globe from "@/assets/icons/globe.svg";
import { useState, useEffect } from "react";
import { useCountry } from "@/lib/country-context";

type Country = {
  id: string;
  name: string;
  slug: string;
  flag: string | null;
};

const CountryModal = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [countries, setCountries] = useState<Country[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { country: currentCountry, isCountrySpecific } = useCountry();

  // Fetch countries from API when modal opens
  useEffect(() => {
    if (isOpen && countries.length === 0) {
      setIsLoading(true);
      fetch("/api/countries/active")
        .then((res) => res.json())
        .then((data) => {
          setCountries(data);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch countries:", err);
          setIsLoading(false);
        });
    }
  }, [isOpen, countries.length]);

  const handleCountryChange = (country: Country) => {
    // Set cookie to remember user's choice (30 days)
    setCookie("user-country", country.slug, {
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });

    let newPath: string;

    if (isCountrySpecific && currentCountry) {
      // We're on a country-specific route - replace the country
      const pathSegments = pathname.split("/").filter(Boolean);
      pathSegments[0] = country.slug; // Replace first segment (current country)
      newPath = "/" + pathSegments.join("/");
    } else {
      // We're on a global route - prepend country
      newPath = `/${country.slug}${pathname}`;
    }

    console.log("🔄 Switching country:", {
      from: currentCountry,
      to: country.slug,
      isCountrySpecific,
      oldPath: pathname,
      newPath: newPath,
    });

    // Close modal and navigate
    setIsOpen(false);
    
    // Use router.push for client-side navigation
    router.push(newPath);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {/* Trigger Button */}
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 text-white hover:opacity-80 transition">
          <Globe className="size-8 cursor-pointer" />
        </button>
      </DialogTrigger>

      {/* Modal Content */}
      <DialogContent className="max-w-md rounded-xl p-8">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-semibold">
            Where Would You Like to Visit?
          </DialogTitle>
        </DialogHeader>

        {/* Loading State */}
        {isLoading && (
          <div className="mt-6 text-center text-sm text-gray-500">
            Loading countries...
          </div>
        )}

        {/* Country Grid */}
        {!isLoading && countries.length > 0 && (
          <div className="mt-6 grid grid-cols-3 gap-6 place-items-center">
            {countries.map((country) => (
              <button
                key={country.id}
                className="flex flex-col items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
                onClick={() => handleCountryChange(country)}
              >
                <div className="size-15 rounded-full overflow-hidden border">
                  <Image
                    src={country.flag || "/placeholder-flag.png"}
                    alt={country.name}
                    width={200}
                    height={200}
                    className="size-full object-cover"
                  />
                </div>
                <span className="text-sm font-medium">{country.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && countries.length === 0 && (
          <div className="mt-6 text-center text-sm text-gray-500">
            No countries available
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CountryModal;
