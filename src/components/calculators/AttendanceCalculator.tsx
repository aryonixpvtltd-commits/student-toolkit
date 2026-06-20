"use client";

import { RotateCcw } from "lucide-react";
import { useCallback, useMemo } from "react";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { ResultCard } from "@/components/ResultCard";
import { useToast } from "@/components/ToastProvider";
import { formatNumber } from "@/lib/calculators";
import { useCalculatorShortcuts, usePersistentState, useProcessingSignal } from "@/lib/hooks";
import { CalculatorShell } from "./CalculatorShell";

export function AttendanceCalculator() {
  const [held, setHeld] = usePersistentState("student-toolkit:attendance:held", "");
  const [attended, setAttended] = usePersistentState("student-toolkit:attendance:attended", "");
  const [target, setTarget] = usePersistentState("student-toolkit:attendance:target", "75");
  const { notify } = useToast();

  const result = useMemo(() => {
    const totalHeld = Number(held);
    const totalAttended = Number(attended);
    const required = Number(target);
    const current = totalHeld > 0 ? (totalAttended / totalHeld) * 100 : 0;

    let needed = 0;
    if (totalHeld > 0 && required > 0 && required < 100 && current < required) {
      needed = Math.ceil(((required / 100) * totalHeld - totalAttended) / (1 - required / 100));
    }

    let canMiss = 0;
    if (totalHeld > 0 && required > 0 && required < 100 && current >= required) {
      canMiss = Math.floor((totalAttended - (required / 100) * totalHeld) / (required / 100));
    }

    return { current, needed: Math.max(needed, 0), canMiss: Math.max(canMiss, 0) };
  }, [held, attended, target]);

  const totalHeld = Number(held);
  const totalAttended = Number(attended);
  const required = Number(target);
  const invalidHeld = held !== "" && (Number.isNaN(totalHeld) || totalHeld < 0);
  const invalidAttended = attended !== "" && (Number.isNaN(totalAttended) || totalAttended < 0 || totalAttended > totalHeld);
  const invalidTarget = target !== "" && (Number.isNaN(required) || required <= 0 || required >= 100);
  const valid = held !== "" && attended !== "" && target !== "" && !invalidHeld && !invalidAttended && !invalidTarget && totalHeld > 0;
  const status = valid ? (result.current >= required ? "On track" : "Needs attention") : "No result yet";
  const exportText = valid
    ? `Current attendance: ${formatNumber(result.current)}%
Target attendance: ${formatNumber(required)}%
Classes to attend: ${result.needed}
Classes you can miss: ${result.canMiss}
Status: ${status}`
    : undefined;
  const isLoading = useProcessingSignal([held, attended, target], held !== "" || attended !== "");

  const resetData = useCallback(() => {
    setHeld("");
    setAttended("");
    setTarget("75");
    notify("Data reset.", "success");
  }, [notify, setAttended, setHeld, setTarget]);

  useCalculatorShortcuts("attendance", resetData);

  return (
    <CalculatorShell
      id="attendance"
      title="Attendance Calculator"
      description="Check where you stand today, then see what it takes to reach or protect your attendance target."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-4 rounded-2xl border border-white/10 bg-ink/35 p-4 sm:grid-cols-3 lg:grid-cols-1">
          <InputField
            label="Total classes held"
            type="number"
            min="0"
            value={held}
            onChange={(event) => setHeld(event.target.value)}
            placeholder="48"
            error={invalidHeld ? "Enter 0 or more." : undefined}
          />
          <InputField
            label="Classes attended"
            type="number"
            min="0"
            value={attended}
            onChange={(event) => setAttended(event.target.value)}
            placeholder="39"
            error={invalidAttended ? "Attended classes cannot exceed held classes." : undefined}
          />
          <InputField
            label="Required attendance %"
            type="number"
            min="1"
            max="99"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
            placeholder="75"
            error={invalidTarget ? "Target must be between 1 and 99." : undefined}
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
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <ResultCard
            title="Current attendance"
            value={valid ? `${formatNumber(result.current)}%` : "--"}
            helper={valid ? "Based on the classes entered above." : "Enter your academic information to generate results."}
            copyValue={valid ? `Current attendance: ${formatNumber(result.current)}%` : undefined}
            exportValue={exportText}
            label={status}
            insight={valid ? (result.current >= required ? "You are above the required threshold right now." : "Prioritize attendance until you reach the safe zone.") : "Add class counts and target percentage to unlock insights."}
            isReady={valid}
            isLoading={isLoading}
          />
          <ResultCard
            title="Classes to attend"
            value={valid ? String(result.needed) : "--"}
            helper={valid && result.needed === 0 ? "You are already at or above target." : "Attend these many consecutive classes to reach the target."}
            tone="amber"
            exportValue={exportText}
            label={valid && result.needed === 0 ? "Target secured" : "Recovery target"}
            insight={valid ? "This assumes you attend every upcoming class until the target is reached." : "Your recovery plan appears after valid attendance data."}
            isReady={valid}
            isLoading={isLoading}
          />
          <ResultCard
            title="Classes you can miss"
            value={valid ? String(result.canMiss) : "--"}
            helper={valid && result.canMiss === 0 ? "Do not skip the next class if you want to stay safe." : "Possible misses while staying above the target."}
            tone="green"
            exportValue={exportText}
            label={valid ? "Safe miss estimate" : "No result yet"}
            insight={valid ? "Treat this as a buffer, not a reason to skip important sessions." : "Add data to see your attendance buffer."}
            isReady={valid}
            isLoading={isLoading}
          />
        </div>
      </div>
    </CalculatorShell>
  );
}
