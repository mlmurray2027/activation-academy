import { METHOD, OWNER, OWNER_PLACE, POSITIONING, TAGLINE } from "@/lib/eliminator/copy";
import { Page } from "@/components/eliminator/ui";

export default function AboutPage() {
  return (
    <Page title="About" lede={TAGLINE}>
      <p className="text-lg leading-snug">{POSITIONING}</p>
      <p className="leading-snug">
        Objection Eliminator is a daily rehearsal gym for relationship sellers: travel, insurance, home services, and network marketing.
        Prepared for Marcus Murray. Owned by {OWNER}, {OWNER_PLACE}.
      </p>
      <p className="leading-snug">
        The method is E.L.I.M. {METHOD.map((step) => `${step.name}: ${step.line}`).join(" ")}
        Answers do not invent urgency or income. Bracketed facts stay with the rep who knows them.
      </p>
      <p className="leading-snug">
        This web proof is confidential until release. Keep it private or behind a password. Do not publish it on the open web.
        A name and domain check is still open before a public launch.
      </p>
      <footer className="border-t border-border pt-4 text-sm text-muted-foreground">
        <p>{OWNER}</p>
        <p>Troy, Michigan</p>
      </footer>
    </Page>
  );
}
