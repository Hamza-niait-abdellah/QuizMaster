import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  correctAnswer,
  nextQuestion,
  finishQuiz,
} from "../features/quizSlice";

function Quiz() {
  const dispatch = useDispatch();
  const { settings, currentIndex } = useSelector((s) => s.quiz);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    fetch(
      `https://opentdb.com/api.php?amount=${settings.amount}&difficulty=${settings.difficulty}&type=${settings.type}`
    )
      .then((res) => res.json())
      .then((data) => setQuestions(data.results));
  }, []);

  if (!questions[currentIndex]) return <h2>Loading...</h2>;

  const q = questions[currentIndex];
  const answers = [
    q.correct_answer,
    ...q.incorrect_answers,
  ].sort(() => Math.random() - 0.5);

  const handleAnswer = (a) => {
    if (a === q.correct_answer) dispatch(correctAnswer());

    if (currentIndex + 1 === questions.length) {
      dispatch(finishQuiz());
    } else {
      dispatch(nextQuestion());
    }
  };

  return (
    <div className="card">
      <h3>
        Question {currentIndex + 1} / {questions.length}
      </h3>

      <h2 dangerouslySetInnerHTML={{ __html: q.question }} />

      {answers.map((a, i) => (
        <button key={i} onClick={() => handleAnswer(a)}>
          <span dangerouslySetInnerHTML={{ __html: a }} />
        </button>
      ))}
    </div>
  );
}

export default Quiz;
