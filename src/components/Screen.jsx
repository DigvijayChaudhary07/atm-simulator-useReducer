import React from "react";
import AccountInfo from "./AccountInfo";

const Screen = ({ state, dispatch }) => {
  return (
    <div className="bg-black text-green-400 p-4 rounded-lg mb-4 min-h-50">

      {/* Error Message */}
      {state.error && (
        <p className="text-red-500 text-sm mb-2 text-center">
          {state.error}
        </p>
      )}

      {/* LOGIN SCREEN */}
      {state.screen === "login" && (
        <div className="text-center">
          <p className="mb-2">Enter PIN</p>
          <p className="text-2xl tracking-widest">
            {"*".repeat(state.enteredPin.length)}
          </p>
        </div>
      )}

      {/* MENU SCREEN */}
      {state.screen === "menu" && (
        <div className="text-center space-y-3">
          <p className="text-lg">Welcome</p>

          <AccountInfo state={state} />

          <div className="flex flex-col gap-2 mt-3">
            <button
              onClick={() =>
                dispatch({ type: "CHANGE_SCREEN", payload: "deposit" })
              }
              className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
            >
              Deposit
            </button>

            <button
              onClick={() =>
                dispatch({ type: "CHANGE_SCREEN", payload: "withdraw" })
              }
              className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded"
            >
              Withdraw
            </button>

            <button
              onClick={() =>
                dispatch({ type: "CHANGE_SCREEN", payload: "history" })
              }
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"
            >
              History
            </button>

            <button
              onClick={() =>
                dispatch({ type: "CHANGE_SCREEN", payload: "login" })
              }
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {/* DEPOSIT SCREEN */}
      {state.screen === "deposit" && (
        <div className="text-center">
          <p className="mb-2">Enter Deposit Amount</p>
          <input
            type="number"
            value={state.inputAmount}
            onChange={(e) =>
              dispatch({ type: "SET_AMOUNT", payload: e.target.value })
            }
            className="w-full p-2 rounded text-black"
          />
          <button
            onClick={() => dispatch({ type: "DEPOSIT" })}
            className="bg-green-600 hover:bg-green-700 mt-3 px-4 py-1 rounded"
          >
            Confirm
          </button>
        </div>
      )}

      {/* WITHDRAW SCREEN */}
      {state.screen === "withdraw" && (
        <div className="text-center">
          <p className="mb-2">Enter Withdraw Amount</p>
          <input
            type="number"
            value={state.inputAmount}
            onChange={(e) =>
              dispatch({ type: "SET_AMOUNT", payload: e.target.value })
            }
            className="w-full p-2 rounded text-black"
          />
          <button
            onClick={() => dispatch({ type: "WITHDRAW" })}
            className="bg-yellow-600 hover:bg-yellow-700 mt-3 px-4 py-1 rounded"
          >
            Confirm
          </button>
        </div>
      )}

      {/* HISTORY SCREEN */}
      {state.screen === "history" && (
        <div>
          <p className="mb-3 text-center text-lg">
            Transaction History
          </p>

          {state.transactions.length === 0 ? (
            <p className="text-center text-gray-400">
              No Transactions
            </p>
          ) : (
            <div className="space-y-1 max-h-28 overflow-y-auto text-sm">
              {state.transactions.map((t, index) => (
                <div
                  key={index}
                  className="flex justify-between border-b border-gray-700 pb-1"
                >
                  <span>{t.type}</span>
                  <span>₹{t.amount}</span>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() =>
              dispatch({ type: "CHANGE_SCREEN", payload: "menu" })
            }
            className="bg-gray-700 hover:bg-gray-600 mt-3 w-full py-1 rounded"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
};

export default Screen;