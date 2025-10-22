import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import ReadMore from "@/components/ReadMore";
import { useState, useEffect } from "react";

export default function Home() {
  const [category, setCategory] = useState("women");
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);

  // 서버에서 상품 데이터 불러오기
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:4000/api/products");
        if (!res.ok) throw new Error("상품 불러오기 실패");
        const data = await res.json();
        console.log(data);
        setProducts(data);
      } catch (e) {
        console.error(e);
      }
    }
    fetchProducts();
  }, []);

  // 카테고리별 필터링
  const categoryProducts = products.filter((p) => p.category === category);

  // 베스트 / 신규 필터
  const weeklyBest = categoryProducts.filter((p) => Boolean(p.isBest));
  const newArrivals = categoryProducts.filter((p) => Boolean(p.isNew));

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  return (
    <div>
      {/* 배너 */}
      <div className="h-[300px] w-full bg-stone-200"></div>

      <Container>
        {/* WEEKLY BEST */}
        <div className="pt-16 pb-8 font-extrabold text-4xl text-center">
          WEEKLY BEST
        </div>

        {/* 카테고리 탭 */}
        <div className="flex font-extrabold text-xl pb-16 space-x-16 justify-center">
          {["women", "men", "kids"].map((cat) => (
            <div
              key={cat}
              onClick={() => {
                setCategory(cat);
                setVisibleCount(10); // 카테고리 바꿀 때 초기화
              }}
              className={`cursor-pointer transition ${
                category === cat
                  ? "text-[#0063ba]"
                  : "text-gray-300 hover:text-gray-500"
              }`}
            >
              {cat.toUpperCase()}
            </div>
          ))}
        </div>

        {/* 상품 카드 */}
        <div className="grid grid-cols-5 gap-8">
          {weeklyBest.length > 0 ? (
            weeklyBest
              .slice(0, visibleCount) // 10개까지만 표시
              .map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className="col-span-5 text-center text-gray-400 py-10">
              베스트 상품이 없습니다.
            </div>
          )}
        </div>

        <ReadMore
          visibleCount={visibleCount}
          totalCount={weeklyBest.length}
          onLoadMore={handleLoadMore}
        />

        {/* NEW ARRIVAL */}
        <div className="pt-16 pb-8 font-extrabold text-4xl text-center">
          NEW ARRIVAL
        </div>

        {/* 동일한 탭 (선택 유지) */}
        <div className="flex font-extrabold text-xl pb-16 space-x-16 justify-center">
          {["women", "men", "kids"].map((cat) => (
            <div
              key={cat}
              onClick={() => setCategory(cat)}
              className={`cursor-pointer transition ${
                category === cat
                  ? "text-[#0063ba]"
                  : "text-gray-300 hover:text-gray-500"
              }`}
            >
              {cat.toUpperCase()}
            </div>
          ))}
        </div>

        {/* 상품 카드 */}
        <div className="grid grid-cols-5 gap-8">
          {newArrivals.length > 0 ? (
            newArrivals
              .slice(0, visibleCount)
              .map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className="col-span-5 text-center text-gray-400 py-10">
              신규 상품이 없습니다.
            </div>
          )}
        </div>

        <ReadMore
          visibleCount={visibleCount}
          totalCount={weeklyBest.length}
          onLoadMore={handleLoadMore}
        />
      </Container>
    </div>
  );
}
