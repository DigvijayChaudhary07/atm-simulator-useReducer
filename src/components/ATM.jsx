import React from "react";
import Screen from "./Screen";
import Keypad from "./Keypad";

const ATM = ({state, dispatch}) => {
  return (
    <div className='w-1/4 bg-gray-500 rounded-2xl shadow-2xl border border-gray-700  flex flex-col gap-4  mx-auto mt-10 p-6'>
    <div >
        <h1 className='text-white text-center text-xl font-bold mb-4'>ATM Machine</h1>

      <Screen state={state} dispatch={dispatch} />

      <Keypad state={state} dispatch={dispatch}/>
      
    </div>
    </div>
  )
}

export default ATM
