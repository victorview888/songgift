-- Add Pinterest and campaign reporting within the existing opt-in analytics.
begin;

alter table public.usage_events
  drop constraint usage_events_first_source_check,
  drop constraint usage_events_last_source_check,
  add constraint usage_events_first_source_check
    check (first_source in ('direct','google','bing','facebook','instagram','pinterest','tiktok','youtube','x','newsletter','referral')),
  add constraint usage_events_last_source_check
    check (last_source in ('direct','google','bing','facebook','instagram','pinterest','tiktok','youtube','x','newsletter','referral'));

create or replace function public.songgift_usage_report(p_from timestamptz,p_to timestamptz)
returns jsonb language sql security invoker set search_path=public,pg_temp as $$
  with window_events as (
    select * from usage_events where created_at>=greatest(p_from,now()-interval '30 days') and created_at<p_to
  ), sources as (
    select first_source as source,count(*) filter(where event='page_view') as views,count(distinct session_id) as browsers
    from window_events group by first_source
  ), steps as (
    select event,count(*) as events,count(distinct session_id) as browsers from window_events group by event
  ), occasion_steps as (
    select occasion,event,count(*) as events,count(distinct session_id) as browsers from window_events group by occasion,event
  ), campaign_steps as (
    select campaign,last_source as source,event,count(*) as events,count(distinct session_id) as browsers
    from window_events
    where campaign<>'' and event in ('page_view','sample_played','story_started','checkout_started')
    group by campaign,last_source,event
  ), live_captures as (
    select id,order_id,occurred_at from payment_transactions
    where environment='live' and transaction_type='capture' and occurred_at>=p_from and occurred_at<p_to
  ), campaign_paid_orders as (
    select origin.campaign,origin.last_source as source,count(distinct p.order_id) as orders
    from live_captures p
    join song_order_attribution a on a.order_id=p.order_id and a.created_at<=p.occurred_at
    join lateral (
      select campaign,last_source from usage_events
      where session_id=a.session_id
        and created_at>=greatest(now()-interval '30 days',a.created_at-interval '30 days')
        and created_at<=a.created_at
      order by created_at desc,id desc limit 1
    ) origin on true
    where origin.campaign<>''
    group by origin.campaign,origin.last_source
  )
  select jsonb_build_object(
    'sources',coalesce((select jsonb_agg(s) from sources s),'[]'::jsonb),
    'steps',coalesce((select jsonb_agg(s) from steps s),'[]'::jsonb),
    'lastSources',coalesce((select jsonb_agg(s) from (
      select last_source as source,count(*) filter(where event='page_view') as views,count(distinct session_id) as browsers
      from window_events group by last_source
    ) s),'[]'::jsonb),
    'campaigns',coalesce((select jsonb_agg(s) from (
      select campaign,count(*) as events,count(distinct session_id) as browsers
      from window_events where campaign<>'' group by campaign
    ) s),'[]'::jsonb),
    'campaignSteps',coalesce((select jsonb_agg(s order by s.campaign,s.source,s.event) from campaign_steps s),'[]'::jsonb),
    'campaignPaidOrders',coalesce((select jsonb_agg(s order by s.campaign,s.source) from campaign_paid_orders s),'[]'::jsonb),
    'captures',(select count(*) from live_captures),
    'delivered',(select count(distinct order_id) from song_assets where is_final and created_at>=p_from and created_at<p_to),
    'attributedCaptures',(select count(*) from live_captures p join song_order_attribution a on a.order_id=p.order_id
      where exists(select 1 from usage_events e where e.session_id=a.session_id)),
    'attributedSources',coalesce((select jsonb_agg(s) from (
      select e.first_source as source,count(distinct p.id) as captures
      from live_captures p
      join song_order_attribution a on a.order_id=p.order_id
      join lateral (select first_source from usage_events where session_id=a.session_id order by created_at,id limit 1) e on true
      group by e.first_source
    ) s),'[]'::jsonb),
    'reportVersion',2,
    'occasionSteps',coalesce((select jsonb_agg(s order by s.occasion nulls first,s.event) from occasion_steps s),'[]'::jsonb),
    'previewCohort',(select jsonb_build_object(
      'created',count(*),
      'ready',count(*) filter(where state='ready'),
      'processing',count(*) filter(where state in ('pending','submitting','queued','processing','storing')),
      'failed',count(*) filter(where state='failed'),
      'needsReview',count(*) filter(where state='needs_review')
    ) from public.audio_previews where kind='customer' and environment='production' and created_at>=p_from and created_at<p_to)
  );
$$;
revoke all on function public.songgift_usage_report(timestamptz,timestamptz) from public,anon,authenticated;
grant execute on function public.songgift_usage_report(timestamptz,timestamptz) to service_role;

commit;
