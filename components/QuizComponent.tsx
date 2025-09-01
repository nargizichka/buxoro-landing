
'use client';

import { useState, useEffect } from 'react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const quizData: Question[] = [
  {
    id: 1,
    question: "Bahouddin Naqshband qachon vafot etgan?",
    options: ["1318-yil", "1389-yil", "1405-yil", "1356-yil"],
    correct: 1,
    explanation: "Bahouddin Naqshband 1389-yilda vafot etgan va Naqshbandiya tariqatining asoschisi hisoblanadi.",
    difficulty: 'easy'
  },
  {
    id: 2,
    question: "Ismoil Samani maqbarasi qaysi asrlarda qurilgan?",
    options: ["VIII-IX asr", "IX-X asr", "X-XI asr", "XI-XII asr"],
    correct: 1,
    explanation: "Ismoil Samani maqbarasi IX-X asrlarda qurilgan bo'lib, Markaziy Osiyodagi eng qadimiy me'moriy yodgorliklardan biridir.",
    difficulty: 'medium'
  },
  {
    id: 3,
    question: "Kolon minorasining balandligi necha metr?",
    options: ["45 metr", "47 metr", "50 metr", "52 metr"],
    correct: 1,
    explanation: "Kolon minorassi 47 metr balandlikda bo'lib, o'rta asrlarda Buxoroning eng baland binosi bo'lgan.",
    difficulty: 'hard'
  },
  {
    id: 4,
    question: "Chor Bakr nekropoli qaysi asrda shakllangan?",
    options: ["XV asr", "XVI asr", "XVII asr", "XIV asr"],
    correct: 1,
    explanation: "Chor Bakr nekropoli XVI asrda shakllantirilgan va to'rt aka-ukaning qabriga bog'liq holda nom olgan.",
    difficulty: 'medium'
  },
  {
    id: 5,
    question: "Lyab-i Hauz majmuasining markazida nima joylashgan?",
    options: ["Minora", "Hauz (suv havzasi)", "Madrasa", "Maqbara"],
    correct: 1,
    explanation: "Lyab-i Hauz majmuasining markazida katta hauz (suv havzasi) joylashgan bo'lib, atrofi madrasalar bilan o'ralgan.",
    difficulty: 'easy'
  },
  {
    id: 6,
    question: "Buxoroda nechta UNESCO Jahon merosi obyekti bor?",
    options: ["1 ta", "2 ta", "3 ta", "5 ta"],
    correct: 0,
    explanation: "Buxoro tarixiy markazi butunlay UNESCO Jahon merosi ro'yxatiga kiritilgan va bitta katta obyekt hisoblanadi.",
    difficulty: 'hard'
  }
];

const QuizComponent = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizStarted, setQuizStarted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);

  // Timer effect
  useEffect(() => {
    if (quizStarted && !quizCompleted && !showExplanation && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showExplanation) {
      handleTimeUp();
    }
  }, [timeLeft, quizStarted, quizCompleted, showExplanation]);

  const handleTimeUp = () => {
    setSelectedAnswer(-1); // -1 indicates timeout
    setShowExplanation(true);
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = -1;
    setUserAnswers(newAnswers);
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setUserAnswers(new Array(quizData.length).fill(null));
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer === null && timeLeft > 0) {
      setSelectedAnswer(answerIndex);
      setShowExplanation(true);
      
      const newAnswers = [...userAnswers];
      newAnswers[currentQuestion] = answerIndex;
      setUserAnswers(newAnswers);
      
      if (answerIndex === quizData[currentQuestion].correct) {
        setScore(score + 1);
      }
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(30);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowExplanation(false);
    setQuizCompleted(false);
    setTimeLeft(30);
    setQuizStarted(false);
    setUserAnswers([]);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'hard': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Oson';
      case 'medium': return 'O\'rta';
      case 'hard': return 'Qiyin';
      default: return 'Noma\'lum';
    }
  };

  if (!quizStarted) {
    return (
      <div className="bg-white rounded-2xl lg:rounded-3xl shadow-lg p-6 sm:p-8 text-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6">
          <i className="ri-question-line text-emerald-600 text-2xl sm:text-3xl"></i>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-emerald-900 mb-3 lg:mb-4">
          Bilim Sinovi
        </h2>
        <p className="text-gray-600 mb-6 lg:mb-8 text-sm sm:text-base leading-relaxed">
          Buxoro ziyoratgohlari haqidagi bilimlaringizni sinab ko'ring. 
          {quizData.length} ta savol, har biri uchun 30 soniya vaqt.
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:gap-4 mb-6 lg:mb-8">
          <div className="bg-gray-50 rounded-xl p-3 lg:p-4">
            <div className="text-xl lg:text-2xl font-bold text-emerald-600">{quizData.length}</div>
            <div className="text-xs lg:text-sm text-gray-600">Savollar</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 lg:p-4">
            <div className="text-xl lg:text-2xl font-bold text-blue-600">30s</div>
            <div className="text-xs lg:text-sm text-gray-600">Har savol</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 lg:p-4 col-span-2 sm:col-span-1">
            <div className="text-xl lg:text-2xl font-bold text-purple-600">3</div>
            <div className="text-xs lg:text-sm text-gray-600">Darajalar</div>
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
        >
          <i className="ri-play-circle-line mr-2"></i>
          Quizni Boshlash
        </button>
      </div>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((score / quizData.length) * 100);
    const getScoreMessage = () => {
      if (percentage >= 90) return "Ajoyib! Siz haqiqiy mutaxassiz!";
      if (percentage >= 70) return "Yaxshi natija! Davom eting!";
      if (percentage >= 50) return "Yomon emas, lekin ko'proq o'rganish kerak!";
      return "Yana urinib ko'ring va ko'proq o'qing!";
    };

    return (
      <div className="bg-white rounded-2xl lg:rounded-3xl shadow-lg p-6 sm:p-8 text-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6">
          <i className="ri-trophy-line text-emerald-600 text-2xl sm:text-3xl"></i>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-emerald-900 mb-3 lg:mb-4">
          Quiz Yakunlandi!
        </h2>
        <div className="text-4xl sm:text-6xl font-bold text-emerald-600 mb-3 lg:mb-4">
          {score}/{quizData.length}
        </div>
        <div className="text-xl sm:text-2xl font-semibold text-gray-600 mb-4 lg:mb-6">
          {percentage}%
        </div>
        <p className="text-lg sm:text-xl text-gray-600 mb-6 lg:mb-8">
          {getScoreMessage()}
        </p>

        {/* Results Summary */}
        <div className="bg-gray-50 rounded-xl p-4 lg:p-6 mb-6 lg:mb-8">
          <h3 className="font-semibold text-gray-800 mb-4 text-sm sm:text-base">Natijalar bo'yicha:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">{userAnswers.filter((ans, idx) => ans === quizData[idx].correct).length}</div>
              <div className="text-xs text-gray-600">To'g'ri</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{userAnswers.filter((ans, idx) => ans !== null && ans !== -1 && ans !== quizData[idx].correct).length}</div>
              <div className="text-xs text-gray-600">Noto'g'ri</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-600">{userAnswers.filter(ans => ans === null || ans === -1).length}</div>
              <div className="text-xs text-gray-600">Javobsiz</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <button
            onClick={resetQuiz}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 sm:px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer text-sm sm:text-base whitespace-nowrap"
          >
            <i className="ri-restart-line mr-2"></i>
            Yana Urinish
          </button>
          <button
            onClick={() => window.location.href = '/ziyoratgohlar'}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer text-sm sm:text-base whitespace-nowrap"
          >
            <i className="ri-book-open-line mr-2"></i>
            Ko'proq O'rganish
          </button>
        </div>
      </div>
    );
  }

  const question = quizData[currentQuestion];

  return (
    <div className="bg-white rounded-2xl lg:rounded-3xl shadow-lg p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div className="flex items-center space-x-3 mb-3 sm:mb-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-full flex items-center justify-center">
            <i className="ri-question-line text-emerald-600 text-lg sm:text-xl"></i>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-900">Bilim Sinovi</h2>
            <p className="text-gray-500 text-sm">Savol {currentQuestion + 1}/{quizData.length}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-xs text-gray-500">Ball</p>
            <p className="text-xl sm:text-2xl font-bold text-emerald-600">{score}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Vaqt</p>
            <p className={`text-xl sm:text-2xl font-bold ${timeLeft <= 10 ? 'text-red-600' : 'text-blue-600'}`}>
              {timeLeft}s
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-6 lg:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
          <div className="flex items-center space-x-2 mb-2 sm:mb-0">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)} bg-gray-100`}>
              {getDifficultyText(question.difficulty)}
            </span>
          </div>
          {/* Timer Bar */}
          <div className="w-full sm:w-32 bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${timeLeft <= 10 ? 'bg-red-500' : 'bg-blue-500'}`}
              style={{ width: `${(timeLeft / 30) * 100}%` }}
            ></div>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-6">
          {question.question}
        </h3>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={selectedAnswer !== null}
              className={`w-full text-left p-3 sm:p-4 rounded-xl border-2 transition-all text-sm sm:text-base ${
                selectedAnswer === null
                  ? 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50 cursor-pointer'
                  : selectedAnswer === index
                  ? index === question.correct
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-red-500 bg-red-50 text-red-800'
                  : index === question.correct
                  ? 'border-green-500 bg-green-50 text-green-800'
                  : 'border-gray-200 bg-gray-50 text-gray-500'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                  selectedAnswer === index
                    ? index === question.correct
                      ? 'border-green-500 bg-green-500 text-white'
                      : 'border-red-500 bg-red-500 text-white'
                    : selectedAnswer !== null && index === question.correct
                    ? 'border-green-500 bg-green-500 text-white'
                    : 'border-gray-300'
                }`}>
                  {selectedAnswer === index
                    ? index === question.correct ? '✓' : '✗'
                    : selectedAnswer !== null && index === question.correct
                    ? '✓'
                    : String.fromCharCode(65 + index)}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-start space-x-3">
            <i className="ri-lightbulb-line text-blue-600 text-xl mt-0.5"></i>
            <div>
              <h4 className="font-semibold text-blue-800 mb-2">Tushuntirish:</h4>
              <p className="text-blue-700 text-sm sm:text-base">{question.explanation}</p>
              {selectedAnswer === -1 && (
                <p className="text-red-600 text-sm mt-2">⏰ Vaqt tugadi!</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Next Button */}
      {showExplanation && (
        <div className="text-center">
          <button
            onClick={nextQuestion}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 sm:px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer text-sm sm:text-base whitespace-nowrap"
          >
            {currentQuestion < quizData.length - 1 ? "Keyingi Savol" : "Yakunlash"}
            <i className="ri-arrow-right-line ml-2"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizComponent;
