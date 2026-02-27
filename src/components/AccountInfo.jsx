import React from "react";

const AccountInfo = ({ state }) => {
  return (
    <div className="bg-gray-900 text-green-400 p-3 rounded-lg border border-green-600">
      
      <h2 className="text-center font-semibold mb-2">
        Account Information
      </h2>

      <div className="text-sm space-y-1">
        <p>
          <span className="text-gray-400">Account Type:</span>{" "}
          {state.accountType}
        </p>

        <p>
          <span className="text-gray-400">Available Balance:</span>{" "}
          ₹{state.balance}
        </p>

        <p>
          <span className="text-gray-400">Status:</span>{" "}
          {state.isAuthenticated ? "Active" : "Not Logged In"}
        </p>
      </div>

    </div>
  );
};

export default AccountInfo;