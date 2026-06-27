import { Button } from '@/components/ui/button';
import { DialogContent, DialogHeader, DialogFooter, Dialog, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';

import React from 'react'

function DeleteDialog({
  isDeleteDialogOpen,
  setIsDeleteDialogOpen,
  OnhandleDelete,
  isPending,
}: {
  isDeleteDialogOpen: any
  setIsDeleteDialogOpen: any
  OnhandleDelete: any
  isPending: any
}) {
  return (
    <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Delete Chat</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete the selected chat because once
            deleted you can't retreive it back.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            type="button"
            variant={"destructive"}
            onClick={OnhandleDelete}
            disabled={isPending}
          >
            {isPending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteDialog