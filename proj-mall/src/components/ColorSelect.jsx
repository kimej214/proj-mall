import Button from "@/components/Button";
import { useState } from "react";

export default function ColorSelect({ items = [], value, onChange }) {
  return (
    <div className="flex gap-2">
      {items.map((color) => {
        const isSelected = color === value;
        return (
          <div
            key={color}
            onClick={() => onChange(color)}
            className={`border-2 rounded cursor-pointer p-1 ${
              isSelected
                ? "border-[#0063ba]"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <img
              src={
                color === "white"
                  ? "https://cdn.skecherskorea.co.kr/pro_img/SL0WPCFY052_1.jpg?v=250904"
                  : "https://cdn.skecherskorea.co.kr/pro_img/SL0WPCFY051_1.jpg?v=250904"
              }
              alt={color}
              className="h-[44px]"
            />
          </div>
        );
      })}
    </div>
  );
}
