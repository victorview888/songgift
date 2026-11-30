-- Add coarse, opt-in funnel events without changing past events or table access.
begin;
alter table public.usage_events drop constraint usage_events_event_check;
alter table public.usage_events add constraint usage_events_event_check
  check (event in (
    'page_view', 'sample_played', 'story_started', 'story_submitted', 'lyrics_ready',
    'preview_played', 'checkout_started', 'create_signin_started', 'create_signin_returned',
    'story_draft_restored', 'checkout_open_issue', 'checkout_confirmation_issue'
  ));
alter table public.usage_events add constraint usage_events_new_step_page_check
  check (
    (event not in ('create_signin_started', 'create_signin_returned', 'story_draft_restored') or page = 'create')
    and (event not in ('checkout_open_issue', 'checkout_confirmation_issue') or page = 'lyrics')
  );
commit;
