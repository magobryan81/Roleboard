import { useState } from "react";
import { Button } from "@/components/ui/buttonshadcn";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

const CalendarRange = () => {
  const [open, setOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const dateLabel = dateRange?.from
      ? dateRange.to
        ? `${format(dateRange.from, "MMM dd, yyyy")} - ${format(dateRange.to, "MMM dd, yyyy")}`
        : format(dateRange.from, "MMM dd, yyyy")
      : "Pick a date range";

  return (
    <div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" className="cursor-pointer"/>}>
          <CalendarIcon className="mr-2 h-4 w-4" />
            {dateLabel}
        </PopoverTrigger>
        <PopoverContent
          className="z-50 w-auto bg-background p-0 text-popover-foreground shadow-lg"
          align="start"
          sideOffset={8}
        >
          <Calendar
            mode="range"
            min={1}
            numberOfMonths={2}
            selected={dateRange}
            onSelect={(range) => {
              setDateRange(range);
              if (
                range?.from &&
                range?.to &&
                range.from.getTime() !== range.to.getTime()
              ) {
                setOpen(false);
              }
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default CalendarRange;
