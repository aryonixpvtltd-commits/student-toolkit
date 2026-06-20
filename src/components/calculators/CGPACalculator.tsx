"use client";

import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { useCallback, useMemo } from "react";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { ResultCard } from "@/components/ResultCard";
import { useToast } from "@/components/ToastProvider";
import { formatNumber, getPerformanceLabel } from "@/lib/calculators";
import { useCalculatorShortcuts, usePersistentState, useProcessingSignal } from "@/lib/hooks";
import { CalculatorShell } from "./CalculatorShell";

type Semester = {
  id: string;
  name: string;
  sgpa: string;
  credits: string;
};

const initialSemesters: Semester[] = [
  { id: "sem-1", name: "Semester 1", sgpa: "", credits: "" },
  { id: "sem-2", name: "Semester 2", sgpa: "", credits: "" }
];

export function CGPACalculator() {
  const [semesters, setSemesters] = usePersistentState<Semester[]>("student-toolkit:cgpa", initialSemesters);
  const { notify } = useToast();

  const result = useMemo(() => {
    const validRows = semesters
      .map((semester) => ({
        sgpa: Number(semester.sgpa),
        credits: Number(semester.credits)
      }))
      .filter((semester) => semester.sgpa > 0 && semester.credits > 0);

    const credits = validRows.reduce((sum, row) => sum + row.credits, 0);
    const weighted = validRows.reduce((sum, row) => sum + row.sgpa * row.credits, 0);
    const cgpa = credits > 0 ? weighted / credits : 0;
    const percentage = cgpa > 0 ? cgpa * 9.5 : 0;

    return {
      cgpa,
      percentage,
      credits,
      label: cgpa > 0 ? getPerformanceLabel(cgpa) : "Add semester details"
    };
  }, [semesters]);

  const hasInvalid = semesters.some((semester) => {
    const sgpa = Number(semester.sgpa);
    const credits = Number(semester.credits);
    return (
      (semester.sgpa !== "" && (Number.isNaN(sgpa) || sgpa < 0 || sgpa > 10)) ||
      (semester.credits !== "" && (Number.isNaN(credits) || credits <= 0))
    );
  });
  const hasResult = result.cgpa > 0 && !hasInvalid;
  const exportText = hasResult
    ? `CGPA: ${formatNumber(result.cgpa)}
Estimated percentage: ${formatNumber(result.percentage)}%
Performance label: ${result.label}
Credits included: ${result.credits}`
    : undefined;
  const isLoading = useProcessingSignal([semesters], semesters.some((semester) => semester.sgpa !== "" || semester.credits !== ""));

  const resetData = useCallback(() => {
    setSemesters(initialSemesters);
    notify("Data reset.", "success");
  }, [notify, setSemesters]);

  useCalculatorShortcuts("cgpa", resetData);

  function updateSemester(id: string, field: keyof Semester, value: string) {
    setSemesters((current) => current.map((semester) => (semester.id === id ? { ...semester, [field]: value } : semester)));
  }

  function addSemester() {
    setSemesters((current) => [
      ...current,
      { id: crypto.randomUUID(), name: `Semester ${current.length + 1}`, sgpa: "", credits: "" }
    ]);
  }

  function removeSemester(id: string) {
    setSemesters((current) => (current.length > 1 ? current.filter((semester) => semester.id !== id) : current));
  }

  return (
    <CalculatorShell
      id="cgpa"
      title="CGPA Calculator"
      description="Enter each semester with its SGPA and credits. The final CGPA uses a weighted average, so higher-credit semesters count correctly."
    >
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-4">
          {semesters.map((semester, index) => {
            const sgpa = Number(semester.sgpa);
            const credits = Number(semester.credits);
            return (
              <div key={semester.id} className="rounded-2xl border border-white/10 bg-ink/35 p-4">
                <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr_0.8fr_auto] sm:items-start">
                  <InputField
                    id={`semester-name-${semester.id}`}
                    label="Semester name"
                    value={semester.name}
                    onChange={(event) => updateSemester(semester.id, "name", event.target.value)}
                    placeholder={`Semester ${index + 1}`}
                  />
                  <InputField
                    id={`sgpa-${semester.id}`}
                    label="SGPA"
                    inputMode="decimal"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    value={semester.sgpa}
                    onChange={(event) => updateSemester(semester.id, "sgpa", event.target.value)}
                    placeholder="8.45"
                    error={semester.sgpa !== "" && (Number.isNaN(sgpa) || sgpa < 0 || sgpa > 10) ? "SGPA must be 0 to 10." : undefined}
                  />
                  <InputField
                    id={`credits-${semester.id}`}
                    label="Credits"
                    inputMode="numeric"
                    type="number"
                    min="1"
                    value={semester.credits}
                    onChange={(event) => updateSemester(semester.id, "credits", event.target.value)}
                    placeholder="22"
                    error={semester.credits !== "" && (Number.isNaN(credits) || credits <= 0) ? "Credits must be above 0." : undefined}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    className="mt-0 min-h-12 px-3 sm:mt-7"
                    onClick={() => removeSemester(semester.id)}
                    disabled={semesters.length === 1}
                    aria-label="Remove semester"
                    icon={<Trash2 className="h-4 w-4" />}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            );
          })}
          <div className="flex flex-wrap gap-3">
            <Button type="button" variant="secondary" onClick={addSemester} icon={<Plus className="h-4 w-4" />}>
              Add semester
            </Button>
            <Button type="button" variant="ghost" onClick={resetData} icon={<RotateCcw className="h-4 w-4" />}>
              Reset
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          <ResultCard
            title="Weighted CGPA"
            value={hasResult ? formatNumber(result.cgpa) : "--"}
            helper={hasResult ? `${result.credits} total credits included.` : "Enter your academic information to generate results."}
            copyValue={hasResult ? `CGPA: ${formatNumber(result.cgpa)}` : undefined}
            exportValue={exportText}
            label={hasResult ? result.label : "Waiting for semester data"}
            insight={hasInvalid ? "Fix highlighted inputs before using the result." : hasResult ? "Weighted by credits for a more accurate academic average." : "Add SGPA and credits for at least one semester."}
            isReady={hasResult}
            isLoading={isLoading}
          />
          <ResultCard
            title="Estimated percentage"
            value={hasResult ? `${formatNumber(result.percentage)}%` : "--"}
            helper={`Performance label: ${result.label}`}
            tone="amber"
            exportValue={exportText}
            label={hasResult ? "CGPA x 9.5 estimate" : "No result yet"}
            insight={hasResult ? "Use this as an estimate when your institution follows the common 9.5 conversion." : "Your percentage appears after valid semester entries."}
            isReady={hasResult}
            isLoading={isLoading}
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
