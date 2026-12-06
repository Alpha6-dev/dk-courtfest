-- DK CourtFest - the founding edition "DK CourtFest Vol. 01" (Sunday 8 June 2026) took place
-- months ago but its editions row still said status open. Closes it on the organiser's go
-- (2026-12-06). The row, its teams and rosters are kept as history.
-- Idempotent: only changes the row while it is not already closed.

update editions
set status = 'closed'
where name = 'DK CourtFest Vol. 01' and event_date = date '2026-06-08' and status <> 'closed';
