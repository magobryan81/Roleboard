// npm i lucide-react   (Tailwind assumed)
import { MoreHorizontal, Plus } from "lucide-react";

// ---- Types and sample data ----
const STAGES = [
  { id: "saved", title: "Saved Jobs", bg: "#64748B" },
  { id: "applied", title: "Applied Jobs", bg: "#3B82F6" },
  { id: "interview", title: "Interviews", bg: "#8B5CF6" },
  { id: "rejected", title: "Rejected Jobs", bg: "#EF4444" },
  { id: "offer", title: "Offered Jobs", bg: "#16A34A" },
  { id: "withdrawn", title: "Withdrawn", bg: "#A1A1AA" },
] as const;

type StageId = (typeof STAGES)[number]["id"];

export type Job = {
  _id: string;
  company: string;
  title: string;
  stage: StageId;
  salary?: string;
  note?: string;
  tags?: string[];
};

const SAMPLE_JOBS: Job[] = [
  { _id: "1", company: "Acme", title: "Front-end Developer", stage: "saved" },
  { _id: "2", company: "Globex", title: "Full-stack Developer", stage: "applied",
    salary: "$2000–$3000", note: "Sent resume and portfolio link", tags: ["Remote", "Full time"] },
  { _id: "3", company: "Initech", title: "Backend Developer", stage: "interview",
    salary: "$2000–$3000", tags: ["Remote"] },
];

// ---- Card: one job ----
function JobCard({ job }: { job: Job }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-gray-900 text-xs text-white">
          {job.company[0]}
        </span>
        <span className="text-xs text-gray-600">{job.company}</span>
      </div>

      <h3 className="mt-2 text-sm font-medium text-gray-900">{job.title}</h3>
      {job.salary && <p className="text-xs text-gray-500">{job.salary}</p>}
      {job.note && <p className="mt-2 truncate text-xs text-gray-400">{job.note}</p>}

      {job.tags && (
        <ul className="mt-2 flex flex-wrap gap-1">
          {job.tags.map((tag) => (
            <li key={tag} className="rounded border border-gray-200 px-2 py-0.5 text-[10px] font-medium uppercase text-indigo-600">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

interface ColumnProps {
  title: string;
  jobs: Job[];
  bg: string;
}

// ---- Column: header plus a scrolling list of cards ----
function Column({ title, jobs, bg }: ColumnProps) {
  return (
    <section className="flex w-72git shrink-0 flex-col rounded-xl bg-gray-100"
    style={{ backgroundColor: `${bg}18` }}>
      <header className="flex items-center justify-between p-3">
        <h2 className="text-sm font-medium text-gray-900">
          {title} <span className="text-gray-400">{jobs.length}</span>
        </h2>
        <div className="flex gap-2 text-gray-500">
          <button aria-label={`${title} options`}><MoreHorizontal size={16} /></button>
          <button aria-label={`Add to ${title}`}><Plus size={16} /></button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
        {jobs.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 p-4 text-center text-xs text-gray-400">
            No jobs yet
          </p>
        ) : (
          jobs.map((job) => <JobCard key={job._id} job={job} />)
        )}
      </div>
    </section>
  );
}

// ---- Board: columns side by side ----
export default function KanbanBoard({ jobs = SAMPLE_JOBS }: { jobs?: Job[] }) {
  return (
    <div className="flex h-[calc(100vh-12rem)] gap-4 overflow-x-auto">
      {STAGES.map((stage) => (
        <Column
          key={stage.id}
          title={stage.title}
          jobs={jobs.filter((job) => job.stage === stage.id)}
          bg={stage.bg}
        />
      ))}
    </div>
  );
}