-- DK CourtFest - the 2026 main event (Sunday 13 December 2026, Terrain Djily Mbaye) was cancelled
-- by the organiser on 2 December 2026, with no new date. Closes the "Courtfest Dakar 2026" editions
-- row (status values: planning | open | live | closed) so nothing keeps treating it as open.
-- The row, its date, venue, teams, rosters and tickets are kept as history.
-- Idempotent: only changes the row while it is still open for that date.

update editions
set status = 'closed'
where name = 'Courtfest Dakar 2026' and event_date = date '2026-12-13' and status <> 'closed';
