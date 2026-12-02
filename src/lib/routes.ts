export const ROUTES = {
  home: "/",
  projectDetail: (slug: string) => `/project/${slug}`,
} as const
