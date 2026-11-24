# Setting up S3-compatible storage integrations
- URL: https://beehiivhelp.zendesk.com/hc/en-us/articles/39319369945367-Setting-up-S3-compatible-storage-integrations
- Section: Integrations & API > Developer Integrations
- Updated: 2026-10-09 | Images: 7 (not read, text-only pass) | Video: no
- One-line summary: Enterprise add-on to export subscriber interaction data nightly to your own S3-compatible bucket (AWS S3, Cloudflare R2, Backblaze B2, Wasabi).

## Key facts
- Plan gating: Enterprise plans, paid add-on; contact Customer Success Manager.
- Exports email clicks, opens, bounces etc. Nightly. Format CSV or Parquet; compression LZ4, GZIP, or none; uncompressed files split into 16 MB parts.
- Connect: Settings (bottom left) > Integrations > Browse apps > provider > Connect. Wizard: bucket name (IAM policy JSON appears to apply to bucket) > Test connection (region and credentials) > delivery settings (directory name, file type, compression) > Connect.
- AWS S3: ACLs must be enabled; Access Key and Secret Access Key; actions s3:ListBucket, PutObject, GetObject, GetObjectAcl, PutObjectAcl, PutObjectTagging, DeleteObject.
- Backblaze B2: default bucket permissions OK; key scoped with read/write and list; Key ID = Access Key ID, Application Key = Secret; region from Endpoint field.
- Wasabi: apply policy via Wasabi docs, create access keys.
- Cloudflare R2: bucket URL under Settings > General > S3 API; API token via R2 Overview > Account Details > Manage API Tokens; needs Admin Read & Write.
- Schema columns (22): event_id, publication_name, publication_id, post_name, post_id, email, subscription_id, timestamp, event (click, delivered, processed, deferred, open, bounce, dropped, spamreport), is_verified, ip_address, user_agent, latitude, longitude, city, region, country, subscriber_timezone, url, url_host, url_path, url_query. Only geo/ip/ua/url/is_verified fields nullable.

## First-post relevance
- None directly.

## Insight lines
