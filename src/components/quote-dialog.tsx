"use client";

import { ArrowRight, Check, X } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "./brand";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { type PlanId, plans, quoteMessage, rupiah, whatsapp } from "@/lib/proteksi";
import { cn } from "@/lib/utils";

function QuoteForm({ initial }: { initial: PlanId }) {
  const uid = useId();
  const [yearError, setYearError] = useState("");

  function requestQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const plan = plans.find(p => p.id === data.get("plan"));
    if (!plan) return;
    const year = String(data.get("year")).trim();
    const lastYear = new Date().getFullYear() + 1;
    if (year && (!/^\d{4}$/.test(year) || Number(year) < 1900 || Number(year) > lastYear)) {
      setYearError(`Masukkan tahun mobil antara 1900 dan ${lastYear}.`);
      form.querySelector<HTMLInputElement>("input[name=year]")?.focus();
      return;
    }
    const message = quoteMessage(plan.name, String(data.get("model")), year, String(data.get("city")));
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={requestQuote} className="grid min-w-0 gap-5">
      <fieldset className="grid min-w-0 gap-2.5">
        <legend className="mb-2.5 text-sm font-semibold">Paket asuransi</legend>
        {plans.map(p => (
          <label key={p.id} className="plan-option">
            <input type="radio" name="plan" value={p.id} className="sr-only"
              defaultChecked={p.id === initial} required />
            <span className="option-check">
              <Check className="size-3.5" strokeWidth={3} aria-hidden />
            </span>
            <span>{p.name}</span>
            <span className="ml-auto text-right tabular-nums">{rupiah(p.price)}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="grid min-w-0 gap-3">
        <legend className="mb-2.5 text-sm font-semibold">
          Data mobil <span className="text-muted-foreground font-normal">(opsional)</span>
        </legend>
        <div className="grid grid-cols-[1fr_5.5rem] gap-3 sm:grid-cols-[1fr_7rem]">
          <label className="field-label">
            Merek dan tipe
            <Input name="model" placeholder="Toyota Avanza" maxLength={60} />
          </label>
          <label className="field-label">
            Tahun
            <Input name="year" inputMode="numeric" placeholder="2023" maxLength={4}
              aria-invalid={!!yearError} aria-describedby={yearError ? uid : undefined}
              onChange={() => setYearError("")} />
          </label>
        </div>
        {yearError && <p className="text-destructive text-sm" id={uid} role="alert">{yearError}</p>}
        <label className="field-label">
          Kota atau kabupaten di STNK
          <Input name="city" placeholder="Jakarta Utara" maxLength={60} />
        </label>
      </fieldset>
      <Button type="submit" className="action action-yellow w-full">
        <WhatsAppIcon /> Lanjut ke WhatsApp
      </Button>
      <p className="text-muted-foreground -mt-2 text-center text-xs leading-relaxed">
        Periksa draf pesan di WhatsApp sebelum mengirim.
      </p>
    </form>
  );
}

export function QuoteButton({ plan, className }: { plan?: PlanId; className?: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button"
          className={cn("action group", className)}
          aria-label={plan ? `Cek premi ${plans.find(p => p.id === plan)?.name}` : undefined}
        >
          {plan ? "Cek Premi" : "Cek Premi Sekarang"}
          <ArrowRight className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-1" aria-hidden />
        </Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}
        className="max-h-[90dvh] overflow-y-auto rounded-3xl p-5 sm:p-7">
        <DialogClose className="nav-icon absolute top-3 right-3" aria-label="Tutup">
          <X className="size-5" />
        </DialogClose>
        <div className="grid gap-2">
          <DialogTitle className="pr-9 text-2xl font-bold tracking-tight">Cek premi mobil</DialogTitle>
          <DialogDescription className="leading-relaxed">
            Harga di bawah adalah premi awal per tahun. Konsultasikan detail mobil Anda
            lewat WhatsApp untuk mendapatkan penawaran.
          </DialogDescription>
        </div>
        <QuoteForm initial={plan ?? "tlo"} />
      </DialogContent>
    </Dialog>
  );
}
