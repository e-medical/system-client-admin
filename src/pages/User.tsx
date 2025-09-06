
import TabbedNavigation from "../components/TabbedNavigation.tsx";
import { Outlet } from "react-router-dom";

const User = () => {
  return(
      <div className="flex flex-col space-y-2">
        <div className="font-bold font-sans text-2xl text-gray-500">User Management</div>

        <TabbedNavigation></TabbedNavigation>
          <div className="p-4">
              <Outlet />
          </div>

      </div>
  );
};

export default User;
