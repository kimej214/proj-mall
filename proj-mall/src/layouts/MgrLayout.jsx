import { Link, Outlet } from "react-router-dom";

export default function MgrLayout() {
  return (
    <div>
      <nav className="p-4 bg-black text-white flex justify-between items-center">
        <div className="flex gap-4">
          <Link to="/mgr/product">상품관리</Link>
          <Link to="/mgr/store">매장관리</Link>
        </div>
        <Link to="/">스케쳐스 페이지</Link>
      </nav>
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
}
