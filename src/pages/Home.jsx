import { useDispatch } from "react-redux";
import { startQuiz } from "../features/quizSlice";
import { useState } from "react";

function Home() {
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(5);
  const [difficulty, setDifficulty] = useState("easy");
  const [type, setType] = useState("multiple");

  const handleStart = () => {
    dispatch(
      startQuiz({
        amount,
        difficulty,
        type,
        category: "",
      })
    );
  };

  return (
    <div className="page-center">
      <div className="quiz-card card">
        <h1>Quiz DN</h1>

        <label>Number of Questions</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <label>Select Difficulty</label>
        <div className="btn-group">
          <button onClick={() => setDifficulty("easy")}>Easy</button>
          <button onClick={() => setDifficulty("medium")}>Medium</button>
          <button onClick={() => setDifficulty("hard")}>Hard</button>
        </div>

        <label>Question Type</label>
        <div className="btn-group">
          <button onClick={() => setType("multiple")}>Multiple</button>
          <button onClick={() => setType("boolean")}>True / False</button>
        </div>

        <button className="start" onClick={handleStart}>
          Start Quiz
        </button>
      </div>
    </div>
  );
}

export default Home;
