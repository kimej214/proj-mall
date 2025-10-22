import { useQuery } from "@tanstack/react-query";

export function useStores() {
  const {
    data: store, //데이터가 여기로 들어옴
    isPending,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["store"],
    queryFn: async () => {
      const res = await fetch("http://localhost:4000/api/stores");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    }, //이렇게 익명함수로 처리가능
    staleTime: 60000, // 1분동안 신선 fresh 신선한 데이터 stale
    refetchOnWindowFocus: true, //staleTime 기준으로 데이터 가져올지.
    // fresh하면 안바꾸고 stale 상태에만 / false: staleTime 포커스랑 상관없이 타임만 영향, always: 항상 브라우저 포커스
    gcTime: 5 * 60000, // 5분 후 가비지 컬렉션
  });
  return {
    store,
    isPending,
    isError,
    error,
    refetch,
  };
}
