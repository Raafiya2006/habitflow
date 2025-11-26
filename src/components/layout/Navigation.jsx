import { Link, useLocation } from "react-router-dom";

export const Navigation = ({ isMobile }) => {
  const location = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded-md block ${
      location.pathname === path ? "bg-purple-600 text-white" : "text-gray-700"
    }`;

  return (
    <nav
      className={`${
        isMobile
          ? "lg:hidden fixed bottom-0 left-0 right-0 bg-white shadow-inner flex justify-around py-3"
          : "hidden lg:block w-60 bg-white shadow h-screen p-4"
      }`}
    >
      <Link to="/" className={linkClass("/")}>
        Home
      </Link>
      <Link to="/habits" className={linkClass("/habits")}>
        Habits
      </Link>
      <Link to="/planner" className={linkClass("/planner")}>
        Planner
      </Link>
      <Link to="/analytics" className={linkClass("/analytics")}>
        Analytics
      </Link>
      <Link to="/coach" className={linkClass("/coach")}>
        Coach
      </Link>
      <Link to="/settings" className={linkClass("/settings")}>
        Settings
      </Link>
    </nav>
  );
};
