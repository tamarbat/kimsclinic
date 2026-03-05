"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BookingSheetModalProps {
  open: boolean;
  slotLabel: string | null;
  onClose: () => void;
  onConfirm: (payload: {
    fullName: string;
    confirmationMethod: "sms" | "email";
    phone?: string;
    email?: string;
    honeypot?: string;
  }) => Promise<void>;
  loading: boolean;
  error?: string | null;
}

export const BookingSheetModal = ({
  open,
  slotLabel,
  onClose,
  onConfirm,
  loading,
  error,
}: BookingSheetModalProps) => {
  const [fullName, setFullName] = useState("");
  const [confirmationMethod, setConfirmationMethod] = useState<"sms" | "email">("sms");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const canSubmit = useMemo(() => {
    if (!fullName) return false;
    if (confirmationMethod === "sms") return Boolean(phone);
    return Boolean(email);
  }, [fullName, confirmationMethod, phone, email]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await onConfirm({
      fullName,
      confirmationMethod,
      phone: confirmationMethod === "sms" ? phone : undefined,
      email: confirmationMethod === "email" ? email : undefined,
      honeypot,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book {slotLabel}</DialogTitle>
        </DialogHeader>
        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <Label htmlFor="fullName">Full name</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Your full name"
              required
            />
          </div>
          <div>
            <Label>Confirmation method</Label>
            <Tabs value={confirmationMethod} onValueChange={(value) => setConfirmationMethod(value as "sms" | "email")}>
              <TabsList>
                <TabsTrigger value="sms">Text</TabsTrigger>
                <TabsTrigger value="email">Email</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          {confirmationMethod === "sms" ? (
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="(555) 555-1212"
                required
              />
              <p className="mt-2 text-xs text-slate-500">
                By choosing text, you agree to receive appointment confirmations via SMS. Msg/data rates may apply.
              </p>
            </div>
          ) : (
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@email.com"
                required
              />
            </div>
          )}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            aria-hidden
          />
          {error ? <p className="text-sm text-red-500">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={!canSubmit || loading}>
            {loading ? "Confirming..." : "Confirm appointment"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
