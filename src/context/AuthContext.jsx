import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user on refresh
  useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, []);

  //  REGISTER FUNCTION
 const register = async (name, email, password) => {
  //  Check if email already exists
  const checkRes = await fetch(
    `http://localhost:3001/users?email=${email}`
  );
  const existingUser = await checkRes.json();

  if (existingUser.length > 0) {
    throw new Error("Email already registered");
  }

  //   Create new user if email not found
  const newUser = {
    name,
    email,
    password,
    role: "user",
  };

  const res = await fetch("http://localhost:3001/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser),
  });

  if (!res.ok) {
    throw new Error("Registration failed");
  }

  return await res.json();
};


  //  LOGIN FUNCTION
  const login = async (email, password) => {
  const res = await fetch(
    `http://localhost:3001/users?email=${email}&password=${password}`
  );

  const data = await res.json();

  if (data.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = data[0];

  //  IMPORTANT: CHECK BLOCK STATUS
  if (user.status && user.status.toLowerCase() === "blocked") {
    throw new Error("Your account is blocked. Contact admin.");
  }

  localStorage.setItem("user", JSON.stringify(user));

    setUser(user);

};


  // LOGOUT FUNCTION
  const logout = () => {
  setUser(null);
  localStorage.removeItem("user");
};

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
