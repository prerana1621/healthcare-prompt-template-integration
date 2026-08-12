# Healthcare Prompt Template Integration

Adds ready-to-use healthcare prompt templates to the AI Agent configuration page.

## Files

### `constants/promptTemplates.js`
New file containing:
- Hospital
- Clinic
- Diagnostic Center

Place it in:

`src/constants/promptTemplates.js`

### `components/EditAgentPage.jsx`
Updated Agent Edit page with:
- Prompt Template selector
- Template prompt display and editing
- Template selection connected to the agent's system prompt
- Saved template restoration when editing an existing agent

Place it in the corresponding `EditAgentPage.jsx` location in the project.

## Integration

1. Add `promptTemplates.js` to the existing `src/constants/` folder.
2. Add/merge the changes from `EditAgentPage.jsx` into the existing Agent Edit page.
3. Ensure the `PROMPT_TEMPLATES` import path matches the project's folder structure.
4. No backend changes are required.