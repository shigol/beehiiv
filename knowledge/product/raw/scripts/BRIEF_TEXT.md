# Brief: text-only reading of beehiiv support articles

Same goal and note template as /tmp/claude-0/s1/scripts/BRIEF.md (read it for the template and rules), with these changes:
- Read the article text at /tmp/claude-0/s1/work_md/<id>/article.md. Do NOT open images (Eugene chose text-only for these articles).
- In the header write "Images: <n> (not read, text-only pass)" and omit the "What the images add" section.
- To save tokens, read several articles in parallel (multiple Read calls in one message), then write the notes.
- Write each note to /tmp/claude-0/s1/notes/<id>.md. Final reply: one line per article "<id> ok".
