import Link from "next/link";
import type { ReactNode } from "react";

export function Page({
  title,
  lede,
  children,
}: {
  title?: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 pt-5 pb-28">
      {title ? (
        <header>
          <h1 className="font-heading text-3xl leading-tight text-balance">{title}</h1>
          {lede ? <p className="mt-2 max-w-2xl text-lg leading-snug text-muted-foreground">{lede}</p> : null}
        </header>
      ) : null}
      {children}
    </div>
  );
}

const buttonClass =
  "inline-flex min-h-12 items-center justify-center rounded-2xl px-4 text-center text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50";

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={`${buttonClass} bg-primary text-primary-foreground`}>
      {children}
    </Link>
  );
}

export function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={`${buttonClass} border border-border bg-card text-foreground`}>
      {children}
    </Link>
  );
}

export function PrimaryButton({
  children,
  type = "button",
  onClick,
  disabled,
}: {
  children: ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${buttonClass} bg-primary text-primary-foreground`}>
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  type = "button",
  onClick,
  disabled,
  pressed,
}: {
  children: ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  pressed?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      className={`${buttonClass} w-full justify-start border border-border bg-card text-left text-foreground ${pressed ? "border-primary" : ""}`}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2 text-base">
      <span className="font-medium">{label}</span>
      {children}
    </label>
  );
}

export const controlClass =
  "min-h-12 rounded-2xl border border-border bg-card px-3 text-base text-foreground";

export function LockedNote({ title, body }: { title: string; body: string }) {
  return (
    <Page title={title}>
      <p className="text-lg leading-snug">{body}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <PrimaryLink href="/eliminator/pricing">See Pro and Team</PrimaryLink>
        <SecondaryLink href="/eliminator/account">Preview plan</SecondaryLink>
      </div>
    </Page>
  );
}

export function Muted({ children }: { children: ReactNode }) {
  return <p className="text-base leading-snug text-muted-foreground">{children}</p>;
}
