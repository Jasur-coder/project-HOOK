export function reducer(state, action) {
	// state - funksiyaga kiruvchi malumot
	// action - funksiyaning turi

	// if (action.type == 'incrament') {
	//     return state + 1
	// }

	// if (action.type == 'decrement') {
	//     return state - 1
	// }

	// if (action.type == 'reset') {
	//     return state = 0
	// }

	switch (action.type) {
		case 'increment':
			return state + 1
		case 'decrement':
			return state - 1
		case 'reset':
			return (state = 0)
		default:
			return state
	}
}
