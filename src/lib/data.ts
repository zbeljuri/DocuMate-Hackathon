
export type Reminder = {
  id: string;
  documentName: string;
  expirationDate: Date;
  status: "Active" | "Expired" | "Soon";
};

export const reminders: Reminder[] = [
    {
        id: "1",
        documentName: "Passport",
        expirationDate: new Date(new Date().setMonth(new Date().getMonth() + 4)), // Expires in 4 months
        status: "Soon",
    },
    {
        id: "2",
        documentName: "Driver's License",
        expirationDate: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), // Expires in 2 years
        status: "Active",
    },
    {
        id: "3",
        documentName: "ID Card",
        expirationDate: new Date(new Date().setDate(new Date().getDate() - 30)), // Expired 30 days ago
        status: "Expired",
    }
];

export type ChecklistItem = {
    id: string;
    label: string;
    checked: boolean;
    location: string;
    process: string;
    validity: string;
};

export type Checklist = {
  id: string;
  title: string;
  items: ChecklistItem[];
};

export let checklists: Checklist[] = [];

export function addChecklist(checklist: Checklist) {
  checklists.unshift(checklist);
}

export function removeChecklist(id: string) {
    checklists = checklists.filter(c => c.id !== id);
}

    