import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // useEffect(() => {
  //   const storedUser = localStorage.getItem("user");
  //   if (storedUser) setUser(JSON.parse(storedUser));
  // }, []);

  const getUser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:6392/api/v1/auth/get-user",
        {
          withCredentials: true,
        }
      );

      console.log("user get response", response);
      if (response) {
        setUser(response.data.data.user);
        // console.log("user", response.data.data.user);
      }
    } catch (error) {
      console.log("user error", error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("user");
    return "success";
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

// "use client";

// import { createContext, useContext, useState, useEffect } from "react";
// import { session } from "../pages/Auth/index";

// const UserContext = createContext({
//   activeUserData: null,
//   setActiveUserData: () => {},
//   isLoading: true,
//   checkSession: () => {},
// });

// export const UserProvider = ({ children }) => {
//   const [activeUserData, setActiveUserData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   // const checkSession = async () => {
//   //   try {
//   //     setIsLoading(true);
//   //     const response = await session();

//   //     if (
//   //       response &&
//   //       response?.data?.data
//   //     ) {
//   //       setActiveUserData(response.data.data);
//   //     } else {
//   //       setActiveUserData(null);
//   //     }
//   //   } catch (error) {
//   //     console.error("Session check error:", error);
//   //     setActiveUserData(null);
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };

//   useEffect(() => {
//     // checkSession();
//     const user = localStorage.getItem("user")
//     if(user){
//       setActiveUserData(JSON.parse(user))
//     }
//   }, [ ]);

//   useEffect(()=>{
//     if(activeUserData){
//       // localStorage.setItem(JSON.stringify("user",activeUserData))
//     } else {
//       localStorage.removeItem("user")
//     }
//   }, [activeUserData]
// )

//   const value = {
//     activeUserData,
//     setActiveUserData,
//     isLoading,
//     // checkSession,
//   };

//   return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
// };

// export const useUserContext = () => {
//   const context = useContext(UserContext);
//   if (!context) {
//     throw new Error("useUserContext must be used within a UserProvider");
//   }
//   return context;
// };
