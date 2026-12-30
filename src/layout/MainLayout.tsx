import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar, Header } from "../components/layout";

const MainLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-primary)]">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <div className="flex flex-col flex-1 overflow-hidden bg-[var(--bg-primary)]">
        <Header onMenuClick={() => setIsCollapsed((prev) => !prev)} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
