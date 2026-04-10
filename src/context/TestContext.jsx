import React, { createContext, useContext, useState } from 'react';
import { mockQuestions } from '../data/mock';
import { useAuth } from './AuthContext';

const TestContext = createContext();

export const TestProvider = ({ children }) => {
  const { user, updateUser } = useAuth();
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { qId: selectedOption }
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);

  const startTest = (course) => {
    setActiveCourseId(course.id);
    setQuestions(mockQuestions[course.id]);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsFinished(false);
    setScore(0);
    setTimeRemaining(course.duration * 60); // in seconds
  };

  const selectAnswer = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const finishTest = () => {
    let currentScore = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        currentScore += 1;
      }
    });
    setScore(currentScore);
    setIsFinished(true);

    // Save to user history if logged in
    if (user) {
      const result = {
        courseId: activeCourseId,
        score: currentScore,
        total: questions.length,
        percentage: (currentScore / questions.length) * 100,
        date: new Date().toISOString()
      };
      
      const newHistory = [...(user.testHistory || []), result];
      updateUser({ testHistory: newHistory });
    }
  };

  return (
    <TestContext.Provider
      value={{
        activeCourseId,
        questions,
        currentQuestionIndex,
        answers,
        isFinished,
        score,
        timeRemaining,
        setTimeRemaining,
        startTest,
        selectAnswer,
        nextQuestion,
        prevQuestion,
        finishTest,
      }}
    >
      {children}
    </TestContext.Provider>
  );
};

export const useTest = () => useContext(TestContext);
