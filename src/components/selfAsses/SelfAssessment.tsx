"use client";

import { useState, useTransition } from "react";
import { phq9Questions, gad7Questions, answerOptions } from "./questions";
import { Loader2 } from "lucide-react";
import styles from './SelfAssessment.module.css'; 
import { cn } from "@/lib/utils";

export function SelfAssessment() {
  const [currentTest, setCurrentTest] = useState<'phq9' | 'gad7'>('phq9');
  const [phq9Answers, setPhq9Answers] = useState<Record<number, number>>({});
  const [gad7Answers, setGad7Answers] = useState<Record<number, number>>({});
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const [isPending, startTransition] = useTransition();

  const questions = currentTest === 'phq9' ? phq9Questions : gad7Questions;
  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionClick = (value: number) => {
    setSelectedOption(value);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const currentAnswers = currentTest === 'phq9' ? phq9Answers : gad7Answers;
    const setAnswers = currentTest === 'phq9' ? setPhq9Answers : setGad7Answers;
    setAnswers({ ...currentAnswers, [currentQuestion.id]: selectedOption });
    
    setSelectedOption(null);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      if (currentTest === 'phq9') {
        setCurrentTest('gad7');
        setCurrentQuestionIndex(0); 
      } else {
      
      }
    }
  };

  const isLastQuestionOfAll = currentTest === 'gad7' && currentQuestionIndex === questions.length - 1;

  return (
    <div className={styles.wrapper}>
      <div className={styles.backgroundBlur}/>
      
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.logo}>Calmly</h1>
          <h3 className={styles.subTitle}>
            {currentTest === 'phq9' ? "PHQ-9 Screening" : "GAD-7 Screening"}
          </h3>
          <p className={styles.questionText}>{currentQuestion.text}</p>
          <p className={styles.progressText}>
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>

          <div className={styles.optionsContainer}>
            {answerOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleOptionClick(option.value)}
                className={cn(styles.optionButton, selectedOption === option.value && styles.selected)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={selectedOption === null || isPending}
            className={styles.nextButton}
          >
            {isPending 
              ? <Loader2 className="animate-spin" />
              : (isLastQuestionOfAll ? 'FINISH' : 'NEXT')
            }
          </button>
        </div>
      </div>
    </div>
  );
}