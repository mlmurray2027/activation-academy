import { Page, PrimaryLink } from "@/components/eliminator/ui";

export default function NotFound() {
  return (
    <Page title="That page isn't in the gym">
      <PrimaryLink href="/eliminator">Back to the start</PrimaryLink>
    </Page>
  );
}
