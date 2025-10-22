import Container from "@/components/Container";
import Button from "@/components/Button";
import { useState, useCallback, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import Counter from "@/components/Counter";
import SizeSelect from "@/components/SizeSelect.jsx";
import { allSizesByCategory } from "@/data/ProductData";
import ColorSelect from "@/components/ColorSelect";
import { useProducts } from "@/hooks/useProducts";

function HoverZoomImage({
  src = "https://cdn.skecherskorea.co.kr/pro_img/SL0WPCFY052_1.jpg?v=250904",
  alt = "",
  scale = 2, // 2배 확대
}) {
  const boxRef = useRef(null);
  const [isHover, setIsHover] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const handleMove = useCallback((e) => {
    const rect = boxRef.current.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    // 경계 클램프
    x = Math.max(0, Math.min(rect.width, x));
    y = Math.max(0, Math.min(rect.height, y));
    setOrigin(`${x}px ${y}px`);
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative cursor-crosshair bg-gray-100 w-[600px] h-[600px] overflow-hidden"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onMouseMove={handleMove}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="w-full h-full object-cover pointer-events-none select-none will-change-transform transition-transform duration-600 "
        style={{
          transform: isHover ? `scale(${scale})` : "scale(1)",
          transformOrigin: origin,
        }}
      />
    </div>
  );
}

export default function ProductDetail() {
  const { category, id: nowId } = useParams();

  // 모든 훅은 항상 최상단
  const { products = [], isPending, isError, error } = useProducts();
  const [count, setCount] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);

  // 현재 카테고리에 맞는 상품 가져오기
  // 이전코드, const products = productData[category] || [];

  // useEffect(() => {
  //   async function fetchProducts() {
  //     try {
  //       const res = await fetch("http://localhost:4000/api/products");
  //       if (!res.ok) throw new Error("Network error");
  //       const data = await res.json();
  //       setProducts(data);
  //     } catch (err) {
  //       console.error(err);
  //     } finally {
  //       setLoading(false); // 로딩 완료 시점
  //     }
  //   }
  //   fetchProducts();
  // }, []);

  // 현재 상품 찾기
  // const nowProduct = products.find((p) => p.id == nowId);
  const nowProduct = products?.find((p) => String(p.id) === String(nowId));

  // 훅은 항상 컴포넌트 최상단에! (조건문보다 위)
  // 상품 정보 변경될 때 초기 선택값 세팅
  useEffect(() => {
    if (nowProduct) {
      setSize(nowProduct.sizes?.[0] ?? null);
      setColor(nowProduct.colors?.[0] ?? null);
    }
  }, [nowProduct]);

  // 그 다음 사이즈 관련 계산
  const allSizes = allSizesByCategory[category] || [];
  const availableSizes = nowProduct?.sizes || []; // ← 중요: sizes (배열)
  const disabledSizes = allSizes.filter((s) => !availableSizes.includes(s));

  // 이전코드, state 초기화 (상품 로드 후 첫 사이즈)
  // const [size, setSize] = useState(nowProduct?.size?.[0] || null); // 순서 중요, 사이즈
  // const [color, setColor] = useState(nowProduct?.colors?.[0] || null); //색상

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
        <div className="py-8 flex space-x-8">
          <div className="space-y-2 max-w-[600px]">
            <div className="bg-gray-100 aspect-square max-w-[600px]">
              <HoverZoomImage src={nowProduct.img} alt={nowProduct.title} />
              {/* <img src="https://cdn.skecherskorea.co.kr/pro_img/SL0WPCFY052_1.jpg?v=250904" /> */}
            </div>
          </div>
          <div className="flex-grow space-y-3">
            <div className="font-extrabold text-4xl">{nowProduct.title}</div>
            <div className="font-bold text-gray-500">
              ARCH FIT 2.0 (SLIP INS)
            </div>
            <div className="pb-4 text-xl">
              <span className="font-bold">
                {nowProduct.price.toLocaleString()}
              </span>{" "}
              원
            </div>
            <div className="font-bold text-gray-700">SP3MDCFW022 NAT</div>
            <div className="font-bold">COLOR</div>
            <ColorSelect
              items={nowProduct.colors}
              value={color}
              onChange={setColor}
            />
            <div className="font-bold">SIZE</div>
            <div className="flex space-x-1">
              <SizeSelect
                items={allSizes} // 전체 카테고리 사이즈
                value={size} // 선택된 값
                disabled={disabledSizes} // 없는 사이즈 비활성화
                onChange={setSize}
              />
            </div>
            <div className="font-bold">QTY</div>
            <Counter defaultValue={1} onChange={setCount} />
            {/* <Counter onChange={(v) => console.log("수량:", v)} /> */}
            <div className="space-y-1 pt-8">
              <Button primary full size="lg">
                바로구매
              </Button>
              <div className="flex space-x-1">
                <Button full size="lg">
                  장바구니
                </Button>
                <Button full size="lg">
                  위시리스트
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}
