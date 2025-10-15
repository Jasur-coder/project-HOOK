import { useReducer } from "react"
import { reducer } from "../store/slice"
import { DECREMENT, INCREMENT } from "../store/type"



const Counter = () => {

    const [state, dispatch] = useReducer(reducer, 0)

  return (
    <div className="counter-conent">
        <button onClick={() => dispatch({type: INCREMENT})}>+</button>
        <span>{state}</span>
        <button onClick={() => dispatch({type: DECREMENT})}>-</button>
    </div>
  )
}

export default Counter