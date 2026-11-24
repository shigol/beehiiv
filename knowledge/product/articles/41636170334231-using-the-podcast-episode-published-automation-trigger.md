# Using the podcast episode published automation trigger
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/41636170334231-Using-the-podcast-episode-published-automation-trigger
- Section: Automations > Actions & Triggers
- Updated: 2026-10-01 | Images: 2 (not read, text-only pass) | Video: no
- One-line summary: Describes the "Podcast episode published" automation trigger, its show options, enrollment rules and podcast merge tags.

## Key facts
- Plan gating: paid plans (automations); podcasts must also be enabled on the publication.
- Setup: Automations (left panel) > open/create automation > trigger "Podcast episode published" > Show: Any show or Specific show > build steps > publish automation.
- Fires when an episode transitions to published, manual or scheduled.
- Enrolls all active subscribers (batched); subscribers already in a running journey of the same automation are not re-enrolled until it completes.
- Any show = all active subscribers on every publish (suited to single-show); Specific show = only when that show publishes (suited to multi-show). Multi-show publications: separate automation per show recommended.
- Up to 3 triggers per automation, OR relationship.
- Merge tags (type "{{" or "/" > Merge tags under Data): podcast_episode_title, _description, _artwork, _publish_date, _duration, _url, podcast_show_name, podcast_show_artwork.
- Merge tags work in automation emails and community messages, not regular posts. With no triggering episode (preview) they resolve to most recent published episode; if episode unpublished/deleted before send, tags render empty.
- One automation cannot cover multiple shows in a single email.

## First-post relevance
- None directly; podcast-format publishers on paid plans only, after podcast episodes exist.

## Insight lines
- Podcast automation trigger needs paid plan and podcasts enabled, so only relevant after first episode setup | publish | newsletter/podcast: podcast | https://beehiivhelp.zendesk.com/hc/en-us/articles/41636170334231-Using-the-podcast-episode-published-automation-trigger | low
