import React from "react";
import { ProfileProp } from "./Profile";
import Login from "./Login";

type PrivateProp = {
  isLogged: boolean;
  component: React.ComponentType<ProfileProp>;
};

const Private = ({ isLogged, component: Component }: PrivateProp) => {
  if (isLogged) {
    return <Component name="Hello Amir" />;
  } else {
    return <Login />;
  }
};

export default Private;
