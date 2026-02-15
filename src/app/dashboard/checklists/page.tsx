
'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { checklists as initialChecklists, Checklist, ChecklistItem, removeChecklist } from '@/lib/data';
import { useLanguage } from '@/context/language-context';
import { Trash2, CheckSquare, MapPin, ListTree, Calendar, ChevronDown } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ChecklistsPage() {
  const { t } = useLanguage();
  const [checklists, setChecklists] = React.useState<Checklist[]>(initialChecklists);

  const handleDelete = (id: string) => {
    removeChecklist(id);
    // Force re-render by creating a new array from the updated source
    setChecklists([...initialChecklists]);
  };

  const toggleChecklistItem = (checklistId: string, itemId: string) => {
    const updatedChecklists = checklists.map((list) => {
      if (list.id === checklistId) {
        return {
          ...list,
          items: list.items.map((item) => {
            if (item.id === itemId) {
              return { ...item, checked: !item.checked };
            }
            return item;
          }),
        };
      }
      return list;
    });
    setChecklists(updatedChecklists);
    // Also update the global state if you want persistence across sessions/re-renders
    const globalList = initialChecklists.find(c => c.id === checklistId);
    if(globalList) {
        const globalItem = globalList.items.find(i => i.id === itemId);
        if(globalItem) {
            globalItem.checked = !globalItem.checked;
        }
    }
  };

  const getProgress = (items: ChecklistItem[]) => {
    if (items.length === 0) return 0;
    const checkedItems = items.filter((item) => item.checked).length;
    return (checkedItems / items.length) * 100;
  };

  function ChecklistCard({ checklist }: { checklist: Checklist }) {
    const progress = getProgress(checklist.items);
    const allChecked = progress === 100;

    return (
        <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-start justify-between gap-2 text-lg font-headline">
            <div className="flex items-center gap-2">
              <CheckSquare className={cn("w-5 h-5", allChecked ? "text-green-500" : "text-primary")} />
              <span className="break-all">{checklist.title}</span>
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 flex-shrink-0"
                onClick={() => handleDelete(checklist.id)}
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">{t('delete_checklist')}</span>
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 space-y-4">
            <div>
              <Progress value={progress} className={cn("h-2", allChecked && "[&>div]:bg-green-500")} />
              <p className="text-xs text-muted-foreground mt-1">{Math.round(progress)}% {t('completed')}</p>
            </div>
          <div className="space-y-1">
            {checklist.items.map((item) => (
              <Collapsible key={item.id} className="group border rounded-md p-2 hover:bg-muted/50">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={`item-${item.id}`}
                    checked={item.checked}
                    onCheckedChange={() => toggleChecklistItem(checklist.id, item.id)}
                    className="mt-1"
                  />
                  <label
                    htmlFor={`item-${item.id}`}
                    className={cn(
                      "flex-1 text-sm font-medium leading-tight cursor-pointer",
                      item.checked && "line-through text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </label>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-8 p-0 flex-shrink-0">
                      <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                      <span className="sr-only">Toggle details</span>
                    </Button>
                  </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="space-y-2 pl-8 pt-3 text-xs text-muted-foreground">
                    {(item.location && item.location !== 'Not specified') || (item.process && item.process !== 'Not specified') || (item.validity && item.validity !== 'Not specified') ? (
                        <>
                            {item.location && item.location !== 'Not specified' && (
                                <div className="flex items-start gap-2">
                                <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0"/>
                                <Link href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`} target="_blank" rel="noopener noreferrer" className="hover:underline break-all">
                                    {item.location}
                                </Link>
                                </div>
                            )}
                            {item.process && item.process !== 'Not specified' && (
                                <div className="flex items-start gap-2">
                                <ListTree className="w-3 h-3 mt-0.5 flex-shrink-0"/>
                                <p className="break-words">{item.process}</p>
                                </div>
                            )}
                            {item.validity && item.validity !== 'Not specified' && (
                                <div className="flex items-start gap-2">
                                <Calendar className="w-3 h-3 mt-0.5 flex-shrink-0"/>
                                <p className="break-words">Validity: {item.validity}</p>
                                </div>
                            )}
                        </>
                    ) : (
                        <p>No additional details available.</p>
                    )}
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </CardContent>
        <CardFooter>
            {/* Footer can be used for other actions if needed */}
        </CardFooter>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('checklists_title')}
        description={t('checklists_description')}
      />

      {checklists.length === 0 ? (
        <div className="flex items-center justify-center h-64 rounded-lg border border-dashed p-8 text-center">
          <p className="text-muted-foreground">{t('no_checklists_message')}</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
          {checklists.map((checklist) => (
            <ChecklistCard key={checklist.id} checklist={checklist} />
          ))}
        </div>
      )}
    </div>
  );
}
