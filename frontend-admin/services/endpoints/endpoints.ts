export const endPoints = {
  auth: {

    login: "/auth/login",
    // logout: "/auth/logout",
    // refresh_token: "/refresh-token",
  },

  astrologer: {
    addAstrologer: "/astrologer/",
    getAstrologers: "/astrologer/",
    getAstrologerById: (id: string | number) => `/astrologer/${id}`,
    updateAstrologer: (id: string | number) => `/astrologer/${id}`,
    deleteAstrologer: (id: string | number) => `/astrologer/${id}`,
  },

  adminCategory: {
    addCategory: "/admin/category/add",
    getCategories: "/admin/category/",
    getCategoryById: (id: string | number) => `/admin/category/${id}`,
    updateCategory: (id: string | number) => `/admin/category/${id}`,
    deleteCategory: (id: string | number) => `/admin/category/${id}`,
  },

  userCategory: {
    getActiveCategories: "/user/categories/categories",
    getCategoryWiseAstrologers: (slug: string) =>
      `/user/categories/categories/${slug}/astrologers`,
  },

  userGemstone: {
    getGemstones: "/gemstone/",
    getGemstoneDetails: (id: string | number) => `/gemstone/${id}`,
  },

  adminGemstone: {
    createGemstone: "/admin/gemstones/create",
    getAllGemstones: "/admin/gemstones/all",
    getGemstoneById: (id: string | number) => `/admin/gemstones/${id}`,
    updateGemstone: (id: string | number) => `/admin/gemstones/${id}`,
    deleteMainImage: (id: string | number) => `/admin/${id}/image`,
    deleteMainImageByGemstone: (id: string | number) => `/admin/gemstones/${id}/image`,
    deleteGalleryImage: (id: string | number, imageId: string | number) => `/admin/${id}/gallery/${imageId}`,
    deleteGalleryImageByGemstone: (id: string | number, imageId: string | number) => `/admin/gemstones/${id}/gallery/${imageId}`,
    deleteGemstone: (id: string | number) => `/admin/${id}`,
    updateGemstoneStatus: (id: string | number) => `/admin/gemstones/${id}/status`,
  }
} 
