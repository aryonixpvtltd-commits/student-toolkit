"use client";

import { RotateCcw } from "lucide-react";
import { useCallback, useMemo } from "react";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { ResultCard } from "@/components/ResultCard";
import { useToast } from "@/components/ToastProvider";
import { formatNumber, getGradeLabel } from "@/lib/calculators";
import { useCalculatorShortcuts, usePersistentState, useProcessingSignal } from "@/lib/hooks";
import { CalculatorShell } from "./CalculatorShell";

export function PercentageCalculator() {
  const [obtained, setObtained] = usePersistentState("student-toolkit:percentage:obtained", "");
  const [total, setTotal] = usePersistentState("student-toolkit:percentage:total", "");
  const { notify } = useToast();

  const result = useMemo(() => {
    const marks = Number(obtained);
    const max = Number(total);
    const percentage = max > 0 ? (marks / max) * 100 : 0;
    return { percentage, grade: percentage > 0 ? getGradeLabel(percentage) : "--" };
  }, [obtained, total]);

  const marks = Number(obtained);
  const max = Number(total);
  const invalidObtained = obtained !== "" && (Number.isNaN(marks) || marks < 0 || marks > max);
  const invalidTotal = total !== "" && (Number.isNaN(max) || max <= 0);
  const valid = obtained !== "" && total !== "" && !invalidObtained && !invalidTotal;
  const exportText = valid
    ? `Marks obtained: ${marks}
Total marks: ${max}
Percentage: ${formatNumber(result.percentage)}%
Grade label: ${result.grade}`
    : undefined;
  const isLoading = useProcessingSignal([obtained, total], obtained !== "" || total !== "");

  const resetData = useCallback(() => {
    setObtained("");
    setTotal("");
    notify("Data reset.", "success");
  }, [notify, setObtained, setTotal]);

  useCalculatorShortcuts("percentage", resetData);

  return (
    <CalculatorShell
      id="percentage"
      title="Percentage Calculator"
      description="Convert marks into a clean percentage and grade label for assignments, exams, or internal assessments."
    >
      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-4 rounded-2xl border border-white/10 bg-ink/35 p-4">
          <InputField
            label="Marks obtained"
            type="number"
            min="0"
            value={obtained}
            onChange={(event) => setObtained(event.target.value)}
            placeholder="426"
            error={invalidObtained ? "Obtained marks must be between 0 and total marks." : undefined}
          />
          <InputField
            label="Total marks"
            type="number"
            min="1"
            value={total}
            onChange={(event) => setTotal(event.target.value)}
            placeholder="500"
            error={invalidTotal ? "Total marks must be above 0." : undefined}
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
        <div className="grid gap-4 sm:grid-cols-2">
          <ResultCard
            title="Percentage"
            value={valid ? `${formatNumber(result.percentage)}%` : "--"}
            helper={valid ? "Calculated from obtained marks divided by total marks." : "Enter your academic information to generate results."}
            copyValue={valid ? `Percentage: ${formatNumber(result.percentage)}%` : undefined}
            exportValue={exportText}
            label={valid ? `Grade ${result.grade}` : "No result yet"}
            insight={valid ? "Useful for assignments, internals, and exam summaries." : "Enter marks obtained and total marks to unlock the result."}
            isReady={valid}
            isLoading={isLoading}
          />
          <ResultCard
            title="Grade label"
            value={valid ? result.grade : "--"}
            helper="A quick label for scan-friendly academic summaries."
            tone="amber"
            exportValue={exportText}
            label={valid ? "Performance label" : "No result yet"}
            insight={valid ? "Pair this with the percentage when sharing academic progress." : "Your grade label appears after valid marks."}
            isReady={valid}
            isLoading={isLoading}
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
