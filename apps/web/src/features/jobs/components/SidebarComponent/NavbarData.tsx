import {
    LayoutDashboard, NotebookText, FileText, Search,
    ChevronDown, ChevronRight, ChevronsLeft, LogOut,
} from "lucide-react";

export const sections = [
    {
        label: "Home", icon: LayoutDashboard,
        items: [
            { label: "Board", to: "/" },
            { label: "Calendar", to: "/calendar" },
            { label: "Archived", to: "/archived" },
        ],
    },
    {
        label: "Notes", icon: NotebookText,
        items: [
            { label: "+ New note", to: "/notes/new" },
            { label: "Interview prep", to: "/notes/1" },     // placeholder: replace with real notes
            { label: "Company research", to: "/notes/2" },   // placeholder
            { label: "View all notes", to: "/notes" },
        ],
    },
    {
        label: "Resume & CV", icon: FileText, soon: true,
        items: [
            { label: "+ Tailor for a job", to: "/resume" },
            { label: "Master resume", to: "/resume/master" },
            { label: "Frontend Dev, Acme", to: "/resume/acme" }, // placeholder
        ],
    },
];