import { db, fmtDate } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Messages() {
  requireAdmin();
  const list = await db.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <h2 className="font-head text-2xl text-plum mb-3">Contact messages ({list.length})</h2>
      <div className="space-y-3">
        {list.length === 0 && <p className="text-ink/60">No messages yet.</p>}
        {list.map((m) => (
          <div key={m.id} className="bg-white border border-line rounded-xl p-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2 mb-2">
              <strong>{m.name}</strong>
              <span className="text-ink/60">{fmtDate(m.createdAt)}</span>
            </div>
            <p className="text-ink/70 mb-2">
              <a href={`mailto:${m.email}`} className="underline">{m.email}</a>
              {m.phone && <> · {m.phone}</>}
              {m.company && <> · {m.company}</>}
              {m.website && <> · <a href={m.website} target="_blank" rel="noopener noreferrer" className="underline">{m.website}</a></>}
            </p>
            <p className="font-medium text-plum mb-1">{m.topic}</p>
            <p className="whitespace-pre-line">{m.message}</p>
          </div>
        ))}
      </div>
    </>
  );
}
