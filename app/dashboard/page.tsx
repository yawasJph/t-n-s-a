import UserBadge from "@/components/user/UserBadge";
import { LayoutGrid } from "lucide-react";

const DashboardPage = () => {

  
  return (
    <div>
      <nav className="flex justify-between items-center px-6 py-4">
        <div className="text-xl font-extrabold tracking-tight flex items-center gap-3">
          <LayoutGrid size={32}/>
          DASHBOARD
        </div>
        <UserBadge/>
      </nav>
    </div>
  );
};

export default DashboardPage;
