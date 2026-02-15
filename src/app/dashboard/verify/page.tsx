"use client";

import * as React from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Upload, Loader2, ShieldCheck, ShieldAlert, FileWarning, CalendarClock, User, FileDigit } from "lucide-react";
import { verifyDocumentValidity, VerifyDocumentValidityOutput } from "@/ai/flows/verify-document-validity";
import Image from "next/image";

export default function VerifyPage() {
  const [file, setFile] = React.useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<VerifyDocumentValidityOutput | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleVerify = async () => {
    if (!file || !previewUrl) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const verificationResult = await verifyDocumentValidity({
        documentImage: previewUrl,
      });
      setResult(verificationResult);
    } catch (e) {
      console.error(e);
      setError("An unexpected error occurred during verification.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const ResultDetails = ({ result }: { result: VerifyDocumentValidityOutput }) => (
    <div className="mt-4 space-y-3 text-sm">
        {result.documentType && (
            <div className="flex items-center gap-3">
                <FileDigit className="h-4 w-4 text-muted-foreground" />
                <div>
                    <span className="font-semibold">Document Type:</span> {result.documentType}
                </div>
            </div>
        )}
        {result.expirationDate && (
             <div className="flex items-center gap-3">
                <CalendarClock className="h-4 w-4 text-muted-foreground" />
                <div>
                    <span className="font-semibold">Expires on:</span> {result.expirationDate}
                </div>
            </div>
        )}
    </div>
  );


  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Validity Verification"
        description="Upload an image of a document to verify its authenticity using AI."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upload Document</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-accent transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {previewUrl ? (
                <Image
                  src={previewUrl}
                  alt="Document preview"
                  width={200}
                  height={120}
                  className="max-h-48 w-auto object-contain rounded-md"
                />
              ) : (
                <>
                  <Upload className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    Click to browse or drag & drop a file
                  </p>
                  <p className="text-xs text-muted-foreground/80">
                    PNG, JPG, WEBP up to 10MB
                  </p>
                </>
              )}
            </div>
            <Input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept="image/png, image/jpeg, image/webp"
            />
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleVerify}
              disabled={!file || isLoading}
              className="w-full"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Verify Document
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-4">
            <h3 className="text-lg font-semibold tracking-tight font-headline">Verification Result</h3>
            {isLoading && (
                <div className="flex items-center justify-center h-full rounded-lg border border-dashed p-8 text-center animate-pulse">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Loader2 className="h-8 w-8 animate-spin" />
                        <p>Verifying document...</p>
                    </div>
                </div>
            )}
            {error && (
                <Alert variant="destructive">
                    <FileWarning className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            {result && (
                <Alert variant={result.isValid ? "default" : "destructive"}>
                    {result.isValid ? (
                        <ShieldCheck className="h-4 w-4" />
                    ) : (
                        <ShieldAlert className="h-4 w-4" />
                    )}
                    <AlertTitle>
                        {result.isValid ? "Document Appears Valid" : "Document Invalid or Unreadable"}
                    </AlertTitle>
                    <AlertDescription>
                        {result.details}
                        {(result.documentType || result.expirationDate) && <ResultDetails result={result} />}
                    </AlertDescription>
                </Alert>
            )}
            {!isLoading && !result && !error && (
                 <div className="flex items-center justify-center h-full rounded-lg border border-dashed p-8 text-center">
                    <p className="text-muted-foreground">Verification results will appear here.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
