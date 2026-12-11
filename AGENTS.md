# Project Architecture
- Keep public portfolio sections on one scrollable route and isolate owner tools behind authentication because the public site must remain browseable while edits stay private.
- Store portfolio content in Lovable Cloud and secure writes with owner-role checks because owner edits must persist and cannot be trusted to browser-only state.
- Keep portfolio sections data-driven through one shared content model because dashboard edits must render on the public page without duplicating section data.
