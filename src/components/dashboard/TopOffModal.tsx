
"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { LinkIcon, Loader2 } from "lucide-react";
import { addCredits } from "@/app/dashboard/actions";
import { useUser } from "@/firebase";
import { useState } from "react";

interface TopOffModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const topOffOptions = [
  { amount: 100, price: 100, recommended: false },
  { amount: 500, price: 500, recommended: true },
  { amount: 1000, price: 1000, recommended: false },
];

export default function TopOffModal({ isOpen, onClose }: TopOffModalProps) {
  const { toast } = useToast();
  const { user } = useUser();
  const [loadingStates, setLoadingStates] = useState<Record<number, boolean>>({});


  const handlePurchase = async (amount: number) => {
    if (!user) {
        toast({ title: "Not logged in", description: "You must be logged in to purchase credits.", variant: "destructive" });
        return;
    }
    setLoadingStates(prev => ({ ...prev, [amount]: true }));
    try {
        const result = await addCredits(user.uid, amount);
        if (result.success) {
            toast({
                title: "Purchase Successful",
                description: `You have successfully added ${amount} VSD Lite credits to your account.`,
            });
            onClose();
        } else {
            throw new Error(result.message);
        }
    } catch (error: any) {
        toast({
            title: "Purchase Failed",
            description: error.message || "An unexpected error occurred.",
            variant: "destructive",
        });
    } finally {
        setLoadingStates(prev => ({ ...prev, [amount]: false }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[650px] bg-card/95 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl text-center">Top Off VSD Lite Credits</DialogTitle>
          <DialogDescription className="text-center">
            Add more credits to your account. 1 VSD Lite = 1 USD.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8">
          {topOffOptions.map((option) => (
            <Card key={option.amount} className={`flex flex-col text-center ${option.recommended ? 'border-primary animated-gradient-border' : ''}`}>
              <div className={`flex flex-col flex-grow p-0 ${option.recommended ? 'bg-card/80' : 'bg-card'}`}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2">
                    <Image src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png" alt="VSD Logo" width={24} height={24} unoptimized />
                    {option.amount.toLocaleString()}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-2xl font-bold">${option.price}</p>
                  <p className="text-xs text-muted-foreground">One-time payment</p>
                </CardContent>
                <div className="p-4 pt-0">
                  <Button onClick={() => handlePurchase(option.amount)} className="w-full" variant={option.recommended ? 'default' : 'secondary'} disabled={loadingStates[option.amount]}>
                    {loadingStates[option.amount] ? <Loader2 className="animate-spin" /> : "Purchase"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
         <DialogFooter className="justify-center">
            <a href="https://vsd.network" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                <LinkIcon className="w-3 h-3" />
                VSD.network
            </a>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
