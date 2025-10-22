import StarRating from "@/components/StarRating";
import { allSizesByCategory } from "@/data/ProductData";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ProductCard({ product }) {
  const {
    id,
    title,
    price,
    reviewScore,
    reviewCount,
    badges = [],
    sizes = [],
    rating,
    category,
    img,
    imgOver,
  } = product || {};

  // badges 기반으로 isNew / isBest 유도
  const badgeText = Array.isArray(badges)
    ? badges.join(" ").toUpperCase()
    : String(badges ?? "").toUpperCase();

  const isNew = badgeText.includes("NEW");
  const isBest = badgeText.includes("BEST");

  // category 기반 전체 사이즈 목록
  const allSizes = allSizesByCategory[category] || [];

  // 품절 여부 계산 (사이즈가 없으면 품절)
  const isSoldout =
    !sizes || sizes.length === 0 || !allSizes.some((s) => sizes.includes(s));

  // 이미지 전환용 상태
  const thumbDefault = img; // 기본 (신발)
  const thumbHover = imgOver || img; // hover 시 보여줄 이미지

  const [src, setSrc] = useState(thumbDefault);

  // hover 이미지 미리 로드
  useEffect(() => {
    const preload = new Image();
    preload.src = thumbHover;
  }, []);

  return (
    <Link to={`/products/${category}/${id}`}>
      <div className="py-2 space-y-2 group min-h-[500px]">
        {/* 상품 이미지 */}
        <div className="bg-stone-100 w-[200px] h-[200px] relative overflow-hidden">
          <img
            src={src}
            onMouseEnter={() => {
              if (!isSoldout) setSrc(thumbHover); // 품절이면 hover 금지
            }}
            onMouseLeave={() => setSrc(thumbDefault)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "filter 0.3s ease, transform 0.3s ease",
              filter: isSoldout ? "brightness(60%)" : "none", // 품절 시 어둡게
            }}
          />

          {/* SOLD OUT 오버레이 */}
          {isSoldout && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="text-white font-extrabold text-2xl">SOLD OUT</div>
            </div>
          )}
        </div>

        {/* 상품 정보 */}
        <div className="font-bold">{title}</div>
        <StarRating score={rating} count={reviewCount} />
        <div className="text-gray-500">
          <span className="font-bold mr-0.5 text-black">
            {price.toLocaleString()}
          </span>
          원
        </div>

        {/* 라벨 */}
        {isNew && (
          <div className="block w-fit text-white text-[8pt] font-bold px-2 py-0.5 bg-[#203864]">
            NEW
          </div>
        )}
        {isBest && (
          <div className="block w-fit text-white text-[8pt] font-bold px-2 py-0.5 bg-[#0063ba]">
            BEST
          </div>
        )}

        {/* 사이즈 표시 */}
        <div className="text-gray-400 py-1 relative">
          <div className="font-bold text-[8pt] pb-2">SIZE</div>
          <div className="absolute hidden group-hover:block z-10 border-t-2 w-full border-gray-200">
            <div className="grid grid-cols-7 text-[8pt] gap-2 py-2 bg-white">
              {allSizes.map((s) => {
                const hasSize = sizes.includes(s); // 이 상품에 존재하는 사이즈인지
                return (
                  <div
                    key={s}
                    className={`border rounded text-center py-2 font-semibold text-xs ${
                      hasSize
                        ? "text-black border-gray-300 font-bold"
                        : "text-gray-300 border-gray-200"
                    }`}
                  >
                    {s}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
