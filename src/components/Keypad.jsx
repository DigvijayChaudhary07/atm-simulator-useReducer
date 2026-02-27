import React from 'react'

const Keypad = ({ state, dispatch }) => {
  const handleNumberClick = (num) => {
    if (state.screen === "login") {
      dispatch({ type: "ENTER_PIN", payload: num});
    }
  };
  return (
    <div className="grid grid-cols-3 gap-3">
      {[1,2,3,4,5,6,7,8,9].map((num) => (
         <button
          key={num}
          onClick={() => handleNumberClick(num.toString())}
          className="bg-gray-700 text-white py-3 rounded hover:bg-gray-600"
        >
          {num}
        </button>
        
      ))}
       <button
        onClick={() => dispatch({ type: "CLEAR_PIN" })}
        className="bg-red-600 text-white py-3 rounded"
      >
        Clear
      </button>

      <button
        onClick={() => handleNumberClick("0")}
        className="bg-gray-700 text-white py-3 rounded hover:bg-gray-600"
      >
        0
      </button>

      <button
        onClick={() => dispatch({ type: "LOGIN" })}
        className="bg-blue-600 text-white py-3 rounded"
      >
        Enter
      </button>



      
    </div>
  )
}

export default Keypad
