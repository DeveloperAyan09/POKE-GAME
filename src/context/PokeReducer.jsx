const PokeReducer = (state, action) => {
  switch (action.type) {
    case "INCREASE_SCORE":
      return { ...state, score: state.score + 10 }
    case "DECREASE_LIFE":
      return { ...state, Life: state.Life - 1 }
    case "SET_POKEMON":
      return { ...state, Pokemon: action.payload }
    default:
      return state
  }
}

export default PokeReducer
