import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHeader } from "@/components/page-header";
import procedures from "@/lib/procedures.json";
import { FileText, MapPin, ListTree } from "lucide-react";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Requirements"
        description="Find all the necessary documents and steps for common administrative procedures."
      />
      <Accordion type="single" collapsible className="w-full">
        {procedures.map((procedure) => (
          <AccordionItem key={procedure.id} value={procedure.id}>
            <AccordionTrigger className="text-lg font-headline hover:no-underline">
              {procedure.title} ({procedure.municipality})
            </AccordionTrigger>
            <AccordionContent className="pt-2">
              <div className="space-y-4">
                {procedure.documents.map((doc) => (
                  <div key={doc.name} className="p-4 border rounded-lg bg-card">
                    <h4 className="font-semibold flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-primary" />
                      {doc.name}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">{doc.details}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0"/>
                        <div>
                          <p className="font-medium">{doc.location}</p>
                          <p className="text-muted-foreground">{doc.address}</p>
                        </div>
                      </div>
                       <div className="flex items-start gap-2.5">
                        <ListTree className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0"/>
                        <div>
                          <p className="font-medium">Process</p>
                           <p className="text-muted-foreground">For more details, check the source link.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
