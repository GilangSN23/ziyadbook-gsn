import { mapProduct } from "../mapper/productMapper";

export const getProducts = async (page = 1) => {
  const res = await fetch(
    `https://api-dev.ziyadbooks.com/api/v1/ecommerce/auth/products/all/category?page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`,
      },
      cache: "no-store",
    },
  );

  const data = await res.json();

  if (!data?.data?.data) {
    console.error("API ERROR:", data);
    return {
      products: [],
      totalPages: 1,
      currentPage: 1,
    };
  }

  return {
    products: data.data.data.map(mapProduct),
    totalPages: data.data.last_page,
    currentPage: data.data.current_page,
  };
};