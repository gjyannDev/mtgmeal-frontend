import { Calendar1 } from "lucide-react";

export default function SelectWeekRangeEmptyPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-12 rounded-md border border-dashed p-24 text-center">
      <div>
        <Calendar1 size={40}/>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-lg">Select a week to start</h3>
        <p className="text-sm text-black-secondary max-w-[360px]">
          Choose a start and end date to generate days and select meals.
        </p>
      </div>
    </div>
  );
}
