function Question({ question }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[#8B1C2C]">
        {question.topic}
      </p>
      <h2 className="mb-5 text-xl font-semibold">{question.question}</h2>
      <div className="flex flex-col gap-3">
        {question.options.map((option) => (
          <button
            key={option}
            type="button"
            className="rounded-lg border-2 border-stone-300 bg-white px-4 py-3 text-left"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Question
