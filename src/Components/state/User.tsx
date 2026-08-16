import { useState } from "react";

type AuthUser = {
  name: string;
  email: string;
};

const User = () => {
  const [user, setUser] = useState<AuthUser | null>({} as AuthUser);

  const handleLiggedIn = () => {
    setUser({
      name: "Amir",
      email: "amir@gmail.com",
    });
  };

  const handleLoggedOut = () => {
    setUser(null);
  };

  return (
    <div>
      <button onClick={handleLiggedIn}>Logged In</button>
      <button onClick={handleLoggedOut}>Logged Out</button>
      <div>User Name is {user?.name}</div>
      <div>User Email is {user?.email}</div>
    </div>
  );
};

export default User;
