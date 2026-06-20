"use client";

import { CalendarDays, RotateCcw } from "lucide-react";
import { useCallback, useMemo } from "react";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { ResultCard } from "@/components/ResultCard";
import { useToast } from "@/components/ToastProvider";
import { formatNumber } from "@/lib/calculators";
import { useCalculatorShortcuts, usePersistentState, useProcessingSignal } from "@/lib/hooks";
import { CalculatorShell } from "./CalculatorShell";

function todayAtStart() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

export function StudyPlanner() {
  const [examDate, setExamDate] = usePersistentState("student-toolkit:planner:exam-date", "");
  const [subjects, setSubjects] = usePersistentState("student-toolkit:planner:subjects", "");
  const [hoursPerDay, setHoursPerDay] = usePersistentState("student-toolkit:planner:hours", "");
  const { notify } = useToast();

  const plan = useMemo(() => {
    const date = examDate ? new Date(`${examDate}T00:00:00`) : null;
    const subjectCount = Number(subjects);
    const dailyHours = Number(hoursPerDay);
    const diffMs = date ? date.getTime() - todayAtStart().getTime() : 0;
    const daysLeft = date ? Math.max(Math.ceil(diffMs / 86400000), 0) : 0;
    const totalHours = daysLeft * dailyHours;
    const hoursPerSubject = subjectCount > 0 ? totalHours / subjectCount : 0;
    const revisionDays = daysLeft >= 7 ? 2 : daysLeft >= 4 ? 1 : 0;
    const studyDays = Math.max(daysLeft - revisionDays, 0);

    return { daysLeft, totalHours, hoursPerSubject, revisionDays, studyDays };
  }, [examDate, subjects, hoursPerDay]);

  const subjectCount = Number(subjects);
  const dailyHours = Number(hoursPerDay);
  const date = examDate ? new Date(`${examDate}T00:00:00`) : null;
  const dateInvalid = date !== null && date.getTime() < todayAtStart().getTime();
  const subjectsInvalid = subjects !== "" && (Number.isNaN(subjectCount) || subjectCount <= 0);
  const hoursInvalid = hoursPerDay !== "" && (Number.isNaN(dailyHours) || dailyHours <= 0 || dailyHours > 18);
  const valid = examDate !== "" && subjects !== "" && hoursPerDay !== "" && !dateInvalid && !subjectsInvalid && !hoursInvalid;

  const scheduleText = valid
    ? `${plan.studyDays} focused study day${plan.studyDays === 1 ? "" : "s"}, ${plan.revisionDays} revision day${plan.revisionDays === 1 ? "" : "s"}, ${formatNumber(plan.hoursPerSubject, 1)} hours per subject.`
    : "Add your exam date, subject count, and daily availability to generate a realistic plan.";
  const exportText = valid
    ? `Study days left: ${plan.daysLeft}
Total available study hours: ${formatNumber(plan.totalHours, 1)}
Suggested hours per subject: ${formatNumber(plan.hoursPerSubject, 1)}
Plan: ${scheduleText}`
    : undefined;
  const isLoading = useProcessingSignal([examDate, subjects, hoursPerDay], examDate !== "" || subjects !== "" || hoursPerDay !== "");

  const resetData = useCallback(() => {
    setExamDate("");
    setSubjects("");
    setHoursPerDay("");
    notify("Data reset.", "success");
  }, [notify, setExamDate, setHoursPerDay, setSubjects]);

  useCalculatorShortcuts("planner", resetData);

  return (
    <CalculatorShell
      id="planner"
      title="Study Time Planner"
      description="Turn the time left before an exam into a practical subject-wise study plan with revision space."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-4 rounded-2xl border border-white/10 bg-ink/35 p-4">
          <InputField
            label="Exam date"
            type="date"
            value={examDate}
            onChange={(event) => setExamDate(event.target.value)}
            error={dateInvalid ? "Choose today or a future date." : undefined}
          />
          <InputField
            label="Number of subjects"
            type="number"
            min="1"
            value={subjects}
            onChange={(event) => setSubjects(event.target.value)}
            placeholder="5"
            error={subjectsInvalid ? "Enter at least 1 subject." : undefined}
          />
          <InputField
            label="Study hours per day"
            type="number"
            min="0.5"
            max="18"
            step="0.5"
            value={hoursPerDay}
            onChange={(event) => setHoursPerDay(event.target.value)}
            placeholder="3"
            hint="Keep it honest. A realistic plan is easier to follow."
            error={hoursInvalid ? "Enter a realistic value between 0.5 and 18." : undefined}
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
              title="Study days left"
              value={valid ? String(plan.daysLeft) : "--"}
              helper={valid ? "Calendar days available from today." : "Enter your academic information to generate results."}
              exportValue={exportText}
              label={valid ? "Plan generated" : "No result yet"}
              insight={valid ? "Reserve the final stretch for revision and mock tests." : "Add exam date, subjects, and daily hours."}
              isReady={valid}
              isLoading={isLoading}
            />
            <ResultCard
              title="Available hours"
              value={valid ? formatNumber(plan.totalHours, 1) : "--"}
              helper="Total time before the exam date."
              tone="amber"
              exportValue={exportText}
              label={valid ? "Capacity estimate" : "No result yet"}
              insight={valid ? "This is your realistic study budget before exam day." : "Your time budget appears after valid inputs."}
              isReady={valid}
              isLoading={isLoading}
            />
            <ResultCard
              title="Hours per subject"
              value={valid ? formatNumber(plan.hoursPerSubject, 1) : "--"}
              helper="Balanced across all subjects."
              tone="green"
              exportValue={exportText}
              label={valid ? "Balanced plan" : "No result yet"}
              insight={valid ? "Adjust manually for harder subjects or weaker topics." : "Subject-wise hours appear after valid inputs."}
              isReady={valid}
              isLoading={isLoading}
            />
          </div>
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-sea">
              <CalendarDays className="h-4 w-4" />
              Suggested plan
            </div>
            <p className="text-sm leading-7 text-mist/72">{scheduleText}</p>
            {valid ? (
              <ul className="mt-4 grid gap-3 text-sm text-mist/66">
                <li className="rounded-xl bg-ink/45 p-3">First 60% of time: cover concepts and core notes.</li>
                <li className="rounded-xl bg-ink/45 p-3">Next 25%: solve previous questions and weak areas.</li>
                <li className="rounded-xl bg-ink/45 p-3">Final revision: quick recall, formulas, and mock tests.</li>
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </CalculatorShell>
  );
}
