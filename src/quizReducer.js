export const initialState = {
  questions: [],
  status: 'loading', // loading, error, ready, active, finished
  index: 0,
  answer: null,
  points: 0,
  secondsLeft: 0,
  lifelineUsed: false,
  hiddenOptions: [],
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, questions: action.questions, status: 'ready' }
    case 'failed':
      return { ...state, status: 'error' }
    case 'start':
      return {
        ...state,
        status: 'active',
        index: 0,
        answer: null,
        points: 0,
        secondsLeft: state.questions.length * action.secondsPerQuestion,
        questions: action.questions,
        lifelineUsed: false,
        hiddenOptions: [],
      }
    case 'fiftyFifty': {
      if (state.lifelineUsed || state.answer !== null) return state
      const question = state.questions[state.index]
      const wrongIndices = question.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== question.answer)

      // Shuffle wrong options and keep two to hide
      const shuffledWrong = [...wrongIndices]
      for (let i = shuffledWrong.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const temp = shuffledWrong[i]
        shuffledWrong[i] = shuffledWrong[j]
        shuffledWrong[j] = temp
      }

      return {
        ...state,
        lifelineUsed: true,
        hiddenOptions: shuffledWrong.slice(0, 2),
      }
    }
    case 'answer': {
      const question = state.questions[state.index]
      let points = state.points
      if (action.option === question.answer) points = points + 10
      return { ...state, answer: action.option, points, hiddenOptions: [] }
    }
    case 'next':
      if (state.index + 1 === state.questions.length) {
        return { ...state, status: 'finished', hiddenOptions: [] }
      }
      return { ...state, index: state.index + 1, answer: null, hiddenOptions: [] }
    case 'tick':
      if (state.secondsLeft <= 1) {
        return { ...state, secondsLeft: 0, status: 'finished', hiddenOptions: [] }
      }
      return { ...state, secondsLeft: state.secondsLeft - 1 }
    case 'restart':
      return { ...state, status: 'ready', lifelineUsed: false, hiddenOptions: [] }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}