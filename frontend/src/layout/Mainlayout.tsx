import { Outlet } from "react-router-dom";
import LeftSidebar from "./components/LeftSidebar";
import TopBar from "../components/TopBar";
const Mainlayout = () => {
    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 bg-amber-200 shrink-0">
                <LeftSidebar />
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col">
                <TopBar />
                <div className="flex-1 overflow-y-auto p-2">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};


export default Mainlayout;