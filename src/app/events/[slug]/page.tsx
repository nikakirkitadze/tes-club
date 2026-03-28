import { events } from "@/data/events";
import EventDetail from "@/components/EventDetail";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return events.map((event) => ({
    slug: event.slug,
  }));
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  return <EventDetail event={event} />;
}
