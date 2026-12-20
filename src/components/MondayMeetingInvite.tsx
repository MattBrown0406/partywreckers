import { useEffect, useState } from "react";
import { ArrowRight, CalendarCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import TrackedExternalLink from "@/components/TrackedExternalLink";
import { funnelLinks } from "@/lib/funnelLinks";
import { MONDAY_MEETING_TIME, nextMondayMeetingLabel } from "@/lib/mondayMeeting";

/**
 * An invitation to Family Squares, the free Monday family meeting, with the next date.
 * Shown at the end of every article (through ArticleHelpSection in the shared Footer), so
 * a reader always has one free, low-pressure next step.
 */
const MondayMeetingInvite = () => {
  // Worked out after load, so the prerendered page and the browser always agree.
  const [when, setWhen] = useState("Every Monday");
  useEffect(() => setWhen(nextMondayMeetingLabel()), []);

  return (
    <aside aria-label="Free Monday family meeting" className="rounded-xl border border-primary/25 bg-primary/5 p-5 sm:p-6" data-testid="monday-invite">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Free · {when}, {MONDAY_MEETING_TIME}
          </p>
          <h2 className="mt-1 text-xl font-bold text-foreground sm:text-2xl">Talk it through with other families this Monday</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Family Squares is a free family support meeting on Zoom, led by Matt. Listen with your camera off or
            bring your question. You don't need to be ready for anything else.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <TrackedExternalLink href={funnelLinks.familySquaresArticle} target="_blank" rel="noopener noreferrer" eventName="family_squares_click" ctaLabel="Article end Monday meeting">
            Save my free spot
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedExternalLink>
        </Button>
      </div>
    </aside>
  );
};

export default MondayMeetingInvite;
