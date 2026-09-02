export const thingsStyles = `
body { font-size: 14px; }

.sidebar {
  border-right-color: var(--border);
  background: color-mix(in srgb, var(--sidebar) 91%, transparent);
  backdrop-filter: blur(24px) saturate(1.15);
}
.window-bar { height: 58px; padding: 17px 10px 7px 12px; gap: 4px; }
.window-bar-spacer { flex: 1; }
.window-actions { display: flex; align-items: center; gap: 0; flex: none; }
#search-button { width: 30px; opacity: .72; }
.space-settings-button { position: relative; width: 28px; }
.space-settings-button.schedule-enabled { color: var(--blue); }
.space-settings-button.schedule-enabled::after { content: ''; position: absolute; top: 5px; right: 4px; width: 5px; height: 5px; border: 1px solid var(--sidebar); border-radius: 50%; background: var(--green); }
.space-controls { min-width: 0; flex: 1; }
.space-pill { min-width: 0; height: 30px; display: flex; align-items: stretch; padding: 2px; border: 1px solid var(--border-strong); border-radius: 9px; background: color-mix(in srgb, var(--surface-subtle) 52%, transparent); }
.space-segment { min-width: 0; flex: 1 1 auto; padding: 3px 7px; overflow: hidden; border: 0; border-radius: 6px; background: transparent; color: var(--muted); cursor: pointer; font-size: 11.5px; font-weight: 590; text-overflow: ellipsis; white-space: nowrap; }
.space-segment:hover { color: var(--text); }
.space-segment.active { background: var(--surface); color: var(--text); box-shadow: 0 1px 3px rgba(0,0,0,.12); }
[data-theme="dark"] .space-segment.active { background: #393a3e; }
.space-overflow { max-width: 34px; flex-basis: 34px; }
.space-title-dot { width: 6px; height: 6px; margin-right: 6px; border-radius: 50%; background: var(--space-color); }
.sidebar-nav { padding: 4px 10px 20px; }
.nav-list { gap: 0; }
.nav-list + .nav-list { margin-top: 17px; }
.nav-section-title {
  padding: 5px 10px 7px;
  font-size: 10px;
  font-weight: 670;
  letter-spacing: .065em;
}
.nav-item {
  min-height: 31px;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 490;
  letter-spacing: -.01em;
}
.nav-item:hover { background: color-mix(in srgb, var(--surface-hover) 82%, transparent); }
.nav-item.active { background: #dfe1e5; box-shadow: none; }
[data-theme="dark"] .nav-item.active { background: #303135; }
.nav-item svg { width: 17px; height: 17px; stroke-width: 2; }
.nav-item[data-view="inbox"] svg { color: #39a4ef; }
.nav-item[data-view="today"] svg { color: #f4c72c; fill: currentColor; }
.nav-item[data-view="upcoming"] svg { color: #ef4b74; }
.nav-item[data-view="anytime"] svg { color: #3bb6a8; }
.nav-item[data-view="someday"] svg { color: #c2ae62; }
.nav-item[data-view="logbook"] svg { color: #43b875; }
.nav-item[data-view="trash"] svg { color: #9a9ca0; }
.nav-item[data-view="archive"] svg { color: #a97c50; }
.nav-item.active[data-view="archive"] svg { color: #a97c50; }
.nav-item.active[data-view="inbox"] svg { color: #39a4ef; }
.nav-item.active[data-view="today"] svg { color: #f4c72c; }
.nav-item.active[data-view="upcoming"] svg { color: #ef4b74; }
.nav-item.active[data-view="anytime"] svg { color: #3bb6a8; }
.nav-item.active[data-view="someday"] svg { color: #c2ae62; }
.nav-item.active[data-view="logbook"] svg { color: #43b875; }
.nav-symbol { font-size: 16px; }
.nav-area-icon { color: #a7adb2 !important; stroke-width: 1.65 !important; }
.nav-count { font-size: 12px; }
.sidebar-footer { min-height: 48px; padding: 6px 10px 7px 14px; }
.quiet-button { font-size: 13px; }
#theme-button { display: none; }
#repeating-button.active { color: var(--blue); background: var(--surface-hover); }

.content { padding: 78px clamp(44px, 6vw, 72px) 82px; }
.content-inner { max-width: 760px; }
.view-header { margin-bottom: 24px; }
.eyebrow { display: none; }
.view-title-row { gap: 10px; }
.view-icon { width: 27px; height: 27px; color: var(--blue); stroke-width: 1.9; }
.content-inner[data-view-type="today"] .view-icon { color: var(--yellow); fill: currentColor; }
.content-inner[data-view-type="upcoming"] .view-icon { color: var(--red); }
.content-inner[data-view-type="anytime"] .view-icon { color: #3bb6a8; }
.content-inner[data-view-type="someday"] .view-icon { color: #b9a65d; }
.content-inner[data-view-type="logbook"] .view-icon { color: var(--green); }
.content-inner[data-view-type="trash"] .view-icon { color: #9a9ca0; }
.content-inner[data-view-type="archive"] .view-icon { color: #a97c50; }
.view-title-row h1 {
  font-size: clamp(30px, 3vw, 35px);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -.038em;
}
.view-subtitle { display: none; }
.content-inner:has(.progress-line) .view-subtitle {
  display: block;
  max-width: 700px;
  margin: 18px 0 0;
  color: var(--text);
  font-size: 15px;
  line-height: 1.45;
}
.filter-bar { gap: 3px; margin: 18px 0 0; }
.filter-bar .chip {
  min-height: 28px;
  padding: 3px 10px;
  border: 0;
  background: transparent;
  color: var(--muted);
  font-size: 13px;
  font-weight: 570;
}
.filter-bar .chip:hover { border: 0; background: var(--surface-subtle); color: var(--text); }
.filter-bar .chip.active { border: 0; background: #b6b9be; color: #fff; }
[data-theme="dark"] .filter-bar .chip.active { background: #5a5d63; }

.calendar-strip {
  margin: 0 0 30px;
  padding: 8px 12px;
  border-radius: 9px;
  background: #f1f2f3;
}
[data-theme="dark"] .calendar-strip { background: var(--surface-subtle); }
.calendar-event {
  grid-template-columns: 66px 3px minmax(0, 1fr);
  gap: 9px;
  min-height: 32px;
}
.calendar-time { color: var(--blue); font-size: 13px; }
.calendar-line { height: 21px; }
.calendar-title { font-size: 14px; }
.calendar-name { margin-top: 0; font-size: 11px; }

.section { margin-top: 28px; }
.section:first-of-type { margin-top: 0; }
.section-header {
  min-height: 27px;
  padding: 0 2px 4px;
  border-bottom-color: var(--border);
}
.section-header h2 { font-size: 14px; font-weight: 680; letter-spacing: -.012em; }
.section-header.heading-header h2 { color: #1877b9; }
.section-header .section-meta { font-size: 12px; }
.section-header .section-symbol { margin-left: 0; color: #76a4ce; font-size: 15px; }
.repeating-group .section-header { align-items: flex-start; }
.repeating-group .section-header h2 { margin: 0; }
.repeating-group .section-header p { margin: 2px 0 0; color: var(--muted); font-size: 11px; font-weight: 450; }
.repeating-kind-label { display: block; margin: 12px 2px 4px; color: var(--muted); font-size: 10px; font-weight: 680; letter-spacing: .06em; text-transform: uppercase; }
.repeating-empty { margin: 9px 2px 0; color: var(--muted); font-size: 12px; }
.repeat-occurrence { color: var(--blue); }
.occurrence-notice { display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 9px; margin: 2px 0 14px; padding: 11px 12px; border: 1px solid color-mix(in srgb, var(--blue) 24%, var(--border)); border-radius: 9px; background: color-mix(in srgb, var(--blue-soft) 70%, transparent); }
.occurrence-notice > svg { width: 17px; height: 17px; color: var(--blue); }
.occurrence-notice strong { font-size: 12px; }
.occurrence-notice p { margin: 3px 0 5px; color: var(--muted); font-size: 12px; line-height: 1.4; }
.repeat-summary { display: grid; gap: 2px; margin-bottom: 4px; }
.repeat-summary strong { font-size: 12px; }
.repeat-summary span { color: var(--muted); font-size: 11px; }

.task-row {
  grid-template-columns: 24px minmax(0, 1fr) 25px;
  gap: 2px;
  min-height: 39px;
  padding: 6px 2px 5px;
  border-bottom: 0;
  border-radius: 7px;
}
.task-row:hover { background: color-mix(in srgb, var(--surface-subtle) 72%, transparent); }
.task-row.selected,
.task-row.bulk-selected { background: var(--blue-soft); }
.task-chevron { display: none; }
.check-button { width: 19px; height: 19px; margin-top: 0; }
.check-visual { width: 15px; height: 15px; border-width: 1.35px; border-radius: 50%; }
.check-button:hover .check-visual { border-color: var(--blue); background: transparent; box-shadow: none; }
.task-title { font-size: 14px; font-weight: 520; line-height: 1.25; letter-spacing: -.006em; }
.task-notes-preview { margin-top: 1px; font-size: 12px; line-height: 1.25; }
.task-meta { gap: 5px; margin-top: 1px; font-size: 11px; line-height: 1.2; }
.meta-item svg { width: 12px; height: 12px; }
.tag-dot { display: none; }
.task-select { margin-top: -4px; }
.quick-add-row {
  grid-template-columns: 24px 1fr;
  gap: 2px;
  min-height: 42px;
  padding: 6px 2px;
  border-bottom: 0;
}
.quick-add-dot { width: 16px; height: 16px; border-radius: 50%; }
.section-add {
  min-height: 33px;
  padding: 5px 3px;
  border-bottom: 0;
  color: var(--muted);
  opacity: .72;
}
.section-add:hover { background: transparent; opacity: 1; }

.magic-add {
  left: 50%;
  bottom: 7px;
  width: 38px;
  height: 38px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  color: var(--text);
  box-shadow: none;
  transform: translateX(-50%);
  backdrop-filter: blur(12px);
}
.magic-add:hover { border-color: var(--border); background: var(--surface-subtle); box-shadow: none; transform: translateX(-50%) scale(1.04); }
.magic-add:active { transform: translateX(-50%) scale(.94); }
.magic-add.dragging { transform: translateX(-50%) scale(.92); }
.magic-add svg { width: 19px; height: 19px; stroke-width: 1.65; }

.app-shell.inspector-open { grid-template-columns: var(--sidebar-width) minmax(380px, 1fr) 0; }
.inspector {
  position: fixed;
  z-index: 40;
  top: 44px;
  right: 44px;
  bottom: 44px;
  width: min(520px, calc(100vw - var(--sidebar-width) - 88px));
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 28px 78px rgba(15, 18, 22, .22), 0 4px 17px rgba(15, 18, 22, .1);
  opacity: 0;
  transform: translateY(10px) scale(.986);
}
.inspector-open .inspector { opacity: 1; transform: translateY(0) scale(1); }
.inspector-scroll { padding: 24px 30px 32px; }
.inspector-top { margin-bottom: 16px; background: var(--surface); }
.inspector-title { min-height: 38px; font-size: 23px; font-weight: 680; }
.inspector-notes { min-height: 72px; margin-top: 8px; color: var(--text); font-size: 14px; }
.note-tools { display: flex; gap: 14px; }
.detail-group { margin-top: 15px; padding-top: 13px; }
.detail-label { margin-bottom: 7px; text-transform: none; letter-spacing: 0; font-size: 12px; font-weight: 630; }
.schedule-chips { gap: 4px; }
.schedule-chips .chip { padding: 5px 8px; }
.inspector-actions { margin-top: 18px; }

.weekday-short { display: none; }
@media (max-width: 1040px) {
  :root { --sidebar-width: 260px; }
  .content { padding-right: 48px; padding-left: 48px; }
  .inspector { right: 24px; width: min(540px, calc(100vw - var(--sidebar-width) - 48px)); }
}

@media (max-width: 820px) {
  :root { --sidebar-width: 286px; }
  .app-shell,
  .app-shell.inspector-open { display: block; }
  .sidebar { width: min(300px, 82vw); background: var(--sidebar); backdrop-filter: none; }
  .window-bar { height: 52px; padding: 6px 7px; gap: 3px; }
  .sidebar-close:focus-visible { outline-offset: -4px; }
  .space-segment { padding-right: 6px; padding-left: 6px; }
  .space-settings-button { width: 30px; }
  .sidebar-nav { padding: 4px 8px 14px; }
  .nav-list + .nav-list { margin-top: 14px; }
  .nav-section-title { padding: 4px 9px 5px; }
  .nav-item { min-height: 38px; padding: 5px 9px; font-size: 15px; }
  .sidebar-footer { min-height: 50px; padding: 5px 9px 6px 12px; }
  .mobile-header {
    height: calc(52px + var(--safe-area-top));
    padding: calc(4px + var(--safe-area-top)) 6px 4px;
    border-bottom: 0;
    background: color-mix(in srgb, var(--surface) 94%, transparent);
  }
  .mobile-brand { opacity: 0; pointer-events: none; }
  .mobile-header .icon-button { width: 42px; height: 42px; }
  .mobile-header .icon-button:focus-visible { outline-offset: -4px; }
  .content {
    padding: calc(72px + var(--safe-area-top)) 20px calc(82px + var(--safe-area-bottom));
  }
  .content-inner { max-width: 680px; }
  .view-header { margin-bottom: 22px; padding: 0; }
  .view-title-row { align-items: flex-start; gap: 8px; }
  .view-icon { width: 26px; height: 26px; margin-top: 4px; }
  .view-title-row h1 { min-width: 0; font-size: 33px; overflow-wrap: anywhere; }
  .header-actions { align-self: flex-start; margin-top: -4px; }
  .view-subtitle,
  .content-inner:has(.progress-line) .view-subtitle { display: none; }
  .filter-bar {
    flex-wrap: nowrap;
    margin-top: 16px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .filter-bar::-webkit-scrollbar { display: none; }
  .calendar-strip { margin-bottom: 24px; }
  .section { margin-top: 25px; }
  .section-header { min-height: 27px; padding-bottom: 4px; }
  .task-row {
    grid-template-columns: 29px minmax(0, 1fr);
    gap: 0;
    min-height: 45px;
    padding: 7px 1px 6px;
  }
  .task-main { min-height: 32px; }
  .check-button { width: 40px; height: 40px; margin: -9px 0 -9px -10px; }
  .check-visual { width: 17px; height: 17px; }
  .task-select {
    position: absolute;
    top: 7px;
    right: 2px;
    display: grid;
    width: 30px;
    height: 30px;
    margin: 0;
    border: 1px solid var(--border-strong);
    background: var(--surface);
    opacity: .72;
  }
  .task-select svg { width: 14px; height: 14px; }
  .task-row:focus-within .task-select,
  .task-select.active { opacity: 1; }
  .task-select.active { border-color: var(--blue); }
  .task-main { padding-right: 34px; }
  .task-title { font-size: 16px; }
  .task-notes-preview { font-size: 13px; }
  .task-meta { font-size: 12px; }
  .section-add { display: none; }
  .empty-state + .section .section-add { display: flex; color: var(--muted); opacity: .9; }
  .quick-add-row { min-height: 44px; padding: 6px 1px; border-bottom: 0; }
  .empty-state { display: block; padding: 54px 14px 30px; }
  .empty-state svg { width: 36px; height: 36px; margin-bottom: 12px; }
  .empty-state h2 { font-size: 17px; }
  .empty-state p { font-size: 13px; }
  .magic-add {
    top: auto;
    right: 20px;
    bottom: calc(20px + var(--safe-area-bottom));
    left: auto;
    width: 52px;
    height: 52px;
    border: 0;
    border-radius: 50%;
    background: var(--blue);
    color: #fff;
    box-shadow: 0 8px 23px color-mix(in srgb, var(--blue) 38%, transparent);
    transform: none;
  }
  .magic-add:hover { border: 0; background: var(--blue); box-shadow: 0 10px 26px color-mix(in srgb, var(--blue) 42%, transparent); transform: translateY(-1px) scale(1.03); }
  .magic-add:active,
  .magic-add.dragging { transform: scale(.94); }
  .inspector {
    position: fixed;
    inset: 0 0 0 auto;
    width: min(430px, 100vw);
    border: 0;
    border-radius: 0;
    box-shadow: var(--shadow);
    opacity: 1;
    transform: translateX(102%);
  }
  .inspector-open .inspector { transform: translateX(0); }
  .inspector-scroll {
    padding: calc(14px + var(--safe-area-top)) 18px calc(22px + var(--safe-area-bottom));
  }
  .inspector-top { margin: 0 0 10px; padding: 0 0 4px; }
  .inspector-title { min-height: 36px; font-size: 22px; line-height: 1.2; }
  .inspector-notes { min-height: 58px; margin-top: 5px; resize: none; font-size: 15px; line-height: 1.4; }
  .note-tools { min-height: 28px; gap: 12px; }
  .markdown-toggle { min-height: 28px; font-size: 11px; }
  .detail-group {
    display: grid;
    grid-template-columns: 82px minmax(0, 1fr);
    gap: 6px 10px;
    align-items: center;
    margin-top: 0;
    padding: 10px 0;
  }
  .detail-label { grid-column: 1; margin: 0; font-size: 12px; }
  .detail-group > :not(.detail-label) { grid-column: 2; }
  .schedule-chips {
    flex-wrap: wrap;
    gap: 5px;
    overflow: visible;
  }
  .schedule-chips .chip { min-height: 34px; padding: 4px 8px; white-space: nowrap; }
  .detail-row:has(.inline-add) { grid-template-columns: minmax(0, 1fr) auto; margin-top: 0 !important; }
  .detail-select,
  .detail-input,
  .tag-picker summary { min-height: 38px; height: 38px; font-size: 15px; }
  .checklist { gap: 2px; }
  .checklist-item { min-height: 38px; }
  .checklist-item input[type="text"] { min-height: 36px; font-size: 15px; }
  .checklist-add { min-height: 30px; margin-top: 2px; }
  .repeat-grid { grid-template-columns: 1fr 1fr; }
  .inspector-actions { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-top: 12px; padding-top: 2px; }
  .inspector-actions .button,
  .inspector-actions .danger-button { min-height: 40px; padding: 7px 9px; font-size: 12px; }
}

@media (max-width: 520px) {
  .content { padding-right: 16px; padding-left: 16px; }
  .calendar-strip { margin-right: -2px; margin-left: -2px; padding: 9px 10px; }
  .calendar-event { grid-template-columns: 64px 3px minmax(0, 1fr); }
  .section-header h2 { font-size: 14px; }
  .inspector-scroll { padding-right: 15px; padding-left: 15px; }
  .detail-group { grid-template-columns: 72px minmax(0, 1fr); gap: 5px 8px; }
}

@media (max-width: 820px) {
  .weekday-long { display: none; }
  .weekday-short { display: inline; }
}

`;
