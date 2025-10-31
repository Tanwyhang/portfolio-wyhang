'use client';

import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function RefetchButton() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showDialog, setShowDialog] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/refetch');
      const data = await res.json();
      setMessage(data.message);
      setShowDialog(true); // Show dialog on success
    } catch (error) {
      setMessage('Error refetching data');
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-4">
      <Button onClick={handleClick} disabled={loading}>
        {loading ? 'Refetching...' : 'Refetch Data'}
      </Button>
      <p className="text-sm text-gray-500">
        Fetching may be slow, instance hosted using Render 0.1 CPU.
        {message && <span className="ml-4">{message}</span>}
      </p>

      <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Data Refetched!</AlertDialogTitle>
            <AlertDialogDescription>
              Your data has been successfully refetched from the webhook.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Ok</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
