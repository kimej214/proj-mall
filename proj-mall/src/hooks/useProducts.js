import { useQuery } from "@tanstack/react-query";

export function useProducts(options = {}) {
  const { id } = options;
  const {
    data: products = [], //데이터가 여기로 들어옴
    isPending,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("http://localhost:4000/api/products");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    },
  });

  // id가 있으면 find로 해당 상품 추출
  const product = id
    ? products.find((p) => String(p.id) === String(id)) ?? null
    : null;

  return {
    products,
    product,
    isPending,
    isError,
    error,
    refetch,
  };
}
