/**
 * Helper to translate service and project data based on current language.
 * Uses the serviceData / projectData / categoryDisplay maps in translation files.
 */

type TranslationFn = (key: string) => string;

export function translateService(
  service: { slug: string; title: string; description: string; fullDescription?: string },
  t: TranslationFn
) {
  return {
    ...service,
    title: t(`serviceData.${service.slug}.title`) || service.title,
    description: t(`serviceData.${service.slug}.description`) || service.description,
    fullDescription:
      t(`serviceData.${service.slug}.fullDescription`) || service.fullDescription || service.description,
  };
}

export function translateProject(
  project: { slug: string; title: string; description: string; fullDescription?: string; location: string; category: string },
  t: TranslationFn
) {
  return {
    ...project,
    title: t(`projectData.${project.slug}.title`) || project.title,
    description: t(`projectData.${project.slug}.description`) || project.description,
    fullDescription:
      t(`projectData.${project.slug}.fullDescription`) || project.fullDescription || project.description,
    location: t(`projectData.${project.slug}.location`) || project.location,
    category: project.category, // keep raw key for filtering
  };
}

export function translateCategory(category: string, t: TranslationFn) {
  return t(`categoryDisplay.${category}`) || category;
}

const PORTFOLIO_BASE_URL = "https://heyzine.com/flip-book/709d507afd.html";

const projectPortfolioStartPage: Record<string, number> = {
  "zezeniz-residential-building": 4,
  "zahraa-residence": 6,
  arcadia: 8,
  "up-town-malqa": 12,
  "flw-mall": 17,
  "techiya-tea-house": 21,
  "rise-and-shine": 22,
  "arab-majlis": 27,
  "living-rooms-collection": 29,
  "master-bedrooms-collection": 30,
};

export function getProjectPortfolioUrl(slug: string) {
  const startPage = projectPortfolioStartPage[slug];
  if (!startPage) {
    return PORTFOLIO_BASE_URL;
  }
  return `${PORTFOLIO_BASE_URL}#page/${startPage}`;
}
