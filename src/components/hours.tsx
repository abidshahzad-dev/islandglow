import { business } from "@/lib/content";

/** Weekly opening hours, one row per day range. Columns under 300px get short day names (Mon – Thu). */
export function Hours() {
  return (
    <div className="@container">
      <dl className="grid w-fit grid-cols-[auto_auto] gap-x-5 gap-y-1">
        {business.hours.map((h) => (
          <div key={h.days} className="col-span-2 grid grid-cols-subgrid">
            <dt className="whitespace-nowrap">
              <span className="@[300px]:hidden">{h.short}</span>
              <span className="hidden @[300px]:inline">{h.days}</span>
            </dt>
            <dd className="whitespace-nowrap">{h.time}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The studio's email, breaking neatly before the @ when a column is too narrow. */
export function EmailText() {
  const [name, domain] = business.email.split("@");
  return (
    <>
      {name}
      <wbr />@{domain}
    </>
  );
}
