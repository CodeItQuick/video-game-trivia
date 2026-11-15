---
paths:
  - "frontend/src/**"
---

After you edit a file under `frontend/src/`, run the `better-interface` skill on each screen that the file renders.
Give it the screen and its component files, not the diff, because `better-interface` refuses a change review.
Fix each finding in the same change, or tell the user the finding and the reason that you did not fix it.
