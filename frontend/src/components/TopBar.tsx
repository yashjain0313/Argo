import { useAuthStore } from "../store/useAuthStore";

const TopBar = () => {
    const {logout,authUser} = useAuthStore();
    return (
        <div className="flex justify-end items-center p-2">

            <div className="flex gap-2">
                <button className="bg-gray-200 px-2 py-1 rounded-md">En</button>
                
                {authUser && <button onClick={logout} className="bg-gray-200 px-2 py-1 rounded-md">Logout</button>}
            </div>
        </div>
    );
};

export default TopBar;