import { AuthProvider } from "./context/AuthContext";
import { MemberProvider } from "./context/MemberContext";
import AppRoutes from "./routes/AppRoutes";
// import { UserProvider } from "./context/index";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-blue-200 text-gray-900 ">
      <AuthProvider>
        {/* <MemberProvider> */}
          <App />
        {/* </MemberProvider> */}
      </AuthProvider>
    </div>
  );
}

export default App;
