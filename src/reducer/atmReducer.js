export const initialState = {
  balance: 5000,
  inputAmount: "",
  accountType: "Savings",
  isAuthenticated: false,
  pin: "1234",
  enteredPin: "",
  screen: "login",
  error: "",
  transactions: [],
};

export function atmReducer(state, action) {
  switch (action.type) {
    case "ENTER_PIN":
      return {
        ...state,
        enteredPin: state.enteredPin + action.payload,
      };

    case "CLEAR_PIN":
      return {
        ...state,
        enteredPin: "",
      };

    case "LOGIN":
      if (state.enteredPin === state.pin) {
        return {
          ...state,
          isAuthenticated: true,
          screen: "menu",
          enteredPin: "",
          error: "",
        };
      }
      return {
        ...state,
        enteredPin: "",
        error: "Wrong PIN",
      };

    case "DEPOSIT":
      return {
        ...state,
        balance: state.balance + Number(state.inputAmount),
        transactions: [
          ...state.transactions,
          { type: "Deposit", amount: state.inputAmount },
        ],
        inputAmount: "",
        screen: "menu",
        error: "",
      };
    case "WITHDRAW":
      if (state.balance >= Number(state.inputAmount)) {
        return {
          ...state,
          balance: state.balance - Number(state.inputAmount),
          transactions: [
            ...state.transactions,
            { type: "Withdraw", amount: state.inputAmount },
          ],
          inputAmount: "",
          screen: "menu",
          error: "",
        };
      }
      return {
        ...state,
        error: "Insufficient Balance",
      };

    case "SET_AMOUNT":
      return {
        ...state,
        inputAmount: action.payload,
      };

    case "CHANGE_SCREEN":
      return {
        ...state,
        screen: action.payload,
      };

    default:
      return state;
  }
}
