"use client";

import { AlarmClock, RotateCcw } from "lucide-react";
import { useCallback, useMemo } from "react";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { ResultCard } from "@/components/ResultCard";
import { useToast } from "@/components/ToastProvider";
import { formatNumber } from "@/lib/calculators";
import { useCalculatorShortcuts, usePersistentState, useProcessingSignal } from "@/lib/hooks";
import { CalculatorShell } from "./CalculatorShell";

function now() {
  return new Date();
}

function dateAtEndOfDay(value: string) {
  return new Date(`${value}T23:59:59`);
}

export function ExamCountdownPlanner() {
  const [examName, setExamName] = usePersistentState("student-toolkit:countdown:name", "");
  const [examDate, setExamDate] = usePersistentState("student-toolkit:countdown:date", "");
  const { notify } = useToast();

  const result = useMemo(() => {
    const target = examDate ? dateAtEndOfDay(examDate) : null;
    const diffMs = target ? target.getTime() - now().getTime() : 0;
    const hoursRemaining = Math.max(Math.ceil(diffMs / 3600000), 0);
    const daysRemaining = Math.max(Math.ceil(diffMs / 86400000), 0);
    const urgency = daysRemaining <= 3 ? "Sprint mode" : daysRemaining <= 10 ? "Focused prep" : "Steady progress";
    const recommendedHours = daysRemaining <= 3 ? 5 : daysRemaining <= 10 ? 3.5 : 2;
    const progress = Math.min(Math.max(((30 - Math.min(daysRemaining, 30)) / 30) * 100, 8), 100);

    return { hoursRemaining, daysRemaining, urgency, recommendedHours, progress };
  }, [examDate]);

  const target = examDate ? dateAtEndOfDay(examDate) : null;
  const dateInvalid = target !== null && target.getTime() < now().getTime();
  const valid = examName.trim().length > 0 && examDate !== "" && !dateInvalid;
  const exportText = valid
    ? `Exam: ${examName.trim()}
Exam date: ${examDate}
Days remaining: ${result.daysRemaining}
Hours remaining: ${result.hoursRemaining}
Recommended daily study hours: ${formatNumber(result.recommendedHours, 1)}
Preparation mode: ${result.urgency}`
    : undefined;
  const isLoading = useProcessingSignal([examName, examDate], examName !== "" || examDate !== "");

  const resetData = useCallback(() => {
    setExamName("");
    setExamDate("");
    notify("Data reset.", "success");
  }, [notify, setExamDate, setExamName]);

  useCalculatorShortcuts("countdown", resetData);

  return (
    <CalculatorShell
      id="countdown"
      title="Exam Countdown Planner"
      description="Track the time left for an exam and turn urgency into a realistic daily study target."
    >
      <div className="grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
        <div className="grid gap-4 rounded-2xl border border-white/10 bg-ink/35 p-4">
          <InputField
            label="Exam name"
            value={examName}
            onChange={(event) => setExamName(event.target.value)}
            placeholder="Data Structures End Sem"
            error={examName !== "" && examName.trim().length === 0 ? "Enter a valid exam name." : undefined}
          />
          <InputField
            label="Exam date"
            type="date"
            value={examDate}
            onChange={(event) => setExamDate(event.target.value)}
            error={dateInvalid ? "Choose a future exam date." : undefined}
          />
          <Button
            type="button"
            variant="ghost"
            onClick={resetData}
            icon={<RotateCcw className="h-4 w-4" />}
          >
            Reset
          </Button>
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <ResultCard
              title="Days remaining"
              value={valid ? String(result.daysRemaining) : "--"}
              helper={valid ? `Countdown for ${examName.trim()}.` : "Enter your academic information to generate results."}
              copyValue={valid ? `${examName.trim()}: ${result.daysRemaining} days remaining` : undefined}
              exportValue={exportText}
              label={valid ? result.urgency : "No result yet"}
              insight={valid ? "Use this countdown to protect consistent study blocks." : "Add an exam name and date to start the countdown."}
              isReady={valid}
              isLoading={isLoading}
            />
            <ResultCard
              title="Hours remaining"
              value={valid ? String(result.hoursRemaining) : "--"}
              helper="Rounded up from the current time."
              tone="amber"
              exportValue={exportText}
              label={valid ? "Live urgency" : "No result yet"}
              insight={valid ? "A smaller number here means your daily study rhythm matters more." : "Your hour countdown appears after a valid date."}
              isReady={valid}
              isLoading={isLoading}
            />
            <ResultCard
              title="Daily study target"
              value={valid ? `${formatNumber(result.recommendedHours, 1)} hrs` : "--"}
              helper="Recommended baseline per day."
              tone="green"
              exportValue={exportText}
              label={valid ? "Recommended" : "No result yet"}
              insight={valid ? "Increase this for difficult subjects or low confidence topics." : "Recommended hours appear after valid inputs."}
              isReady={valid}
              isLoading={isLoading}
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-sea">
              <AlarmClock className="h-4 w-4" />
              Motivational progress
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-ink/70">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sea via-moss to-ember transition-all duration-500"
                style={{ width: valid ? `${result.progress}%` : "8%" }}
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-mist/68">
              {valid
                ? `${result.urgency}: keep your daily plan visible, finish one meaningful study block today, and review before you sleep.`
                : "Enter an exam name and date to see your countdown momentum."}
            </p>
          </div>
        </div>
      </div>
    </CalculatorShell>
  );
}
