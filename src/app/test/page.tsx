'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useI18n } from '@/i18n/provider';
import { basicTestQuestions } from '@/data/questions';
import { Answer, Question } from '@/types';
import { ROUTES, STORAGE_KEYS, TEST_CONFIG } from '@/constants';
import { ChevronLeft, ChevronRight, AlertCircle, Heart, ArrowRight, Brain, Shield } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TestPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showError, setShowError] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const [showAIReport, setShowAIReport] = useState(false);

  const currentQuestion = basicTestQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / TEST_CONFIG.BASIC_TEST_QUESTIONS) * 100;

  useEffect(() => {
    // Load saved progress
    const savedSession = localStorage.getItem(STORAGE_KEYS.TEST_SESSION);
    if (savedSession) {
      const session = JSON.parse(savedSession);
      setAnswers(session.answers || []);
      setCurrentQuestionIndex(session.currentQuestion || 0);
    }
  }, []);

  useEffect(() => {
    // Save progress
    const session = {
      currentQuestion: currentQuestionIndex,
      answers: answers,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.TEST_SESSION, JSON.stringify(session));

    // Check if we should show AI report
    if (answers.length > 0 && answers.length % TEST_CONFIG.AI_REPORT_INTERVAL === 0) {
      setShowAIReport(true);
    }
  }, [currentQuestionIndex, answers]);

  const handleNext = () => {
    if (currentQuestion.required && !selectedAnswer) {
      setShowError(true);
      return;
    }

    if (selectedAnswer) {
      const answer: Answer = {
        id: `answer-${Date.now()}`,
        userId: 'anonymous',
        questionId: currentQuestion.id,
        value: selectedAnswer,
        timestamp: new Date(),
      };
      setAnswers([...answers, answer]);
    }

    setSelectedAnswer('');
    setShowError(false);

    if (currentQuestionIndex < basicTestQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setTestCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      const previousAnswer = answers.find(a => a.questionId === basicTestQuestions[currentQuestionIndex - 1].id);
      if (previousAnswer) {
        setSelectedAnswer(previousAnswer.value as string);
      }
    }
  };

  const generateAIReport = () => {
    // Placeholder for AI report generation
    return {
      summary: 'İlişkinizde genel olarak orta düzeyde bir memnuniyet görülüyor. İletişim ve güven konularında güçlü yönleriniz var.',
      insights: [
        'Duygusal bağınız güçlü görünüyor',
        'İletişimde bazı gelişim alanları mevcut',
        'Güven konusunda sağlam bir temel var',
      ],
      recommendation: 'Derin teste devam ederek daha detaylı analiz alabilirsiniz.',
    };
  };

  if (testCompleted) {
    const report = generateAIReport();
    return (
      <div className="min-h-screen bg-black text-white py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl text-white">Test Tamamlandı!</CardTitle>
              <CardDescription className="text-gray-400">
                100 soruyu başarıyla tamamladınız
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h3 className="font-semibold mb-3 text-white">AI Analiz Özeti</h3>
                <p className="text-gray-300 mb-4">{report.summary}</p>
                <ul className="space-y-2">
                  {report.insights.map((insight, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-400">•</span>
                      <span className="text-gray-300">{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h3 className="font-semibold mb-3 text-white">Öneriler</h3>
                <p className="text-gray-300">{report.recommendation}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">Derin Test</CardTitle>
                    <CardDescription className="text-gray-400">500 soruluk kapsamlı analiz</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full bg-rose-500 hover:bg-rose-600 text-white">
                      Derin Teste Başla - €9.90
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">Takip Programı</CardTitle>
                    <CardDescription className="text-gray-400">3 aylık ilişki takibi</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full border-gray-600 text-white hover:bg-gray-700">
                      Takip Programına Katıl - €29.90/ay
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <Link href={ROUTES.HOME}>
                  <Button variant="ghost" className="text-gray-400 hover:text-white">
                    Ana Sayfaya Dön
                  </Button>
                </Link>
                <Button className="bg-rose-500 hover:bg-rose-600 text-white">
                  PDF Rapor İndir
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (showAIReport) {
    const report = generateAIReport();
    return (
      <div className="min-h-screen bg-black text-white py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Ara Değerlendirme</CardTitle>
              <CardDescription className="text-gray-400">
                {answers.length} soru tamamlandı
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h3 className="font-semibold mb-3 text-white">Şu Ana Kadarki Gözlemler</h3>
                <p className="text-gray-300">{report.summary}</p>
              </div>

              <div className="flex justify-center gap-4">
                <Button 
                  onClick={() => setShowAIReport(false)}
                  className="px-8 bg-rose-500 hover:bg-rose-600 text-white"
                >
                  Teste Devam Et
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>{t('test.question')} {currentQuestionIndex + 1} {t('test.of')} {TEST_CONFIG.BASIC_TEST_QUESTIONS}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-gray-700" />
        </div>

        {/* Question Card */}
        <Card className="bg-gray-900 border-gray-700">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-xl text-white mb-2">
                  {currentQuestion.questionText}
                </CardTitle>
                {currentQuestion.required && (
                  <CardDescription className="flex items-center gap-1 text-red-400">
                    <AlertCircle className="h-4 w-4" />
                    {t('test.required')}
                  </CardDescription>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {currentQuestion.questionType === 'radio' && currentQuestion.options && (
              <RadioGroup
                value={selectedAnswer}
                onValueChange={(value) => {
                  setSelectedAnswer(value);
                  setShowError(false);
                }}
              >
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-800 border border-gray-700 hover:border-gray-600 transition-colors">
                      <RadioGroupItem value={option} id={`option-${index}`} className="border-gray-600" />
                      <Label 
                        htmlFor={`option-${index}`} 
                        className="flex-1 cursor-pointer text-gray-300 hover:text-white transition-colors"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            )}

            {showError && (
              <div className="mt-4 p-3 bg-red-900/50 text-red-400 rounded-lg flex items-center gap-2 border border-red-700">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">Bu soruyu cevaplamak zorunludur</span>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                {t('common.back')}
              </Button>

              <Button 
                onClick={handleNext}
                className="bg-rose-500 hover:bg-rose-600 text-white"
              >
                {currentQuestionIndex === basicTestQuestions.length - 1
                  ? 'Testi Tamamla'
                  : t('common.next')}
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Skip Test Option */}
        <div className="text-center mt-8">
          <Link href={ROUTES.HOME}>
            <Button variant="ghost" className="text-gray-500 hover:text-white">
              Testi Daha Sonra Tamamla
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
