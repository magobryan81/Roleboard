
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



const Board = () => {
  const [open, setOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
const dateLabel = dateRange?.from
    ? dateRange.to
      ? `${format(dateRange.from, "MMM dd, yyyy")} - ${format(dateRange.to, "MMM dd, yyyy")}`
      : format(dateRange.from, "MMM dd, yyyy")
    : "Pick a date range";

  return (
    <div>
      <div className="board-header">
        <div>
          <h2>Jobs</h2>
          <span>
            Keep track of your applied jobs all in one place
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger render={<Button variant="outline" />}>
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateLabel}
            </PopoverTrigger>

            <PopoverContent
              className="z-50 w-auto bg-popover p-0 text-popover-foreground shadow-lg"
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

          <Button>
            Add Job
          </Button>
        </div>
      </div>

      

      <div className="board-content">
        <div></div>
        <div></div>
      </div>
    </div>
  );
};

export default Board;
