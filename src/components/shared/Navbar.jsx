import React from "react";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { User2, LogOut, Sun, Moon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API__END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { setUser } from "@/redux/authSlice";

const Navbar = ({ darkMode, setDarkMode }) => {
  const { user } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.post(`${USER_API__END_POINT}/logout`, { withCredentials: true });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 shadow-md transition-colors duration-300">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4 md:px-0">
        <div>
          <h1 className="text-3xl font-bold text-red-600 dark:text-yellow-400 transition-colors duration-300">
            Job-Board<span className="text-purple-700 dark:text-orange-400"> Platform</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <ul className="flex font-medium items-center gap-5 text-gray-900 dark:text-gray-100 transition-colors duration-300">
            {user && user.role === 'recruiter' ? (
              <>
                <li><Link to="/admin/companies" className="hover:text-blue-500 dark:hover:text-blue-400">Companies</Link></li>
                <li><Link to="/admin/jobs" className="hover:text-blue-500 dark:hover:text-blue-400">Jobs</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/" className="hover:text-blue-500 dark:hover:text-blue-400">Home</Link></li>
                <li><Link to="/jobs" className="hover:text-blue-500 dark:hover:text-blue-400">Jobs</Link></li>
                <li><Link to="/browse" className="hover:text-blue-500 dark:hover:text-blue-400">Browse</Link></li>
              </>
            )}
          </ul>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-800 dark:text-gray-200" />}
          </button>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link to='/login'>
                <Button variant="outline" className="text-gray-900 dark:text-gray-100 border-gray-400 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700">Login</Button>
              </Link>
              <Link to='/signup'>
                <Button className="bg-yellow-400 dark:bg-purple-600 hover:bg-purple-500 dark:hover:bg-yellow-500 text-gray-900 dark:text-gray-100">Signup</Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition-colors duration-300">
                <div className="flex flex-col gap-3">
                  <div className="flex gap-2">
                    <Avatar><AvatarImage src={user?.profile?.profilePhoto} /></Avatar>
                    <div>
                      <h4 className="font-medium">{user?.fullname}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{user?.profile?.bio}</p>
                    </div>
                  </div>

                  {user.role === 'student' && (
                    <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400">
                      <Link to="/profile">View Profile</Link>
                    </Button>
                  )}

                  <Button onClick={logoutHandler} variant="link" className="p-0 text-red-600 dark:text-red-400">Logout</Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
