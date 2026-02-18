import { useSelector } from "react-redux";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import AnimatedBackground from "./components/AnimatedBackground";

function App() {
  const status = useSelector((state) => state.quiz.status);

  return (
    <AnimatedBackground>
      {status === "home" && <Home />}
      {status === "quiz" && <Quiz />}
      {status === "result" && <Result />}
    </AnimatedBackground>
  );
}

export default App;
