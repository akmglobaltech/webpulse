create policy "Users can create own scan reports"
on public.scan_reports
for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and (
    website_id is null
    or exists (
      select 1 from public.websites w
      where w.id = website_id and w.user_id = (select auth.uid())
    )
  )
);

create policy "Users can update own scan reports"
on public.scan_reports
for update
to authenticated
using (user_id = (select auth.uid()))
with check (
  user_id = (select auth.uid())
  and (
    website_id is null
    or exists (
      select 1 from public.websites w
      where w.id = website_id and w.user_id = (select auth.uid())
    )
  )
);

create policy "Users can add results to own scan reports"
on public.scan_results
for insert
to authenticated
with check (
  exists (
    select 1 from public.scan_reports r
    where r.id = report_id and r.user_id = (select auth.uid())
  )
);
