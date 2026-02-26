import React, { Suspense } from "react";
import { HashLoader } from "react-spinners";

const Layout = ({ children }) => {
  return (
    <div className="px-5">
      <Suspense
        fallback={
          <div className="flex items-center justify-center mt-10">
            <HashLoader color="gray" />
          </div>
        }
      >
        {children}
      </Suspense>
    </div>
  );
};

export default Layout;
