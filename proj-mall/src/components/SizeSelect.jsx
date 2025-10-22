import { useState } from "react";
import Button from "@/components/Button";

export default function SizeSelect({
  items = [],
  value, // controlled 모드 값 (옵션)
  defaultValue = null, // uncontrolled 초기값
  onChange,
  disabled = [],
  className = "",
}) {
  const isControlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue);
  const selected = isControlled ? value : inner;

  const isDisabled = (v) => disabled?.includes?.(v);

  const select = (v) => {
    if (isDisabled(v)) return; // 비활성화면 클릭 안됨
    if (v === selected) return; // 같은 값 클릭 시 아무 동작 없음(해제 불가)
    if (!isControlled) setInner(v);
    onChange?.(v);
  };

  return (
    <div role="radiogroup" className={`flex gap-1 ${className}`}>
      {items.map((v) => {
        const isSel = selected === v;
        const disabledStyle = isDisabled(v)
          ? "text-gray-300 border-gray-200 cursor-not-allowed"
          : "text-gray-800 border-gray-300 hover:border-[#0063ba]";
        const activeStyle = isSel
          ? "bg-[#0063ba] text-white border-[#0063ba]"
          : "";
        return (
          <Button
            key={v}
            type="button"
            onClick={() => select(v)}
            disabled={isDisabled(v)}
            primary={isSel}
            role="radio"
            aria-checked={isSel}
            className={`rounded text-center py-2 px-3 text-xs font-semibold border transition
              ${disabledStyle} ${activeStyle}`}
          >
            {v}
          </Button>
        );
      })}
    </div>
  );
}
