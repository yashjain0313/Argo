import { LayoutDashboard, Lightbulb, ScanLine, Settings, Wheat } from "lucide-react";
import { Link } from "react-router-dom";

const LeftSidebar = () => {
    return (
        <div className="flex flex-col gap-5 p-2">
            {/* logo */}
            <div className="flex items-center gap-2">
                <h1 className="text-3xl font-bold">AgroSahayak </h1>
            </div>

            {/* nav links */}
            <Link to="/home" className="flex items-center gap-2">
                <LayoutDashboard />
                <h1>Dashboard</h1>
            </Link>


            <Link to="/my-crops" className="flex items-center gap-2">
                <Wheat />
                <h1>My crops</h1>
            </Link>

            <Link to="/recommender-crop" className="flex items-center gap-2">
<Lightbulb />                <h1>Recommender crops</h1>
            </Link>
            <Link to="/settings" className="flex items-center gap-2">
                <Settings/>
                <h1>Settings</h1>
            </Link>
        </div>
    );
};

export default LeftSidebar;