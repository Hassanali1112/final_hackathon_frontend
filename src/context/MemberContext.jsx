import React, { createContext, useContext, useState, useEffect } from "react";

const MemberContext = createContext();

export const MemberProvider = ({ children }) => {
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem("members");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save members to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("members", JSON.stringify(members));
  }, [members]);

  return (
    <MemberContext.Provider value={{ members, setMembers }}>
      {children}
    </MemberContext.Provider>
  );
};

export const useMembers = () => useContext(MemberContext);
