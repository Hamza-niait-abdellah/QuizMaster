import { useDispatch, useSelector } from "react-redux";
import { restartQuiz } from "../features/quizSlice";

function Result() {
  const dispatch = useDispatch();
  const { score, settings } = useSelector((state) => state.quiz);

  return (
    <div className="card result">
      <h1>Quiz Completed</h1>

      <div className="result-score">
        {score}/{settings.amount}
      </div>

      <p className="result-sub">
        You answered {score} questions correctly
      </p>

      <button className="start" onClick={() => dispatch(restartQuiz())}>
        Start New Quiz
      </button>
    </div>
  );
}

export default Result;
