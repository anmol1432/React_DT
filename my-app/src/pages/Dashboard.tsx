import DashboardTable  from "../components/DashboardTable";

function Dashboard() {
	const userEmail = localStorage.getItem('email');
    return (
        <div>
            <nav className="bg-gray-600 p-4 text-white flex justify-between items-center">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <div className="flex items-center">
                    <span className="mr-2">Welcome! <b> {userEmail?.split('@')[0]}</b></span>
                    <img
                        src={localStorage.getItem('avatar') || 'https://www.gravatar.com/avatar/?d=mp'}
                        alt="User Avatar"
                        className="w-10 h-10 rounded-full border-2 border-white"
                    />
                </div>
            </nav>
            <div className="p-4">
                <h2 className="text-xl font-semibold mb-4">Overview</h2>
                <DashboardTable />
            </div>
        </div>
    );
}

export default Dashboard;