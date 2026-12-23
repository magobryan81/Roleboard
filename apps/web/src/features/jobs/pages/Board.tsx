import { Button } from "@/components/ui/buttonshadcn";
import CalendarRange from "../components/CalendarRange";



const Board = () => {


  return (
    <div>
      <div className="board-header flex align-center justify-between">
        <div className="flex flex-col align-center justify-between">
          <h2 className="text-2xl font-bold">Jobs</h2>
          <span className="text-sm text-muted text-center">
            Keep track of your applied jobs all in one place
          </span>
        </div>

        <div className="flex items-center gap-2">
          <CalendarRange/>
          <Button variant="default" className="cursor-pointer">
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
