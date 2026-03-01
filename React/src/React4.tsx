import React from "react";

type React4Props = {
  isLoggedIn: boolean;
};

const React4: React.FC<React4Props> = ({ isLoggedIn }) => {
  return (
    <div>
      {isLoggedIn ? (
        <h2>Welcome User!</h2>
      ) : (
        <h2>Please Login</h2>
      )}
    </div>
  );
};

export default React4;
