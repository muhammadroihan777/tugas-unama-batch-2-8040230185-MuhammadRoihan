export const initialContactsState = {
  contacts: [],
  status: "loading", // 'loading' | 'success' | 'error'
  error: null,
};

export function contactsReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        status: "loading",
        error: null,
      };
    case "FETCH_SUCCESS":
      return {
        contacts: action.payload,
        status: "success",
        error: null,
      };
    case "FETCH_ERROR":
      return {
        ...state,
        status: "error",
        error: action.payload,
      };
    case "ADD_CONTACT":
      return {
        ...state,
        status: "success",
        contacts: [...state.contacts, action.payload],
      };
    case "UPDATE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id
            ? {
                ...contact,
                name: action.payload.name,
                email: action.payload.email,
                category: action.payload.category,
              }
            : contact
        ),
      };
    case "DELETE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter((contact) => contact.id !== action.payload),
      };
    default:
      return state;
  }
}
