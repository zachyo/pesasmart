"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import quizzes from "@/data/quizzes.json";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, ArrowLeft, Award } from "lucide-react";
import Link from "next/link";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import PesaSmartFaucetABI from "@/abi/PesaSmartFaucet.json";
import { useStreak } from "@/hooks/useStreak";
import { useProgress } from "@/hooks/useProgress";

export const dynamic = "force-dynamic";

export default function LessonPage() {
  const params = useParams();
  const id = Number(params.id);
  const quiz = quizzes.find((q) => q.id === id);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  // Gamification hooks
  const { updateStreak } = useStreak();
  const { markLessonComplete, isCompletedToday } = useProgress();

  // Wagmi hooks
  const { address } = useAccount();
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  useEffect(() => {
    if (isConfirmed || completed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [isConfirmed, completed]);

  if (!quiz) return <div>Lesson not found</div>;

  // Check if already completed today
  const alreadyCompletedToday = isCompletedToday(id);
  if (alreadyCompletedToday && !completed) {
    return (
      <main className="min-h-screen bg-slate-50 flex justify-center">
        <div className="w-full max-w-[450px] bg-white min-h-screen flex flex-col p-4">
          <header className="mb-6 flex items-center">
            <Link href="/" className="mr-4">
              <ArrowLeft className="w-6 h-6 text-slate-600" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">{quiz.title}</h1>
          </header>
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Already Completed!
            </h2>
            <p className="text-slate-600 mb-8">
              You've already completed this lesson today. Come back tomorrow to
              earn more!
            </p>
            <Link href="/">
              <Button className="w-full">Back to Home</Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleAnswer = (index: number) => {
    setSelectedOption(index);
    const correct = index === currentQuestion.answer;
    setIsCorrect(correct);

    if (correct) {
      setCorrectAnswers((prev) => prev + 1);
      setTimeout(() => {
        if (currentQuestionIndex < quiz.questions.length - 1) {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          setSelectedOption(null);
          setIsCorrect(null);
        } else {
          setCompleted(true);
          // Update streak and progress
          updateStreak();
          markLessonComplete(id, quiz.reward);
          handleClaim();
        }
      }, 1000);
    }
  };

  const handleClaim = async () => {
    if (!process.env.NEXT_PUBLIC_FAUCET_ADDRESS) {
      console.log("Faucet address not set, skipping contract call");
      return;
    }

    try {
      writeContract({
        address: process.env.NEXT_PUBLIC_FAUCET_ADDRESS as `0x${string}`,
        abi: PesaSmartFaucetABI.abi,
        functionName: "completeLesson",
        args: [BigInt(id)],
        feeCurrency: "0x6B172e333e2978484261D7eCC3DE491E79764BbC", // cUSD on Sepolia
      } as any);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex justify-center">
      <div className="w-full max-w-[450px] bg-white min-h-screen flex flex-col p-4">
        <header className="mb-6 flex items-center">
          <Link href="/" className="mr-4">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </Link>
          <h1 className="text-xl font-bold text-slate-900">{quiz.title}</h1>
        </header>

        {!completed ? (
          <div className="flex-1">
            {/* Progress Indicator */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-600">
                  Question {currentQuestionIndex + 1} of {quiz.questions.length}
                </span>
                <span className="text-sm font-medium text-emerald-600">
                  {correctAnswers} correct
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      ((currentQuestionIndex + 1) / quiz.questions.length) * 100
                    }%`,
                  }}
                />
              </div>
            </div>

            <div className="mb-8">
              <p className="text-slate-600 mb-4">
                {quiz.description ||
                  `Here is a simple explanation about ${quiz.title}.`}
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h3 className="font-bold text-lg mb-4 text-slate-900">
                Question {currentQuestionIndex + 1}/{quiz.questions.length}
              </h3>
              <p className="mb-6 text-slate-700">{currentQuestion.q}</p>

              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full p-4 rounded-lg text-left font-medium transition-all ${
                      selectedOption === idx
                        ? isCorrect
                          ? "bg-emerald-100 text-emerald-700 border-emerald-200 border"
                          : "bg-red-100 text-red-700 border-red-200 border"
                        : "bg-white border border-slate-200 hover:border-emerald-500 text-slate-700"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      {option}
                      {selectedOption === idx &&
                        (isCorrect ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <XCircle className="w-5 h-5" />
                        ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Lesson Completed!
            </h2>
            <p className="text-slate-600 mb-8">
              You've earned {quiz.reward} cUSD.
            </p>

            {isPending && (
              <p className="text-yellow-600 mb-4">Claiming reward...</p>
            )}
            {isConfirming && (
              <p className="text-blue-600 mb-4">Confirming transaction...</p>
            )}
            {isConfirmed && (
              <p className="text-emerald-600 mb-4 font-bold">Reward Claimed!</p>
            )}

            <Link href="/">
              <Button className="w-full">Back to Home</Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
