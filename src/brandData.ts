// brandData.ts
import brandsEn from "./locales/en.json";
import brandsFr from "./locales/fr.json";
// import brandsDe from "./locales/de.json";
// import brandsEs from "./locales/es.json";

const SUPPORTED_LANGS = ["en", "fr" /*, "de", "es" */] as const;
type SupportedLang = typeof SUPPORTED_LANGS[number];

export interface UIData {
  heading: string;
  button: string;
}

export interface BrandAlternative {
  id: string; // Required for matching across languages
  name: string;
  url: string;
  description: string;
  color?: string;
}

export interface BrandInfo {
  companyName: string;
  alternatives: BrandAlternative[];
  hostnamePatterns?: string[];
  urlPatterns?: string[];
}

export interface BrandData {
  brands: Record<string, BrandInfo>;
  ui: UIData;
}

// Type used for localized JSONs
interface LocalizedBrandAlternative {
  id: string;
  name?: string;
  description?: string;
}

interface LocalizedBrandData {
  ui: {
    heading: string;
    button: string;
  };
  brands: Record<
    string,
    {
      alternatives: LocalizedBrandAlternative[];
    }
  >;
}

// Raw locale data map
const LANGUAGE_DATA_RAW: Record<SupportedLang, unknown> = {
  en: brandsEn,
  fr: brandsFr,
  // de: brandsDe,
  // es: brandsEs,
};

/**
 * Get the browser language prefix (e.g., "fr" from "fr-FR"), fallback to "en".
 */
export function getBrowserLanguage(): SupportedLang {
  const langPrefix = (navigator.language || "en").split("-")[0];
  return SUPPORTED_LANGS.includes(langPrefix as SupportedLang)
    ? (langPrefix as SupportedLang)
    : "en";
}

/**
 * Merge localized JSON data into full BrandData, falling back to English defaults.
 */
export function getBrandDataByLang(lang: SupportedLang): BrandData {
  const fallbackData = LANGUAGE_DATA_RAW.en as BrandData;
  const localizedData = LANGUAGE_DATA_RAW[lang] as LocalizedBrandData;

  const mergedBrands: Record<string, BrandInfo> = {};

  for (const [brandId, baseInfo] of Object.entries(fallbackData.brands)) {
    const localizedInfo = localizedData.brands?.[brandId];
    const mergedAlternatives: BrandAlternative[] = baseInfo.alternatives.map((alt) => {
      const localizedAlt = localizedInfo?.alternatives?.find((a) => a.id === alt.id);
      return {
        ...alt,
        name: localizedAlt?.name ?? alt.name,
        description: localizedAlt?.description ?? alt.description,
      };
    });

    mergedBrands[brandId] = {
      companyName: baseInfo.companyName,
      alternatives: mergedAlternatives,
      hostnamePatterns: baseInfo.hostnamePatterns,
      urlPatterns: baseInfo.urlPatterns,
    };
  }

  return {
    brands: mergedBrands,
    ui: {
      heading: localizedData.ui?.heading ?? fallbackData.ui.heading,
      button: localizedData.ui?.button ?? fallbackData.ui.button,
    },
  };
}

// Export brand data for current browser language
const lang = getBrowserLanguage();
const brandData = getBrandDataByLang(lang);

export default brandData;
