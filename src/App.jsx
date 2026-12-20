import AdminRoutes from "./Router/AdminRoutes";
import "./App.css";
import { useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";

function App() {
  const isDarkmode = useSelector((state) => state.darkmode.darkmode);

  return (
    <div className={isDarkmode ? "dark dark:bg-body-dark text-white" : ""}>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: { background: "#12142b", color: "#e8eaf6", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "14px" },
        }}
      />
      <AdminRoutes />
    </div>
  );
}

export default App;
