import { AuthProvider } from "./context/AuthContext";
import { MemberProvider } from "./context/MemberContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-blue-200 text-gray-900 ">
      <AuthProvider>
        <MemberProvider>
          <AppRoutes />
          {/* <h1>hello world</h1> */}
          {/* <App /> */}
        </MemberProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
