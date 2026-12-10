export const endPoints = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    logout: "/auth/logout",
    verify_email: "/auth/verify-email",
    refresh_token: "/refresh-token",
    guest_login: "/auth/guest-login",
  },
  astrology: {
    // Birth Details
    saveDOB: "/astrology/birth-details",
    getDOBDetails: "/astrology/birth-details",

    // Kundli
    kundli: "/astrology/kundli",
    planets: "/astrology/planets",
    houses: "/astrology/houses",
    lagna: "/astrology/lagna",
    rashi: "/astrology/rashi",
    nakshatra: "/astrology/nakshatra",
    planetStrength: "/astrology/planet-strength",
    aspects: "/astrology/aspects",
    yogas: "/astrology/yogas",
    doshas: "/astrology/doshas",
    chart: "/astrology/chart",

    // Dasha
    dashaSummary: "/astrology/dasha/summary",
    antardasha: "/astrology/dasha/antardasha",
    pratyantardasha: "/astrology/dasha/pratyantardasha",
    fullDasha: "/astrology/dasha/full",
  },

  userCategory: {
    getActiveCategories: "/user/categories/categories",
    getCategoryWiseAstrologers: (slug: string) => `/user/categories/categories/${slug}/astrologers`,
  },

  userGemstone: {
    getGemstones: "/gemstone/",
    getGemstoneDetails: (id: string | number) => `/gemstone/${id}`,
  },

  userCart: {
    addToCart: "/user/carts/add",
    getCart: "/user/carts",
    updateCart: (itemId: string | number) => `/user/carts/update/${itemId}`,
    removeCartItem: (itemId: string | number) => `/user/carts/remove/${itemId}`,
    clearCart: "/user/carts/clear",
  },
};
