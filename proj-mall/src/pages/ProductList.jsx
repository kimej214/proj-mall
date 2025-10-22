import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import Toggle from "@/components/Toggle";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ReadMore from "@/components/ReadMore";
import { useProducts } from "@/hooks/useProducts";

function Option({ children, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`border rounded text-center py-2 font-semibold text-xs ${
        active
          ? "bg-[#0063ba] text-white" // 선택됨
          : "text-gray-600 border-gray-300" // 기본
      }`}
    >
      {children}
    </div>
  );
}

export default function ProductList() {
  //이름 바뀜. 이제부터 여기 쓸땐 nowCategory 써야함
  const { category: nowCategory } = useParams();
  const [visibleCount, setVisibleCount] = useState(12);
  const { products = [], isPending, isError, error } = useProducts(); // 기본값 배열로 처리

  // 상태
  const [selectedSizes, setSelectedSizes] = useState([]); // 처음엔 전체 보기 (null)

  // 필터 보이기/숨기기 상태 추가
  const [showFilter, setShowFilter] = useState(true);

  // 카테고리(nowCategory)가 바뀔 때 필터/카운트 초기화
  useEffect(() => {
    setSelectedSizes([]); // 사이즈 필터 초기화
    setVisibleCount(12); // "더보기" 카운트 초기화
  }, [nowCategory]);

  // 클릭 시 토글 방식으로 처리
  const handleSizeClick = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  // 데이터 매칭
  // const products = productData[nowCategory] || productData.women; (기본값: women)
  // const [products, setProducts] = useState([]);
  // useEffect(() => {
  //   async function fetchProducts() {
  //     const res = await fetch("http://localhost:4000/api/products");
  //     if (!res.ok) {
  //       console.log("Error");
  //       return;
  //     }
  //     const data = await res.json();
  //     console.log("서버 응답:", data[0]);
  //     setProducts(data);
  //   }
  //   fetchProducts();
  // }, []);

  // 강사님 코드 const filteredProducts = products.filter(p=> nowCategory === 'new' ? p.isNew = true : p.category === nowCategory ? p.isBest = true : p.category === nowCategory ); 강사님 방법

  const filteredProducts = products.filter((p) => {
    // badges 필드를 문자열/배열 구분 없이 통일
    const badgeText = Array.isArray(p.badges)
      ? p.badges.join(" ").toUpperCase()
      : String(p.badges ?? "").toUpperCase();

    const categoryMatch =
      nowCategory === "new"
        ? badgeText.includes("NEW")
        : nowCategory === "best"
        ? badgeText.includes("BEST")
        : p.category?.toLowerCase() === nowCategory;

    // 배열 포함 여부로 변경
    const sizeMatch =
      selectedSizes.length > 0
        ? selectedSizes.every((s) => p.sizes?.includes(s))
        : true;

    return categoryMatch && sizeMatch;
  });

  // 더미 파일 이전코드, 모든 상품의 사이즈를 평탄화(flat) 후 중복 제거
  // const sizeOptions = Array.from(
  //   new Set(products.flatMap((p) => p.sizes || []))
  // );

  // 모든 상품의 사이즈를 평탄화(flat) 후 중복 제거
  const sizeOptions = Array.from(
    new Set(
      products
        .filter((p) => {
          if (nowCategory === "new")
            return Array.isArray(p.badges)
              ? p.badges.join(" ").toUpperCase().includes("NEW")
              : String(p.badges ?? "")
                  .toUpperCase()
                  .includes("NEW");
          if (nowCategory === "best")
            return Array.isArray(p.badges)
              ? p.badges.join(" ").toUpperCase().includes("BEST")
              : String(p.badges ?? "")
                  .toUpperCase()
                  .includes("BEST");
          // women / men / kids
          return p.category?.toLowerCase() === nowCategory;
        })
        .flatMap((p) => p.sizes || [])
    )
  ).sort((a, b) => Number(a) - Number(b)); // 숫자 기준 오름차순 정렬 추가

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  return (
    <Container>
      {isPending ? (
        <div className="py-20 text-center text-gray-500">
          상품 정보를 불러오는 중입니다...
        </div>
      ) : isError ? (
        <div className="py-20 text-center text-red-500">
          에러 발생: {error.message}
        </div>
      ) : products.length === 0 ? (
        <div className="py-20 text-center text-gray-400">상품이 없습니다.</div>
      ) : (
        <div className="py-8 grid grid-cols-5 gap-8">
          {showFilter && (
            <div>
              <div className="font-bold text-3xl mb-2">
                {nowCategory === "new"
                  ? "NEW ARRIVALS"
                  : nowCategory === "best"
                  ? "BEST ITEMS"
                  : nowCategory?.toUpperCase()}
              </div>
              <div className="font-bold text-xl mb-8 text-gray-500">
                {filteredProducts.length} Results
              </div>

              {/* 사이즈 필터 */}
              <div className="border-t py-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-sm font-semibold">사이즈</div>
                  {/* 전체 보기 리셋 */}
                  <div
                    className="text-xs text-gray-500 cursor-pointer hover:text-[#0063ba]"
                    onClick={() => setSelectedSizes([])} // 빈 배열로 리셋
                  >
                    전체
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {sizeOptions.map((size) => (
                    <Option
                      key={size}
                      active={selectedSizes?.includes(size)} // 배열 포함 여부로 수정
                      onClick={() => handleSizeClick(size)}
                    >
                      {size}
                    </Option>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 오른쪽 상품 영역 */}
          <div className={showFilter ? "col-span-4" : "col-span-5"}>
            <div className="flex h-[100px] justify-end items-center space-x-8">
              <div>상품명순</div>
              <Toggle
                initial={true}
                label={["필터열기", "필터닫기"]}
                onChange={(state) => setShowFilter(state)} // true/false 전달받음
              />
            </div>

            {/* ProductCard 렌더링 */}
            <div className="grid grid-cols-4 gap-4">
              {filteredProducts.slice(0, visibleCount).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            <ReadMore visibleCount={visibleCount} onLoadMore={handleLoadMore} />
          </div>
        </div>
      )}
    </Container>
  );
}
