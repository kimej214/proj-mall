import { useStores } from "@/hooks/useStores";
import { TableCell } from "../components/ui/Table";
import { TableHead } from "../components/ui/Table";
import { TableBody } from "../components/ui/Table";
import { TableHeader } from "../components/ui/Table";
import { TableRow } from "../components/ui/Table";
import { Table } from "../components/ui/Table";
import { useState } from "react";
export default function MgrStore() {
  //   const [products, setProducts] = useState([]);
  const { store, isPending, isError, error, refetch } = useStores();

  const [currentPage, setCurrentPage] = useState(1); // 현재 페이지
  const pageSize = 10; // 한 페이지에 10개씩

  if (isPending) return <div>로딩 중...</div>;
  if (isError) return <div>에러 발생: {error.message}</div>;

  // 전체 페이지 수 계산
  const totalPages = Math.ceil(store.length / pageSize);

  // 현재 페이지의 데이터만 slice로 자르기
  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const visibleStores = store.slice(start, end);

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
      {/* <div>{JSON.stringify(store)}</div> */}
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
            <TableHead className="w-[25%]">name</TableHead>
            <TableHead className="w-[25%]">tel</TableHead>
            <TableHead className="w-[50%]">addr</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibleStores.map((s, i) => (
            <TableRow key={i}>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.tel}</TableCell>
              <TableCell>{s.addr}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* 페이지네이션 영역 */}
      <div className="flex justify-center items-center gap-2 mt-4">
        {/* 이전 그룹 */}
        <button
          onClick={() => goToPage(startPage - 1)}
          disabled={startPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          ◀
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

        {/* 다음 그룹 */}
        <button
          onClick={() => goToPage(endPage + 1)}
          disabled={endPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          ▶
        </button>
      </div>
    </div>
  );
}
