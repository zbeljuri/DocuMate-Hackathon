"use client";

import * as React from "react";
import { PlusCircle, Calendar as CalendarIcon, MoreHorizontal } from "lucide-react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { reminders as initialReminders, Reminder } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusColors: { [key in Reminder["status"]]: string } = {
  Active: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
  Soon: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300",
  Expired: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
};

export default function RemindersPage() {
  const [reminders, setReminders] = React.useState<Reminder[]>(initialReminders);
  const [open, setOpen] = React.useState(false);
  const [newDocName, setNewDocName] = React.useState("");
  const [newExpDate, setNewExpDate] = React.useState<Date | undefined>();

  const handleAddReminder = () => {
    if (newDocName && newExpDate) {
      const newReminder: Reminder = {
        id: (reminders.length + 1).toString(),
        documentName: newDocName,
        expirationDate: newExpDate,
        status: newExpDate < new Date() ? "Expired" : "Active",
      };
      setReminders([...reminders, newReminder]);
      setOpen(false);
      setNewDocName("");
      setNewExpDate(undefined);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Reminders"
        description="Manage expiration dates for your important documents."
      >
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Reminder
              </span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Reminder</DialogTitle>
              <DialogDescription>
                Enter the details for your new document reminder.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="doc-name">Document Name</Label>
                <Input
                  id="doc-name"
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  placeholder="e.g., Passport"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="exp-date">Expiration Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !newExpDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {newExpDate ? (
                        format(newExpDate, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={newExpDate}
                      onSelect={setNewExpDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleAddReminder}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>
      
      <div className="border shadow-sm rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document</TableHead>
              <TableHead>Expiration Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reminders
              .sort((a, b) => a.expirationDate.getTime() - b.expirationDate.getTime())
              .map((reminder) => (
                <TableRow key={reminder.id}>
                  <TableCell className="font-medium">
                    {reminder.documentName}
                  </TableCell>
                  <TableCell>
                    {format(reminder.expirationDate, "MMMM d, yyyy")}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("border-0", statusColors[reminder.status])}>
                      {reminder.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
