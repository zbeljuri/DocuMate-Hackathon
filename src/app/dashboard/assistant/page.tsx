
"use client";

import * as React from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, User, Bot, Loader2, CheckSquare, Save, MapPin, ListTree, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { dispatcherAgent } from "@/ai/flows/dispatcher-agent";
import { useLanguage } from "@/context/language-context";
import { addChecklist, Checklist } from "@/lib/data";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

type ChecklistItem = {
  task: string;
  optional: boolean;
  location?: string;
  process?: string;
  validity?: string;
};

interface Message {
  id: string;
  text: React.ReactNode;
  sender: "user" | "bot";
  checklist?: ChecklistItem[];
  checklistTitle?: string;
  query?: string;
}

export default function AssistantPage() {
  const { language, t } = useLanguage();
  const router = useRouter();
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  const [saveChecklistDialogOpen, setSaveChecklistDialogOpen] = React.useState(false);
  const [checklistToSave, setChecklistToSave] = React.useState<{ title: string; items: ChecklistItem[] } | null>(null);
  const [newChecklistTitle, setNewChecklistTitle] = React.useState("");

  React.useEffect(() => {
    setMessages([
      {
        id: "1",
        text: t('assistant_initial_message'),
        sender: "bot",
      },
    ]);
  }, [t]);

  const handleOpenSaveDialog = (title: string | undefined, checklist: ChecklistItem[] | undefined) => {
    if (!checklist) return;
    setChecklistToSave({ title: title || "", items: checklist });
    setNewChecklistTitle(title || "");
    setSaveChecklistDialogOpen(true);
  };

  const handleSaveChecklist = () => {
    if (!checklistToSave || !newChecklistTitle.trim()) return;

    const newChecklist: Checklist = {
      id: Date.now().toString(),
      title: newChecklistTitle.trim(),
      items: checklistToSave.items.map(item => ({
        id: `item-${Date.now()}-${Math.random()}`,
        label: item.task,
        checked: false,
        location: item.location || 'Not specified',
        process: item.process || 'Not specified',
        validity: item.validity || 'Not specified',
      })),
    };

    addChecklist(newChecklist);
    setSaveChecklistDialogOpen(false);
    setChecklistToSave(null);
    setNewChecklistTitle("");
    router.push('/dashboard/checklists');
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const result = await dispatcherAgent({ query: currentInput, language });
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: (
          <div>
            <p>{result.response}</p>
            {result.checklist && result.checklist.length > 0 && (
              <div className="mt-4">
                <h4 className="font-bold flex items-center gap-2 mb-2">
                  <CheckSquare className="w-5 h-5" />
                  {result.checklistTitle || t('required_documents_checklist')}
                </h4>
                <div className="space-y-3">
                  {result.checklist.map((item, index) => (
                    <div key={index} className="bg-primary/10 p-3 rounded-md text-sm">
                      <p className="font-medium">
                        {item.task}
                        {item.optional && <span className="text-xs text-muted-foreground"> (Optional)</span>}
                      </p>
                      <div className="mt-2 space-y-1.5 text-xs text-muted-foreground/90">
                        {item.location && item.location !== 'Not specified' && (
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-primary/80"/>
                            <Link href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`} target="_blank" rel="noopener noreferrer" className="hover:underline break-all">
                              {item.location}
                            </Link>
                          </div>
                        )}
                        {item.process && item.process !== 'Not specified' && (
                          <div className="flex items-start gap-2">
                            <ListTree className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-primary/80"/>
                            <p className="break-words">{item.process}</p>
                          </div>
                        )}
                        {item.validity && item.validity !== 'Not specified' && (
                          <div className="flex items-start gap-2">
                            <Calendar className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-primary/80"/>
                            <p className="break-words">Validity: {item.validity}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ),
        sender: "bot",
        checklist: result.checklist,
        checklistTitle: result.checklistTitle,
        query: currentInput,
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (error) {
      console.error(error);
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: t('assistant_error_message'),
        sender: "bot",
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (scrollAreaRef.current) {
        const scrollableViewport = scrollAreaRef.current.children[1] as HTMLDivElement;
        if(scrollableViewport) {
            scrollableViewport.scrollTop = scrollableViewport.scrollHeight;
        }
    }
  }, [messages]);

  return (
    <>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <PageHeader
          title={t('ai_assistant_title')}
          description={t('ai_assistant_description')}
        />
        <div className="flex-1 flex flex-col gap-4 overflow-hidden mt-4">
          <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
            <div className="space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-start gap-3",
                    message.sender === "user" && "justify-end"
                  )}
                >
                  {message.sender === "bot" && (
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback><Bot className="w-5 h-5"/></AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "max-w-xs md:max-w-md lg:max-w-2xl p-3 rounded-xl",
                      message.sender === "user"
                        ? "bg-primary/90 text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    <div className="text-sm prose prose-sm max-w-none dark:prose-invert prose-p:my-0 prose-headings:my-0 prose-ul:my-0 prose-li:my-0">{message.text}</div>
                     {message.sender === 'bot' && message.checklist && message.checklist.length > 0 && (
                      <div className="mt-4 text-right">
                        <Button size="sm" variant="ghost" onClick={() => handleOpenSaveDialog(message.checklistTitle, message.checklist)}>
                          <Save className="mr-2 h-4 w-4" />
                          {t('save_checklist')}
                        </Button>
                      </div>
                    )}
                  </div>
                  {message.sender === "user" && (
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback><User className="w-5 h-5"/></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback><Bot className="w-5 h-5"/></AvatarFallback>
                  </Avatar>
                  <div className="max-w-lg p-3 rounded-lg bg-muted flex items-center">
                    <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="mt-auto">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('assistant_placeholder')}
                className="flex-1"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
      <Dialog open={saveChecklistDialogOpen} onOpenChange={setSaveChecklistDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('save_checklist_title')}</DialogTitle>
            <DialogDescription>
              {t('save_checklist_description')}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="checklist-title">{t('checklist_title_label')}</Label>
              <Input
                id="checklist-title"
                value={newChecklistTitle}
                onChange={(e) => setNewChecklistTitle(e.target.value)}
                placeholder={t('checklist_title_placeholder')}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveChecklistDialogOpen(false)}>{t('cancel')}</Button>
            <Button onClick={handleSaveChecklist}>{t('save')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

    