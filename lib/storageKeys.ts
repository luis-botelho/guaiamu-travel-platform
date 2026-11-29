/** Chaves de persistência local do Guaiamu. Fonte única para provider e consumidores diretos. */
export const STORAGE_KEYS = {
  saved: "guaiamu.saved",
  trip: "guaiamu.trip",
  filters: "guaiamu.filters",
  likedPosts: "guaiamu.likedPosts",
  following: "guaiamu.following",
  cart: "guaiamu.cart",
  myPosts: "guaiamu.myPosts",
  myReviews: "guaiamu.myReviews",
  myPackages: "guaiamu.myPackages",
  mapLayer: "guaiamu.mapLayer",
} as const;
