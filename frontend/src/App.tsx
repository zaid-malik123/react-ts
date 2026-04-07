import { ToastContainer } from "react-toastify";
import AppRoutes from "./routes/AppRoutes";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./redux/store";
import { useEffect } from "react";
import { login } from "./redux/authSlice";
const App = () => {
  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (storedUser) {
    const user = JSON.parse(storedUser);

    dispatch(
      login({
        username: user.username,
        email: user.email,
      })
    );
  }
}, [dispatch]);

  return (
    <div>
     <AppRoutes/>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default App;