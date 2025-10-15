import { useReducer } from 'react'
import { DECREMENT, INCREMENT, RESET } from '../store/type'
import { reducer } from '../store/slice'

const Count = () => {
    const [state, dispatch] = useReducer(reducer, 0)
  return (
		<div>
			<button onClick={() => dispatch({ type: INCREMENT })}>+</button>
			<span>{state}</span>
			<button onClick={() => dispatch({ type: DECREMENT })}>-</button>
			<button onClick={() => dispatch({ type: RESET })}>reset</button>
		</div>
	)
}

export default Count