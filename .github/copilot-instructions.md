# GitHub Copilot Instructions — Creator Business Hub

Follow the root `README.md` as the authoritative product specification.

## Non-negotiable rules
- DO NOT edit, reformat, rename, delete, or replace `README.md`.
- Do not change the approved stack or architecture without asking first.
- Work only on the phase/task explicitly requested by the user.
- Do not implement future-phase features early.
- Keep changes minimal, readable, and directly relevant.
- Do not add dependencies or create extra abstractions without a clear need.
- Do not fabricate dashboard data.
- Never expose secrets or use Supabase service-role credentials in browser code.
- All business data must be protected by Supabase RLS and ownership checks.
- Do not bypass security with client-side-only checks.
- Preserve existing IDs and class names when a task is styling-only.

## Workflow
1. Inspect the existing files before editing.
2. Summarize the files and changes needed for the requested task.
3. Implement only that task.
4. Run the relevant lint, type-check, and build commands if available.
5. Report files changed, commands run, results, and any remaining issue.
6. If the specification conflicts with the repository or is ambiguous, stop and ask instead of making architectural assumptions.

## Documentation
- Track progress in `docs/IMPLEMENTATION_STATUS.md`, not in the root README.
- Never claim a test passed unless you actually ran it.
