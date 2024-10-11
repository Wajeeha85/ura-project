import React, { Suspense } from "react";
import Login from "@/components/Login/Login";

const LoginPage = () => {
  return (
    <Suspense>
      <Login />
    </Suspense>
  );
};

export default LoginPage;
