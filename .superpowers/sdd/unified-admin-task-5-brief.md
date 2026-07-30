### Task 5: Audit Activity and Settings

**Files:**
- Create: `components/features/admin/AdminAuditTimeline.tsx`
- Create: `components/features/admin/AdminSettingsPanel.tsx`
- Create: `components/features/admin/admin-audit-settings.test.mjs`
- Create: `app/admin/audit-logs/page.tsx`
- Create: `app/admin/settings/page.tsx`

**Interfaces:**
- Consumes: `adminPreviewFixtures.auditLogs`, `adminPreviewFixtures.settings`
- Produces: `AdminAuditTimeline({ entries })`, `AdminSettingsPanel({ settings })`

- [ ] **Step 1: Write the failing audit/settings test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('audit and settings are complete safe preview destinations', () => {
  const audit = fs.readFileSync('components/features/admin/AdminAuditTimeline.tsx', 'utf8');
  const settings = fs.readFileSync('components/features/admin/AdminSettingsPanel.tsx', 'utf8');
  for (const label of ['Audit Activity', 'Actor', 'Action', 'Target', 'Risk']) {
    assert.match(audit, new RegExp(label));
  }
  for (const label of ['Platform settings', 'Enrollment', 'Moderation', 'Notifications', 'Payouts', 'Preview only']) {
    assert.match(settings, new RegExp(label));
  }
  assert.match(settings, /disabled/);
  assert.doesNotMatch(settings, /toast\.success|Saved successfully/);
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-audit-settings.test.mjs
```

Expected: FAIL because the components do not exist.

- [ ] **Step 3: Implement Audit Activity**

Render a chronological daisyUI `timeline` on wide screens and stacked event cards on narrow screens. Every item includes actor, action, target, formatted date/time, and a text risk badge. Empty entries render `No audit events to show`. Filters are labelled preview controls.

- [ ] **Step 4: Implement Settings**

Render four grouped daisyUI cards: Enrollment, Moderation, Notifications, and Payouts. Inputs reflect fixture values and are `disabled`. Add visible copy: `Preview only — these settings are not connected to platform persistence.` Do not render a Save button or success notification.

- [ ] **Step 5: Compose route pages**

Use:

```tsx
return <AdminAuditTimeline entries={adminPreviewFixtures.auditLogs} />;
```

```tsx
return <AdminSettingsPanel settings={adminPreviewFixtures.settings} />;
```

- [ ] **Step 6: Run test and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-audit-settings.test.mjs
```

Expected: PASS.

- [ ] **Step 7: Commit Task 5**

```powershell
git add -- components/features/admin/AdminAuditTimeline.tsx components/features/admin/AdminSettingsPanel.tsx components/features/admin/admin-audit-settings.test.mjs app/admin/audit-logs/page.tsx app/admin/settings/page.tsx
git commit -m "Build admin audit and settings screens"
```

---

