import { useState } from "react";
import { TableCell } from "../components/ui/Table";
import { TableHead } from "../components/ui/Table";
import { TableBody } from "../components/ui/Table";
import { TableHeader } from "../components/ui/Table";
import { TableRow } from "../components/ui/Table";
import { Table } from "../components/ui/Table";
import { useProducts } from "@/hooks/useProducts";

export default function MgrProduct() {
  //   const [products, setProducts] = useState([]);
  const { products, isPending, isError, error, refetch } = useProducts();

  const [currentPage, setCurrentPage] = useState(1); // 현재 페이지
  const pageSize = 10; // 한 페이지에 10개씩

  if (isPending) return <div>로딩 중...</div>;
  if (isError) return <div>에러 발생: {error.message}</div>;

  // 전체 페이지 수 계산
  const totalPages = Math.ceil(products.length / pageSize);

  // 현재 페이지의 데이터만 slice로 자르기
  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const visibleProducts = products.slice(start, end);

  // 페이지 그룹 계산
  const groupSize = 10; // 한 번에 보여줄 페이지 버튼 수
  const currentGroup = Math.ceil(currentPage / groupSize);
  const startPage = (currentGroup - 1) * groupSize + 1;
  const endPage = Math.min(startPage + groupSize - 1, totalPages);
  const visiblePages = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );

  // 페이지 이동 핸들러
  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="flex justify-end mb-2">
        <div
          onClick={refetch}
          className="border rounded w-[130px] text-center p-1 cursor-pointer hover:bg-gray-100"
        >
          데이터 갱신하기
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[5%]">id</TableHead>
            <TableHead className="w-[30%]">title</TableHead>
            <TableHead className="w-[5%]">category</TableHead>
            <TableHead className="w-[5%]">price</TableHead>
            <TableHead className="w-[20%]">sizes</TableHead>
            <TableHead className="w-[15%]">품절</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibleProducts.map((p, i) => (
            <TableRow key={i}>
              <TableCell>{p.id}</TableCell>
              <TableCell>{p.title}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>{p.price.toLocaleString()} 원</TableCell>
              <TableCell>{p.sizes.join(", ")}</TableCell>
              <TableCell>{p.disabled?.join(", ")}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* 페이지 버튼 */}
      <div className="flex justify-center items-center gap-2 mt-4">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          이전
        </button>

        {/* 페이지 번호 */}
        {visiblePages.map((num) => (
          <button
            key={num}
            onClick={() => goToPage(num)}
            className={`px-3 py-1 border rounded ${
              currentPage === num
                ? "bg-[#0063ba] text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {num}
          </button>
        ))}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          다음
        </button>
      </div>
    </div>
  );
}
