import { createSlice } from "@reduxjs/toolkit";

const quizSlice = createSlice({
  name: "quiz",
  initialState: {
    status: "home",
    score: 0,
    currentIndex: 0,
    settings: {
      amount: 5,
      difficulty: "easy",
      category: "",
      type: "multiple",
    },
  },
  reducers: {
    startQuiz: (state, action) => {
      state.settings = action.payload;
      state.status = "quiz";
      state.score = 0;
      state.currentIndex = 0;
    },
    correctAnswer: (state) => {
      state.score += 1;
    },
    nextQuestion: (state) => {
      state.currentIndex += 1;
    },
    finishQuiz: (state) => {
      state.status = "result";
    },
    restartQuiz: (state) => {
      state.status = "home";
    },
  },
});

export const {
  startQuiz,
  correctAnswer,
  nextQuestion,
  finishQuiz,
  restartQuiz,
} = quizSlice.actions;

export default quizSlice.reducer;
