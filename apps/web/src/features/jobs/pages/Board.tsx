import { Button } from "@/components/ui/buttonshadcn";
import CalendarRange from "../components/CalendarRange";
import { SquareKanban, List, Table, Filter, Group, SortAsc } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import KanbanBoard from "../components/KanbanBoard";


const Board = () => {


  return (
    <div>
      <div className="board-header flex align-center justify-between mb-10">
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
      <div className="board-container flex flex-col gap-4">
        <div className="board-tab flex items-center justify-between">
          <Tabs defaultValue="preview">
              <TabsList className="gap-2">
                <TabsTrigger value="preview">
                  <SquareKanban />
                  Board
                </TabsTrigger>
                <TabsTrigger value="code">
                  <List />
                  List
                </TabsTrigger>
                <TabsTrigger value="table">
                  <Table />
                  Table
                </TabsTrigger>
              </TabsList>
          </Tabs>
          <Tabs defaultValue="filter">
              <TabsList className="gap-2">
                <TabsTrigger value="filter">
                  <Filter />
                  Filter
                </TabsTrigger>
                <TabsTrigger value="groupby">
                  <Group />
                  Group By
                </TabsTrigger>
                <TabsTrigger value="sortby">
                  <SortAsc />
                  Sort By
                </TabsTrigger>
              </TabsList>
          </Tabs>
        </div>
        <div className="board-content">
          <KanbanBoard/>
        </div>
      </div>
    </div>
  );
};

export default Board;
