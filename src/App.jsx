import React, { useReducer } from "react";
import { atmReducer, initialState } from "./reducer/atmReducer";
import ATM from "./components/ATM";

const App = () => {

  const [state, dispatch] = useReducer(atmReducer, initialState);
  
  
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <ATM state={state} dispatch={dispatch} />
    </div>
  )
}

export default App
