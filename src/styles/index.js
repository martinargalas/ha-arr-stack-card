// CSS pro arr-stack-card
import { TOKEN_CSS } from './tokens.js';

export const STYLES = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      /* ── macOS color tokens + user-overridable design tokens ── */
      :host {
        --mac-red:    rgb(var(--arr-error-rgb, 255, 69, 58));
        --mac-yellow: #ffd60a;
        --mac-blue:   rgb(var(--arr-accent-rgb, 10, 132, 255));
        --mac-green:  rgb(var(--arr-success-rgb, 48, 209, 88));
        --mac-gray:   #8E8E93;
        --mac-orange: rgb(var(--arr-warning-rgb, 255, 149, 0));

        /* Status colours are read straight from the public tokens; the
           per-column roles live in tokens.js */
        --card-bg:        rgba(255,255,255,0.05);
        --accent:         rgb(var(--arr-accent-rgb, 10, 132, 255));
        --accent-rgb:     var(--arr-accent-rgb, 10, 132, 255);

        color: rgb(var(--_fg, 255, 255, 255));
        font-family: -apple-system, 'SF Pro Display', 'Segoe UI', system-ui, sans-serif;
        display: block;
        margin: 0 !important;
        padding: 0 !important;
      }

      /* ════════════════════════════════════
         OUTER CARD
      ════════════════════════════════════ */
      .card { width: 100%; background: transparent; margin: 0; }
      /* The card's own header on a phone (phone_header): held at the top of
         the screen as the page scrolls, over the columns; over the windows
         too while one has it */
      .card > arr-stack-search[own] { display: block; position: sticky; top: var(--arr-own-hdr-top, 0px); z-index: 6; }
      /* The gap under it is the columns': the shared sheet holds every host's
         margin at 0 (!important), the header's own too */
      .card > arr-stack-search[own] + .card-body { margin-top: 10px; }
      .card > arr-stack-search[own][taking] { z-index: 1001; }
${TOKEN_CSS}
      /* ── Column header ── */
      .col-hdr {
        display: flex; align-items: center; gap: 14px;
        margin-bottom: 8px;
        padding: 0 4px;
      }

      .col-hdr-title {
        font-size: 14px; font-weight: 700;
        color: rgba(var(--_hd, 255, 255, 255), 1);
        white-space: nowrap;
      }

      .col-hdr-line {
        flex: 1; height: 6px;
        border-radius: 999px;
        background: rgba(var(--_hdl, 255, 255, 255), calc(0.55 * var(--_a-line, 1)));
        margin-left: 10px;
      }

      .col-hdr > ha-icon {
        color: rgba(var(--_hd, 255, 255, 255), 1);
        flex-shrink: 0;
      }

      .dot-online {
        width: 7px; height: 7px; border-radius: 50%;
        background: var(--mac-green); box-shadow: 0 0 6px rgba(var(--arr-success-rgb, 48, 209, 88), 0.8);
        flex-shrink: 0;
      }

      /* ════════════════════════════════════
         BODY GRID
      ════════════════════════════════════ */
      .card-body {
        display: grid;
        grid-template-columns: 2fr 3fr;
        gap: var(--arr-gap, 12px);
        padding: var(--arr-card-padding, 0 12px 8px);
      }
      .card-body.no-downloads { grid-template-columns: 1fr; }
      .card-body.no-downloads .col-left { display: none; }
      .card-body.swap-sides { grid-template-columns: 3fr 2fr; }
      .card-body.swap-sides .col-left  { order: 2; }
      .card-body.swap-sides .col-right { order: 1; }
      @media (max-width: 900px) {
        .card-body.swap-sides { grid-template-columns: 1fr; }
      }

      /* A search from a pop-up header, columns stacked: the results come
         straight under the field (see _searchFocus) */
      @media (max-width: 900px) {
        .card-body.search-focus .col-left { display: none; }
      }

      /* ── Glass outer panel ── */
      .col {
        position: relative;
        padding: var(--_pad, 7px 15px);
        min-width: 0; overflow: clip;
        border-radius: var(--_radius, 34px);
        display: flex; flex-direction: column;
        background: var(--_bg, var(--card-bg));
        backdrop-filter: var(--_blur, blur(35px) saturate(100%));
        -webkit-backdrop-filter: var(--_blur, blur(35px) saturate(100%));
        border: var(--_border, 1px solid rgba(var(--_line, 255, 255, 255), calc(0.25 * var(--_a-line, 1))));
        box-shadow: var(--_elev,
          0 15px 25px rgba(var(--_shadow, 0, 0, 0), 0.08),
          inset 0 2px 3px rgba(var(--_shadow, 0, 0, 0), 0.03));
      }

      .col::before {
        content: "";
        position: absolute; inset: 0; border-radius: var(--_radius, 34px);
        background: linear-gradient(
          120deg,
          rgba(255,255,255,0.55),
          rgba(255,255,255,0.15) 25%,
          rgba(255,255,255,0.05) 50%,
          transparent 70%
        );
        opacity: var(--_shine, 0.35); pointer-events: none; z-index: 0;
      }

      .col > * { position: relative; z-index: 1; }

      /* Liquid glass (render/liquid.js): canvases in a layer under the columns,
         and a column whose glass they draw drops its CSS glass — keeping only
         its lift off the wallpaper */
      .card-body { position: relative; }
      .lq-layer { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: visible; }
      .lq-layer canvas.lq { position: absolute; pointer-events: none; }
      .lg-on {
        background: none !important; border-color: transparent !important;
        backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
        box-shadow: 0 12px 32px rgba(var(--_shadow, 0, 0, 0), 0.14), 0 2px 6px rgba(var(--_shadow, 0, 0, 0), 0.06) !important;
      }
      .lg-on::before { opacity: 0 !important; }

      /* The column's own text colour, so what inherits it — MDI icons, text
         no rule colours — follows the text token too. */
      .col { color: rgb(var(--_fg, 255, 255, 255)); }

      /* Every app icon sits in one of these (see _appIcon). Without a token
         set it is an invisible box the size of the icon. */
      .app-ico { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; line-height: 0; }
      /* Glyphs on the columns' buttons and paging arrows. No fallback: unset,
         a glyph is the colour of its button, as before. */
      .col :is(.action-btn, .tb, .sb, .pg-btn, .rp-btn, .dc-chev, .sv-chev, .cal-hdr-btn, .search-bar-clear) :is(svg, ha-icon),
      .col .search-bar-icon { color: rgb(var(--_btn-ico)); }

      .col .app-ico {
        /* No fallback on purpose: color inherits, so an unset token leaves
           each icon the colour of what it sits in, as before */
        color: rgb(var(--_icon));
        background: var(--_icon-bg, transparent);
        border-radius: var(--_icon-r, 0);
        padding: var(--_icon-pad, 0);
      }
      /* A real logo drawn in one colour: the logo is the mask, the colour the fill */
      .app-ico-mask {
        display: block; background-color: currentColor;
        -webkit-mask: var(--ico-url) center / contain no-repeat;
        mask: var(--ico-url) center / contain no-repeat;
      }

      /* ════════════════════════════════════
         SECTION LABEL
      ════════════════════════════════════ */
      .divider    { height: 1px; background: rgba(var(--_fill, 255, 255, 255), calc(0.18 * var(--_a-line, 1))); margin: 9px 0; }
      .spacer     { height: 16px; }
      /* Between the right panel's categories */
      .spacer-sm  { height: var(--arr-section-gap, 8px); }
      /* Every category stands as tall as the tallest one on the page, so the
         headings line up at the same height whichever page is shown and the
         card does not resize as you page through it. The measurement lives in
         --sec-min-h on the column; see _syncSecHeights. */
      .sec-card:not(.sec-search) { min-height: var(--sec-min-h, 0px); }
      /* And the block of categories keeps a full page's height, so the last
         page — which usually holds fewer of them — ends where the others do.
         Both live on the column, which no render replaces; written on the
         sections themselves they were lost with the next repaint. */
      .rp-sections { min-height: var(--sec-wrap-h, auto); }

      .sec { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }

      .sec-icon {
        width: 23px; height: 23px;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0; transform: translateY(0px);
      }

      .sec-title {
        font-size: 12px; font-weight: 700;
        text-transform: uppercase; letter-spacing: 0.09em;
        color: rgba(var(--_hd, 255, 255, 255), 1);
        text-shadow: 0 1px 3px rgba(var(--_shadow, 0, 0, 0), 0.3);
      }

      .sec-badge {
        font-size: 9px; font-weight: 700;
        padding: 1px 6px; border-radius: 7px;
        margin-left: auto;
        color: rgba(var(--_pill-fg, 255, 255, 255), 1);
        text-shadow: 0 1px 3px rgba(var(--_shadow, 0, 0, 0), 0.4);
      }
      .sec-page-ind {
        font-size: 10px; font-weight: 500;
        color: rgba(var(--_fg2, 255, 255, 255), 0.38);
        white-space: nowrap; letter-spacing: 0.3px;
        margin-left: auto;
      }
      .sec-page-ind + .sec-badge { margin-left: 8px; }
      .sec-page-sep { margin: 0 2px; opacity: 0.55; }

      /* ════════════════════════════════════
         DISK CHIPS
      ════════════════════════════════════ */
      .vpn-bar {
        display: flex; align-items: center; gap: 8px;
        border-radius: 999px; padding: 8px 10px;
        font-size: 12px; font-weight: 500;
        background: rgba(var(--_btn-bg, 255,255,255), calc(0.08 * var(--_a-box, 1)));
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.18 * var(--_a-line, 1)));
      }
      .vpn-bar-online  { color: rgb(var(--arr-success-rgb, 74, 222, 128)); }
      .vpn-bar-offline { color: rgb(var(--arr-error-rgb, 248, 113, 113)); }
      .vpn-bar-label   { flex: 1; }

      .disk-row { display: flex; gap: 6px; }

      .disk-chip {
        flex: 1; border-radius: 12px; padding: 7px 10px;
        position: relative; overflow: hidden;
        background: rgba(var(--_fill, 255, 255, 255), calc(0.08 * var(--_a-box, 1)));
      }

      .disk-chip::before {
        content: ""; position: absolute; inset: 0; border-radius: 12px;
        background: linear-gradient(
          120deg,
          rgba(255,255,255,0.45),
          rgba(255,255,255,0.10) 30%,
          rgba(255,255,255,0.02) 60%
        );
        opacity: 0.35; pointer-events: none;
      }

      .disk-chip::after {
        content: ""; position: absolute; inset: 0; border-radius: 12px;
        box-shadow:
          inset 0 0 0 0.5px rgba(255,255,255,0.18),
          inset 0 0 20px rgba(255,255,255,0.08);
        pointer-events: none;
      }

      .disk-chip > * { position: relative; z-index: 1; }

      .dc-label {
        font-size: 10px; font-weight: 700; text-transform: uppercase;
        letter-spacing: 0.06em; color: rgba(var(--_fg, 255, 255, 255), 1); margin-bottom: 2px;
        text-shadow: 0 1px 4px rgba(var(--_shadow, 0, 0, 0), 0.6);
      }

      .dc-val {
        font-size: 16px; font-weight: 800; line-height: 1; margin-bottom: 3px;
        text-shadow: 0 1px 6px rgba(var(--_shadow, 0, 0, 0), 0.5);
      }
      .dc-val span { text-shadow: 0 1px 4px rgba(var(--_shadow, 0, 0, 0), 0.5); }

      /* Total speed: the download and upload pills side by side, the upload one
         under the other when a phone's half-width tile has no room for both —
         it used to be cut off at the tile's edge */
      .speed-pills { display: flex; flex-wrap: wrap; gap: 4px 6px; align-items: center; }
      .speed-pills > span { white-space: nowrap; }
      .dc-sub .nw { white-space: nowrap; }

      .dc-sub {
        font-size: 11px; color: rgba(var(--_fg, 255, 255, 255), 1);
        text-shadow: 0 1px 4px rgba(var(--_shadow, 0, 0, 0), 0.6);
        line-height: 1.5;
      }

      .vpn-shield { flex-shrink: 0; margin-left: -2px; }
      .vpn-shield-ok   { color: rgba(var(--arr-success-rgb, 48, 209, 88), 0.90); }
      .vpn-shield-fail { color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.90); }
      .vpn-shield-unk  { color: rgba(var(--_fg3, 255, 255, 255), 0.30); }

      .mbar { height: 2px; background: rgba(var(--_fill, 255, 255, 255), calc(0.18 * var(--_a-track, 1))); border-radius: 1px; overflow: hidden; margin-top: 3px; }
      .mbar-fill { height: 100%; border-radius: 1px; }

      .rf-disk-chip { margin-bottom: 8px; }
      .rf-disk-inner { display: flex; justify-content: space-between; align-items: flex-start; }
      .rf-disk-left { flex: 1; min-width: 0; }
      .rf-disk-right { text-align: right; margin-left: 10px; flex-shrink: 0; max-width: 55%; }
      .dc-root-path { font-size: 10px; color: rgba(var(--_fg, 255, 255, 255), 0.6); font-weight: 600; line-height: 1.35; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .disk-chip.dc-pageable { padding: 0; }
      .stream-badge { font-size: 9px; font-weight: 800; padding: 1px 4px; border-radius: 3px; letter-spacing: 0.04em; vertical-align: middle; }
      .stream-badge-plex { background: rgba(229,160,13,0.75); color: rgb(var(--_ptx, 255, 255, 255)); border: 1px solid rgba(229,160,13,0.35); }
      .stream-badge-jf   { background: rgba(0,164,220,0.75);  color: rgb(var(--_ptx, 255, 255, 255)); border: 1px solid rgba(0,164,220,0.35); }
      .stream-badge-emby { background: rgba(82,182,92,0.75);  color: rgb(var(--_ptx, 255, 255, 255)); border: 1px solid rgba(82,182,92,0.35); }
      .stream-badge-kodi { background: rgba(23,154,215,0.75); color: rgb(var(--_ptx, 255, 255, 255)); border: 1px solid rgba(23,154,215,0.35); }
      .stream-prog-track { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: rgba(var(--_fill, 255, 255, 255), calc(0.15 * var(--_a-track, 1))); z-index: 2; }
      .stream-prog-fill  { height: 100%; background: rgba(229,160,13,0.9); border-radius: 0 1px 0 0; transition: width 0.5s linear; }
      .stream-paused img { filter: brightness(0.55) saturate(0.4); }
      .stream-paused-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 2; color: rgba(var(--_ptx, 255, 255, 255), 0.9); }
      .stream-device-tag { position: absolute; top: 6px; left: 6px; z-index: 2; background: rgba(var(--_shade, 0, 0, 0), calc(0.62 * var(--_a-tag, 1))); backdrop-filter: blur(4px); color: rgba(var(--_ptx,255,255,255),0.85); font-size: 9px; font-weight: 700; padding: 2px 5px; border-radius: 4px; display: inline-flex; align-items: center; gap: 2px; pointer-events: none; }
      /* Dynamic range of what is playing — the one thing on a stream card that
         describes the picture rather than the title, so it is tinted apart. */
      .stream-hdr-tag { position: absolute; bottom: 6px; right: 6px; z-index: 2; background: rgba(var(--_shade, 0, 0, 0), calc(0.62 * var(--_a-tag, 1))); backdrop-filter: blur(4px); color: #ffd166; border: 1px solid rgba(255,209,102,0.35); font-size: 8px; font-weight: 800; letter-spacing: 0.4px; padding: 1px 4px; border-radius: 3px; pointer-events: none; }
      /* Dolby Vision is black and gold everywhere it appears; the card says so
         in type rather than in somebody else's logo. */
      .stream-hdr-tag.hdr-dv, .pp-hdr-chip.hdr-dv { background: rgba(8,8,10,0.92); color: #e8c469; border-color: rgba(232,196,105,0.5); letter-spacing: 1px; }
      .stream-hdr-tag.hdr-hlg, .pp-hdr-chip.hdr-hlg { color: rgba(255,209,102,0.72); border-color: rgba(255,209,102,0.22); }
      /* A badge carrying a mark is the mark and its breathing room, nothing
         else — no letter spacing to fight the drawing. */
      /* On a tile the mark sits in the text block above the title, so it is
         part of the line rather than something laid over the artwork. */
      .stream-hdr-tag.stream-hdr-line { position: static; display: inline-flex; align-items: center; bottom: auto; right: auto; backdrop-filter: none; background: rgba(var(--_shade, 0, 0, 0), calc(0.35 * var(--_a-tag, 1))); }
      /* A mark is a drawing, not a line of text: no letter spacing to fight it,
         no line box to push it off centre, and room to breathe on either side. */
      .stream-hdr-tag.hdr-logo, .pp-hdr-chip.hdr-logo, .pp-fi-chip.hdr-logo {
        letter-spacing: 0; line-height: 0; display: inline-flex;
        align-items: center; justify-content: center;
      }
      .stream-hdr-tag.hdr-logo, .pp-hdr-chip.hdr-logo { padding: 3px 6px; }
      /* HDR10 and HDR10+ are drawn inside their own outline; a capsule around
         that reads as two borders, so the badge steps back and shows the mark. */
      .hdr-logo.hdr-bare { border: none; background: none; padding: 0; backdrop-filter: none; }
      .stream-hdr-tag.hdr-logo.hdr-bare { color: rgba(var(--_ptx, 255, 255, 255), 0.95); filter: drop-shadow(0 1px 2px rgba(var(--_shadow, 0, 0, 0), 0.75)); }
      .stream-hdr-tag.hdr-logo { color: rgba(var(--_ptx, 255, 255, 255), 0.92); }
      .stream-hdr-tag.hdr-logo.hdr-dv, .pp-hdr-chip.hdr-logo.hdr-dv { color: #e8c469; }
      .pp-hdr-chip { display: inline-flex; align-items: center; font-size: 9px; font-weight: 800; letter-spacing: 0.6px; padding: 2px 6px; border-radius: 4px; color: #ffd166; border: 1px solid rgba(255,209,102,0.35); background: rgba(255,209,102,0.08); }
      /* How the stream travels — source, method, what arrives, and the rate.
         Each piece stays whole so a narrow tile wraps between them. */
      /* How the stream travels, third in the stack of tags on the poster:
         device, who, how. Same glass as the two above. */
      .stream-tech-tag { position: absolute; top: 50px; left: 6px; z-index: 2; background: rgba(var(--_shade, 0, 0, 0), calc(0.62 * var(--_a-tag, 1))); backdrop-filter: blur(4px); color: rgba(var(--_ptx,255,255,255),0.85); font-size: 9px; font-weight: 700; padding: 2px 5px; border-radius: 4px; display: inline-flex; align-items: center; gap: 3px; pointer-events: none; max-width: calc(100% - 12px); overflow: hidden; }
      .stream-tech-tag.stream-tech-up { top: 28px; }
      /* The method alone takes the colour, by what it costs the server: free,
         cheap, busy. The icon and the figures stay the glass's own. */
      .stream-tech-direct    .stream-tech-m { color: rgb(var(--arr-success-rgb, 48, 209, 88)); }
      .stream-tech-stream    .stream-tech-m { color: rgb(var(--arr-info-rgb, 90, 200, 250)); }
      .stream-tech-transcode .stream-tech-m { color: rgb(var(--arr-warning-rgb, 255, 159, 10)); }
      .stream-tech-txt { display: flex; flex-direction: column; min-width: 0; line-height: 1.2; }
      .stream-tech-txt > span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .stream-tech-rate { font-size: 8px; font-weight: 600; opacity: 0.7; }
      .stream-user-tag { position: absolute; top: 28px; left: 6px; z-index: 2; background: rgba(var(--_shade, 0, 0, 0), calc(0.62 * var(--_a-tag, 1))); backdrop-filter: blur(4px); color: rgba(var(--_ptx,255,255,255),0.92); font-size: 9px; font-weight: 700; padding: 2px 5px; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; pointer-events: none; max-width: calc(100% - 12px); overflow: hidden; }
      .popup-ctrl-btn { background: rgba(var(--_fill, 255, 255, 255), 0.08); border: none; border-radius: 50%; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: rgba(var(--_fg, 255, 255, 255), 0.85); transition: background 0.15s; }
      .popup-ctrl-btn:hover { background: rgba(var(--_fill, 255, 255, 255), 0.16); }
      .popup-ctrl-btn-main { width: 56px; height: 56px; background: rgba(229,160,13,0.2); }
      .popup-ctrl-btn-main:hover { background: rgba(229,160,13,0.35); }
      .stream-seek-wrap:hover .stream-prog-fill { background: rgba(229,160,13,1); }

      .dc-pageable { display: flex; align-items: stretch; justify-content: space-between; }
      .dc-page-content { flex: 1; min-width: 0; padding: 7px 4px; }
      .dc-chev { background: none; border: none; color: rgba(var(--_fg, 255, 255, 255), 0.55); cursor: pointer; padding: 7px 3px; display: flex; align-items: center; flex-shrink: 0; }
      .dc-chev:disabled { opacity: 0.18; cursor: default; }

      /* ════════════════════════════════════
         CLIENT HEADER
      ════════════════════════════════════ */
      .client-hd {
        display: flex; align-items: center; gap: 14px;
        margin-bottom: 8px;
      }

      .client-hd ha-icon {
        color: rgba(var(--_hd, 255, 255, 255), 1); flex-shrink: 0;
      }

      .client-hd .col-hdr-line {
        background: rgba(33,33,33,0.10);
      }

      .cl-name {
        font-size: 15px; font-weight: 700;
        color: rgba(var(--_hd, 255, 255, 255), 1);
        white-space: nowrap;
      }

      .cl-speed { font-size: 12px; font-weight: 800; }

      .sort-btns { margin-left: auto; display: flex; gap: 3px; }
      /* Each the same width, its glyph in the middle; the order's arrow only
         on the chosen one — held hidden on the rest, it pushed their glyphs
         off centre */
      /* A set height, not one from the glyph's line: an odd 21px in a 29px
         track left one pixel more below than above once the card was scaled */
      .sort-btns { align-items: center; }
      .sort-btns .sb { flex: 1 1 0; min-width: 36px; height: 22px; padding-top: 0; padding-bottom: 0; box-sizing: border-box; }
      .sort-btns .sb:not(.on) .sb-dir { display: none; }

      .sb {
        display: inline-flex; align-items: center; justify-content: center; gap: 1px;
        font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 20px;
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.30 * var(--_a-line, 1))); background: rgba(var(--_fill, 255, 255, 255), calc(0.12 * var(--_a-ctl, 1)));
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.85); cursor: pointer;
        backdrop-filter: blur(8px);
      }
      .sb ha-icon { display: flex; align-items: center; justify-content: center; }

      .sb.on {
        background: rgba(var(--accent-rgb), calc(0.30 * var(--_a-ctl, 1))); border-color: rgba(var(--accent-rgb),0.55);
        color: rgba(var(--_btn-fg, 255, 255, 255), 1);
      }

      .sb:active { transform: scale(0.88); }

      /* A second qBittorrent or SABnzbd: one button before the sort buttons
         steps through both → 1 → 2, and a row's label says whose it is while
         both are shown */
      .sort-btns.dl-inst-btns { margin-left: 0; flex-shrink: 0; }
      .sort-btns.dl-inst-btns .sb { min-width: 26px; padding-left: 6px; padding-right: 6px; flex: 0 0 auto; }
      .col-hdr .sort-btns.dl-inst-btns + .sort-btns { margin-left: 0; }
      /* Three buttons on a tablet and a desktop, one stepping button on a phone */
      .sort-btns.dl-inst-one { display: none; }
      @media (max-width: 600px) {
        .sort-btns.dl-inst-full { display: none; }
        .sort-btns.dl-inst-one { display: flex; }
      }
      /* A download client's header on a phone: tighter gaps and sort buttons,
         and the name gives way before the pause button does — it was pushed
         against the edge, and off it on a small iPhone */
      @media (max-width: 600px) {
        .sec-card > .col-hdr:has(.sort-btns, .action-btn) { gap: 8px; }
        .sec-card > .col-hdr:has(.sort-btns, .action-btn) .col-hdr-line { margin-left: 2px; min-width: 0; }
        .sec-card > .col-hdr .sort-btns .sb { min-width: 30px; padding-left: 5px; padding-right: 5px; }
        .sec-card > .col-hdr .sort-btns.dl-inst-one .sb { min-width: 30px; }
      }
      .sec-card > .col-hdr .col-hdr-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .dl-inst {
        flex-shrink: 0; max-width: 72px; margin-left: 6px; padding: 1px 6px;
        border: 0; border-radius: 999px; font: inherit; font-size: 10px; font-weight: 700; line-height: 14px;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer;
        color: rgba(var(--_fg2, 255, 255, 255), 0.75);
        background: rgba(var(--_fill, 255, 255, 255), calc(0.12 * var(--_a-ctl, 1)));
      }
      .dl-inst-2 {
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.95);
        background: rgba(var(--accent-rgb), calc(0.30 * var(--_a-ctl, 1)));
      }

      /* Direction arrow shown inside active sort button */
      .sb-dir { font-size: 9px; margin-left: 1px; }

      /* ── Global pause/resume button (header) ── */
      .action-btn {
        display: inline-flex; align-items: center; justify-content: center;
        width: 26px; height: 26px; flex-shrink: 0;
        border-radius: 50%; border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.22 * var(--_a-line, 1)));
        background: rgba(var(--_fill, 255, 255, 255), calc(0.10 * var(--_a-ctl, 1)));
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.80); cursor: pointer;
        backdrop-filter: blur(8px);
        transition: background 0.15s, color 0.15s;
      }
      .action-btn ha-icon { display: flex; align-items: center; justify-content: center; }
      .action-btn:hover {
        background: rgba(var(--_fill, 255, 255, 255), calc(0.20 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1);
      }
      .action-btn.paused {
        background: rgba(var(--arr-success-rgb, 48, 209, 88), calc(0.28 * var(--_a-ctl, 1))); border-color: rgba(var(--arr-success-rgb, 48, 209, 88), 0.55);
        color: rgba(var(--_btn-fg, 255, 255, 255), 1);
      }
      .action-btn:active { transform: scale(0.88); }

      /* CSS spinner — nezávisí na ha-icon */
      @keyframes btn-spin {
        to { transform: rotate(360deg); }
      }
      .action-spinner {
        display: block;
        width: 13px; height: 13px;
        border-radius: 50%;
        border: 2px solid rgba(var(--_line, 255, 255, 255), calc(0.25 * var(--_a-line, 1)));
        border-top-color: rgb(var(--_line, 255, 255, 255));
        animation: btn-spin 0.65s linear infinite;
      }
      /* Keep the header's view actions clear of back/close. Scoped to :not(:empty)
         so tabs without an action do not shift the close button. */
      #mt-hdr-save:not(:empty) { margin-right: 14px; }

      /* Week/Month switch. Tried two ovals welded by a neck first — separate
         boxes cannot share a continuous outline, so it read as two buttons on a
         stick. One track with a sliding fill; the overshoot easing keeps the
         "pour" feel. */
      .mt-seg {
        position: relative;
        display: inline-flex;
        align-items: center;
        height: 28px;
        padding: 2px;
        flex-shrink: 0;
        box-sizing: border-box;
        border-radius: 999px;
        /* Outline only, like the library header's filter pills — a filled track
           competes with the sliding indicator. */
        background: transparent;
        border: 1px solid var(--_nav-bdr, var(--is-btn-bdr));
        user-select: none;
        cursor: pointer;
        --seg-w: 66px;
      }
      .mt-seg--icon { --seg-w: 44px; }
      /* Sharing a row with the chevron paging on a phone — a narrower track is
         what buys the paging enough width to stay centred. */
      @media (max-width: 600px) {
        #mt-rules-foot .mt-seg--icon { --seg-w: 34px; }
        #mt-rules-foot .tl-page-btn { padding: 5px 7px; }
      }
      /* _uiPager carries its own top margin, which pushed the paging below the
         switch centred on the footer box. */
      #mt-rules-foot > div { margin-top: 0 !important; }

      /* Header tabs scroll sideways on a phone; without this they would run
         straight into the close button instead of fading out short of it. */
      .lib-hdr-scroll {
        /* margin-right, not padding: padding sits inside the box, so pills that
           overflow simply paint over it. Shortening the box is what leaves a
           real gap before the close button — overflow then clips anything past
           it, and the mask dissolves the last stretch instead of cutting it. */
        -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 34px), transparent 100%);
        mask-image: linear-gradient(to right, #000 calc(100% - 34px), transparent 100%);
      }
      .lib-hdr-scroll::-webkit-scrollbar { display: none; }

      /* Indeterminate progress: used where the API reports that work is running
         but not how far along it is. */
      @keyframes mt-prog-sweep {
        0%   { transform: translateX(-100%); }
        100% { transform: translateX(250%); }
      }
      .mt-prog-sweep { animation: mt-prog-sweep 1.3s ease-in-out infinite; }

      /* Stacked log entries, the phone counterpart of the three-column table */
      .mt-log-row {
        padding: 7px 2px;
        border-bottom: 1px solid var(--is-divider, rgba(var(--_line, 255, 255, 255), calc(0.07 * var(--_a-line, 1))));
      }
      .mt-log-row:last-child { border-bottom: none; }

      /* Status messages would otherwise squeeze the header's own controls on a
         phone; floated over the modal they cost no layout at all. */
      @media (max-width: 600px) {
        [data-mt-modal] #mt-status {
          position: fixed;
          /* Clear of the footer's paging row rather than sitting on top of it */
          left: 12px; right: 12px; bottom: 70px;
          justify-content: center;
          z-index: 999;
          pointer-events: none;
        }
      }
      .mt-seg-half {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--seg-w);
        height: 100%;
        border-radius: 999px;
        /* Matches .is-f-btn so a peanut sits level with the plain pills */
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.02em;
        /* Full strength in both states, like the library's filter pills — the
           sliding fill is what marks the selection, not a dimmed label. */
        color: var(--_nav-fg, var(--is-text));
        transition: color 0.25s;
        white-space: nowrap;
      }
      .mt-seg-ind {
        position: absolute;
        z-index: 1;
        top: 2px;
        bottom: 2px;
        left: 2px;
        width: var(--seg-w);
        border-radius: 999px;
        box-sizing: border-box;
        border: 1px solid var(--seg-accent-bdr, transparent);
        background: var(--_nav-on, var(--seg-accent, rgba(var(--arr-accent-rgb, 0, 122, 255), 0.85)));
        transition: transform 0.34s cubic-bezier(.65,-0.25,.3,1.28);
      }
      /* In a filter header the peanut grows to 34px — border + padding + a 28px
         fill — so its active segment is exactly as tall as the pills beside it
         rather than inset and visibly shorter. */
      .is-filter .mt-seg { height: 34px; }

      /* Halves carry their own width here, so letting flex shrink them would
         leave the measured indicator wider than the segment under it. */
      .mt-seg--var .mt-seg-half { flex-shrink: 0; }
      .mt-seg--var .mt-seg-ind { transition: transform 0.34s cubic-bezier(.65,-0.25,.3,1.28), width 0.34s cubic-bezier(.65,-0.25,.3,1.28); }
      .mt-seg--var.mt-seg--presync .mt-seg-ind { transition: none; }
      /* Doubled class on purpose: the fixed-grid rules below match with the same
         specificity and stand later in the sheet, so a single class loses and the
         indicator falls back to --seg-w with a translateX(100%) step. */
      .mt-seg--var.mt-seg[data-seg="0"] .mt-seg-ind { width: var(--w0); transform: translateX(var(--x0)); }
      .mt-seg--var.mt-seg[data-seg="1"] .mt-seg-ind { width: var(--w1); transform: translateX(var(--x1)); }
      .mt-seg--var.mt-seg[data-seg="2"] .mt-seg-ind { width: var(--w2); transform: translateX(var(--x2)); }
      .mt-seg--var.mt-seg[data-seg="3"] .mt-seg-ind { width: var(--w3); transform: translateX(var(--x3)); }
      .mt-seg[data-seg="1"] .mt-seg-ind { transform: translateX(100%); }
      .mt-seg[data-seg="2"] .mt-seg-ind { transform: translateX(200%); }
      .mt-seg[data-seg="3"] .mt-seg-ind { transform: translateX(300%); }
      .mt-seg[data-seg="0"] .mt-seg-half:nth-child(2),
      .mt-seg[data-seg="1"] .mt-seg-half:nth-child(3),
      .mt-seg[data-seg="2"] .mt-seg-half:nth-child(4),
      .mt-seg[data-seg="3"] .mt-seg-half:nth-child(5) { color: var(--_nav-on-fg, rgb(var(--_fg, 255, 255, 255))); }
      .mt-seg-half.is-disabled { opacity: 0.3; pointer-events: none; }

      /* Cards in Maintainerr share the toolbar's hairline rather than the
         heavier --is-divider, so nothing in the tab reads as boxed. */
      [data-mt-modal] { --is-card-bdr: rgba(255,255,255,0.09); }
      [data-mt-modal].popup-day { --is-card-bdr: rgba(0,0,0,0.09); }

      /* _uiPager carries a 12px top margin of its own, which sat the paging
         closer to the modal's edge than to the grid above it. */
      [data-mt-modal] #mt-pag-wrap > div { margin-top: 8px !important; }

      /* Form fields inside the Maintainerr modal. The old SEL_STY box — 6px
         corners, a full-strength border — is what read as a stock form; these
         match the toolbar capsule instead. */
      .mt-field {
        background: rgba(var(--_fill, 255, 255, 255), 0.06);
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1)));
        /* Capsule, like every other control in this language — a boxy field is
           what read as a stock form next to the toolbar. */
        border-radius: 999px;
        color: var(--is-text, rgb(var(--_fg, 255, 255, 255)));
        font-size: 12px; line-height: 1;
        height: 32px; padding: 0 14px;
        box-sizing: border-box;
        outline: none; cursor: pointer;
        color-scheme: light dark;
        transition: border-color 0.15s, background 0.15s;
      }
      input.mt-field { cursor: text; }
      /* Field-shaped select: our own trigger, the native one invisible on top */
      .mt-fsel {
        position: relative;
        display: inline-flex; align-items: center; gap: 6px;
        /* Same pill as the toolbar's filters, but not the blue value: the
           accent marks a chosen filter, and a form field is always filled. */
        border-radius: 999px;
        color: var(--_tb-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255))));
        font-weight: 600;
      }
      .popup-day .mt-fsel { color: var(--_tb-fg, #11181f); }
      .mt-fsel-lbl {
        flex: 1; min-width: 0;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .mt-fsel select {
        position: absolute; inset: 0;
        width: 100%; height: 100%;
        opacity: 0; cursor: pointer;
        font-size: 16px;
      }
      /* No capsule: a boolean isn't a surface, only the box and its label. The
         row keeps the field height so it lines up with the inputs beside it. */
      .mt-chk {
        display: inline-flex; align-items: center; gap: 8px;
        height: 32px;
        font-size: 11px; font-weight: 600;
        color: var(--is-text);
        cursor: pointer; user-select: none;
      }
      .mt-chk input { position: absolute; opacity: 0; width: 0; height: 0; }
      .mt-chk-box {
        flex: 0 0 auto;
        width: 16px; height: 16px;
        border-radius: 999px;
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.22 * var(--_a-line, 1)));
        display: inline-flex; align-items: center; justify-content: center;
        color: transparent;
        transition: background 0.15s, border-color 0.15s, color 0.15s;
      }
      .mt-chk-lbl { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .mt-chk:has(input:checked) .mt-chk-box {
        background: var(--_sw-on, rgb(var(--arr-accent-rgb, 0, 122, 255))); border-color: var(--_sw-on, rgb(var(--arr-accent-rgb, 0, 122, 255))); color: var(--_sw-knob, rgb(var(--_fg, 255, 255, 255)));
      }
      .popup-day .mt-chk-box { border-color: rgba(var(--_line, 0, 0, 0), 0.25); }
      .popup-day .mt-chk:has(input:checked) .mt-chk-box {
        background: var(--_sw-on, #0060df); border-color: var(--_sw-on, #0060df);
      }

      .mt-field:focus { border-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.65); }
      .mt-field:disabled { opacity: 0.45; }
      .mt-btn {
        font-weight: 600; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .mt-btn:hover:not(:disabled) { background: rgba(var(--_fill, 255, 255, 255), 0.12); }
      .popup-day .mt-field {
        background: rgba(var(--_fill, 0, 0, 0), 0.05);
        border-color: rgba(var(--_line, 0, 0, 0), 0.12);
      }
      .popup-day .mt-btn:hover:not(:disabled) { background: rgba(var(--_fill, 0, 0, 0), 0.09); }

      /* ── Maintainerr nav ──────────────────────────────────────────────────
         One track holding the tabs, with only the active one filled — seven
         outlined pills read as seven separate controls rather than one choice.
         Same capsule language as the toolbar below. */
      .mt-nav {
        position: relative;
        display: inline-flex; align-items: center; gap: 2px;
        max-width: 100%;
        height: 34px; padding: 0 3px;
        border-radius: 999px;
        background: var(--_nav-bg, rgba(var(--_fill, 255, 255, 255), 0.06));
        border: 1px solid var(--_nav-bdr, rgba(var(--_line, 255, 255, 255), calc(0.09 * var(--_a-line, 1))));
        box-sizing: border-box;
        overflow-x: auto; scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
      }
      .mt-nav::-webkit-scrollbar { display: none; }
      .mt-nav-ind {
        position: absolute; top: 3px; bottom: 3px; left: 0;
        width: 0; border-radius: 999px;
        background: var(--_nav-on, var(--nav-accent, rgba(var(--arr-accent-rgb, 0, 122, 255), 0.9)));
        pointer-events: none; z-index: 0;
        transition: transform 0.34s cubic-bezier(.65,-0.25,.3,1.28),
                    width 0.34s cubic-bezier(.65,-0.25,.3,1.28);
      }
      .mt-nav-btn {
        position: relative; z-index: 1;
        display: inline-flex; align-items: center; justify-content: center;
        gap: 5px; flex-shrink: 0;
        height: 26px; padding: 0 10px;
        border: none; background: none;
        border-radius: 999px;
        color: var(--_nav-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255))));
        font-size: 11px; font-weight: 600;
        white-space: nowrap; cursor: pointer;
        transition: background 0.15s, color 0.15s;
      }
      .mt-nav-btn:hover:not(.is-on) { background: rgba(var(--_fill, 255, 255, 255), 0.08); }
      /* A switch of logos alone (Tracearr's servers): round choices, the pill a circle */
      .tra-srv-nav .mt-nav-btn { aspect-ratio: 1; padding: 0 !important; }
      .mt-nav-btn.is-on { color: var(--_nav-on-fg, rgb(var(--_fg, 255, 255, 255))); }

      /* Nested one level down: smaller, quieter, and only ever visible while
         its parent tab has a collection open. */
      .mt-nav-sub-wrap {
        position: relative;
        display: inline-flex; align-items: center; gap: 2px;
        max-width: 0; overflow: hidden;
        transition: max-width 0.25s ease;
      }
      /* The sub-tabs get the sliding fill too, quieter than the top level's so
         the parent tab stays the louder of the two. */
      .mt-nav-sub-wrap > .mt-nav-ind {
        top: 50%; bottom: auto; height: 22px; transform-origin: left;
        margin-top: -11px;
        --nav-accent: rgba(255,255,255,0.14);
        background: var(--_sub-on, var(--nav-accent));
      }
      .popup-day .mt-nav-sub-wrap > .mt-nav-ind { --nav-accent: rgba(0,0,0,0.12); }
      .mt-nav-sub-wrap.is-open { max-width: 420px; }
      .mt-nav-sub {
        display: inline-flex; align-items: center; justify-content: center;
        gap: 4px; flex-shrink: 0;
        height: 22px; padding: 0 8px; margin-left: 2px;
        border: none; background: none;
        border-radius: 999px;
        color: var(--_sub-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255)))); opacity: 0.65;
        font-size: 10px; font-weight: 600;
        white-space: nowrap; cursor: pointer;
        transition: background 0.15s, opacity 0.15s;
      }
      .mt-nav-sub:hover { opacity: 1; }
      .mt-nav-sub.is-on {
        opacity: 1;
        background: var(--_sub-on, rgba(var(--_fill, 255, 255, 255), 0.14));
        color: var(--_sub-on-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255))));
      }
      @media (max-width: 600px) {
        .mt-nav-btn { padding: 0 9px; }
        .mt-nav-sub { padding: 0 7px; }
      }
      /* Nested in a toolbar the group brings no surface of its own — the bar is
         already one — and shrinks to the bar's inner height. */
      /* Not only inside a toolbar: wherever it sits, the inline group brings no
         surface of its own — it borrows whatever it is placed on. Standing
         alone it used to keep the header nav's track and height, which made it
         taller than the same group nested in a bar. */
      .mt-nav--inline {
        height: 28px; padding: 0;
        background: transparent; border: 0;
        overflow: visible; flex-shrink: 0;
      }
      .mt-nav--inline .mt-nav-ind { top: 0; bottom: 0; }
      .mt-nav--inline .mt-nav-btn { height: 28px; font-size: 12px; }
      @media (max-width: 600px) {
        /* Everything in this bar competes for one row, so the buttons give back
           what they can rather than letting the group be scrolled out of view. */
        .mt-tb .mt-nav--inline .mt-nav-btn { padding: 0 8px; gap: 4px; }
      }
      .popup-day .mt-nav { background: var(--_nav-bg, rgba(var(--_fill, 0, 0, 0), 0.05)); border-color: var(--_nav-bdr, rgba(var(--_line, 0, 0, 0), 0.09)); }
      .popup-day .mt-nav-btn:hover:not(.is-on) { background: rgba(var(--_fill, 0, 0, 0), 0.07); }
      .popup-day .mt-nav-sub.is-on { background: var(--_sub-on, rgba(var(--_fill, 0, 0, 0), 0.12)); }

      /* Single-letter periods (W, M, Y) should read as circles, not upright
         ovals — so a button is never narrower than it is tall. Longer labels
         outgrow the minimum on their own and stay capsules. */
      @media (max-width: 1100px) {
        .mt-nav--inline .mt-nav-btn { min-width: 28px; box-sizing: border-box; }
      }
      @media (max-width: 600px) {
        .mt-nav--inline .mt-nav-btn { min-width: 32px; }
        .mt-tb--card .mt-nav--inline .mt-nav-btn { min-width: 28px; }
      }

      /* Two groups in one bar on a phone: tighter than usual, because eight
         buttons have to share a single row. */
      .tra-dev-bar .mt-nav-btn { padding: 0 6px; font-size: 11px; }
      .tra-dev-bar .mt-nav--inline { gap: 0; }

      /* On/off switch (_uiSwitch). Moved here from inline styles so the
         modal palette can colour it (#42). */
      .ui-sw {
        flex-shrink: 0; width: 36px; height: 20px; border-radius: 999px; box-sizing: border-box;
        cursor: pointer; position: relative; padding: 0; transition: background 0.15s, border-color 0.15s;
        border: 1px solid var(--_sw-off, rgba(255,255,255,0.12));
        background: var(--_sw-off, rgba(255,255,255,0.06));
      }
      .ui-sw.is-on {
        border-color: var(--_sw-on, rgba(var(--arr-accent-rgb, 0,122,255),0.8));
        background: var(--_sw-on, rgba(var(--arr-accent-rgb, 0,122,255),0.7));
      }
      .ui-sw-k {
        position: absolute; top: 50%; transform: translateY(-50%); left: 4px;
        width: 12px; height: 12px; border-radius: 50%;
        background: var(--_sw-knob, rgba(255,255,255,0.45)); transition: left 0.15s;
      }
      .ui-sw.is-on .ui-sw-k { left: 18px; background: var(--_sw-knob, rgba(255,255,255,0.95)); }

      /* ── Badges ───────────────────────────────────────────────────────────
         One shape for every badge in a table or modal: a full capsule, a
         translucent fill and a rim of the same hue. The hue arrives as an RGB
         triple in --bdg, so a badge needs no styles of its own. */
      .ui-badge {
        display: inline-flex; align-items: center; gap: 4px;
        border-radius: 999px;
        padding: 2px 8px;
        font-size: 9px; font-weight: 700;
        line-height: 1.6; white-space: nowrap;
        background: rgba(var(--bdg), 0.14);
        border: 1px solid rgba(var(--bdg), 0.38);
        color: rgb(var(--bdg));
      }
      /* Light surfaces wash a mid-tone out, so day mode leans on the fill. */
      .popup-day .ui-badge { background: rgba(var(--bdg), 0.16); border-color: rgba(var(--bdg), 0.5); }
      .ui-badge--sm { padding: 1px 6px; font-size: 8px; }
      /* Category-card badges keep white text — the card's poster backdrop is
         too busy for a tinted label to stay legible. */
      .ui-badge--w, .popup-day .ui-badge--w { color: rgb(var(--_fg, 255, 255, 255)); }

      /* ── Tracearr's phone nav ─────────────────────────────────────────────
         A bottom bar, not a header capsule: eight groups with sub-tabs have no
         other honest home on a phone. The marks are ours though — a capsule
         behind the chosen item, one blue accent, hairline rules. */
      .tra-mnav {
        flex-shrink: 0;
        background: var(--_nav-bg, rgba(12,12,20,0.85));
        backdrop-filter: blur(12px);
      }
      .popup-day .tra-mnav { background: var(--_nav-bg, rgba(250,250,252,0.9)); }
      .tra-mnav-row {
        position: relative;
        display: flex; gap: 2px;
        padding: 4px 6px;
        border-top: 1px solid var(--_nav-bdr, rgba(var(--_line, 255, 255, 255), calc(0.08 * var(--_a-line, 1))));
        overflow-x: auto; scrollbar-width: none;
      }
      .popup-day .tra-mnav-row { border-top-color: var(--_nav-bdr, rgba(var(--_line, 0, 0, 0), 0.08)); }
      .tra-mnav-row::-webkit-scrollbar { display: none; }
      /* The fill is one element the wire layer slides between buttons, exactly
         as the desktop header menu does. */
      .tra-mnav-row > .mt-nav-ind { top: 4px; bottom: 4px; border-radius: 14px; }
      .tra-mnav-sub > .mt-nav-ind { --nav-accent: rgba(var(--arr-accent-rgb, 0,122,255),0.28); background: var(--_sub-on, var(--nav-accent)); }
      .tra-mnav-btn {
        position: relative; z-index: 1;
        flex: 1; min-width: 40px;
        height: 48px;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 3px;
        border: none; border-radius: 14px;
        background: transparent; cursor: pointer;
        color: var(--_nav-fg, var(--is-text-muted));
        transition: background 0.15s, color 0.15s;
      }
      .tra-mnav-sub .tra-mnav-btn { color: var(--_sub-fg, var(--is-text-muted)); }
      .tra-mnav-btn span {
        font-size: 9px; font-weight: 600; line-height: 1;
        white-space: nowrap;
      }
      /* The label only earns its space on the chosen item; the rest are glyphs
         so eight of them still fit across a phone. */
      .tra-mnav-main span { opacity: 0; transition: opacity 0.15s; }
      .tra-mnav-main.is-on span { opacity: 1; }
      .tra-mnav-btn.is-on { color: var(--_nav-on-fg, rgb(var(--_fg, 255, 255, 255))); }
      .tra-mnav-sub .tra-mnav-btn { height: 40px; }
      .tra-mnav-sub .tra-mnav-btn.is-on { color: var(--_sub-on-fg, var(--is-text)); }

      /* ── Maintainerr toolbar ──────────────────────────────────────────────
         One translucent capsule rather than three outlined boxes: surfaces
         separate the controls, not borders, and only a narrowed filter carries
         colour. The native select is still there for the picker itself, but
         reduced to an invisible hit target so the OS never draws chrome. */
      .mt-tb {
        display: flex; align-items: center;
        height: 32px; padding: 0 6px 0 12px;
        border-radius: 999px;
        background: var(--_tb-bg, rgba(var(--_fill, 255, 255, 255), 0.07));
        /* Hairline edge — enough to give the glass a rim without the control
           reading as a boxed input again. box-sizing keeps the 32px height. */
        border: 1px solid var(--_tb-bdr, rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1))));
        box-sizing: border-box;
        gap: 8px;
      }
      /* Inside a bar the separators already group the controls, so the peanut's
         own ring is a second, redundant frame. Heights follow the header nav:
         a 34px bar with a 28px fill, which the 30px box plus its transparent
         1px border produces. */
      /* No border at all, not a transparent one: 30px of box plus the bar's own
         3px of padding overflowed a 34px bar, and a bar that scrolls clips the
         overflow — which is what made the row look short. 28px fits exactly and
         matches the fill height of the toggles beside it. */
      .mt-tb .mt-seg { border: 0; height: 28px; padding: 0; }
      .mt-tb .mt-seg .mt-seg-ind { top: 0; bottom: 0; left: 0; }
      /* Independent on/off toggle — a peanut cannot show "neither chosen".
         .mt-tb-btn is the same shape without the on state: an action that
         belongs to the bar, so it brings no capsule of its own. */
      .mt-tb .mt-tgl,
      .mt-tb .mt-tb-btn {
        flex-shrink: 0;
        /* 28px — same as the peanut's fill beside it and the header nav's. */
        height: 28px; padding: 0 12px;
        border: none; border-radius: 999px;
        background: transparent;
        color: var(--_tb-fg, var(--is-text));
        font-size: 12px; font-weight: 600;
        display: inline-flex; align-items: center; gap: 5px;
        cursor: pointer; white-space: nowrap;
        transition: background 0.15s, color 0.15s;
      }
      .mt-tb .mt-tgl:hover:not(.is-on),
      .mt-tb .mt-tb-btn:hover:not(:disabled) { background: rgba(var(--_fill, 255, 255, 255), 0.09); }
      .mt-tb .mt-tgl.is-on {
        background: var(--_tb-on, var(--tgl-on, rgba(var(--arr-accent-rgb, 0, 122, 255), 0.5)));
        color: var(--_tb-on-fg, rgb(var(--_fg, 255, 255, 255)));
      }
      .popup-day .mt-tb .mt-tgl:hover:not(.is-on),
      .popup-day .mt-tb .mt-tb-btn:hover:not(:disabled) { background: rgba(var(--_fill, 0, 0, 0), 0.07); }
      .mt-tb-ico { flex-shrink: 0; color: var(--_tb-fg, var(--is-text)); opacity: 0.4; transition: opacity 0.15s; }
      .mt-tb:focus-within .mt-tb-ico { opacity: 0.9; }
      .mt-tb-input {
        background: none; border: none; outline: none;
        color: var(--_tb-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255))));
        font-size: 12px; line-height: 1.4;
        flex: 1; min-width: 0; padding: 0; margin: 0;
      }
      .mt-tb-input::-webkit-search-cancel-button { display: none; }
      /* The browser's own grey ignored the toolbar's colour; this is the
         field's text, faded — the same grey on the default dark glass. */
      .mt-tb-input::placeholder { color: inherit; opacity: 0.5; }
      .mt-tb-sep {
        width: 1px; height: 16px; flex-shrink: 0;
        background: var(--_tb-bdr, rgba(var(--_fill, 255, 255, 255), 0.14));
      }
      .mt-tb-sel {
        position: relative;
        display: inline-flex; align-items: center; gap: 3px;
        height: 26px; padding: 0 8px;
        border-radius: 999px;
        cursor: pointer; flex-shrink: 0;
        /* The value carries the accent the way a link does — it is the part
           you can change, and it reads as chosen rather than as static text. */
        color: var(--_flt, #4da3ff);
        font-size: 12px; font-weight: 600;
        transition: background 0.15s;
      }
      /* Open counts as engaged: the custom sort menu has no native focus ring to
         hold the fill the way the invisible select does. */
      .mt-tb-sel:hover,
      .mt-tb-sel.is-open { background: rgba(var(--_fill, 255, 255, 255), 0.09); }
      .mt-tb-lbl {
        max-width: 130px;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .mt-tb-chev { flex-shrink: 0; opacity: 0.55; }
      /* Icon-only picker for phones: muted while it filters nothing, accented
         once it does — a row of glyphs otherwise hides which filters are set. */
      .mt-tb-sel.is-off { color: var(--_tb-fg, var(--is-text)); opacity: 0.55; }
      .mt-tb-sel--ico { padding: 0 4px; gap: 1px; color: var(--_tb-fg, var(--is-text)); opacity: 0.5; }
      .mt-tb-sel--ico.is-active { opacity: 1; color: var(--_flt, #4da3ff); }
      /* The pickers and Columns share a scrolling cluster; the search field
         keeps whatever the cluster does not take. */
      .act-tb-cluster {
        display: flex; align-items: center; gap: 2px;
        max-width: 60%; flex-shrink: 0;
        overflow-x: auto; scrollbar-width: none;
      }
      .act-tb-cluster::-webkit-scrollbar { display: none; }
      /* On a phone the pickers share the row with the search field, so they take
         only what their own label needs. */
      @media (max-width: 600px) {
        /* Everything shares one bar, so each control gives back what it can. The
           wider left inset belongs to the magnifier, so only bars that actually
           hold a search field get it — elsewhere it broke the even inset. */
        .mt-tb { gap: 4px; }
        .mt-tb:has(.mt-tb-input) { padding-left: 10px; }
        .mt-tb-sel { height: 32px; }
        /* The cap exists to leave room for typing, so it belongs to bars that
           hold a search field — not to pickers standing on their own. */
        .mt-tb:has(.mt-tb-input) .mt-tb-lbl { max-width: 72px; }
        .mt-tb-sel { padding: 0 5px; gap: 2px; }

        /* Touch targets. The bar and the header nav grow to 40px and their
           glyphs with them; the height comes back out of the header's and the
           body's padding, so nothing below moves. Heights are written inline by
           the builders, hence !important. */
        /* Only the header's own menu grows — a group nested in a bar must stay
           inside it, or its fill spans the bar's full height. */
        /* Bars inside a card keep their smaller size — the roomier touch target
           is for the toolbars that head a whole tab, not for a switch sitting in
           a chart's corner beside a bare group of the same kind. */
        .mt-nav:not(.mt-nav--inline), .mt-tb:not(.mt-tb--card) { height: 40px !important; }
        .mt-nav--inline { height: 32px !important; }
        .mt-nav--inline .mt-nav-btn { height: 32px; }
        /* A card's bar stays 34px, so the group inside it stays 28 — at 32 the
           fill filled the bar edge to edge and spilled past its rounding. */
        .mt-tb--card .mt-nav--inline { height: 28px !important; }
        .mt-tb--card .mt-nav--inline .mt-nav-btn { height: 28px; }
        .mt-nav-btn { height: 32px; padding: 0 11px; }
        .mt-nav-ind { top: 4px; bottom: 4px; }
        .tra-srv-nav .mt-nav-btn { height: 30px; }
        /* The fill as far from the bar's ends as from its top and bottom */
        .mt-nav:not(.mt-nav--inline) { padding: 0 4px; }
        .mt-nav-btn svg { width: 17px; height: 17px; }
        .mt-tb .mt-tb-btn, .mt-tb .mt-tgl { height: 32px; }
        .mt-tb .mt-seg { height: 36px !important; }
        .mt-tb-ico { width: 15px; height: 15px; }
        .mt-tb-input { font-size: 13px; }
        .mt-tb-sel--ico > svg:first-child { width: 16px; height: 16px; }
        /* Actions in the bar are icon-only here, so their glyph is the target —
           but a chevron is a marker, not a target, and keeps its own size. */
        .mt-tb .mt-tb-btn > svg:not(.tl-dd-chev) { width: 16px; height: 16px; }
        .mt-tb-chev { width: 11px; height: 11px; }
        [data-act-modal] .is-panel-hdr,
        [data-pw-modal] .is-panel-hdr,
        [data-lib-modal] .is-panel-hdr,
        [data-mt-modal] .is-panel-hdr,
        [data-tl-modal] .is-panel-hdr,
        [data-js-modal] .is-panel-hdr,
        [data-tra-modal] .is-panel-hdr { padding-top: 8px !important; padding-bottom: 6px !important; }
        [data-act-modal] .popup-body,
        [data-pw-modal] .popup-body,
        [data-lib-modal] .popup-body,
        [data-mt-modal] .popup-body,
        [data-tl-modal] .popup-body,
        [data-js-modal] .popup-body,
        [data-tra-modal] .popup-body { padding-top: 8px !important; }
        /* .popup-body is a flex column, so its children shrink to fit instead of
           overflowing — the content never grows past the frame and there is
           nothing to scroll. Pinning the children at their own height is what
           gives the body something to scroll through. */
        [data-tra-modal] #tra-body > * { flex-shrink: 0; }

        /* Title and both groups share one line here, so worded buttons give back
           some padding — the single letters keep their circle. */
        .tra-qe-bar .mt-nav-btn { padding: 0 8px; font-size: 11px; }
        /* Icon actions and, in edit mode, five bulk buttons share that bar. The
           negative margin closes the bar's own gap between them — they read as
           one cluster, and the room goes to the search field. */
        .mt-tb .mt-tb-btn { padding: 0 6px; font-size: 11px; }
        .mt-tb .mt-tb-btn + .mt-tb-btn { margin-left: -4px; }
        /* Buttons that keep their label need the room back — the tightening
           above is for glyph-only clusters. */
        .mt-tb .mt-tb-btn--txt { padding: 0 9px; }
        .mt-tb .mt-tb-btn--txt + .mt-tb-btn--txt { margin-left: 0; }
      }
      .mt-tb-sel select {
        position: absolute; inset: 0;
        width: 100%; height: 100%;
        opacity: 0; cursor: pointer;
        /* 16px keeps iOS from zooming the page when the picker opens */
        font-size: 16px;
      }
      @media (max-width: 600px) {
        /* Both the gap and the label cap exist to leave room for typing, so
           they belong to bars that hold a search field. A duplicate of this
           block used to cap every label, wherever it sat. */
        .mt-tb:has(.mt-tb-input) { gap: 6px; padding-left: 10px; }
      }
      /* Day mode still runs on light surfaces, so the alphas invert. The night
         look is the one being designed; this only keeps day legible. */
      .popup-day .mt-tb { background: var(--_tb-bg, rgba(var(--_fill, 0, 0, 0), 0.05)); border-color: var(--_tb-bdr, rgba(var(--_line, 0, 0, 0), 0.10)); }
      .popup-day .mt-tb-sep { background: var(--_tb-bdr, rgba(var(--_fill, 0, 0, 0), 0.14)); }
      .popup-day .mt-tb-sel:hover { background: rgba(var(--_fill, 0, 0, 0), 0.07); }
      .popup-day .mt-tb-sel { color: var(--_flt, #0060df); }

      /* Maintainerr search bars — border stays quiet until the field is focused */
      .mt-search { transition: border-color 0.15s; }
      .mt-search:focus-within { border-color: var(--accent); }

      /* Search-bar magnifier. Every search field in the card is a wrapper div
         holding the icon and the input as direct children, so one rule covers
         them all: dim at rest, full-strength text colour while typing. */
      div:has(> input[type="search"]) > svg {
        color: var(--_tb-fg, var(--is-text-muted));
        transition: color 0.15s;
      }
      div:has(> input[type="search"]:focus) > svg {
        color: var(--is-text);
      }

      /* Inline variant — inherits the surrounding text colour, so it stays
         readable inside coloured status badges as well as on buttons. */
      .is-spin {
        display: inline-block;
        width: 12px; height: 12px;
        border-radius: 50%;
        border: 2px solid currentColor;
        border-top-color: transparent;
        opacity: 0.9;
        animation: btn-spin 0.65s linear infinite;
      }

      /* A List row tapped whose window is on its way (_busyRow) */
      .mob-row.is-opening { opacity: .55; pointer-events: none; transition: opacity .15s; }
      /* A card tapped whose window is on its way (_busyCard) */
      .mc.is-opening::after {
        content: ""; position: absolute; inset: 0; z-index: 20; border-radius: inherit;
        background: rgba(var(--_shade, 0, 0, 0), 0.45);
        pointer-events: none; animation: fade-in .15s ease-out both;
      }
      .mc.is-opening::before {
        content: ""; position: absolute; z-index: 21; left: 50%; top: 50%;
        width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%;
        border: 2.5px solid rgba(var(--_ptx, 255, 255, 255), 0.95); border-top-color: transparent;
        animation: btn-spin 0.65s linear infinite; pointer-events: none;
      }

      /* ── Per-torrent tiny action buttons ── */
      .tb-group {
        display: flex; gap: 3px; flex-shrink: 0; margin-left: 24px; min-width: 53px; justify-content: flex-end;
      }

      .tb {
        display: inline-flex; align-items: center; justify-content: center;
        width: 25px; height: 25px; flex-shrink: 0;
        border-radius: 50%; border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.28 * var(--_a-line, 1)));
        background: rgba(var(--_fill, 255, 255, 255), calc(0.10 * var(--_a-ctl, 1)));
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.90); cursor: pointer;
        padding: 0; line-height: 0;
        transition: background 0.12s, color 0.12s;
      }
      .tb ha-icon { display: block; width: var(--mdc-icon-size, 15px); height: var(--mdc-icon-size, 15px); }
      .tb:hover  { background: rgba(var(--_fill, 255, 255, 255), calc(0.22 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }
      .tb:active { transform: scale(0.88); }

      /* Resume — green tint */
      .tb-resume { border-color: rgba(var(--arr-success-rgb, 48, 209, 88), 0.40); background: rgba(var(--arr-success-rgb, 48, 209, 88), calc(0.18 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }
      .tb-resume:hover { background: rgba(var(--arr-success-rgb, 48, 209, 88), calc(0.32 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }

      /* Pause — stejná neutrální barva jako globální action-btn */
      .tb-pause  { border-color: rgba(var(--_line, 255, 255, 255), calc(0.28 * var(--_a-line, 1))); background: rgba(var(--_fill, 255, 255, 255), calc(0.10 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }
      .tb-pause:hover  { background: rgba(var(--_fill, 255, 255, 255), calc(0.22 * var(--_a-ctl, 1))); }

      /* Remove (initial) — neutral */
      .tb-remove { }
      .tb-remove:hover { background: rgba(var(--arr-error-rgb, 255, 69, 58), calc(0.20 * var(--_a-ctl, 1))); border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.55); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }

      .tb-retry { border-color: rgba(var(--arr-warning-rgb, 255, 159, 10), 0.40); background: rgba(var(--arr-warning-rgb, 255, 159, 10), calc(0.14 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1); flex-shrink: 0; }
      .tb-retry:hover { background: rgba(var(--arr-warning-rgb, 255, 159, 10), calc(0.30 * var(--_a-ctl, 1))); border-color: rgba(var(--arr-warning-rgb, 255, 159, 10), 0.65); }

      .tb-hist-del { flex-shrink: 0; }
      .tb-hist-del:hover { background: rgba(var(--arr-error-rgb, 255, 69, 58), calc(0.20 * var(--_a-ctl, 1))); border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.55); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }

      .sab-failed-sep {
        margin: 6px 0 4px; height: 1px;
        background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.25);
      }
      .dl-failed { opacity: 0.90; }

      /* Confirm row: cancel / keep / delete */
      .tb-cancel { border-color: rgba(var(--_line, 255, 255, 255), calc(0.30 * var(--_a-line, 1))); }
      .tb-keep   { border-color: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.40);  background: rgba(var(--arr-warning-rgb, 255, 149, 0), calc(0.18 * var(--_a-ctl, 1)));  color: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.90); }
      .tb-keep:hover { background: rgba(var(--arr-warning-rgb, 255, 149, 0), calc(0.32 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }
      .tb-del    { border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.55);  background: rgba(var(--arr-error-rgb, 255, 69, 58), calc(0.28 * var(--_a-ctl, 1)));  color: rgba(var(--arr-error-rgb, 255, 90, 80), 0.90); }
      .tb-del:hover  { background: rgba(var(--arr-error-rgb, 255, 69, 58), calc(0.45 * var(--_a-ctl, 1))); color: rgba(var(--_btn-fg, 255, 255, 255), 1); }

      /* ════════════════════════════════════
         SECTION GLASS CARD
      ════════════════════════════════════ */
      .sec-card { margin-bottom: 4px; overflow: hidden; }
      .dc-section-card {
        background: rgba(var(--_fill, 255, 255, 255), calc(0.07 * var(--_a-box, 1)));
        border-radius: 14px;
        padding: 10px 12px;
        position: relative;
        overflow: hidden;
      }
      .dc-section-card.dc-no-chev { margin: 0 22px; }
      @media (max-width: 600px) { .dc-section-card.dc-no-chev { margin: 0; } }
      .dc-section-card .dl-list { position: relative; z-index: 1; }
      .has-gradient .dc-section-card { position: relative; z-index: 1; }
      .has-gradient .col-hdr,
      .has-gradient .pg-wrap,
      .has-gradient .tl-row,
      .trending-overlay .col-hdr,
      .trending-overlay .pg-wrap { position: relative; z-index: 1; }

      /* ════════════════════════════════════
         SEARCH BAR
      ════════════════════════════════════ */
      .sec-search { padding-bottom: 0; }
      .sec-search .mgrid { padding: 0; }
      .search-bar-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        background: rgba(var(--_btn-bg, 255,255,255), calc(0.08 * var(--_a-ctl, 1)));
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.18 * var(--_a-line, 1)));
        border-radius: 999px;
        padding: 8px 14px;
        margin-bottom: 8px;
        transition: border-color .2s;
      }
      .search-bar-wrap:focus-within {
        border-color: rgba(var(--_line, 255, 255, 255), calc(0.35 * var(--_a-line, 1)));
      }
      .search-bar-icon { color: var(--secondary-text-color, #888); flex-shrink: 0; }
      .search-bar-input {
        background: none;
        border: none;
        outline: none;
        font-family: inherit;
        font-size: 15px;
        font-weight: 800;
        color: var(--secondary-text-color, #aaa);
        width: 100%;
      }
      .search-bar-input::placeholder { color: rgba(var(--_fg3, 255, 255, 255), 0.25); }
      /* The library's type peanut, a size down so it rides inside the bar. */
      /* ── Header type filter ──────────────────────────────────────────────
         On a wide header the peanut sits in the row as it always did. On a
         phone the three icons cost more width than the header has left once
         paging, See More and the calendar button are in it, so a funnel stands
         in for them and the peanut grows out of it — in its place, not beside
         it, or the paging would be pushed out again. */
      .hdr-filter { display: inline-flex; align-items: center; flex-shrink: 0; min-width: 0; }
      /* The header's peanut is sized off the buttons beside it rather than off
         the search bar's smaller one: the track stands as tall as the calendar
         button's circle, and its icons match that button's mark. Holds at every
         width — phone, tablet and desktop. */
      /* Three classes deep on purpose: .search-type-seg sets 24px and 13px
         icons further down this sheet, and at equal specificity the later rule
         wins — which is why the header peanut kept coming out shorter than the
         buttons it sits next to. */
      .hdr-filter .search-type-seg .mt-seg { height: 28px; }
      .hdr-filter .search-type-seg .mt-seg-half svg { width: 16px; height: 16px; }
      .hdr-filter .search-type-seg .mt-seg-half { font-size: 11px; }
      /* The header's rule would run under the open pop-out and show through the
         glass. Hidden, not removed — the paging and the buttons past it keep
         their places. */
      .col-hdr:has(.hdr-filter.is-open) .col-hdr-line { visibility: hidden; }
      .hdr-filter-btn {
        display: none;
        position: relative;
        align-items: center; justify-content: center;
        /* Same box as the peanut it stands in for — 24px tall with a 2px inset,
           so the two swap without the header changing height. */
        /* Same box as the calendar and See More buttons it shares the row
           with — 28px around a 16px mark. */
        width: 28px; height: 28px; padding: 2px;
        box-sizing: border-box;
        border-radius: 999px;
        border: 1px solid var(--is-btn-bdr);
        background: transparent;
        color: var(--is-text);
        cursor: pointer; flex-shrink: 0;
        line-height: 0;
        transition: color 0.2s;
      }
      .hdr-filter-btn ha-icon { position: relative; z-index: 1; display: block; --mdc-icon-size: 16px; }
      /* A filter that is doing something wears exactly what a selected half in
         the peanut wears — and that is two edges, not one: the track's own
         hairline, and inside it the accent pill with its own border. Painting
         the fill on the button itself gave a single blue ring, which is what
         made the two read as different controls. */
      .hdr-filter.is-set .hdr-filter-btn::after {
        content: '';
        position: absolute; inset: 1px;
        border-radius: 999px;
        box-sizing: border-box;
        border: 1px solid var(--seg-accent-bdr, rgba(var(--arr-accent-rgb, 0, 122, 255), 0.8));
        background: var(--seg-accent, rgba(var(--arr-accent-rgb, 0, 122, 255), 0.5));
      }
      .hdr-filter.is-set .hdr-filter-btn { color: rgb(var(--_fg, 255, 255, 255)); }
      @media (max-width: 600px) {
        .hdr-filter { position: relative; }
        /* Sized off the buttons it shares the header with — See More and the
           calendar are 28px with a 16px mark, and a filter half that size read
           as a different class of control. */
        .hdr-filter-btn { display: inline-flex; margin: -2px 0; }
        /* Out of the flow on purpose: growing in the row would push the paging,
           See More and the calendar button along with it. It opens over them
           instead, from the funnel's own position, and carries a fill so what
           it covers does not read through. The funnel keeps its space while
           hidden, so nothing moves either way. */
        .hdr-filter > .search-type-seg {
          position: absolute; left: 0; top: 50%; transform: translateY(-50%);
          margin: 0 !important;
          max-width: 0; opacity: 0; overflow: hidden;
          z-index: 20; pointer-events: none;
          transition: max-width 0.3s cubic-bezier(.4,0,.2,1), opacity 0.2s ease;
        }
        /* The fill belongs to the wrapper: put on .mt-seg it painted a square
           behind the capsule, since the wrapper it sits in has no radius of its
           own. Glass rather than a black slab — the same treatment every other
           floating surface in the card gets. */
        .hdr-filter > .search-type-seg {
          border-radius: 999px;
          background: rgba(28,30,40,0.72);
          backdrop-filter: blur(30px) saturate(180%);
          -webkit-backdrop-filter: blur(30px) saturate(180%);
          box-shadow: 0 6px 20px rgba(var(--_shadow, 0, 0, 0), 0.45);
        }
        /* Without blur the glass would be a pale wash over the icons beneath,
           so performance mode gets an opaque fill instead. */
        .card-body.perf-mode .hdr-filter > .search-type-seg {
          background: var(--card-bg-perf, rgba(18,18,22,0.94));
        }
        .hdr-filter.is-open > .search-type-seg { max-width: 240px; opacity: 1; pointer-events: auto; }
        .hdr-filter.is-open > .hdr-filter-btn { visibility: hidden; }
      }

      .search-type-seg { flex-shrink: 0; margin-right: 8px; }
      .search-type-seg { -webkit-tap-highlight-color: transparent; }
      .search-type-seg, .search-type-seg * { user-select: none; -webkit-user-select: none; }
      .search-type-seg ::selection { background: transparent; }
      .search-type-seg .mt-seg { height: 24px; }
      .search-type-seg .mt-seg-half { font-size: 10px; }
      .search-type-seg .mt-seg-half svg { width: 13px; height: 13px; }
      @media (max-width: 600px) { .search-type-seg .mt-seg { --seg-w: 30px; } }

      .search-bar-clear {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: rgba(var(--_btn-bg, 255,255,255), calc(0.14 * var(--_a-ctl, 1)));
        color: rgba(var(--_fg2, 255, 255, 255), 0.55);
        cursor: pointer;
        flex-shrink: 0;
        transition: background .15s, color .15s;
      }
      .search-bar-clear svg { width: 11px; height: 11px; display: block; }
      .search-bar-clear:hover {
        background: rgba(var(--_btn-bg, 255,255,255), calc(0.24 * var(--_a-ctl, 1)));
        color: rgba(var(--_fg, 255, 255, 255), 0.9);
      }
      .sec-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }
      .sec-grid .mc {
        position: relative;
        overflow: hidden;
        border-radius: 10px;
        aspect-ratio: 2/3;
        display: block;
      }
      .mc-grad {
        position: absolute;
        bottom: 0; left: 0; right: 0;
        background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%);
        padding: 18px 6px 6px;
        pointer-events: none;
      }
      .mc-year {
        font-size: 9px;
        color: rgba(var(--_ptx, 255, 255, 255), 0.55);
      }
      .mc-type-tag {
        position: absolute;
        top: 5px; right: 5px;
        font-size: 9px;
        font-weight: 700;
        color: rgb(var(--_ptx, 255, 255, 255));
        border-radius: 4px;
        padding: 2px 5px;
        pointer-events: none;
      }
      .placeholder-poster {
        width: 100%; height: 100%;
        border-radius: 10px;
        display: flex; align-items: center; justify-content: center;
        font-size: 18px;
      }

      /* ════════════════════════════════════
         DOWNLOAD ITEMS
      ════════════════════════════════════ */
      .dl {
        padding: 5px 2px; margin-bottom: 0;
        background: none;
      }

      .dl-r1 { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3px; }

      .dl-name {
        font-size: 12px; font-weight: 600;
        color: rgba(var(--_fg, 255, 255, 255), 1);
        text-shadow: 0 1px 5px rgba(var(--_shadow, 0, 0, 0), 0.55);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        flex: 1; min-width: 0;
      }

      .dl-pct { font-size: 13px; font-weight: 800; color: rgba(var(--_fg2, 255, 255, 255), 0.5); flex-shrink: 0; margin-left: 8px;
        min-width: 3.2ch; text-align: right; text-shadow: 0 1px 4px rgba(var(--_shadow, 0, 0, 0), 0.4); }

      .dl-r2 { display: flex; gap: 10px; margin-bottom: 4px; flex-wrap: nowrap; overflow: hidden; }
      .dl-r2 .status-pill { flex-shrink: 0; }
      .dl-r2 .dm { flex-shrink: 0; }
      .dm-peer { display: flex; gap: 4px; flex-shrink: 0; }

      .dm { font-size: 11px; color: rgba(var(--_fg2, 255, 255, 255), 0.55); display: flex; align-items: center; gap: 2px; }
      .dm ha-icon { display: flex; }
      .dm b { font-weight: 700; }
      .dm-val { color: rgba(var(--_fg2, 255, 255, 255), 0.5); font-weight: 700; }

      /* ══════════════════════════════════════
         PILL CHIP SYSTEM  (speed + status)
         Solid macOS colours, no gradient — clean and vivid
      ══════════════════════════════════════ */
      .g, .pill-green, .pill-orange, .pill-red, .pill-blue, .pill-yellow, .pill-teal, .pill-gray {
        display: inline-flex; align-items: center; gap: 3px;
        border-radius: 999px; border: 1px solid transparent;
        font-weight: 700; color: rgba(var(--_pill-fg, 255, 255, 255), 1); white-space: nowrap;
      }
      /* macOS green — #30D158 */
      .g, .pill-green  { background: rgba(var(--arr-success-rgb, 48, 209, 88), 0.38);  border-color: rgba(var(--arr-success-rgb, 48, 209, 88), 0.70); }
      /* macOS teal — #5AC8FA (seeding active) */
      .pill-teal        { background: rgba(var(--arr-info-rgb, 90, 200, 250), 0.28);  border-color: rgba(var(--arr-info-rgb, 90, 200, 250), 0.65); }
      /* macOS orange — #FF9500 */
      .pill-orange      { background: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.38);  border-color: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.70); }
      /* macOS red — #FF453A */
      .pill-red         { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.38);  border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.70); }
      /* macOS blue — #0A84FF */
      .pill-blue        { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.38); border-color: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.70); }
      /* macOS yellow — #FFD60A */
      .pill-yellow      { background: rgba(255,214,10,0.32); border-color: rgba(255,214,10,0.65); }
      /* gray — queued/unknown */
      .pill-gray        { background: rgba(180,180,180,0.20); border-color: rgba(180,180,180,0.45); }
      /* Speed value pill (inline in torrent rows) */
      .g { padding: 0 7px; }
      /* Value pill in disk chips */
      .pill-orange.dc-pill { padding: 1px 6px; font-size: 13px; font-weight: 800; }
      /* Status pill in torrent rows */
      .status-pill { padding: 1px 8px; font-size: 10px; line-height: 1; }
      .status-pill ha-icon { display: flex; }

      .pbar { height: 2px; background: rgba(var(--_fill, 255, 255, 255), calc(0.18 * var(--_a-track, 1))); border-radius: 1px; overflow: hidden; }
      .pbar-fill { height: 100%; border-radius: 1px; }
      .pf-blue   { background: linear-gradient(90deg, rgba(var(--accent-rgb),0.7), rgba(var(--accent-rgb),1)); }
      .pf-orange { background: linear-gradient(90deg, rgba(var(--arr-warning-rgb, 255, 149, 0), 0.7), #ffbb50); }
      .pf-red    { background: linear-gradient(90deg, rgba(var(--arr-error-rgb, 255, 69, 58), 0.7), #ff6b61); }
      .pf-green  { background: linear-gradient(90deg, rgba(var(--arr-success-rgb, 48, 209, 88), 0.7), #a8ffcb); }
      .pf-teal   { background: linear-gradient(90deg, rgba(var(--arr-info-rgb, 90, 200, 250), 0.7), rgba(var(--arr-info-rgb, 90, 200, 250), 1)); }

      .dl-pct-err { color: var(--mac-red) !important; }
      .dm-err { display: flex; align-items: center; gap: 3px; }

      /* ════════════════════════════════════
         MEDIA GRID  4 columns + pagination
      ════════════════════════════════════ */
      .mgrid { display: grid; grid-template-columns: repeat(4,1fr); gap: 7px; flex: 1; min-width: 0; }

      /* Pagination wrapper */
      .pg-wrap {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      /* Chevron buttons */
      .pg-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.55);
        font-size: 22px;
        line-height: 1;
        padding: 2px 5px;
        border-radius: 8px;
        transition: color 0.15s, background 0.15s;
        flex-shrink: 0;
        user-select: none;
      }
      .pg-btn:hover:not(:disabled) {
        color: rgba(var(--_fg, 255, 255, 255), 0.9);
        background: rgba(var(--_fill, 255, 255, 255), calc(0.08 * var(--_a-ctl, 1)));
      }
      .pg-btn:disabled {
        opacity: 0.18;
        cursor: default;
      }
      .pg-btn-ph { visibility: hidden; pointer-events: none; }

      /* Slide animations */
      @keyframes pg-slide-next {
        from { opacity: 0; transform: translateX(16px); }
        to   { opacity: 1; transform: translateX(0); }
      }
      @keyframes pg-slide-prev {
        from { opacity: 0; transform: translateX(-16px); }
        to   { opacity: 1; transform: translateX(0); }
      }
      .mgrid.anim-next  { animation: pg-slide-next 0.22s cubic-bezier(.25,.46,.45,.94) both; }
      .mgrid.anim-prev  { animation: pg-slide-prev 0.22s cubic-bezier(.25,.46,.45,.94) both; }
      .dl-list { flex: 1; min-width: 0; }
      .dl-list.anim-next { animation: pg-slide-next 0.22s cubic-bezier(.25,.46,.45,.94) both; }
      .dl-list.anim-prev { animation: pg-slide-prev 0.22s cubic-bezier(.25,.46,.45,.94) both; }
      .rp-sections > .rp-turn-next { animation: pg-slide-next 0.22s cubic-bezier(.25,.46,.45,.94) both; }
      .rp-sections > .rp-turn-prev { animation: pg-slide-prev 0.22s cubic-bezier(.25,.46,.45,.94) both; }

      /* ════════════════════════════════════
         MEDIA CARD
      ════════════════════════════════════ */
      .mc {
        background: rgba(var(--_fill, 255, 255, 255), calc(0.10 * var(--_a-poster, 1)));
        border-radius: 11px; overflow: hidden; min-width: 0;
        position: relative; aspect-ratio: 2/3; height: auto; cursor: pointer;
        container-type: inline-size;
        container-name: mc;
      }
      /* The phone's 2x2 library grid sizes its rows, so the cards take the row
         height instead of their 2:3 ratio — the poster crops, the page keeps
         its four items. */
      .lib-grid-fit .mc { aspect-ratio: auto; height: 100%; min-height: 0; }

      /* ════════════════════════════════════
         MUSIC — square art in a 2:3 card
      ════════════════════════════════════ */
      /* The cover keeps its own shape, the card keeps the grid's. The artist's
         fanart fills the rest of the frame so the row lines up with every other
         row instead of standing a third shorter — and the title sits in the
         same gradient every other poster uses. */
      .mc-music {
        display: flex; align-items: center; justify-content: center;
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.13 * var(--_a-line, 1)));
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.07);
      }
      /* Half-lit rather than dimmed to a third: the backdrop is meant to read as
         frosted glass with the cover's own colours in it, not as a dark panel. */
      .mus-back {
        position: absolute; inset: -12%; width: 124%; height: 124%;
        object-fit: cover; filter: blur(18px) saturate(1.05) brightness(0.95);
        opacity: 0.5;
      }
      /* A veil of light, not of ink — the title keeps its own gradient below. */
      .mus-scrim {
        position: absolute; inset: 0;
        background: linear-gradient(rgba(255,255,255,0.10), rgba(255,255,255,0.03));
      }
      .mc-music.mus-flat { background: rgba(var(--_fill, 255, 255, 255), 0.055); }
      @keyframes lib-flash {
        0%, 100% { opacity: 1; }
        50%      { opacity: 0.25; }
      }
      .lib-flash { animation: lib-flash 1.12s ease-in-out 2; }

      .mus-cover {
        position: relative; width: 86%; aspect-ratio: 1; object-fit: cover;
        border-radius: 4px; box-shadow: 0 8px 22px rgba(var(--_shadow, 0, 0, 0), 0.55);
        margin-bottom: 8%;
      }
      .mus-cover-ph {
        display: flex; align-items: center; justify-content: center;
        background: rgba(var(--_fill, 255, 255, 255), 0.10); font-size: 30px; font-weight: 700;
        color: rgba(var(--_ptx, 255, 255, 255), 0.55);
      }

      /* ── Artist modal ─────────────────────────────────────────────── */
      /* .popup-body pins overflow hidden for the film popup's dragged sheet, so
         this one has to say otherwise or the discography is simply cut off. */
      /* The body must not clip: the portrait hangs up over the backdrop, and a
         scroll container would slice its top off. So the scrolling moves to the
         discography, which is the part that actually needs it. */
      .popup-body.mus-modal-body {
        display: flex; flex-direction: column; gap: 12px;
        padding: 0 18px 18px; overflow: visible !important; min-height: 0;
      }
      /* The header is the film popup's: poster left, title, a quiet facts line
         with the score beside it, description under. Same classes, so it picks
         up the same type and spacing rather than approximating them. */
      .popup-content.mus-content {
        padding-top: 0; overflow: visible !important; flex: 0 0 auto;
      }
      /* A phone: the transport and the description under the portrait,
         across the window */
      .popup-content.mus-content:has(> .mus-full) { flex-wrap: wrap; row-gap: 8px; }
      .mus-full { flex: 0 0 100%; min-width: 0; }
      .mus-full > .mus-overview { margin-top: 6px; }
      .popup-poster.mus-poster {
        align-self: flex-start; width: 135px; height: 135px;
        margin-top: -62px;   /* rides up over the wide backdrop */
      }
      .popup-poster.mus-poster.mus-cover-ph {
        display: flex; align-items: center; justify-content: center;
        border-radius: 10px; font-size: 34px;
      }
      /* Two lines is what leaves both rows of covers on screen; the grabber
         below the header opens it up when someone wants to read it. */
      .mus-overview {
        max-height: 34px; overflow: hidden; margin-bottom: 0;
      }
      .mus-desc-grab { margin: 2px 0 0; }
      .mus-mon { flex-shrink: 0; cursor: default; }
      /* A definite height, at every width. Without one the flex column has
         nothing to divide, so the sources panel sized itself to its content and
         ran past the bottom of the glass — the rule that pins 85vh above 1400px
         keys off the film popup's own body classes, which this modal does not
         carry. */
      .popup-glass:has(.mus-modal-body) { height: 85vh; }
      /* Desktop: the same footprint as the film and series popup — its 800px
         width, and the height its backdrop, details and trailer add up to.
         Three classes, so neither .is-wide nor the 85vh rule above wins. */
      @media (min-width: 1401px) {
        .popup-glass.is-wide:has(.mus-modal-body) { width: min(800px, 90vw); height: min(660px, 85vh); }
      }
      /* Rises from the bottom edge, the same entrance the film popup's sources
         sheet makes, and is dragged by the same grabber. */
      .popup-body > .sn-is-section.mus-search {
        position: absolute; left: 0; right: 0; bottom: 0; top: auto; z-index: 5;
        display: flex; flex-direction: column; min-height: 0; max-height: none;
        padding: 0 18px 0;
        background: var(--is-glass-bg); backdrop-filter: var(--is-glass-blur);
        -webkit-backdrop-filter: var(--is-glass-blur);
        border-top: 1px solid var(--is-divider);
        overflow: hidden;
      }
      .mus-search.mus-rise { animation: pp-panel-rise 0.22s cubic-bezier(.25,.46,.45,.94); }
      /* The way back out: the sheet drops the way it rose, and the discography
         it was covering comes back once it has gone. */
      .mus-search.mus-fall { animation: pp-panel-fall 0.2s cubic-bezier(.55,.06,.68,.19) forwards; pointer-events: none; }
      @keyframes pp-panel-fall {
        from { transform: translateY(0); opacity: 1; }
        to   { transform: translateY(60px); opacity: 0; }
      }
      .mus-search .sn-seasons-rows { flex: 1; min-height: 0; overflow-y: auto; }
      .mus-albums { flex: 1; min-height: 0; overflow: hidden; }
      /* Dragged or measured to a height of its own: as a flex item with flex:1
         the height was ignored, which is why the grabber did nothing on a phone
         and the covers spilled past the modal. */
      .mus-albums.is-sized { flex: 0 0 auto; overflow: hidden; }
      /* One album's tracks fill what the header leaves, and scroll on their own. */
      .alb-tracks { flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 4px; }
      .alb-tracks .sn-episodes { margin: 0; }
      /* The discography is a sheet at the bottom of the modal at every width.
         In the flow — which is what a phone had — it grew downwards instead,
         so dragging the grabber pushed the covers off the bottom edge while the
         grabber itself stayed where it was. */
      .popup-body > .mus-albums {
        position: absolute; left: 0; right: 0; bottom: 0; top: auto; z-index: 4;
        flex: 0 0 auto; display: flex; flex-direction: column; min-height: 0;
        padding: 0 18px 18px; height: 46%;
        background: var(--is-glass-bg); backdrop-filter: var(--is-glass-blur);
        -webkit-backdrop-filter: var(--is-glass-blur);
        border-top: 1px solid var(--is-divider);
      }
      /* Above the covers and never squeezed out of the sheet: with a row over
         it there was nothing left to grab. */
      .mus-alb-grab { margin: 2px 0 6px; flex: 0 0 auto; position: relative; z-index: 2; }
      .popup-body > .mus-albums .mus-alb-wrap { overflow: hidden; }
      .popup-body > .mus-albums .mus-alb-wrap { flex: 1; min-height: 0; }
      /* Dragging the sheet must not scroll the modal underneath. */
      .pp-grab, .mus-alb-grab { touch-action: none; }
      /* The chevron slots reach into the body's own padding, so the first cover
         sits at the same x as the portrait above it. */
      .mus-alb-wrap {
        display: flex; align-items: center; gap: 0;
        min-width: 0;
      }
      .mus-pg { flex: 0 0 16px; width: 16px; padding: 0; font-size: 20px; }
      /* A thumb needs more than sixteen pixels; the covers give the width back
         by dropping to two per row on a phone anyway. */
      @media (max-width: 600px) {
        .mus-pg { flex: 0 0 26px; width: 26px; font-size: 26px; }
        .popup-body > .mus-albums { padding: 0 12px 12px; }
        .mus-alb-grid { grid-template-columns: repeat(2, 1fr); gap: 8px; }
      }
      /* A phone's and a tablet's sheets (the covers, the sources, a series'
         seasons): raised and lowered by a pill, the covers scrolled */
      @media (max-width: 1400px) {
        /* The chevron that raises and lowers a sheet (_musSheetChev), the
           height easing over */
        /* Eased only while a chevron moves it (.sheet-moving): a sheet sized as
           the window opens or repaints is set at once */
        .popup-body > .sheet-moving { transition: height .32s cubic-bezier(.2, .8, .2, 1), flex-basis .32s cubic-bezier(.2, .8, .2, 1); }
        /* A phone's sheets: no hairline along the top (it stood white on the
           night glass), rounded corners and a soft shadow over what is under */
        .popup-body > :is(.mus-albums, .mus-search, .is-panel, .sn-is-panel, .sn-is-section):not(:has(> .is-confirm-wrap)) {
          border-top: none; border-radius: 18px 18px 0 0;
          box-shadow: 0 -8px 22px rgba(var(--_shadow, 0, 0, 0), 0.32);
        }
        /* Raised over the picture (.pp-up), a detail's sheet is not clipped
           by the body it sits in */
        .popup-body:has(> .pp-up) { overflow: visible !important; }
        .sheet-pill {
          display: block; width: 36px; height: 5px; border-radius: 3px;
          background: rgba(var(--_fg, 255, 255, 255), 0.32);
          transition: width .15s ease, background .15s ease, transform .15s ease;
        }
        /* Held (wireSheetPill): pressed in, the sheet follows it */
        .is-pressed > .sheet-pill { width: 44px; transform: scaleY(1.25); background: rgba(var(--_fg, 255, 255, 255), 0.62); }
        .sheet-chev, .mus-sheet-chev { touch-action: none; }
        .sheet-chev, .mus-sheet-chev {
          flex: 0 0 auto; align-self: center; display: flex; align-items: center; justify-content: center;
          width: 48px; height: 24px; margin: 2px auto 4px; padding: 0; border: none; background: none;
          color: rgba(var(--_fg, 255, 255, 255), 0.6); cursor: pointer; position: relative; z-index: 2;
        }
        /* The discography scrolled down, every cover, instead of paged; the
           sheet's sides as the scrolled list's, at every width it is used */
        .popup-body > .mus-albums:has(> .mus-alb-scroll) { padding: 0 12px 12px; }
        .popup-body > .mus-albums .mus-alb-wrap.mus-alb-scroll {
          display: block; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
          margin: 0 -12px -12px; padding: 0 12px 12px;
        }
      }
      /* A phone, short of the whole window: the covers in one row scrolled
         sideways, each .85 of a grid's so the next shows at the edge */
      .popup-body > .mus-albums.mus-row .mus-alb-wrap.mus-alb-scroll {
        overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scrollbar-width: none;
      }
      .popup-body > .mus-albums.mus-row .mus-alb-scroll::-webkit-scrollbar { display: none; }
      .popup-body > .mus-albums.mus-row .mus-alb-grid {
        grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: calc((100% - 8px) / 2 * 0.85);
      }
      .mus-alb-grid {
        flex: 1; min-width: 0;
        display: grid; gap: 12px;
        grid-template-columns: repeat(auto-fill, minmax(148px, 1fr));
      }
      /* Tablet: the film popup's width, and four covers a row whatever that
         works out to — at 90vw of a portrait tablet auto-fill only found room
         for three. Two classes, so the base rule above cannot win back. */
      @media (min-width: 601px) and (max-width: 1400px) {
        .popup-glass.is-wide:has(.mus-modal-body) { width: min(800px, 90vw); }
        .popup-body .mus-alb-grid { grid-template-columns: repeat(var(--mus-alb-cols, 4), 1fr); }
      }
      /* The fade under a bar along the screen's bottom turned off (dockFade:
         false, an opaque dock): lists, the covers and the trailer run under it
         as they are, and no light band is laid there by day */
      :host([no-dock-fade]) :is(.dock-fade, .to-sheet-body, .lib-scroll.vscroll, .mob-scroll, .mus-alb-scroll, .popup-yt-thumb, .sn-tiles-scroll, .is-results-wrap, .sn-episodes, .sn-seasons-rows) {
        -webkit-mask-image: none !important; mask-image: none !important;
      }
      :host([no-dock-fade]) * { --band: transparent !important; }
      /* A series' seasons in its detail (_ppSnTilesHtml): a sheet of season
         posters along the bottom, under the trailer, raised by its pill */
      .popup-body > .sn-tiles-sheet {
        position: absolute; left: 0; right: 0; bottom: 0; z-index: 4; height: 210px;
        display: flex; flex-direction: column; min-height: 0; padding: 0 12px;
        background: var(--is-glass-bg); backdrop-filter: var(--is-glass-blur); -webkit-backdrop-filter: var(--is-glass-blur);
        border-radius: 18px 18px 0 0; box-shadow: 0 -8px 22px rgba(var(--_shadow, 0, 0, 0), 0.32);
      }
      .popup-body:is(:has(> .sn-tiles-sheet), :has(> .sn-tile-view)) { padding-bottom: var(--sn-sheet-h, 0px); }
      /* A phone's sources sheet, folded, keeps the detail clear of it too */
      @media (max-width: 600px) {
        .popup-overlay[data-modal="detail"] .popup-body:has(> :is(.is-panel, .sn-is-panel, .sn-is-section)):not(:has(.is-confirm-wrap)) { padding-bottom: var(--sn-sheet-h, 0px); }
        .popup-overlay[data-modal="detail"] .popup-body:has(> :is(.is-panel, .sn-is-panel, .sn-is-section)) .popup-yt-thumb {
          min-height: clamp(110px, 20vh, 180px) !important; -webkit-mask-image: none !important; mask-image: none !important;
        }
        .popup-overlay[data-modal="detail"] .popup-body:has(> :is(.is-panel, .sn-is-panel, .sn-is-section)) .popup-yt-overlay { padding-bottom: 0 !important; }
      }
      .sn-tiles-scroll {
        flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
        margin: 0 -12px; padding: 4px 12px calc(12px + var(--arr-bottom-bar, 0px));
      }
      /* A tablet: small posters, as many as the width takes, not stretched */
      .sn-tiles-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 104px)); gap: 10px 8px; }
      @media (max-width: 600px) { .sn-tiles-grid { grid-template-columns: repeat(var(--arr-mob-cols, 3), minmax(0, 1fr)); } }
      /* A phone, short of the whole window: the posters in one row scrolled
         sideways, each nine tenths of a grid's so the next shows at the edge */
      .sn-tiles-sheet.sn-row .sn-tiles-scroll { overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scrollbar-width: none; }
      .sn-tiles-sheet.sn-row .sn-tiles-scroll::-webkit-scrollbar { display: none; }
      .sn-tiles-sheet.sn-row .sn-tiles-grid {
        grid-template-columns: none; grid-auto-flow: column;
        grid-auto-columns: calc((100% - (var(--arr-mob-cols, 3) - 1) * 8px) / var(--arr-mob-cols, 3) * 0.9);
      }
      .sn-tile {
        position: relative; display: block; min-width: 0; padding: 0; border: none; background: none;
        cursor: pointer; text-align: left; color: inherit; border-radius: 9px; overflow: hidden;
      }
      .sn-tile-art {
        position: relative; display: block; aspect-ratio: 2 / 3;
        background: rgba(var(--_fill, 255, 255, 255), 0.07);
      }
      .sn-tile-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
      /* No season poster: the series' own, its number large over it */
      .sn-tile-num {
        position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
        font-size: 42px; font-weight: 800; color: rgba(var(--_ptx, 255, 255, 255), 0.92);
        background: rgba(var(--_shade, 0, 0, 0), 0.35); text-shadow: 0 2px 8px rgba(var(--_shadow, 0, 0, 0), 0.6);
      }
      .sn-tile-cap {
        position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: flex-end; justify-content: space-between; gap: 4px;
        padding: 22px 7px 8px; font-size: 11px; color: rgb(var(--_ptx, 255, 255, 255));
        background: linear-gradient(transparent, rgba(var(--_shade, 0, 0, 0), 0.85));
      }
      .sn-tile-cap b { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      /* The season's name as the posters' type tag, top left (the count stays
         at the foot, on the right, so it clears the tag when folded up) */
      .sn-tile:not(.mv-tile) .sn-tile-cap { justify-content: flex-end; }
      /* A film's sheet (popup/film-sheet.js): its collection's name, or that
         these are recommended, over the posters (the rows' film cards); the
         film shown ringed */
      /* Under the pill, in the middle */
      .sn-tiles-label {
        flex: 0 0 auto; margin: -4px 24px 6px; text-align: center;
        font-size: 12px; font-weight: 600; color: var(--is-text-sec);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none;
      }
      /* Over a sheet of posters the trailer's foot fades into the window,
         no hard edge on the sheet's (a gap between them read as a seam) */
      @media (max-width: 600px) {
        .popup-overlay .popup-body:has(> .sn-tiles-sheet) .popup-yt-thumb.popup-yt-thumb {
          -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 36px), transparent) !important;
          mask-image: linear-gradient(to bottom, black calc(100% - 36px), transparent) !important;
        }
      }
      .mv-tile { cursor: pointer; }
      .mv-tile > .mc { border-radius: inherit; }
      /* Folded, only the posters' top edge shows: the rating and the title
         go up there, the bar to the top edge; raised,
         they ease back down to the foot, as a season's name does */
      .mv-tile .mv-grad, .mv-tile .mv-stripe { transition: transform 0.34s cubic-bezier(.4,0,.2,1), padding 0.34s cubic-bezier(.4,0,.2,1); }
      .sn-tiles-sheet.sn-folded .mv-tile .mv-grad {
        transform: translateY(calc(-150cqw + 100%)); padding: 10px 6px 12px !important;
        background: linear-gradient(to bottom, rgba(var(--_shade, 0, 0, 0), 0.88) 0%, transparent 100%) !important;
      }
      .sn-tiles-sheet.sn-folded .mv-tile .mv-stripe { transform: translateY(calc(-150cqw + 4px)); }
      /* At the top, the title first and the rating under it */
      .sn-tiles-sheet.sn-folded .mv-tile .mv-grad { display: flex; flex-direction: column; gap: 2px; }
      .sn-tiles-sheet.sn-folded .mv-tile .mv-title { order: -1; }
      /* …and the type tag goes: a film's sheet holds only films */
      .mv-tile .media-type-tag { transition: opacity 0.2s ease; }
      .sn-tiles-sheet.sn-folded .mv-tile .media-type-tag { opacity: 0; }
      .mv-tile.mv-cur { outline: 2px solid rgb(var(--arr-accent-rgb, 10, 132, 255)); outline-offset: -2px; }

      .sn-tile-tag { z-index: 3; }
      /* Until the sheet is laid out (_ppWireSnTiles) nothing on its posters
         eases: names, ratings and bars appear where they belong, once */
      .sn-tiles-sheet.sn-init *, .sn-tiles-sheet.sn-init { transition: none !important; }
      /* Each poster on a layer of its own, so a new height of the sheet
         leaves it as it is (on Android the pictures blinked while dragged) */
      .popup-body > .sn-tiles-sheet .sn-tile, .popup-body > .mus-albums .mus-alb { transform: translateZ(0); backface-visibility: hidden; }
      /* A phone's sheet the first time: below the window until the dock is
         known (_dockWait), then it rises into place */
      .popup-body > .sn-tiles-sheet.sn-wait { transform: translateY(calc(100% + 24px)); }
      .popup-body > .sn-tiles-sheet.sn-arrive { transition: transform 0.42s cubic-bezier(.2, .8, .2, 1) !important; }
      /* The sheet folded: only the posters' top edge shows (under a dock or
         not), so the season's name and its bar move up there; raised, they
         ease back down to the poster's foot. A tile is 1.5 widths tall. */
      .sn-tiles-sheet .sn-tile { container-type: inline-size; }
      .sn-tiles-sheet .sn-tile-cap,
      .sn-tiles-sheet .sn-tile-bar { transition: transform 0.34s cubic-bezier(.4,0,.2,1), padding 0.34s cubic-bezier(.4,0,.2,1); }
      .sn-tiles-sheet.sn-folded .sn-tile-cap {
        transform: translateY(calc(-150cqw + 100%));
        padding: 8px 7px 22px; align-items: flex-start;
        background: linear-gradient(rgba(var(--_shade, 0, 0, 0), 0.85), transparent);
      }
      .sn-tiles-sheet.sn-folded .sn-tile-bar { transform: translateY(calc(-150cqw + 3px)); }
      .sn-tile-cap span { font-size: 10px; opacity: 0.75; flex-shrink: 0; }
      .sn-tile-bar { position: absolute; left: 0; bottom: 0; height: 3px; }
      /* A small phone's trailer: a button on the title's picture, at its
         foot on the right; the trailer's own block in the body goes (a large
         phone keeps it under the description, faded in and out below) */
      .pp-bd-trailer { display: none; }
      @media (max-width: 600px) and (max-height: 760px) {
        .popup-overlay[data-modal="detail"] .popup-body .popup-yt-thumb { display: none !important; }
        .popup-overlay[data-modal="detail"] .pp-bd-trailer {
          position: absolute; right: 12px; bottom: 10px; z-index: 3;
          display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 12px;
          border-radius: 999px; text-decoration: none; font-size: 12px; font-weight: 600;
          color: rgb(var(--_ptx, 255, 255, 255));
          background: rgba(var(--_shade, 0, 0, 0), 0.5);
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          -webkit-tap-highlight-color: transparent;
        }
        .popup-overlay[data-modal="detail"] .pp-bd-trailer--on {
          border: 0; margin: 0; font-family: inherit; cursor: pointer; max-width: calc(100% - 130px);
        }
        .pp-bd-trailer--on svg { flex-shrink: 0; }
        .pp-bd-trailer--on span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        /* Both of them: YouTube above, the other screen under it */
        .popup-overlay[data-modal="detail"] .pp-bd-trailer:has(+ .pp-bd-trailer--on) { bottom: 44px; }
      }
      /* A large phone's trailer under the description: its picture fades
         into the window at the top and at the foot (above a dock, or above
         a sheet of posters), no hard edge either way */
      @media (max-width: 600px) and (min-height: 761px) {
        .popup-overlay[data-modal="detail"] .popup-body:not(:has(> :is(.is-panel, .sn-is-panel, .sn-is-section))) .popup-yt-thumb.popup-yt-thumb {
          -webkit-mask-image: linear-gradient(to bottom, transparent, black 36px, black calc(100% - var(--arr-bottom-bar, 0px) - 44px), transparent calc(100% - var(--arr-bottom-bar, 0px))) !important;
          mask-image: linear-gradient(to bottom, transparent, black 36px, black calc(100% - var(--arr-bottom-bar, 0px) - 44px), transparent calc(100% - var(--arr-bottom-bar, 0px))) !important;
        }
        .popup-overlay[data-modal="detail"] .popup-body:has(> .sn-tiles-sheet) .popup-yt-thumb.popup-yt-thumb {
          -webkit-mask-image: linear-gradient(to bottom, transparent, black 36px, black calc(100% - 44px), transparent) !important;
          mask-image: linear-gradient(to bottom, transparent, black 36px, black calc(100% - 44px), transparent) !important;
        }
        .popup-overlay[data-modal="detail"] .popup-body .popup-yt-thumb::after { display: none; }
        /* As high as the description lets it: right under it, not down at
           the foot of the window with a gap above */
        .popup-overlay[data-modal="detail"] .popup-body .popup-yt-thumb.popup-yt-thumb { margin-top: 0 !important; }
      }
      .sn-tile-ok   { background: rgb(var(--arr-success-rgb, 48, 209, 88)); }
      .sn-tile-part { background: rgb(var(--arr-accent-rgb, 10, 132, 255)); }
      .sn-tile-none { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.7); }
      /* With the seasons under it, the trailer ends above them: the dock is
         theirs to keep clear of */
      .popup-body:is(:has(> .sn-tiles-sheet), :has(> .sn-tile-view)) .popup-yt-thumb {
        min-height: clamp(110px, 20vh, 180px) !important;
        -webkit-mask-image: none !important; mask-image: none !important;
      }
      .popup-body:is(:has(> .sn-tiles-sheet), :has(> .sn-tile-view)) .popup-yt-overlay { padding-bottom: 0 !important; }
      /* A capsule's button with nothing to do here, kept in its place */
      .is-open-btn.is-off { opacity: 0.38; cursor: default; pointer-events: none; }
      .mus-alb { min-width: 0; cursor: pointer; }
      .mus-alb-art {
        position: relative; width: 100%; aspect-ratio: 1; border-radius: 7px;
        overflow: hidden; background: rgba(var(--_fill, 255, 255, 255), 0.07);
      }
      .mus-alb-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
      /* Sits under the cover, so the image itself hides it the moment it paints
         — the class is only there for the tiles whose image never arrives. */
      .mus-alb-spin {
        position: absolute; top: 50%; left: 50%; margin: -9px 0 0 -9px;
        width: 18px; height: 18px; border-width: 2px;
      }
      .mus-alb-art.art-done .mus-alb-spin { display: none; }
      .mus-alb-badge { position: absolute; top: 4px; right: 4px; }
      /* The caption sits on the cover, as a poster's does, rather than below it —
         the year above the title so the eye lands on the name last. */
      .mus-alb-cap {
        position: absolute; left: 0; right: 0; bottom: 0; z-index: 1;
        padding: 28px 6px 6px; pointer-events: none;
        background: linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 80%);
      }
      .mus-alb-rating { display: inline-flex; margin-bottom: 4px; }
      .mus-alb-year {
        font-size: 9px; font-weight: 600; letter-spacing: 0.04em;
        color: rgba(var(--_ptx, 255, 255, 255), 0.62);
      }
      .mus-alb-title {
        font-size: 11px; font-weight: 600; color: rgba(var(--_ptx, 255, 255, 255), 0.96);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      @container mc (max-width: 105px) {
        .media-type-tag .b-txt { display: none; }
        .badge .b-txt { display: none; }
      }

      .mc-cover {
        width: 100%; height: 80px;
        display: flex; align-items: center; justify-content: center;
        font-size: 20px; flex-shrink: 0;
      }

      .mc-cover-lg { display: none; }
      .media-type-tag {
        position: absolute; top: 6px; left: 6px; z-index: 2;
        background: rgba(var(--_shade, 0, 0, 0), calc(0.62 * var(--_a-tag, 1)));
        backdrop-filter: blur(4px);
        color: rgba(var(--_ptx, 255, 255, 255), 0.92);
        font-size: 10px; font-weight: 800; line-height: 1;
        padding: 2px 6px; border-radius: 4px;
        letter-spacing: 0.05em;
        display: inline-flex; align-items: center;
        border: 1px solid transparent;
        pointer-events: none;
      }


      .mc-info { display: none; }

      /* ── See More card ──────────────────────────────────────── */
      .smp-card { cursor: pointer; position: relative; overflow: hidden; }
      .smp-card:hover .smp-btn { transform: scale(1.1); }

      /* Absolutní kontejner pokrývající celou kartu */
      .smp-full { position: absolute; inset: 0; }
      .smp-posters {
        display: grid; grid-template-columns: 1fr 1fr;
        grid-template-rows: 1fr 1fr; height: 100%; gap: 1px;
      }
      .smp-posters > * { width: 100%; height: 100%; }
      .smp-overlay {
        position: absolute; inset: 0;
        background: rgba(var(--_shade, 0, 0, 0), 0.38);
        display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 4px;
      }
      .smp-btn {
        width: 32px; height: 32px; border-radius: 50%;
        background: rgba(var(--_fill, 255, 255, 255), 0.92);
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 14px rgba(var(--_shadow, 0, 0, 0), 0.55);
        transition: transform 0.18s;
      }
      .smp-cta {
        color: rgb(var(--_fg, 255, 255, 255)); font-size: 9px; font-weight: 800;
        text-transform: uppercase; letter-spacing: 0.04em;
        text-shadow: 0 1px 4px rgba(var(--_shadow, 0, 0, 0), 0.7);
      }
      .smp-count {
        color: rgba(var(--_fg, 255, 255, 255), 0.85); font-size: 9px; font-weight: 600;
        text-shadow: 0 1px 4px rgba(var(--_shadow, 0, 0, 0), 0.7);
      }

      /* ── Full Trending Overlay (nahrazuje obsah col-right) ───── */
      .trending-overlay { display: flex; flex-direction: column; flex: 1; position: relative; margin-left: -15px; margin-right: -15px; padding-left: 15px; padding-right: 15px; margin-top: -10px; padding-top: 10px; }

      .to-close {
        width: 24px; height: 24px; border-radius: 50%; cursor: pointer;
        background: rgba(var(--_fill, 255, 255, 255), 0.08); border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.15 * var(--_a-line, 1)));
        color: rgba(var(--_fg2, 255, 255, 255), 0.65); font-size: 12px;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0;
      }
      .to-close:hover { background: rgba(var(--_fill, 255, 255, 255), 0.16); color: rgb(var(--_fg, 255, 255, 255)); }

      .smp-hdr-btn {
        width: 24px; height: 24px; border-radius: 50%; cursor: pointer;
        background: rgba(var(--_fill, 255, 255, 255), 0.08); border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.15 * var(--_a-line, 1)));
        color: rgba(var(--_fg2, 255, 255, 255), 0.65);
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0; transition: background 0.15s, color 0.15s;
      }
      .smp-hdr-btn:hover { background: rgba(var(--_fill, 255, 255, 255), 0.16); color: rgb(var(--_fg, 255, 255, 255)); }

      .to-grid {
        flex: 1; min-width: 0; position: relative;
        display: grid; grid-template-columns: repeat(4, 1fr);
        column-gap: 7px; row-gap: 7px; align-content: start;
      }

      /* See More on a phone (#48): the category over the whole screen, three
         posters wide, scrolled down. It stays in the right column so the
         column's wiring and tokens still reach it; while it is open the column
         drops what would trap a fixed box inside it — its backdrop filter and
         the stacking layer every child of a column gets. */
      .to-sheet {
        position: fixed; inset: 0; z-index: 8;
        margin: 0 !important; padding: 0 !important;
        display: flex; flex-direction: column;
        background: var(--_bg, var(--card-bg));
        backdrop-filter: var(--_blur, blur(35px) saturate(100%));
        -webkit-backdrop-filter: var(--_blur, blur(35px) saturate(100%));
      }
      /* Under the column's glass, the dashboard's own background: the glass
         alone is a few percent of white and a blur, and where the blur does
         not reach (or the page behind is busy — Home Assistant's toolbar at
         the top) the controls behind showed through the window */
      .to-sheet::before {
        content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
        background: var(--arr-sheet-base, var(--primary-background-color, rgb(var(--_shade, 0, 0, 0))));
        opacity: .86;
      }
      /* At the card's night (the sun, or a glass look's appearance) the
         dashboard's background is no ground for it: a light Home Assistant
         turned the window pale under the card's dark glass. Night is dark,
         as the modals are; the day keeps the dashboard's background. */
      .to-sheet:not(.sheet-day)::before {
        background: var(--arr-sheet-night, rgb(var(--arr-sheet-night-rgb, 20, 20, 26)));
      }
      .col-right.flow-held { overflow: hidden; }
      /* A window light by day scrolls with a light scrollbar: the page's own
         (dark under a dark Home Assistant, or a dark page around the card)
         drew a black bar down a white window */
      :is(.to-sheet.sheet-day, .popup-overlay.popup-day) { color-scheme: light; }
      /* A window's posters fade out at its edges where the list runs on
         (_syncEdgeFade); its arrow to the top sits over the list, not in it */
      .to-sheet-body {
        --fe: color-mix(in srgb, black 35%, transparent);
        /* A bar fixed along the screen's bottom (Bubble Card's buttons,
           _syncBottomBar) covers the list's end: the fade ends above it */
        --fbar: var(--arr-bottom-bar, 0px);
        -webkit-mask-image: linear-gradient(to bottom, var(--fe-t, black) 0, black var(--ft, 0px), black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
        mask-image: linear-gradient(to bottom, var(--fe-t, black) 0, black var(--ft, 0px), black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
      }
      /* A soft fade, the edge keeping a third of the poster over a short run,
         only where a dock covers the list's end: elsewhere the posters stay
         whole to the list's edges — faded, the page behind showed through
         them under the window's header */
      :host([style*="--arr-bottom-bar"]) .to-sheet-body:not(.end-b) { --fb: 40px; --fe-b: var(--fe); }
      .to-sheet > .to-top-wrap {
        position: absolute; right: max(16px, env(safe-area-inset-right, 0px));
        bottom: calc(env(safe-area-inset-bottom, 0px) + 14px + var(--arr-bottom-bar, 0px)); z-index: 2;
      }
      /* A tablet's window header: the posters' size, a slider as the windows'
         column sliders draw it (_wireSheetSize) */
      .sz-slider { flex: none; width: 110px; padding: 12px 8px; touch-action: none; cursor: ew-resize; --sz: 0.5; }
      .sz-track { position: relative; height: 3px; border-radius: 2px; background: rgba(var(--_fg3, 255, 255, 255), 0.22); }
      .sz-fill { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--sz) * 100%); border-radius: 2px; background: rgba(var(--_fg2, 255, 255, 255), 0.6); }
      .sz-thumb {
        position: absolute; top: 50%; left: calc(var(--sz) * 100%);
        width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%;
        background: rgb(var(--_fg, 255, 255, 255)); box-shadow: 0 1px 4px rgba(var(--_shadow, 0, 0, 0), 0.35);
      }
      .to-sheet-veil { display: none; }
      /* A tablet keeps it to a window the size of the card's other windows,
         over the screen dimmed as they dim it */
      @media (min-width: 601px) {
        .to-sheet {
          inset: 0; margin: auto !important;
          width: min(800px, 90vw); height: 85vh;
          border-radius: var(--arr-modal-radius, 28px); overflow: hidden;
          box-shadow: 0 20px 60px rgba(var(--_shadow, 0, 0, 0), 0.4);
        }
        .to-sheet .to-sheet-hdr { padding: 14px 16px 10px; }
        .to-sheet-veil {
          display: block; position: fixed; inset: 0; z-index: 7;
          background: rgba(var(--_shade, 0, 0, 0), 0.6);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        }
      }
      .col:has(.to-sheet) { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
      .col:has(.to-sheet) > * { z-index: auto; }
      .col:has(.to-sheet) .rp-nav { display: none !important; }
      .to-sheet .to-sheet-hdr {
        flex: none; margin: 0 !important;
        padding: calc(env(safe-area-inset-top, 0px) + 10px) max(12px, env(safe-area-inset-right, 0px)) 10px max(12px, env(safe-area-inset-left, 0px));
      }
      /* The calendar window's header, control for control: its padding and
         gap, the switch at its height with 52px choices, the name where the
         dates are, the modal's round close. The switch stands in the row; when
         the name beside it would be cut (.tight, _fitSheetHdr) the funnel
         takes its place and opens it as in the column. */
      .to-sheet .to-sheet-hdr {
        display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        align-items: center; gap: 8px;
      }
      .to-sheet-hdr .sh-side { display: flex; align-items: center; gap: 8px; min-width: 0; }
      .to-sheet-hdr .sh-end { justify-content: flex-end; }
      .to-sheet-hdr .col-hdr-title {
        min-width: 0; max-width: 46vw; overflow: hidden; text-overflow: ellipsis;
        white-space: nowrap; text-align: center;
      }
      @media (max-width: 600px) {
        .to-sheet-hdr.has-filter { grid-template-columns: minmax(0, 1fr) auto; }
        .to-sheet-hdr.has-filter .col-hdr-title { display: none; }
      }
      .to-sheet-hdr .popup-close.sheet-x { position: static; flex-shrink: 0; margin: 0 0 0 4px; box-shadow: none; }
      .to-sheet-hdr:not(.tight) .hdr-filter-btn { display: none !important; }
      .to-sheet-hdr:not(.tight) .hdr-filter > .search-type-seg {
        position: static !important; transform: none !important;
        max-width: none !important; opacity: 1 !important; pointer-events: auto !important;
        background: none !important; box-shadow: none !important;
        backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
      }
      .to-sheet-hdr.tight .hdr-filter-btn { width: 36px; height: 36px; margin: 0; }
      /* A pop-up header of the card's own has taken the window's controls
         (render/hdr-take.js): the window drops its header and starts under
         the pop-up's, rounded as the pop-up is */
      @media (max-width: 600px) {
        :host([hdr-take]) .to-sheet > .to-sheet-hdr { display: none; }
        :host([hdr-take]) .to-sheet {
          top: calc(var(--arr-top-bar, 0px) + 6px);
          /* As wide as the header with its close, no wider */
          left: var(--arr-take-l, 0px); right: auto; width: var(--arr-take-w, 100%);
          border-radius: var(--arr-modal-radius, 28px) var(--arr-modal-radius, 28px) 0 0;
          overflow: hidden;
        }
        :host([hdr-take]) .to-sheet > .to-sheet-body { padding-top: 12px; }
        /* A window (the calendar, the Library, a service's) the same way:
           under the header and as wide, ending above a bar along the
           bottom; the header stays sharp, no veil */
        :host([hdr-take]) .popup-overlay.hdr-taken {
          top: calc(var(--arr-top-bar, 0px) + 6px); bottom: var(--arr-frame-b, 0px);
          left: var(--arr-take-l, 0px); right: auto; width: var(--arr-take-w, 100%);
          align-items: stretch;
          /* The veil stays, only the window's size: what lies behind showed
             through a light glass by day. Rounded as the window, so no square
             blurred corners stand out round it. */
          border-radius: var(--arr-modal-radius, 28px);
        }
        :host([hdr-take]) .popup-overlay.hdr-taken > .popup-glass {
          /* Taken a frame after it is drawn: the glass's width transition
             (made for a wider screen's panels) grew it, and its picture
             with it, as if zooming in */
          transition: none !important;
          width: 100% !important; max-width: 100% !important;
          height: 100% !important; max-height: 100% !important;
          border-radius: var(--arr-modal-radius, 28px);
        }
        :host([hdr-take]) .popup-overlay.hdr-taken > .popup-glass::before { border-radius: inherit; }
        :host([hdr-take]) .popup-overlay.hdr-taken > .popup-glass > :is(.is-panel-hdr, .cal-modal-hdr, .popup-close) { display: none; }
        /* A detail's buttons are in the header: the picture keeps its third
           of the window, bare */
        :host([hdr-take]) .popup-overlay.hdr-taken .pp-hero-bar { display: none; }
        :host([hdr-take]) .popup-overlay.hdr-taken > .popup-glass:has(> .is-panel-hdr) > .popup-body { padding-top: 12px; }
        /* The calendar runs on to the screen's bottom, as the categories'
           windows: its paging just above a bar there, not a gap away */
        /* One long list (the Library, Maintainerr): to the screen's bottom,
           under a bar there, as a category's window; the list fades at its
           edges and its end scrolls up above the bar */
        :host([hdr-take]) .popup-overlay.hdr-taken.hdr-full { bottom: var(--arr-frame-b, 0px); padding-bottom: 0; }
        :host([hdr-take]) .popup-overlay.hdr-taken[data-modal="detail"] > .popup-glass {
          border-radius: var(--arr-modal-radius, 28px) var(--arr-modal-radius, 28px) 0 0;
        }
        :host([hdr-take]) .popup-overlay.hdr-taken.hdr-full > .popup-glass {
          border-radius: var(--arr-modal-radius, 28px) var(--arr-modal-radius, 28px) 0 0;
        }
        :host([hdr-take]) .hdr-full .lib-scroll.vscroll {
          padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 24px + var(--arr-bottom-bar, 0px));
          --fe: color-mix(in srgb, black 35%, transparent);
          --fbar: var(--arr-bottom-bar, 0px);
          -webkit-mask-image: linear-gradient(to bottom, var(--fe-t, black) 0, black var(--ft, 0px), black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
          mask-image: linear-gradient(to bottom, var(--fe-t, black) 0, black var(--ft, 0px), black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
        }
        /* The list's own padding already keeps clear of the bar: the arrow
           back to the top counted it twice and stood a bar too high. Where a
           category's window has it, 14 px over the bar. */
        :host([hdr-take]) .hdr-full .lib-scroll.vscroll > .to-top-wrap { bottom: -10px; }
        :host([hdr-take][style*="--arr-bottom-bar"]) .hdr-full .lib-scroll.vscroll:not(.end-b) { --fb: 40px; --fe-b: var(--fe); }
        /* A service window's list on a phone is scrolled, not paged
           (.mob-scroll: Activity): its whole length, the tables' own clipping
           let go. Under the header it runs on under a bar along the bottom,
           as the Library does, its end scrolling up above the bar and the
           rows fading out only where the bar covers them */
        :is(.popup-body, #sim-content).mob-scroll {
          overflow-y: auto !important; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
        }
        .mob-scroll .u-col-fill { flex: none; min-height: 100%; }
        .mob-scroll [data-act-clip] { flex: none; overflow: visible !important; }
        /* Prowlarr's lists: their own scrolling box and clip let go too */
        .mob-scroll .u-flex-ovh,
        .mob-scroll > [style*="overflow-y:auto"],
        .mob-scroll > [style*="display:contents"] > [style*="overflow-y:auto"] {
          flex: none !important; overflow: visible !important;
        }
        :host([hdr-take]) .hdr-full #sim-body { padding-bottom: 0 !important; }
        :host([hdr-take]) .hdr-full :is(.popup-body, #sim-content).mob-scroll {
          padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 24px + var(--arr-bottom-bar, 0px)) !important;
          --fe: color-mix(in srgb, black 35%, transparent);
          --fbar: var(--arr-bottom-bar, 0px);
          -webkit-mask-image: linear-gradient(to bottom, black 0, black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
          mask-image: linear-gradient(to bottom, black 0, black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
        }
        :host([hdr-take][style*="--arr-bottom-bar"]) .hdr-full :is(.popup-body, #sim-content).mob-scroll:not(.end-b) { --fb: 40px; --fe-b: var(--fe); }
        /* Its own padding keeps clear of the bar already, as the Library's */
        :host([hdr-take]) .hdr-full :is(.popup-body, #sim-content).mob-scroll > .to-top-wrap { bottom: -10px; }
        :host([hdr-take]) #cal-overlay.hdr-taken { padding-bottom: 0; border-radius: var(--arr-modal-radius, 28px) var(--arr-modal-radius, 28px) 0 0; }
        :host([hdr-take]) #cal-overlay.hdr-taken > .cal-modal-glass {
          border-radius: var(--arr-modal-radius, 28px) var(--arr-modal-radius, 28px) 0 0;
        }
        :host([hdr-take]) #cal-glass > .cal-modal-footer {
          padding-bottom: max(8px, calc(var(--arr-bottom-bar, 0px) - 6px + env(safe-area-inset-bottom, 0px)));
        }
        :host([hdr-take]) #cal-glass > .cal-modal-grid { padding-top: 12px; }
      }
      .to-sheet-body {
        flex: 1; min-height: 0; position: relative; z-index: 1;
        overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
        padding: 4px max(16px, env(safe-area-inset-right, 0px)) calc(env(safe-area-inset-bottom, 0px) + 24px + var(--arr-bottom-bar, 0px)) max(16px, env(safe-area-inset-left, 0px));
      }
      .to-grid.to-grid-sheet { flex: none; grid-template-columns: repeat(var(--arr-mob-cols, 3), minmax(0, 1fr)) !important; row-gap: 12px; }
      /* Search results on a phone: scrolled down like See More, as many a row */
      .mgrid.search-scroll { grid-template-columns: repeat(var(--arr-mob-cols, 3), minmax(0, 1fr)) !important; gap: 12px 8px; }
      /* Similar titles on a phone the same */
      .sim-mob-grid { display: grid; grid-template-columns: repeat(var(--arr-mob-cols, 3), minmax(0, 1fr)); gap: 12px 8px; }
      /* Never the scroll anchor: held in place while posters are added above
         it, it would stay in view and ask for the next batch without end */
      .to-sheet-foot {
        overflow-anchor: none;
        padding: 18px 0 4px; text-align: center; font-size: 12px;
        color: rgba(var(--_fg3, 255, 255, 255), 0.5);
      }

      /* The phone's flowing layouts of the right column (#48,
         discover.mobileLayout). A category's posters or tiles are one row,
         swiped sideways and snapping to a poster, running out to the
         column's edges; the pager arrows have nothing to page. */
      .rp-sections:is(.mob-shelves, .mob-list) .pg-btn { display: none; }
      .rp-sections:is(.mob-shelves, .mob-list) :is(.mgrid, .tl-row) {
        display: flex !important; gap: 8px;
        overflow-x: auto; overscroll-behavior-x: contain;
        scroll-snap-type: x mandatory; scrollbar-width: none;
        margin: 0 calc(-1 * var(--mob-bleed, 12px)); padding: 0 var(--mob-bleed, 12px) 2px;
        scroll-padding: 0 var(--mob-bleed, 12px);
      }
      .rp-sections:is(.mob-shelves, .mob-list) :is(.mgrid, .tl-row)::-webkit-scrollbar { display: none; }
      /* Posters fade out at the column's edges where the row goes on past
         them: on the right while there is more, on the left once it has
         moved (_syncShelfFade) */
      .rp-sections.mob-shelves :is(.mgrid, .tl-row) {
        /* Never to nothing: a poster at the edge stays faintly there, the
           step eased in its middle, so the fade hints rather than cuts */
        --fade-edge: rgba(var(--_shade, 0, 0, 0), 0.3);
        --fade-mid: rgba(var(--_shade, 0, 0, 0), 0.75);
        -webkit-mask-image: linear-gradient(to right, var(--fade-edge) 0, var(--fade-mid) calc(var(--fl, 0px) / 2), black var(--fl, 0px), black calc(100% - var(--fr, 0px)), var(--fade-mid) calc(100% - var(--fr, 0px) / 2), var(--fade-edge) 100%);
        mask-image: linear-gradient(to right, var(--fade-edge) 0, var(--fade-mid) calc(var(--fl, 0px) / 2), black var(--fl, 0px), black calc(100% - var(--fr, 0px)), var(--fade-mid) calc(100% - var(--fr, 0px) / 2), var(--fade-edge) 100%);
      }
      .rp-sections.mob-shelves .fade-l { --fl: 28px; }
      .rp-sections.mob-shelves .fade-r { --fr: 28px; }
      .rp-sections:is(.mob-shelves, .mob-list) :is(.mgrid, .tl-row) > * {
        flex: 0 0 calc((100% - 2 * var(--mob-bleed, 12px) - 16px) / 2.6);
        min-width: 0; scroll-snap-align: start;
      }
      /* Shelves beside the downloads: each category is as tall as the
         tallest (a row of tiles), and the posters fill that height, their
         width following from it */
      .mob-shelves.shelf-fill .sec-card:not(.sec-search) { display: flex; flex-direction: column; }
      .mob-shelves.shelf-fill .sec-card > .mgrid.shelf { flex: 1 1 auto; min-height: 100px; }
      .mob-shelves.shelf-fill .sec-card .mgrid.shelf > * { flex: 0 0 calc(var(--shelf-h, 180px) * 2 / 3); height: var(--shelf-h, 180px); aspect-ratio: auto; }
      /* The statistics' tiles are posters too: as tall and as wide as the
         posters on the shelves above and below them, as they are on pages */
      .mob-shelves.shelf-fill .sec-card .tl-row > * { flex: 0 0 calc(var(--shelf-h, 180px) * 2 / 3); height: var(--shelf-h, 180px); aspect-ratio: auto; }
      .mob-shelves.shelf-fill .sec-card .pg-wrap:has(> :is(.tl-row, .mgrid.shelf)) { flex: 0 0 auto !important; }
      /* A tablet's shelf shows more of the row, the next poster still cut to
         say there is more */
      @media (min-width: 601px) {
        /* …and keeps to the category's padding, as its heading does: run out
           to the card's edge, the posters met it with no margin at all */
        .rp-sections.mob-shelves { --mob-bleed: 0px; }
        /* Inside the padding the row needs only a hint that it goes on */
        .rp-sections.mob-shelves .fade-l { --fl: 18px; }
        .rp-sections.mob-shelves .fade-r { --fr: 18px; }
        .rp-sections:is(.mob-shelves, .mob-list) :is(.mgrid, .tl-row) > * {
          flex-basis: calc((100% - 2 * var(--mob-bleed, 12px) - 32px) / 4.6);
        }
        .rp-sections:is(.mob-shelves, .mob-list) .tl-row > * {
          flex-basis: calc((100% - 2 * var(--mob-bleed, 12px) - 24px) / 3.4);
        }
      }

      /* The list: one tile a category — a peek at its first posters, its
         name, how many — opening it over the whole screen */
      /* As many tiles a row as the column has room for: one across a wide
         column was mostly air, two in a narrow one cut their names */
      .mob-rows { display: grid; gap: var(--arr-section-gap, 8px); grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); }
      .mob-row {
        display: flex; align-items: center; gap: 14px; width: 100%; box-sizing: border-box;
        padding: 10px 12px 10px 10px; border: 0; border-radius: 18px; cursor: pointer;
        background: rgba(var(--_fill, 255, 255, 255), calc(0.07 * var(--_a-box, 1)));
        color: inherit; font: inherit; text-align: left;
        -webkit-tap-highlight-color: transparent; transition: transform .12s;
      }
      .mob-row:active { transform: scale(0.98); }
      .mob-peek { position: relative; flex: none; width: 72px; height: 54px; }
      .mob-peek > img {
        position: absolute; top: 0; width: 37px; height: 54px; border-radius: 7px; object-fit: cover;
        background: rgba(var(--_fill, 255, 255, 255), 0.1);
        box-shadow: 0 2px 8px rgba(var(--_shadow, 0, 0, 0), 0.35);
      }
      .mob-peek > :nth-child(1) { left: 0; transform: rotate(-6deg); }
      .mob-peek > :nth-child(2) { left: 17px; z-index: 1; }
      .mob-peek > :nth-child(3) { left: 35px; transform: rotate(6deg); }
      /* Fewer than three: centred in the same room, the one alone upright */
      .mob-peek[data-n="1"] > img { left: 17px; transform: none; }
      .mob-peek[data-n="2"] > :nth-child(1) { left: 8px; }
      .mob-peek[data-n="2"] > :nth-child(2) { left: 27px; transform: rotate(6deg); }
      /* A poster arriving in a peek is dealt in, left to right. translate and
         scale, not transform: the fan's tilt stays on transform. */
      .mob-peek > img.peek-in { animation: peek-in .45s cubic-bezier(.2, .8, .2, 1) both; }
      .mob-peek > img.peek-in:nth-child(2) { animation-delay: .07s; }
      .mob-peek > img.peek-in:nth-child(3) { animation-delay: .14s; }
      @keyframes peek-in {
        from { opacity: 0; translate: 0 8px; scale: .86; filter: blur(4px); }
        to   { opacity: 1; translate: 0 0; scale: 1; filter: none; }
      }
      @media (prefers-reduced-motion: reduce) { .mob-peek > img.peek-in { animation: none; } }
      /* A category whose data is not in yet: grey poster shapes, breathing */
      .mob-peek > .mob-skel {
        position: absolute; top: 0; width: 37px; height: 54px; border-radius: 7px;
        background: rgba(var(--_fill, 255, 255, 255), 0.12);
        animation: mob-skel 1.1s ease-in-out infinite alternate;
      }
      .mob-peek > .mob-skel:nth-child(2) { animation-delay: .15s; }
      .mob-peek > .mob-skel:nth-child(3) { animation-delay: .3s; }
      @keyframes mob-skel { from { opacity: .35; } to { opacity: 1; } }
      @media (prefers-reduced-motion: reduce) { .mob-peek > .mob-skel { animation: none; } }
      /* A service: its icon on a glass square, in the posters' room */
      .mob-app {
        position: absolute; left: 9px; top: 0; width: 54px; height: 54px; box-sizing: border-box;
        display: grid; place-items: center;
        color: rgba(var(--_fg2, 255, 255, 255), 0.85);
      }
      /* Upright, not fanned like posters; three icons two over one, the one
         centred under the pair */
      .mob-peek > .mob-app { transform: none; left: 9px; }
      .mob-app .app-icon-row {
        display: grid !important; grid-template-columns: repeat(2, auto);
        justify-content: center; justify-items: center; gap: 2px !important;
      }
      .mob-app .app-icon-row > :nth-child(3):last-child { grid-column: 1 / -1; }
      .mob-row-t { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .mob-row-t b {
        font-size: 16px; font-weight: 650; color: rgb(var(--_hd, var(--_fg, 255, 255, 255)));
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .mob-row-chev { flex: none; color: rgba(var(--_fg2, 255, 255, 255), 0.5); }

      /* A category that is not posters, opened from the list: its own header
         gives way to the sheet's; posters wrap three to a row, tiles — text
         to read — two */
      .mob-sheet .to-sheet-body .sec-card { margin: 0 !important; padding: 0 !important; }
      .mob-sheet .to-sheet-body .sec-card > .col-hdr { display: none; }
      .mob-sheet .to-sheet-body .pg-btn { display: none; }
      .mob-sheet .to-sheet-body :is(.mgrid, .tl-row) {
        display: grid !important; grid-template-columns: repeat(var(--arr-mob-cols, 3), minmax(0, 1fr)) !important; gap: 12px 8px;
      }
      .mob-sheet .to-sheet-body .tl-row { grid-template-columns: repeat(2, 1fr) !important; }
      /* On a tablet the screen-wide lists take its own count of posters
         (discover.tabletColumns), or as many as fit, about the width a phone's
         three have */
      @media (min-width: 601px) {
        :is(.to-grid.to-grid-sheet, .mob-sheet .to-sheet-body .mgrid) {
          grid-template-columns: var(--arr-tab-grid, repeat(auto-fill, minmax(118px, 1fr))) !important;
        }
        .mob-sheet .to-sheet-body .tl-row { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)) !important; }
      }

      /* A long list scrolled on a phone (#48): the Library's posters and
         overview, and the way back to the top that every such list carries —
         sticky to the scrolling box's bottom, shown a screen and a half down */
      .lib-scroll {
        position: absolute; inset: 0; overflow-y: auto;
        overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
      }
      .lib-grid-scroll { display: grid; grid-template-columns: repeat(var(--arr-mob-cols, 3), minmax(0, 1fr)); gap: 10px 8px; }
      .sheet-more { overflow-anchor: none; padding: 18px 0 4px; text-align: center; font-size: 12px; color: rgba(var(--_fg3, 255, 255, 255), 0.5); }
      .to-top-wrap {
        position: sticky; bottom: calc(env(safe-area-inset-bottom, 0px) + 14px + var(--arr-bottom-bar, 0px)); height: 0;
        display: flex; justify-content: flex-end; pointer-events: none; z-index: 5;
      }
      .to-top {
        width: 44px; height: 44px; margin-top: -44px; border-radius: 50%; padding: 0;
        display: grid; place-items: center; cursor: pointer; pointer-events: none;
        border: 1px solid var(--is-btn-bdr, rgba(var(--_line, 255, 255, 255), 0.2));
        background: var(--is-btn-bg, rgba(var(--_fill, 255, 255, 255), 0.14));
        backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%);
        color: var(--is-btn-clr, rgb(var(--_fg, 255, 255, 255)));
        box-shadow: 0 6px 18px rgba(var(--_shadow, 0, 0, 0), 0.3);
        opacity: 0; transform: translateY(8px); transition: opacity .2s, transform .2s;
      }
      .to-top-wrap.on .to-top { opacity: 1; transform: none; pointer-events: auto; }

      /* Abs TV req overlay — pokryje řádek karet */
      .to-tv-abs-overlay {
        position: absolute; left: 0; right: 0; z-index: 5;
        background: rgba(14,17,30,0.92);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.15 * var(--_a-line, 1)));
        border-radius: 10px; overflow: hidden;
      }
      /* tv-req-inner uvnitř abs overlaye — vyplní celou výšku */
      .to-tv-abs-overlay .tv-req-inner {
        height: 100%; box-sizing: border-box;
      }

      /* Nav — kopíruje .rp-btn styl */
      .to-nav {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 0 2px; gap: 8px; margin-top: 8px; flex-shrink: 0;
      }
      .to-nav-btn {
        background: rgba(var(--_fill, 255, 255, 255), 0.08);
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.18 * var(--_a-line, 1)));
        border-radius: 20px; color: rgba(var(--_fg2, 255, 255, 255), 0.65);
        font-size: 12px; font-weight: 600; padding: 5px 14px; cursor: pointer;
        display: flex; align-items: center; gap: 4px;
        backdrop-filter: blur(8px); transition: background 0.15s, color 0.15s;
      }
      .to-nav-btn:hover { background: rgba(var(--_fill, 255, 255, 255), 0.15); color: rgba(var(--_fg, 255, 255, 255), 0.9); }
      .to-nav-btn:disabled { opacity: 0.35; pointer-events: none; }
      .to-nav-btn-hidden { visibility: hidden; pointer-events: none; }
      .to-nav-dots { display: flex; gap: 5px; align-items: center; flex-shrink: 0; }
      .to-dot {
        width: 6px; height: 6px; border-radius: 50%;
        background: rgba(var(--_fill, 255, 255, 255), 0.22); border: none; cursor: pointer; padding: 0;
        transition: background 0.25s, width 0.25s;
      }
      .to-dot:hover { background: rgba(var(--_fill, 255, 255, 255), 0.45); }
      .to-dot.to-dot-act {
        width: 18px; border-radius: 3px;
        background: rgba(var(--_fill, 255, 255, 255), 0.80); cursor: default; pointer-events: none;
      }

      .mc-title {
        font-size: 12px; font-weight: 700;
        color: rgba(var(--_ptx, 255, 255, 255), 1);
        text-shadow: 0 1px 5px rgba(var(--_shadow, 0, 0, 0), 0.55);
        line-height: 1.3;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        margin-bottom: 2px;
      }

      .mc-sub {
        font-size: 11px; color: rgba(var(--_ptx, 255, 255, 255), 0.55);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        margin-bottom: 3px;
      }

      .mc-badges { display: flex; gap: 3px; flex-wrap: wrap; }

      /* ── Badges (original shape, macOS vivid colours) ── */
      .badge {
        font-size: 10px; font-weight: 800; line-height: 1;
        padding: 2px 6px; border-radius: 4px; white-space: nowrap;
        display: inline-flex; align-items: center; gap: 2px;
        color: rgba(var(--_pill-fg, 255, 255, 255), 1);
      }
      .b-ok      { background:rgba(var(--arr-success-rgb, 48, 209, 88), 0.30);  border:1px solid rgba(var(--arr-success-rgb, 48, 209, 88), 0.62); }
      .b-sok     { background:rgba(var(--arr-success-rgb, 48, 209, 88), 0.26);  border:1px solid rgba(var(--arr-success-rgb, 48, 209, 88), 0.55); }
      .b-sub-ok  { background:rgba(var(--arr-success-rgb, 48, 209, 88), 0.28);  border:1px solid rgba(var(--arr-success-rgb, 48, 209, 88), 0.58); }
      .b-dl      { background:rgba(var(--arr-accent-rgb, 10, 132, 255), 0.30); border:1px solid rgba(var(--arr-accent-rgb, 10, 132, 255), 0.62); }
      .b-ep      { background:rgba(var(--arr-accent-rgb, 10, 132, 255), 0.45); border:1px solid rgba(var(--arr-accent-rgb, 10, 132, 255), 0.70); }
      .b-audio   { background:rgba(var(--arr-accent-rgb, 10, 132, 255), 0.26); border:1px solid rgba(var(--arr-accent-rgb, 10, 132, 255), 0.55); }
      /* Neutral: quality is a fact about the file, not a state to react to, so
         it stays out of the green/blue/red vocabulary the status badges use. */
      .b-quality { background:rgba(var(--_fill, 255, 255, 255), 0.14); border:1px solid rgba(var(--_line, 255, 255, 255), calc(0.30 * var(--_a-line, 1))); }
      .popup-day .b-quality { background:rgba(var(--_fill, 0, 0, 0), 0.10); border-color:rgba(var(--_line, 0, 0, 0), 0.22); }
      .b-partial { background:rgba(var(--arr-error-rgb, 255, 69, 58), 0.30);   border:1px solid rgba(var(--arr-error-rgb, 255, 69, 58), 0.62); }
      .b-sno     { background:rgba(var(--arr-warning-rgb, 255, 149, 0), 0.26);  border:1px solid rgba(var(--arr-warning-rgb, 255, 149, 0), 0.55); }
      .b-sub-miss{ background:rgba(var(--arr-warning-rgb, 255, 149, 0), 0.28);  border:1px solid rgba(var(--arr-warning-rgb, 255, 149, 0), 0.58); }
      .b-missing { background:rgba(var(--arr-error-rgb, 255, 69, 58), 0.30);  border:1px solid rgba(var(--arr-error-rgb, 255, 69, 58), 0.62); }
      .b-cutoff  { background:rgba(255,214,10,0.28); border:1px solid rgba(255,214,10,0.62); }
      .b-tag     { background:rgba(175,82,222,0.26); border:1px solid rgba(175,82,222,0.55); }

      /* ── Upcoming action row ── */
      .mc-act {
        display: flex; align-items: center; gap: 4px; margin-top: 3px;
        flex-wrap: nowrap; overflow: hidden;
      }

      /* Combined rating + language strip. Sizes are variables so container
         queries can rescale the flags in step with the rating badge. */
      .fl-strip {
        --fl-h: 16px;
        /* A flag is a solid rectangle while the badge is a pill with 2px of
           padding around 10px of text — matched box for box, the flag reads as
           the taller of the two. It follows the badge's text instead. */
        --fl-fh: calc(var(--fl-h) - 1px);
        /* --fl-ratio and --fl-aspect are measured from the live emoji font at
           runtime; the fallbacks are Apple Color Emoji's numbers. */
        --fl-fs: calc(var(--fl-fh) / var(--fl-ratio, 0.72));
        --fl-w: calc(var(--fl-fh) * var(--fl-aspect, 1.5));
        --fl-ov: calc(var(--fl-w) * 0.22);
        display: inline-flex; align-items: center;
        height: var(--fl-h); margin-bottom: 3px;
      }
      .fl-flag {
        position: relative;
        width: var(--fl-w); height: var(--fl-fh);
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0;
        font-size: var(--fl-fs); line-height: 1;
      }
      .fl-tuck { margin-left: calc(-1 * var(--fl-ov)); }
      /* Each flag casts onto the one behind it, which is what makes the stack
         read as layered rather than as a single striped block. */
      .fl-l { filter: drop-shadow(-3px 0 3px rgba(var(--_shadow, 0, 0, 0), 0.95)); }
      .fl-r { filter: drop-shadow(3px 0 3px rgba(var(--_shadow, 0, 0, 0), 0.95)); }
      /* Frontmost in the stack, so it casts onto the flag group on either side.
         box-shadow rather than drop-shadow or side strips: it follows the
         badge's rounded corners, and a spread equal to the blur cancels the
         vertical reach so nothing smudges the poster above or below. */
      .fl-badge { display: flex; position: relative; z-index: 100; }
      /* Reach sideways is offset + spread + blur/2; vertical bleed is
         spread + blur/2. Holding spread at -(blur/2) zeroes the vertical while
         leaving the offset as the full horizontal reach. */
      .fl-badge.fl-sh-l .imdb { box-shadow: -5px 0 8px -4px rgba(var(--_shadow, 0, 0, 0), 0.75); }
      .fl-badge.fl-sh-r .imdb { box-shadow: 5px 0 8px -4px rgba(var(--_shadow, 0, 0, 0), 0.75); }
      .fl-badge.fl-sh-l.fl-sh-r .imdb {
        box-shadow: -5px 0 8px -4px rgba(var(--_shadow, 0, 0, 0), 0.75),
                     5px 0 8px -4px rgba(var(--_shadow, 0, 0, 0), 0.75);
      }
      /* Group labels, laid over the outermost flag on each side. The heavy
         shadow is what keeps a white glyph readable on any flag underneath. */
      .fl-ico-ov {
        position: absolute; top: 0; bottom: 0;
        width: calc(var(--fl-w) - var(--fl-ov));
        display: flex; align-items: center; justify-content: center;
        pointer-events: none;
      }
      .fl-ico-l { left: 0; }
      .fl-ico-r { right: 0; }
      .fl-ico {
        width: 10px; height: 10px;
        flex-shrink: 0; color: rgb(var(--_ptx, 255, 255, 255)); opacity: 0.7;
        filter: drop-shadow(0 0 2px rgba(var(--_shadow, 0, 0, 0), 0.95)) drop-shadow(0 1px 1px rgba(var(--_shadow, 0, 0, 0), 0.85));
      }
      /* Sits past the last audio flag rather than over it */
      .fl-ico-end {
        display: flex; align-items: center;
        flex-shrink: 0; margin-left: 3px;
      }
      .fl-ico-end .fl-ico { width: 9px; height: 9px; opacity: 0.5; transform: scaleX(-1); }
      /* Drawn flags fill their box exactly, so the strip no longer depends on
         the emoji font's metrics — only the fallback glyph still does. */
      .fl-svg {
        width: 100%; height: 100%;
        display: block;
        /* overflow:hidden is what makes the radius clip an inline <svg> —
           border-radius alone only rounds the border box. */
        border-radius: 3px; overflow: hidden;
        box-shadow: inset 0 0 0 0.5px rgba(var(--_shadow, 0, 0, 0), 0.35);
      }
      /* Drawn flags are squashed narrower than their native 4:3 so more of
         them fit; the measured aspect only applies to the fallback glyph. */
      .fl-strip:has(.fl-svg) { --fl-aspect: 0.85; }
      @container mc (max-width: 94px) {
        .fl-ico { width: 9px; height: 9px; }
      }

      .imdb {
        display: inline-flex; align-items: center; gap: 2px;
        border: 1px solid rgba(255,214,10,0.45); border-radius: 4px;
        padding: 2px 6px; font-size: 10px; font-weight: 800; line-height: 1;
        color: rgb(var(--_ptx, 255, 255, 255)); text-shadow: 0 1px 3px rgba(var(--_shadow, 0, 0, 0), 0.55); flex-shrink: 0;
        background: rgba(255,214,10,0.10);
      }

      /* Datum se smrskne pokud není místo, ale nezalamuje se */
      .date-lbl {
        font-size: 10px; color: rgba(var(--_fg2, 255, 255, 255), 0.52);
        flex: 0 1 auto; white-space: nowrap; min-width: 0;
      }

      .btn-add {
        background: rgba(var(--accent-rgb), calc(0.28 * var(--_a-ctl, 1))); color: rgba(var(--_ptx, 255, 255, 255), 1);
        width: 28px; height: 28px; padding: 0;
        border-radius: 50%; border: 1px solid rgba(var(--accent-rgb),0.50);
        cursor: pointer; flex-shrink: 0; margin-left: auto;
        display: flex; align-items: center; justify-content: center;
        line-height: 0;
        backdrop-filter: blur(8px);
      }

      .btn-add:hover { background: rgba(var(--accent-rgb), calc(0.45 * var(--_a-ctl, 1))); }
      /* Similar titles draws posters far larger than a category row, which the
         card also scales up, so its round buttons grow with them — as the
         actions on Maintainerr's Overview do. A phone keeps its 36px floor. */
      @media (min-width: 601px) {
        [data-sim-modal] .btn-add { width: 34px; height: 34px; }
        [data-sim-modal] .btn-add svg { width: 17px; height: 17px; }
        /* Cancel and confirm answer that same plus, so they are its size */
        [data-sim-modal] .req-overlay .req-cancel,
        [data-sim-modal] .req-overlay .req-confirm { width: 34px; height: 34px; }
        [data-sim-modal] .req-overlay .req-cancel svg,
        [data-sim-modal] .req-overlay .req-confirm svg { width: 16px; height: 16px; }
      }

      /* ── Status badges v mc-act (stejný styl jako .badge v knihovně) ── */
      .b-st-avail   { background: rgba(var(--arr-success-rgb, 48, 209, 88), 0.30);  border: 1px solid rgba(var(--arr-success-rgb, 48, 209, 88), 0.62); }
      .b-continuing { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.30); border: 1px solid rgba(var(--arr-accent-rgb, 10, 132, 255), 0.62); }
      .b-st-pend    { background: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.30);  border: 1px solid rgba(var(--arr-warning-rgb, 255, 149, 0), 0.62); }
      .b-st-proc    { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.30); border: 1px solid rgba(var(--arr-accent-rgb, 10, 132, 255), 0.62); }
      .mc-act .badge { margin-left: auto; flex-shrink: 0; }
      /* On a poster's scrim: the poster text, which stays light whatever the panel's text does */
      .mc .badge { color: rgba(var(--_ptx, 255, 255, 255), 1); }
      .req-withdraw {
        -webkit-appearance: none; appearance: none;
        background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.28); color: rgba(var(--_ptx, 255, 255, 255), 1);
        width: 28px; height: 28px; padding: 0; margin: 0;
        border-radius: 50%; border: 1px solid rgba(var(--arr-error-rgb, 255, 69, 58), 0.50);
        cursor: pointer; flex-shrink: 0; margin-left: auto;
        display: grid; place-items: center;
        line-height: 0; box-sizing: border-box; text-indent: 0;
        backdrop-filter: blur(8px);
      }
      .req-withdraw svg { width: 14px; height: 14px; }
      .req-withdraw:hover { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.45); }
      .mc-act-right { margin-left: auto; display: inline-flex; align-items: center; gap: 2px; }

      /* ── Adaptivní layout chipů — container queries ──
         Priorita: 1. zmenšit padding  2. schovat datum
      */
      /* .badge-compact se přidá JavaScriptem pokud badge řádek přetéká */
      .badge-compact .b-txt { display: none; }
      @container mc (max-width: 94px) {
        .imdb { padding: 2px 3px; font-size: 9px; }
        .btn-add { width: 22px; height: 22px; }
        /* Two buttons stacked would cover a card this narrow; its detail
           offers Similar titles in the Actions menu instead */
        .sim-find { display: none; }
        /* .imdb loses 1px of height here, so the flags have to follow or they
           end up taller than the badge they sit next to. */
        .fl-strip { --fl-h: 15px; }
      }
      @container mc (max-width: 78px) {
        .date-lbl { display: none; }
      }

      /* ── Request quality overlay ── */
      .req-overlay {
        position: absolute; inset: 0; z-index: 10;
        background: rgba(15,15,20,0.88);
        backdrop-filter: blur(8px);
        border-radius: 11px;
        display: flex; align-items: stretch; justify-content: center;
        animation: fade-in 0.15s ease;
      }
      .req-inner {
        display: flex; flex-direction: column; justify-content: space-between;
        padding: 8px 8px 7px; width: 100%; min-width: 0;
      }
      .req-label {
        font-size: 10px; font-weight: 700; color: rgba(var(--_ptx, 255, 255, 255), 0.55);
        text-transform: uppercase; letter-spacing: 0.05em;
      }
      .req-select {
        width: 100%; background: rgba(var(--_fill, 255, 255, 255), calc(0.10 * var(--_a-ctl, 1)));
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.22 * var(--_a-line, 1))); border-radius: 6px;
        color: rgb(var(--_ptx, 255, 255, 255)); font-size: 11px; font-weight: 600;
        padding: 4px 6px; cursor: pointer; outline: none;
        appearance: none; -webkit-appearance: none;
      }
      .req-select option { background: #1c1c2e; color: rgb(var(--_ptx, 255, 255, 255)); }
      .req-panel .mt-fsel { width: 100%; height: 30px; }
      .req-actions {
        display: flex; gap: 5px;
      }
      .req-cancel {
        flex: 1; background: rgba(var(--_fill, 255, 255, 255), calc(0.06 * var(--_a-ctl, 1)));
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1))); border-radius: 999px;
        color: var(--is-text, rgb(var(--_fg, 255, 255, 255))); font-size: 11px; font-weight: 600;
        height: 30px; padding: 0 14px; cursor: pointer; outline: none;
      }
      .req-cancel:hover { background: rgba(var(--_fill, 255, 255, 255), calc(0.12 * var(--_a-ctl, 1))); }
      .req-confirm {
        flex: 2; background: rgba(var(--accent-rgb), calc(0.22 * var(--_a-ctl, 1)));
        border: 1px solid rgba(var(--accent-rgb),0.45); border-radius: 999px;
        color: rgb(var(--_ptx, 255, 255, 255)); font-size: 11px; font-weight: 600;
        height: 30px; padding: 0 14px; cursor: pointer; outline: none;
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      }
      .req-confirm:hover { background: rgba(var(--accent-rgb), calc(0.52 * var(--_a-ctl, 1))); }
      .req-confirm:disabled, .req-cancel:disabled { opacity: 0.5; cursor: default; }
      /* ── Tab bar ── */
      /* Same capsule-with-a-filled-pill shape as the modal navs */
      .req-tabs {
        position: relative;
        /* One knob for the capsule's inset — the sliding fill reads it too, so the
           gap above and below the active pill always matches the one on its left. */
        --req-tab-pad: 3px;
        display: flex; gap: 0; margin-bottom: 1px; padding: var(--req-tab-pad);
        background: rgba(var(--_fill, 255, 255, 255), calc(0.06 * var(--_a-box, 1))); border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1)));
        border-radius: 999px;
      }
      .req-tab {
        position: relative; z-index: 1;
        flex: 1; font-size: 11px; font-weight: 600;
        letter-spacing: 0.01em; height: 26px; padding: 0 10px;
        background: transparent; border: none;
        border-radius: 999px; color: var(--is-text-sec, rgba(var(--_fg2, 255, 255, 255), 0.55)); cursor: pointer;
        transition: background 0.16s, color 0.16s;
      }
      /* The sliding fill is the background — the button itself stays transparent */
      .req-tab.req-tab--active { background: transparent; color: rgb(var(--_fg, 255, 255, 255)); }
      .req-tabs > .mt-nav-ind {
        --nav-accent: rgba(var(--accent-rgb),0.45);
        top: var(--req-tab-pad); bottom: var(--req-tab-pad);
      }
      .req-tab:not(.req-tab--active):hover { color: var(--is-text, rgb(var(--_fg, 255, 255, 255))); background: rgba(var(--_fill, 255, 255, 255), calc(0.07 * var(--_a-ctl, 1))); }
      /* ── Tab panels ── */
      .req-panels-wrap { flex: 1; display: flex; flex-direction: column; padding: 5px 0; min-width: 0; }
      .req-panel { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
      .req-panel--hidden { display: none; }
      /* Similar titles: the series' and the artist's add overlay as a panel
         over the modal's grid rather than over one row of it. */
      .sim-req-scrim {
        position: absolute; inset: 0; z-index: 12;
        display: flex; align-items: center; justify-content: center;
        padding: 8px; background: rgba(6,6,10,0.66);
        backdrop-filter: blur(3px);
        border-radius: 11px; animation: fade-in 0.15s ease;
      }
      /* The panel floats over posters rather than over one card's own art, so
         the translucent plate the rows use reads as another poster here. It
         takes the menu surface the modal's own panels have: opaque, edged, and
         standing on its shadow. */
      .sim-req-scrim > .req-overlay {
        position: relative; inset: auto;
        width: min(440px, 100%); height: min(300px, 100%);
        background: #18182a;
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.16 * var(--_a-line, 1)));
        backdrop-filter: none;
        border-radius: 14px; box-shadow: 0 18px 44px rgba(var(--_shadow, 0, 0, 0), 0.6);
      }
      @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }

      /* ── Trakt side overlays (Seen / Not interested) ── */
      .trakt-seen-ol, .trakt-ni-ol {
        position: absolute; top: 50%; transform: translateY(-50%);
        z-index: 2; display: flex; align-items: center; justify-content: center;
        cursor: pointer; padding: 8px 7px;
        background: rgba(var(--_shade, 0, 0, 0), 0.15);
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.08 * var(--_a-line, 1)));
        transition: background 0.15s;
      }
      .trakt-seen-ol {
        left: 0; border-radius: 0 6px 6px 0; border-left: none;
        transition: top 0.26s cubic-bezier(0.34,1.3,0.64,1),
                    bottom 0.26s cubic-bezier(0.34,1.3,0.64,1),
                    transform 0.26s cubic-bezier(0.34,1.3,0.64,1),
                    background 0.2s, width 0.2s, padding 0.2s;
      }
      .trakt-ni-ol   { right: 0; border-radius: 6px 0 0 6px; border-right: none; }
      .trakt-seen-ol:not(.trakt-rating-open):hover, .trakt-ni-ol:hover { background: rgba(var(--_shade, 0, 0, 0), 0.45); }
      .trakt-seen-ol span, .trakt-ni-ol span {
        font-size: 9px; font-weight: 800; text-transform: uppercase;
        color: rgba(var(--_ptx, 255, 255, 255), 0.8); transition: color 0.15s;
        user-select: none; text-align: center; line-height: 1.4;
      }
      .trakt-seen-ol:hover span, .trakt-ni-ol:hover span { color: rgba(var(--_ptx, 255, 255, 255), 1); }

      /* Expanded rating state */
      .trakt-seen-ol.trakt-rating-open {
        top: 19% !important; transform: none !important;
        height: auto !important;
        flex-direction: column; justify-content: center; gap: 5px;
        padding: 8px 7px 10px; background: rgba(var(--_shade, 0, 0, 0), 0.6);
        border-radius: 0 8px 8px 0; cursor: default;
      }
      .trakt-star-wrap {
        display: flex; flex-direction: column; align-items: center; gap: 5px; width: 100%;
      }
      .trakt-star {
        font-size: 20px; line-height: 1; cursor: pointer;
        color: rgba(var(--_ptx, 255, 255, 255), 0.55); transition: color 0.12s, transform 0.12s;
        user-select: none; text-align: center;
        animation: trakt-star-in 0.18s ease both;
      }
      .trakt-star:hover { color: #FFD700; transform: scale(1.3); }
      .trakt-heart {
        font-size: 19px; line-height: 1; cursor: pointer; margin-top: 2px;
        color: rgba(var(--_ptx, 255, 255, 255), 0.45); transition: color 0.12s, transform 0.12s;
        user-select: none; text-align: center;
        animation: trakt-star-in 0.18s ease both;
      }
      .trakt-heart:hover { color: #ff4466; transform: scale(1.3); }
      @keyframes trakt-star-in {
        from { opacity: 0; transform: scale(0.3); }
        to   { opacity: 1; transform: scale(1); }
      }

      @media (max-width: 480px) {
        .trakt-seen-ol.trakt-rating-open { padding: 8px 8px; }
        .trakt-star  { font-size: 13px !important; }
        .trakt-heart { font-size: 12px !important; }
        .trakt-star-wrap { gap: 2px; }
      }

      /* Confetti / fireworks particles */
      .trakt-confetti-p {
        position: absolute; pointer-events: none; z-index: 20;
        border-radius: 1px; opacity: 1; will-change: transform, opacity;
      }

      @keyframes stripe-pulse {
        0%, 100% { opacity: 0.5; }
        50%      { opacity: 1; }
      }

      @keyframes trakt-pulse {
        0%, 100% { opacity: 0.5; }
        50%      { opacity: 1; }
      }

      @keyframes trakt-card-in {
        from { opacity: 0; transform: translateY(8px) scale(0.94); }
        to   { opacity: 1; transform: translateY(0)   scale(1); }
      }
      .trakt-animate .mc {
        animation: trakt-card-in 0.28s ease both;
      }
      .trakt-animate .mc:nth-child(1)  { animation-delay: 0ms; }
      .trakt-animate .mc:nth-child(2)  { animation-delay: 35ms; }
      .trakt-animate .mc:nth-child(3)  { animation-delay: 70ms; }
      .trakt-animate .mc:nth-child(4)  { animation-delay: 105ms; }
      .trakt-animate .mc:nth-child(5)  { animation-delay: 140ms; }
      .trakt-animate .mc:nth-child(6)  { animation-delay: 175ms; }
      .trakt-animate .mc:nth-child(7)  { animation-delay: 210ms; }
      .trakt-animate .mc:nth-child(8)  { animation-delay: 245ms; }

      /* ── Čekající žádosti (admin) ── */
      .pr-badge {
        display: inline-flex; align-items: center; justify-content: center;
        min-width: 18px; height: 18px; border-radius: 9px; padding: 0 5px;
        background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.80); color: rgb(var(--_fg, 255, 255, 255));
        font-size: 10px; font-weight: 900; margin-left: 4px; flex-shrink: 0;
      }
      /* Meta řádek: typ + kdo žádal */
      .pr-meta-row {
        display: flex; align-items: center; gap: 4px; margin-bottom: 3px;
        flex-wrap: nowrap; overflow: hidden;
      }
      .pr-type-lbl {
        font-size: 9px; font-weight: 700; color: rgba(var(--_fg2, 255, 255, 255), 0.55);
        white-space: nowrap; flex-shrink: 0;
      }
      .pr-requester {
        font-size: 9px; color: rgba(var(--_fg2, 255, 255, 255), 0.50);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1;
      }
      /* Řádek tlačítek — vždy celá šířka, každé tlačítko bere 50% */
      .pr-btn-row {
        display: flex; gap: 10px; margin-top: 1px; justify-content: center;
      }
      .pr-approve, .pr-decline {
        -webkit-appearance: none; appearance: none;
        width: 28px; height: 28px; padding: 0; margin: 0;
        border-radius: 50%; cursor: pointer; color: rgb(var(--_fg, 255, 255, 255));
        display: grid; place-items: center;
        line-height: 0; box-sizing: border-box;
        backdrop-filter: blur(8px); flex-shrink: 0;
      }
      .pr-approve {
        background: rgba(var(--arr-success-rgb, 48, 209, 88), 0.28); border: 1px solid rgba(var(--arr-success-rgb, 48, 209, 88), 0.50);
      }
      .pr-approve:hover { background: rgba(var(--arr-success-rgb, 48, 209, 88), 0.50); }
      .pr-decline {
        background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.25); border: 1px solid rgba(var(--arr-error-rgb, 255, 69, 58), 0.45);
      }
      .pr-decline:hover { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.45); }
      .pr-approve:disabled, .pr-decline:disabled { opacity: 0.5; cursor: default; }
      .pr-user-tag { background: rgba(147,51,234,0.30); border: 1px solid rgba(147,51,234,0.62); }
      .pr-tags-col {
        position: absolute; top: 6px; left: 6px; z-index: 2;
        display: flex; flex-direction: column; align-items: flex-start; gap: 3px;
        pointer-events: none; max-height: calc(100% - 80px); overflow: hidden;
      }
      .pr-tags-col .pr-user-tag:nth-child(n+7) { display: none; }
      @container mc (min-width: 160px) {
        .pr-tags-col .pr-user-tag:nth-child(n+7) { display: inline-flex; }
        .pr-tags-col .pr-user-tag:nth-child(n+17) { display: none; }
      }
      .pr-approve svg, .pr-decline svg { width: 14px; height: 14px; }

      /* The overlay belongs to the poster row, not the whole section — anchor it
         to a wrapper around the grid so it never covers the section header. */
      .tv-req-anchor { position: relative; }
      .search-results-wrap .tv-req-anchor > .req-overlay {
        bottom: auto; right: auto; height: calc(50% - 5px); max-width: 100%;
      }

      /* In See More the overlay is a grid item on its card's row, so it takes
         the row's own box instead of being placed over it. */
      .mus-add-row { position: relative; z-index: 10; min-width: 0; }
      .mus-add-row > .req-overlay { position: absolute; inset: 0; }

      /* Which feed put this tile in the row. Bottom-left is the one corner the
         status badge, the rating and the add button all leave alone. */
      /* The transport under the artist line: same controls as the stream popup,
         one size down so the header keeps its proportions. */
      /* Sits in the subtitle line before the rating, so the two read as one
         strip rather than a chip parked on its own row. */
      .mus-origin-chip { align-self: center; }

      /* The track's own format, on the line the instance chip sits on rather
         than on one of its own. */
      .mus-fileinfo { margin: 4px 0 0; }
      /* The transport runs the width of the window, in the artist's detail and
         in a film's alike — a bar that stops a third of the way across reads
         as a bar that is only a third full. */
      .mus-stream-bar { margin: 6px 0 2px; }
      .mus-stream-bar.pp-stream-bar { margin: 10px 0 2px; }
      /* The transport row, wherever it is drawn (_streamCtrlRowHtml). The
         artist window shrank its own copy and nothing else knew, so a film's
         detail ended up with buttons half again as large. */
      .popup-stream-ctrls .popup-ctrl-btn { width: 32px; height: 32px; }
      .popup-stream-ctrls .popup-ctrl-btn-main { width: 38px; height: 38px; }

      .rec-src-badge {
        position: absolute; top: 6px; right: 6px; z-index: 4;
        display: flex; align-items: center; justify-content: center;
        pointer-events: none;
        /* A shadow rather than a plate: the mark stays readable on a light
           poster without adding another chip to the corner. */
        filter: drop-shadow(0 1px 2px rgba(var(--_shadow, 0, 0, 0), 0.65));
      }
      .rec-src-badge img, .rec-src-badge svg { width: 16px; height: 16px; display: block; }

      .mus-add-done {
        align-self: center; margin-right: 8px;
        font-size: 11px; font-weight: 700; color: rgb(var(--arr-success-rgb, 74, 222, 128)); white-space: nowrap;
      }
      .req-confirm.mus-add-confirm.is-done {
        background: rgba(var(--arr-success-rgb, 74, 222, 128), calc(0.22 * var(--_a-ctl, 1))); color: rgb(var(--arr-success-rgb, 74, 222, 128));
      }
      .mus-add-panel {
        display: flex; flex-direction: column; gap: 8px;
        min-height: 0; min-width: 0; overflow: hidden;
      }
      .mus-add-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
      .mus-add-field .mt-fsel { max-width: 100%; }
      .req-overlay.mus-add-overlay { overflow: hidden; }
      .mus-add-overlay .tv-req-inner {
        grid-template-columns: minmax(0, 1fr) minmax(0, 2.4fr);
        grid-template-rows: 1fr;
      }
      .mus-add-overlay .tv-req-col-poster { grid-column: 1; grid-row: 1; }
      .mus-add-overlay .tv-req-controls { grid-column: 2; grid-row: 1; min-width: 0; }
      .tv-req-overlay { align-items: stretch; padding: 0; }
      .tv-req-inner {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: 1fr auto;
        gap: 6px; padding: 6px; width: 100%;
      }
      /* The overlay only owns the poster row (a single card for movies), so the
         capsule controls run a few px shorter here than in the modals. */
      .req-overlay .req-tabs { --req-tab-pad: 2px; }
      .req-overlay .req-tab { height: 22px; font-size: 10px; }
      .req-overlay .req-panel .mt-fsel { height: 26px; }
      /* Icon-only round buttons, same family as the modals' save/cancel */
      .req-overlay .req-cancel,
      .req-overlay .req-confirm {
        flex: 0 0 auto; width: 28px; height: 28px; padding: 0;
        border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
      }
      .req-actions { justify-content: flex-end; gap: 6px; }
      /* Col 1, rows 1-2: poster */
      .tv-req-col-poster {
        grid-column: 1; grid-row: 1 / 3; min-height: 0;
      }
      .tv-req-poster {
        width: 100%; height: 100%; object-fit: cover;
        border-radius: 6px; display: block; min-height: 80px;
      }
      .tv-req-poster-ph {
        width: 100%; height: 100%; min-height: 80px; border-radius: 6px;
        background: rgba(var(--_fill, 255, 255, 255), calc(0.08 * var(--_a-poster, 1))); display: flex;
        align-items: center; justify-content: center; font-size: 28px;
      }
      /* Col 2-4: tabs + dropdown + seasons stacked, buttons inside at bottom-right */
      .tv-req-controls {
        grid-column: 2 / 5; grid-row: 1 / 3;
        display: flex; flex-direction: column; gap: 4px; min-width: 0;
      }
      .tv-req-title {
        font-size: 11px; font-weight: 700; color: rgb(var(--_ptx, 255, 255, 255));
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .tv-req-seasons {
        display: flex; flex-direction: column; gap: 4px; min-width: 0;
      }
      /* Actions: inside tv-req-controls, pushed to bottom-right, width = 1 poster column */
      .tv-req-actions-col {
        margin-top: auto; align-self: flex-end;
        display: flex; flex-direction: row;
      }
      .tv-req-actions-col .req-actions {
        display: flex; flex-direction: row; gap: 6px;
      }

      /* Desktop: mob title hidden, desk title visible */
      .tv-req-mob-title  { display: none; }
      .tv-req-desk-title { display: block; }
      /* Desktop: row2 wrapper transparent — děti se účastní gridu přímo */
      .tv-req-row2 { display: contents; }

      /* Mobile: TV overlay — flex column, vše full width */
      @media (max-width: 600px) {
        .tv-req-mob-title  { display: none; }
        .tv-req-desk-title { display: block; }
        .tv-req-row2       { display: contents; }
        .tv-req-inner {
          display: flex; flex-direction: column;
          gap: 6px; padding: 8px; height: 100%;
        }
        .tv-req-col-poster  { display: none; }
        .tv-req-controls    { width: 100%; flex: 1; min-height: 0; }
        .tv-req-seasons     { width: 100%; }
        .tv-req-actions-col {
          width: 100%; margin-top: auto;
          display: flex; flex-direction: row; align-items: center;
        }
        .tv-req-actions-col .req-actions { flex: 1; }
      }

      /* Season switches nav */
      .sv-nav-wrap {
        display: flex; align-items: center; gap: 4px;
      }
      .sv-scroll {
        flex: 1; display: flex; overflow-x: auto; scroll-snap-type: x mandatory;
        scrollbar-width: none; gap: 0;
      }
      .sv-scroll::-webkit-scrollbar { display: none; }
      .sv-page {
        min-width: 100%; scroll-snap-align: start;
        display: grid; grid-template-columns: repeat(4, 1fr);
        gap: 6px; padding: 2px 0;
      }

      /* Single switch */
      .sv-wrap {
        display: flex; flex-direction: column; align-items: center;
        gap: 3px; cursor: pointer; user-select: none;
      }
      .sv-input { display: none; }
      .sv-track {
        width: 28px; height: 16px; border-radius: 8px;
        background: rgba(var(--_fill, 255, 255, 255), calc(0.18 * var(--_a-track, 1)));
        position: relative; transition: background 0.18s; flex-shrink: 0;
      }
      .sv-thumb {
        position: absolute; top: 2px; left: 2px;
        width: 12px; height: 12px; border-radius: 50%;
        background: rgb(var(--_fill, 255, 255, 255)); transition: transform 0.18s;
        box-shadow: 0 1px 3px rgba(var(--_shadow, 0, 0, 0), 0.35);
      }
      .sv-input:checked + .sv-track { background: rgba(var(--arr-accent-rgb, 0, 122, 255), calc(0.85 * var(--_a-track, 1))); }
      .sv-input:checked + .sv-track .sv-thumb { transform: translateX(12px); }
      .sv-lbl { font-size: 9px; font-weight: 700; color: rgba(var(--_fg2, 255, 255, 255), 0.65); }

      /* Chevron buttons */
      .sv-chev {
        background: rgba(var(--_fill, 255, 255, 255), 0.06); border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1)));
        border-radius: 50%; color: rgb(var(--_fg, 255, 255, 255)); cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        width: 22px; height: 22px; flex-shrink: 0; padding: 0;
      }
      .sv-chev:disabled { opacity: 0.28; cursor: default; }
      .sv-chev:not(:disabled):hover { background: rgba(var(--_fill, 255, 255, 255), 0.16); }

      /* Page dots */
      .sv-dots {
        display: flex; justify-content: center; gap: 5px; padding: 1px 0;
      }
      .sv-dot {
        width: 5px; height: 5px; border-radius: 50%;
        background: rgba(var(--_fill, 255, 255, 255), 0.25); transition: background 0.15s;
      }
      .sv-dot-active { background: rgba(var(--_fill, 255, 255, 255), 0.80); }

      /* ── Placeholder ── */
      .placeholder {
        font-size: 12px; color: rgba(var(--_fg3, 255, 255, 255), 0.28);
        padding: 8px 4px; text-align: center;
      }

      /* ── Cover gradient placeholders ── */
      .ca{background:linear-gradient(150deg,#2a1660,#6b35b8);}
      .cb{background:linear-gradient(150deg,#0d2a5e,#1a5faa);}
      .cc{background:linear-gradient(150deg,#0d3318,#1e7a38);}
      .cd{background:linear-gradient(150deg,#3a0e0e,#8a2020);}
      .ce{background:linear-gradient(150deg,#0d2e2e,#1a7a60);}
      .cf{background:linear-gradient(150deg,#2e1a06,#7a4a18);}
      .cg{background:linear-gradient(150deg,#1e0e2e,#5a1880);}
      .ch{background:linear-gradient(150deg,#0e1e1e,#0e5858);}
      .ci{background:linear-gradient(150deg,#2e0e14,#782040);}
      .cj{background:linear-gradient(150deg,#0e0e28,#201880);}
      .ck{background:linear-gradient(150deg,#1a0e28,#580868);}
      .cl{background:linear-gradient(150deg,#0e2618,#0e5a28);}
      .cm{background:linear-gradient(150deg,#221a22,#503060);}
      .cn{background:linear-gradient(150deg,#261818,#583a28);}
      .co{background:linear-gradient(150deg,#182228,#284e42);}
      .cp{background:linear-gradient(150deg,#221e0a,#584e20);}
      .cq{background:linear-gradient(150deg,#0a0c28,#181e60);}
      .cr{background:linear-gradient(150deg,#280c08,#681808);}

      /* ════════════════════════════════════
         POPUP OVERLAY
      ════════════════════════════════════ */
      .popup-overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;
        background: var(--is-overlay-bg, rgba(var(--_shade, 0, 0, 0), 0.60));
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /* ── Popup day/night CSS custom properties ── */
      .popup-overlay {
        color: var(--is-text);
        --is-blue:       rgb(var(--arr-accent-rgb, 10, 132, 255));
        --is-green:      rgb(var(--arr-success-rgb, 48, 209, 88));
        --is-red:        rgb(var(--arr-error-rgb, 255, 69, 58));
        --is-orange:     rgb(var(--arr-warning-rgb, 255, 149, 0));
        --is-purple:     #bf5af2;
        --is-overlay-bg: var(--arr-modal-overlay, var(--overlay-bg, rgba(0,0,0,0.72)));
        --is-glass-bg:   var(--arr-modal-background, var(--popup-bg, rgba(10,10,22,0.88)));
        --is-glass-bdr:  rgba(var(--arr-modal-line-rgb, 255, 255, 255), 0.25);
        --is-glass-blur: var(--arr-modal-blur, blur(35px) saturate(100%));
        --is-shine:      linear-gradient(120deg,rgba(255,255,255,0.55),rgba(255,255,255,0.15) 25%,rgba(255,255,255,0.05) 50%,transparent 70%);
        --is-shine-op:   var(--arr-modal-shine, 0.35);
        --is-text:       rgba(var(--arr-modal-text-rgb, 255, 255, 255), 1);
        --is-text-sec:   rgba(var(--arr-modal-text-secondary-rgb, var(--arr-modal-text-rgb, 255, 255, 255)), 0.64);
        --is-text-body:  rgba(var(--arr-modal-text-secondary-rgb, var(--arr-modal-text-rgb, 255, 255, 255)), 0.78);
        --is-text-muted: rgba(var(--arr-modal-text-muted-rgb, var(--arr-modal-text-secondary-rgb, var(--arr-modal-text-rgb, 255, 255, 255))), 0.46);
        --is-text-label: rgba(var(--arr-modal-text-muted-rgb, var(--arr-modal-text-secondary-rgb, var(--arr-modal-text-rgb, 255, 255, 255))), 0.42);
        --is-divider:    rgba(var(--arr-modal-line-rgb, 255, 255, 255), 0.10);
        --is-row-hover:  rgba(var(--arr-modal-fill-rgb, 255, 255, 255), 0.04);
        --is-hdr-bg:     var(--arr-modal-header, rgba(10,12,22,0.80));
        --is-menu-bg:    var(--arr-modal-menu, #18182a);
        --is-hdr-blur:   blur(20px);
        --is-btn-bg:     var(--arr-modal-button, rgba(var(--arr-modal-fill-rgb, 255, 255, 255), 0.08));
        --is-btn-bdr:    var(--arr-modal-button-border, rgba(var(--arr-modal-line-rgb, 255, 255, 255), 0.18));
        --is-btn-clr:    var(--arr-modal-button-text, rgba(var(--arr-modal-text-rgb, 255, 255, 255), 0.70));
        --is-btn-hbg:    var(--arr-modal-button-hover, rgba(var(--arr-modal-fill-rgb, 255, 255, 255), 0.15));
        --is-btn-hclr:   var(--arr-modal-button-text, rgb(var(--arr-modal-text-rgb, 255, 255, 255)));
        --is-btn-abg:    var(--arr-modal-button-active, rgba(var(--arr-accent-rgb, 10, 132, 255), 0.18));
        --is-btn-abdr:   var(--arr-modal-button-active-border, var(--arr-modal-button-active, rgba(var(--arr-accent-rgb, 10, 132, 255), 0.40)));
        --is-btn-aclr:   var(--arr-modal-button-active-text, rgba(100,180,255,0.95));
        --is-fade-btm:   var(--arr-modal-background, rgba(10,10,18,0.94));
        --is-close-bg:   rgba(0,0,0,0.50);
        --is-backdrop-f: brightness(0.55);
        --is-rej-clr:    rgba(var(--arr-modal-rejected-rgb, var(--arr-warning-rgb, 255, 149, 0)), 0.80);
        --is-peers-s:    rgba(var(--arr-modal-seeds-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.90);
        --is-peers-l:    rgba(var(--arr-modal-leechers-rgb, var(--arr-error-rgb, 255, 69, 58)), 0.80);
        --is-score-pos:  rgba(var(--arr-modal-score-positive-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.95);
        --is-score-neg:  rgba(var(--arr-modal-score-negative-rgb, var(--arr-error-rgb, 255, 69, 58)), 0.90);
        --is-score-zer:  rgba(var(--arr-modal-text-muted-rgb, var(--arr-modal-text-secondary-rgb, var(--arr-modal-text-rgb, 255, 255, 255))), 0.28);
        --is-src-tor-bg: rgba(var(--arr-modal-torrent-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.18);  --is-src-tor-bdr: rgba(var(--arr-modal-torrent-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.40);  --is-src-tor-clr: rgba(var(--arr-modal-torrent-rgb, 100,230,140), 0.95);
        --is-src-nzb-bg: rgba(var(--arr-modal-usenet-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.18); --is-src-nzb-bdr: rgba(var(--arr-modal-usenet-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.40); --is-src-nzb-clr: rgba(var(--arr-modal-usenet-rgb, 80,160,255), 0.95);
        --is-q4k-bg:     rgba(var(--arr-modal-quality-4k-rgb, 191,90,242), 0.22); --is-q4k-bdr: rgba(var(--arr-modal-quality-4k-rgb, 191,90,242), 0.55); --is-q4k-clr: rgba(var(--arr-modal-quality-4k-rgb, 210,140,255), 0.95);
        --is-q1080-bg:   rgba(var(--arr-modal-quality-1080-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.22); --is-q1080-bdr: rgba(var(--arr-modal-quality-1080-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.55); --is-q1080-clr: rgba(var(--arr-modal-quality-1080-rgb, 90,170,255), 0.95);
        --is-q720-bg:    rgba(var(--arr-modal-quality-720-rgb, var(--arr-info-rgb, 90, 200, 250)), 0.20); --is-q720-bdr: rgba(var(--arr-modal-quality-720-rgb, var(--arr-info-rgb, 90, 200, 250)), 0.50); --is-q720-clr: rgba(var(--arr-modal-quality-720-rgb, 120,210,255), 0.90);
        --is-lang-bg:    rgba(var(--arr-modal-fill-rgb, 255, 255, 255), 0.13); --is-lang-bdr: rgba(var(--arr-modal-line-rgb, 255, 255, 255), 0.24); --is-lang-clr: rgba(var(--arr-modal-text-rgb, 255, 255, 255), 0.82);
        --is-grab-bg:    rgba(var(--arr-modal-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.12); --is-grab-bdr: rgba(var(--arr-modal-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.32); --is-grab-clr: rgba(var(--arr-modal-grab-rgb, 80,160,255), 0.9);
        --is-grab-hbg:   rgba(var(--arr-modal-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.28); --is-grab-hbdr: rgba(var(--arr-modal-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.55); --is-grab-hclr: #fff;
        --is-grab-f-bg:  rgba(var(--arr-modal-grab-failed-rgb, var(--arr-warning-rgb, 255, 149, 0)), 0.10);  --is-grab-f-bdr: rgba(var(--arr-modal-grab-failed-rgb, var(--arr-warning-rgb, 255, 149, 0)), 0.32); --is-grab-f-clr: rgba(var(--arr-modal-grab-failed-rgb, var(--arr-warning-rgb, 255, 149, 0)), 0.80);
        --is-grab-done-bg:  rgba(var(--arr-modal-grab-done-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.18); --is-grab-done-bdr: rgba(var(--arr-modal-grab-done-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.40); --is-grab-done-clr: rgba(var(--arr-modal-grab-done-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.9);
        --is-confirm-yes-bg:  rgba(var(--arr-accent-rgb, 10, 132, 255), 0.18); --is-confirm-yes-clr: rgba(100,180,255,0.95);
        --is-confirm-no-bg:   rgba(var(--arr-error-rgb, 255, 69, 58), 0.12);  --is-confirm-no-clr:  rgba(255,100,90,0.90);
      }

      /* Denní režim (sun.sun = above_horizon) */
      .popup-overlay.popup-day {
        --is-overlay-bg: var(--arr-modal-day-overlay, rgba(255,255,255,0.65));
        --is-glass-bg:   var(--arr-modal-day-background, rgba(235,238,245,0.55));
        --is-glass-bdr:  rgba(var(--arr-modal-day-line-rgb, 255, 255, 255), 0.90);
        --is-glass-blur: var(--arr-modal-day-blur, blur(40px) saturate(200%));
        --is-shine:      linear-gradient(120deg,rgba(255,255,255,0.95),rgba(255,255,255,0.50) 25%,rgba(255,255,255,0.15) 50%,transparent 70%);
        --is-shine-op:   var(--arr-modal-day-shine, 0.65);
        --is-text:       rgba(var(--arr-modal-day-text-rgb, 0, 0, 0), 0.88);
        --is-text-sec:   rgba(var(--arr-modal-day-text-secondary-rgb, var(--arr-modal-day-text-rgb, 0, 0, 0)), 0.58);
        --is-text-body:  rgba(var(--arr-modal-day-text-secondary-rgb, var(--arr-modal-day-text-rgb, 0, 0, 0)), 0.70);
        --is-text-muted: rgba(var(--arr-modal-day-text-muted-rgb, var(--arr-modal-day-text-secondary-rgb, var(--arr-modal-day-text-rgb, 0, 0, 0))), 0.50);
        --is-text-label: rgba(var(--arr-modal-day-text-muted-rgb, var(--arr-modal-day-text-secondary-rgb, var(--arr-modal-day-text-rgb, 0, 0, 0))), 0.46);
        --is-divider:    rgba(var(--arr-modal-day-line-rgb, 0, 0, 0), 0.08);
        --is-row-hover:  rgba(var(--arr-modal-day-fill-rgb, 0, 0, 0), 0.03);
        --is-hdr-bg:     var(--arr-modal-day-header, rgba(240,242,255,0.82));
        --is-menu-bg:    var(--arr-modal-day-menu, rgba(245,246,255,0.99));
        --is-hdr-blur:   blur(20px);
        --is-btn-bg:     var(--arr-modal-day-button, rgba(var(--arr-modal-day-fill-rgb, 0, 0, 0), 0.05));
        --is-btn-bdr:    var(--arr-modal-day-button-border, rgba(var(--arr-modal-day-line-rgb, 0, 0, 0), 0.12));
        --is-btn-clr:    var(--arr-modal-day-button-text, rgba(var(--arr-modal-day-text-rgb, 0, 0, 0), 0.55));
        --is-btn-hbg:    var(--arr-modal-day-button-hover, rgba(var(--arr-modal-day-fill-rgb, 0, 0, 0), 0.09));
        --is-btn-hclr:   var(--arr-modal-day-button-text, rgba(var(--arr-modal-day-text-rgb, 0, 0, 0), 0.88));
        --is-btn-abg:    var(--arr-modal-day-button-active, rgba(var(--arr-accent-rgb, 10, 132, 255), 0.12));
        --is-btn-abdr:   var(--arr-modal-day-button-active-border, var(--arr-modal-day-button-active, rgba(var(--arr-accent-rgb, 10, 132, 255), 0.35)));
        --is-btn-aclr:   var(--arr-modal-day-button-active-text, rgba(0,100,220,0.90));
        --is-fade-btm:   var(--arr-modal-day-background, rgba(255,255,255,0.68));
        --is-close-bg:   rgba(0,0,0,0.12);
        --is-backdrop-f: brightness(0.72) saturate(0.85);
        --is-rej-clr:    rgba(var(--arr-modal-day-rejected-rgb, 180,90,0), 0.85);
        --is-peers-s:    rgba(var(--arr-modal-day-seeds-rgb, 0,160,60), 0.85);
        --is-peers-l:    rgba(var(--arr-modal-day-leechers-rgb, 200,40,30), 0.80);
        --is-score-pos:  rgba(var(--arr-modal-day-score-positive-rgb, 0,160,60), 0.90);
        --is-score-neg:  rgba(var(--arr-modal-day-score-negative-rgb, 200,40,30), 0.90);
        --is-score-zer:  rgba(var(--arr-modal-day-text-muted-rgb, var(--arr-modal-day-text-secondary-rgb, var(--arr-modal-day-text-rgb, 0, 0, 0))), 0.28);
        --is-src-tor-bg: rgba(var(--arr-modal-day-torrent-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.14);  --is-src-tor-bdr: rgba(var(--arr-modal-day-torrent-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.45);  --is-src-tor-clr: rgba(var(--arr-modal-day-torrent-rgb, 0,130,50), 0.90);
        --is-src-nzb-bg: rgba(var(--arr-modal-day-usenet-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.12); --is-src-nzb-bdr: rgba(var(--arr-modal-day-usenet-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.45); --is-src-nzb-clr: rgba(var(--arr-modal-day-usenet-rgb, 0,80,200), 0.90);
        --is-q4k-bg:     rgba(var(--arr-modal-day-quality-4k-rgb, 191,90,242), 0.13); --is-q4k-bdr: rgba(var(--arr-modal-day-quality-4k-rgb, 191,90,242), 0.50); --is-q4k-clr: rgba(var(--arr-modal-day-quality-4k-rgb, 110,10,190), 0.90);
        --is-q1080-bg:   rgba(var(--arr-modal-day-quality-1080-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.12); --is-q1080-bdr: rgba(var(--arr-modal-day-quality-1080-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.50); --is-q1080-clr: rgba(var(--arr-modal-day-quality-1080-rgb, 0,80,200), 0.90);
        --is-q720-bg:    rgba(var(--arr-modal-day-quality-720-rgb, var(--arr-info-rgb, 90, 200, 250)), 0.14); --is-q720-bdr: rgba(var(--arr-modal-day-quality-720-rgb, var(--arr-info-rgb, 90, 200, 250)), 0.50); --is-q720-clr: rgba(var(--arr-modal-day-quality-720-rgb, 0,100,170), 0.85);
        --is-lang-bg:    rgba(var(--arr-modal-day-fill-rgb, 0, 0, 0), 0.09);      --is-lang-bdr: rgba(var(--arr-modal-day-line-rgb, 0, 0, 0), 0.2);      --is-lang-clr: rgba(var(--arr-modal-day-text-rgb, 0, 0, 0), 0.76);
        --is-grab-bg:    rgba(var(--arr-modal-day-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.10); --is-grab-bdr: rgba(var(--arr-modal-day-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.35); --is-grab-clr: rgba(var(--arr-modal-day-grab-rgb, 0,80,200), 0.90);
        --is-grab-hbg:   rgba(var(--arr-modal-day-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.22); --is-grab-hbdr: rgba(var(--arr-modal-day-grab-rgb, var(--arr-accent-rgb, 10, 132, 255)), 0.60); --is-grab-hclr: #fff;
        --is-grab-f-bg:  rgba(var(--arr-modal-day-grab-failed-rgb, var(--arr-warning-rgb, 255, 149, 0)), 0.10);  --is-grab-f-bdr: rgba(var(--arr-modal-day-grab-failed-rgb, var(--arr-warning-rgb, 255, 149, 0)), 0.40); --is-grab-f-clr: rgba(var(--arr-modal-day-grab-failed-rgb, 160,80,0), 0.90);
        --is-grab-done-bg:  rgba(var(--arr-modal-day-grab-done-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.14); --is-grab-done-bdr: rgba(var(--arr-modal-day-grab-done-rgb, var(--arr-success-rgb, 48, 209, 88)), 0.45); --is-grab-done-clr: rgba(var(--arr-modal-day-grab-done-rgb, 0,130,50), 0.90);
        --is-confirm-yes-bg:  rgba(var(--arr-accent-rgb, 10, 132, 255), 0.15); --is-confirm-yes-clr: rgba(0,80,200,0.90);
        --is-confirm-no-bg:   rgba(var(--arr-error-rgb, 255, 69, 58), 0.10);  --is-confirm-no-clr:  rgba(180,40,30,0.90);
      }

      .popup-glass {
        position: relative;
        width: min(800px, 90vw);
        max-height: 85vh;
        border-radius: var(--arr-modal-radius, 28px);
        background: var(--is-glass-bg);
        backdrop-filter: var(--is-glass-blur);
        -webkit-backdrop-filter: var(--is-glass-blur);
        border: 1px solid var(--is-glass-bdr);
        box-shadow: 0 15px 40px rgba(var(--_shadow, 0, 0, 0), 0.20), inset 0 2px 3px rgba(var(--_shadow, 0, 0, 0), 0.04);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: width 0.3s cubic-bezier(.25,.46,.45,.94);
      }
      /* Gradient shine — přesně jako .col::before */
      .popup-glass::before {
        content: ""; position: absolute; inset: 0; border-radius: 28px;
        background: var(--is-shine); opacity: var(--is-shine-op);
        pointer-events: none; z-index: 0;
      }
      .popup-glass > * { position: relative; z-index: 1; }
      /* Wider modal při IS výsledcích */
      .popup-glass.is-wide { width: min(900px, 94vw); }
      /* Extra-wide modal pro Tautulli statistics — pevná výška eliminuje skok při přepínání tabů */
      .popup-glass.tl-wide { width: min(1100px, 96vw); height: 88vh; }
      /* Phones and tablets: a fixed height, so opening a sources panel cannot
         resize the sheet under your finger. The trailer then takes whatever the
         content leaves over — otherwise a grey strip shows under it. */
      @media (max-width: 1400px) {
        .popup-glass { height: 85vh; }
      }
      /* Above that the modal sizes to its content, which is right until a sheet
         opens: the sources panel is positioned absolutely and so contributes no
         height, leaving the whole modal collapsed to a strip. With one open it
         gets the same fixed height the narrower screens use. */
      @media (min-width: 1401px) {
        .popup-glass:has(.popup-body--search),
        .popup-glass:has(.popup-body--sn-is),
        .popup-glass:has(.popup-body--panel) { height: 85vh; }
      }
      /* Tablet: the sheet is a fixed height, so its three bands — backdrop,
         details, trailer — split it evenly instead of the trailer soaking up
         whatever the other two leave behind. */
      @media (min-width: 601px) and (max-width: 1400px) {
        .popup-glass > .popup-backdrop { flex: 0 0 30%; height: 30%; }
        /* The details band grows; the trailer keeps a fixed slice at the very
           bottom, so no grey gap can open up under it. */
        /* !important because the global rule pins this to flex: 0 0 auto for the
           phone's absolutely-positioned sources sheet — here it has to grow, or
           the trailer stops short of the bottom edge. */
        .popup-body > .popup-content {
          flex: 1 1 auto !important; min-height: 0; overflow-y: auto;
        }
        .popup-body > .popup-yt-thumb {
          flex: 0 0 30vh; height: 30vh; min-height: 0; margin-top: auto;
        }
      }
      /* Calendar week modal */
      .cal-modal-glass {
        width: min(1200px, 98vw);
        max-width: 98vw;
        height: 88vh;
        max-height: 88vh;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .cal-modal-hdr {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding: 10px 14px;
        min-height: 52px;
        flex-shrink: 0;
      }
      .cal-modal-glass .popup-close {
        position: static;
        flex-shrink: 0;
        margin-left: 4px;
        box-shadow: none;
      }
      .cal-week-label {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.03em;
        pointer-events: none;
        white-space: nowrap;
      }
      .cal-nav-btn { padding: 4px 10px; border-radius: 8px; }
      .cal-close-btn { margin-left: 4px; }
      .cal-hdr-btn { padding: 3px 7px; border-radius: 8px; display: flex; align-items: center; background: rgba(var(--_fill, 255, 255, 255), calc(0.04 * var(--_a-ctl, 1))); border: 1px solid var(--is-btn-bdr); color: var(--is-btn-clr); backdrop-filter: blur(2px); }
      .cal-hdr-btn:hover { background: rgba(var(--_fill, 255, 255, 255), calc(0.1 * var(--_a-ctl, 1))); }
      .cal-modal-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 6px;
        padding: 8px;
        flex: 1;
        overflow: hidden;
        min-height: 0;
      }
      .cal-day-col {
        display: flex;
        flex-direction: column;
        min-width: 0;
        border-radius: 10px;
        background: rgba(var(--_fill, 255, 255, 255), 0.04);
        overflow: hidden;
      }
      .cal-day-col.cal-day-today { background: rgba(var(--_fill, 255, 255, 255), 0.04); }
      /* Today uses the same strong blue as an active header tab */
      .cal-day-col.cal-day-today .cal-day-hdr {
        background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.5);
        border-bottom-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.8);
      }
      .cal-day-hdr {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 8px 4px 5px;
        flex-shrink: 0;
        /* Tinted strip so the date reads as a header, not floating text */
        background: rgba(var(--_fill, 255, 255, 255), 0.07);
        border-bottom: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.12 * var(--_a-line, 1)));
      }
      .cal-day-name {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.06em;
        opacity: 0.75;
        text-transform: uppercase;
      }
      .cal-day-num {
        font-size: 17px;
        font-weight: 700;
        line-height: 1.2;
        opacity: 0.9;
      }
      .cal-day-num-today { color: rgb(var(--_fg, 255, 255, 255)); opacity: 1; }
      .cal-day-col.cal-day-today .cal-day-name { opacity: 0.85; color: rgb(var(--_fg, 255, 255, 255)); }

      /* ── Calendar day mode overrides ── */
      .popup-day .cal-week-label { color: rgba(var(--_fg, 0, 0, 0), 0.85); }
      .popup-day .cal-day-col { background: rgba(var(--_fill, 0, 0, 0), 0.04); }
      .popup-day .cal-day-col.cal-day-today { background: rgba(var(--_fill, 0, 0, 0), 0.04); }
      .popup-day .cal-day-col.cal-day-today .cal-day-hdr { background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.5); border-bottom-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.8); }
      .popup-day .cal-day-hdr { background: rgba(var(--_fill, 0, 0, 0), 0.05); border-bottom-color: rgba(var(--_line, 0, 0, 0), 0.12); }
      .popup-day .cal-day-name { color: rgba(var(--_fg2, 0, 0, 0), 0.7); }
      .popup-day .cal-day-num { color: rgba(var(--_fg, 0, 0, 0), 0.85); }
      /* Both need the .popup-day prefix to outrank the two rules above */
      .popup-day .cal-day-num-today { color: rgb(var(--_fg, 255, 255, 255)); }
      .popup-day .cal-day-col.cal-day-today .cal-day-name { color: rgb(var(--_fg, 255, 255, 255)); }
      .cal-day-body {
        flex: 1;
        overflow-y: auto;
        padding: 5px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-height: 0;
      }
      .cal-modal-footer {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 8px 14px;
        flex-shrink: 0;
        gap: 8px;
      }

      /* ── Calendar modal — mobile row layout ── */
      @media (max-width: 700px) {
        #cal-overlay { align-items: flex-end; }
        .cal-modal-glass {
          width: 100%;
          max-width: 100%;
          height: 85vh;
          max-height: 85vh;
          border-radius: 20px 20px 0 0;
          border-bottom: none;
        }
        .cal-modal-glass::before { border-radius: 20px 20px 0 0; }
        .cal-modal-hdr { padding: 10px 12px; }
        .cal-week-label {
          position: static;
          transform: none;
          width: auto;
          text-align: left;
          margin-right: auto;
          font-size: 12px;
          /* In the flow here, so a long label would push the close button off
             the edge — it gives way instead. */
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cal-modal-grid {
          grid-template-columns: 1fr;
          overflow-y: auto;
          overflow-x: hidden;
          gap: 4px;
        }
        /* A day with nothing on it steps back, its date still readable: the
           fade on the whole row multiplied into the date's own and left it at
           a tenth of its colour */
        .cal-day-col.cal-day-empty .cal-day-hdr { opacity: 0.7; }
        .cal-day-col { flex-direction: row; }
        .cal-day-hdr {
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 38px;
          min-width: 38px;
          flex-shrink: 0;
          border-bottom: none;
          border-right: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.07 * var(--_a-line, 1)));
          padding: 8px 4px;
          gap: 4px;
        }
        .popup-day .cal-day-hdr { border-right-color: rgba(var(--_line, 0, 0, 0), 0.08); }
        .cal-day-col.cal-day-today .cal-day-hdr { border-right-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.3); }
        .cal-day-name {
          writing-mode: vertical-lr;
          text-orientation: upright;
          font-size: 8px;
          letter-spacing: 1px;
        }
        .cal-day-num { font-size: 13px; }
        .cal-day-body {
          flex-direction: row;
          overflow-x: auto;
          overflow-y: visible;
          scroll-snap-type: x mandatory;
          padding: 6px;
          gap: 6px;
        }
        .cal-day-body .mc {
          width: 80px;
          min-width: 80px;
          height: auto;
          aspect-ratio: 2/3;
          flex-shrink: 0;
          scroll-snap-align: start;
        }
        .cal-day-body .mc .media-type-tag,
        .cal-day-body .mc .badge {
          font-size: 9px;
          padding: 2px 5px;
          border-radius: 3px;
        }
      }
      .cal-nav-btn {
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 5px 12px;
        font-size: 12px;
        font-weight: 600;
        border-radius: 8px;
      }

      /* Scrollable body below the backdrop */
      .popup-body {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      /* Search active — IS panel fills remaining height */
      .popup-body--search { overflow: hidden; }
      .popup-body--search .popup-content { flex-shrink: 0; }
      .popup-body--search .is-panel { flex: 1; max-height: none; min-height: 160px; padding-bottom: 12px; overflow: hidden; }
      .popup-body--search .is-panel .is-results-wrap { overflow: hidden; }
      .popup-body--search .sn-is-panel { min-height: 160px; }
      /* Sonarr IS only — body scrolls so nested episode IS panel is reachable */
      .popup-body--sn-is { overflow-y: auto !important; }

      .popup-close {
        position: absolute;
        top: 12px;
        right: 14px;
        z-index: 10;
        background: var(--accent);
        border: none;
        color: rgb(var(--_fg, 255, 255, 255));
        width: 36px;
        height: 36px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(var(--arr-accent-rgb, 10, 132, 255), 0.45);
        transition: background 0.15s, transform 0.1s;
      }

      .popup-close:hover { background: #0071e3; transform: scale(1.08); }
      /* Stop playback stacks under Plex cast rather than joining the capsule:
         both are playback controls and belong to the same corner. */
      .popup-cast-corner {
        position: absolute; top: 12px; right: 58px; z-index: 10;
        display: flex; flex-direction: column; align-items: flex-end; gap: 8px;
      }
      /* With the capsule and the paging chevron on this edge, Plex cast drops
         below both. */
      .popup-glass:has(.popup-backdrop--cast) .popup-cast-corner,
      .popup-glass:has(.popup-backdrop--bar) .popup-cast-corner { top: 56px; right: 12px; }
      .popup-glass:has(.popup-backdrop--cast) .popup-cast-corner { top: 92px; }
      .popup-close:active { transform: scale(0.94); }

      .popup-backdrop {
        position: relative;
        width: 100%;
        height: 200px;
        background-size: cover;
        background-position: center top;
        flex-shrink: 0;
      }

      /* --sn-is turns the body into a scroller on desktop; on a phone that
         unpins the panel from the bottom, so the drag moved the wrong edge. */
      .popup-body,
      .popup-body--sn-is { overflow: hidden !important; }
      /* Manual import is a list and nothing else — no dragged sheet to pin, and
         a folder of tracks is longer than any window. It says otherwise, the
         way the artist window has to. */
      .popup-body#mi-body { overflow-y: auto !important; }
      /* The poster row stays a two-column flex; the description is its own
         full-width block below it (rendered outside .popup-meta on mobile). */
      /* The sheet is absolutely positioned now, so the content column no longer
         has to fill the body — growing it only pushed the description to the
         bottom edge. */
      .popup-body .popup-content { flex: 0 0 auto !important; min-height: 0; }
      /* The sheet floats over the content instead of sharing the column with it:
         dragging it must not shove the description and poster around. */
      .popup-body { position: relative; }
      .popup-body > .is-panel,
      .popup-body > .sn-is-panel,
      .popup-body > .sn-is-section {
        position: absolute; left: 0; right: 0; bottom: 0; z-index: 5;
        margin: 0; padding-left: 16px; padding-right: 16px;
        background: var(--is-glass-bg);
        backdrop-filter: var(--is-glass-blur);
        -webkit-backdrop-filter: var(--is-glass-blur);
        border-top: 1px solid var(--is-divider);
      }

      /* With a dragged height the panel has to clip and scroll its own rows —
         otherwise the seasons list forces the height back open and the rows
         below spill past the sheet. */
      .popup-body .is-panel,
      .popup-body .sn-is-panel,
      .popup-body .sn-is-section {
        overflow: hidden; display: flex; flex-direction: column; min-height: 0;
        /* Hard ceiling as well as the JS clamp, so a stale stored height can
           never push the pager past the sheet. */
        max-height: 100%;
      }
      .popup-body .sn-seasons-rows,
      .popup-body .sn-tile-view > .sn-episodes {
        flex: 1; min-height: 0 !important; overflow-y: auto;
        -webkit-overflow-scrolling: touch;
      }
      /* A season opened from its poster: its episodes reach the sheet's foot,
         so under a dock they run on and fade there as the seasons do */
      .popup-body .sn-tile-view > .sn-episodes { justify-content: flex-start; }
      /* Rows keep their height and scroll out of view — without this the flex
         column squeezes them instead, so dragging only made them thinner. */
      .popup-body .sn-seasons-rows > *,
      .popup-body .sn-season-row,
      .popup-body .sn-episodes > *,
      .popup-body .sn-ep-item,
      .popup-body .is-results-wrap > * { flex-shrink: 0; }
      /* A phone's sources are one list scrolled inside the sheet, not pages */
      .popup-body .is-panel .is-results-wrap.is-scroll {
        flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
      }
      /* Grabber on the sources panel — drag to trade height with the text */
      .pp-grab {
        flex-shrink: 0; height: 18px; margin: -2px 0 2px;
        display: flex; align-items: center; justify-content: center;
        cursor: grab; touch-action: none;
      }
      .pp-grab > span {
        display: block; width: 38px; height: 4px; border-radius: 2px;
        background: rgba(var(--_fill, 255, 255, 255), 0.28);
        transition: background 0.15s;
      }
      .pp-grab.is-dragging { cursor: grabbing; }
      /* Held on to: the bar takes the accent. This lived in the phone's own
         block, so on a tablet or a desktop the grabber gave no sign it had been
         picked up. */
      .pp-grab.is-dragging > span { background: rgba(var(--accent-rgb), 0.9); }
      .popup-body .is-results-wrap,
      .popup-body .sn-episodes {
        flex: 1; min-height: 0; overflow-y: auto;
        -webkit-overflow-scrolling: touch;
      }

      /* Entrance: the sheet rises from the bottom edge */
      @keyframes pp-panel-rise {
        from { transform: translateY(60px); opacity: 0; }
        to   { transform: translateY(0);    opacity: 1; }
      }
      .pp-panel-in { animation: pp-panel-rise 0.28s cubic-bezier(.25,.46,.45,.94); }

      /* Put-away animation when you tap outside the panel */
      .pp-panel-out {
        transition: transform 0.22s ease-in, opacity 0.22s ease-in;
        transform: translateY(40px); opacity: 0;
      }

      /* ── Action bar over the backdrop (phone + tablet) ── */
      .pp-hero-bar {
        /* Top of the backdrop, on the close button's line — the right offset
           clears the close button itself. */
        position: absolute; left: 12px; right: 58px; top: 12px; z-index: 6;
        display: flex; align-items: center; gap: 6px;
      }
      .pp-hero-pill {
        /* Never taller than the close button, and on its line: 36px box with a
           3px inset around the 30px buttons. */
        height: 36px; box-sizing: border-box;
        display: flex; align-items: center; gap: 6px;
        padding: 3px; border-radius: 999px;
        background: var(--_nav-bg, rgba(var(--_shade, 0, 0, 0), 0.55));
        backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        border: 1px solid var(--_nav-bdr, rgba(var(--_line, 255, 255, 255), calc(0.14 * var(--_a-line, 1))));
        min-width: 0; max-width: 100%;
      }
      .pp-hero-pill .is-btn-row,
      .pp-hero-pill .instance-status-row { margin: 0; }
      .pp-hero-pill .instance-status-row { flex-wrap: nowrap; }
      /* Inside the capsule the buttons drop their own frames and read as one
         segmented control — the same shape as the modals' nav. */
      /* Same gap collapsed and expanded, so opening a branch never nudges the
         parent button's box. */
      .pp-hero-pill .is-btn-row { gap: 6px; height: auto; }
      /* Switching branches changes both buttons' width and fill — animate it so
         the capsule reshapes rather than snapping. */
      .pp-hero-pill .is-open-btn,
      .pp-hero-pill .remove-lib-btn,
      .pp-hero-pill .is-collapse-btn {
        transition: background 0.18s ease, color 0.18s ease,
                    width 0.28s cubic-bezier(.25,.46,.45,.94),
                    min-width 0.28s cubic-bezier(.25,.46,.45,.94),
                    padding 0.28s cubic-bezier(.25,.46,.45,.94);
        /* Flex would otherwise squeeze the parent button once its sub-chips
           appear, so the label narrows the moment you open the branch. */
        flex-shrink: 0; white-space: nowrap;
        background: transparent; border-color: transparent;
        /* Tighter inner padding than the body's buttons: inside the capsule the
           glyph should sit as close to the edge as the 4px above and below. */
        height: 30px; padding: 0 10px 0 6px; border-radius: 999px; font-weight: 600;
        /* Matches .mt-nav-btn: full-strength label, 11px, 13px glyph — the muted
           grey made this menu look like a different control. */
        color: var(--_nav-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255)))); font-size: 11px; gap: 5px;
      }
      .pp-hero-pill .is-btn-row > .is-open-btn svg,
      .pp-hero-pill > .is-open-btn svg { width: 13px; height: 13px; }
      /* The label and its chevron are one unit — the literal space between them
         in the markup rendered as an uneven gap. */
      .pp-hero-pill .pp-lbl {
        display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;
      }
      .pp-hero-pill .pp-lbl svg { width: 10px; height: 10px; opacity: 0.7; }
      .pp-hero-pill .is-open-btn:hover,
      .pp-hero-pill .remove-lib-btn:hover {
        background: rgba(var(--_fill, 255, 255, 255), 0.07); border-color: transparent; color: var(--_nav-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255))));
      }
      /* Same fill as the modals' nav indicator — it was running at 0.60 alpha
         and read as a washed-out blue next to them. */
      .pp-hero-pill .is-open-btn.active {
        background: var(--_nav-on, rgba(var(--accent-rgb),0.9)); border-color: transparent; color: var(--_nav-on-fg, rgb(var(--_fg, 255, 255, 255)));
      }
      .pp-hero-pill .is-open-btn.in-lib { background: transparent; border-color: transparent; }
      .pp-hero-pill .remove-confirm-row { gap: 2px; margin: 0; }
      /* Both states of a parent button are pinned to one width, so opening its
         branch can never resize the button you just pressed. */
      /* One geometry for every top-level button in the capsule — .remove-lib-btn
         carries its own 28px height, which left the two buttons uneven. */
      .pp-hero-pill .is-btn-row > button,
      .pp-hero-pill > button {
        height: 30px; box-sizing: border-box; line-height: 1;
        border-width: 1px; border-style: solid;
      }
      /* Pinned width means the label has to be centred, or it hugs the left edge
         once the button is wider than its content. */
      /* Both parents share one width, so the pair reads as a matched set */
      .pp-hero-pill .is-search-btn,
      .pp-hero-pill .is-btn-row > .remove-lib-btn,
      .pp-hero-pill > .remove-lib-btn { min-width: 104px; justify-content: center; }
      .pp-hero-pill .mt-nav-sub-wrap .remove-lib-btn { min-width: 0; }

      /* Sub-chips are quieter than the parent, so the expanded parent still
         reads as the active item. */
      .pp-hero-pill .mt-nav-sub-wrap {
        gap: 2px; margin-left: 2px;
        transition: max-width 0.3s cubic-bezier(.25,.46,.45,.94);
      }
      .pp-hero-pill .mt-nav-sub-wrap.is-open { max-width: 640px; }
      /* Shorter than the parent buttons on purpose — they are subordinate. */
      .pp-hero-pill .mt-nav-sub-wrap .is-open-btn {
        height: 24px; padding: 0 8px 0 6px; font-size: 10px; gap: 4px;
        background: rgba(var(--_fill, 255, 255, 255), 0.08); border-color: transparent;
        color: var(--_sub-fg, var(--is-text, rgb(var(--_fg, 255, 255, 255))));
        /* Fades in behind the widening track, so the chips do not slide in
           fully drawn before there is room for them. */
        opacity: 0; transition: opacity 0.22s ease 0.1s, background 0.15s;
      }
      .pp-hero-pill .mt-nav-sub-wrap.is-open .is-open-btn { opacity: 0.85; }
      .pp-hero-pill .mt-nav-sub-wrap.is-open .is-open-btn.active { opacity: 1; }
      /* The capsule itself follows the track's width */
      .pp-hero-pill { transition: max-width 0.3s cubic-bezier(.25,.46,.45,.94); }
      .pp-hero-pill .mt-nav-sub-wrap .is-open-btn:hover { opacity: 1; background: rgba(var(--_fill, 255, 255, 255), 0.16); }
      .pp-hero-pill .mt-nav-sub-wrap .is-open-btn.active {
        opacity: 1; background: var(--_sub-on, rgba(var(--accent-rgb),0.9)); color: var(--_sub-on-fg, rgb(var(--_fg, 255, 255, 255)));
      }
      /* .is-open-btn carries its own top margin for the body layout — inside the
         capsule that pushed the standalone Remove button off the row's baseline. */
      .pp-hero-pill > *,
      .pp-hero-pill .is-open-btn,
      .pp-hero-pill .remove-lib-btn { margin-top: 0; margin-bottom: 0; }
      /* The bar sits on a photograph, so it needs a scrim of its own up top */
      .popup-backdrop--bar::before {
        content: ''; position: absolute; top: 0; left: 0; right: 0; height: 96px;
        background: linear-gradient(to bottom, rgba(0,0,0,0.45), transparent);
        pointer-events: none; z-index: 1;
      }
      /* ── Day mode ── the capsule is a light surface with dark labels; the
         active pill keeps the accent fill and its white text. */
      .popup-day .pp-hero-pill {
        /* A light surface, not a fill: the ha preset makes the modal's fill
           its text colour, which by day is dark */
        background: var(--_nav-bg, rgba(255, 255, 255, 0.78));
        border-color: var(--_nav-bdr, rgba(var(--_line, 0, 0, 0), 0.10));
      }
      .popup-day .pp-hero-pill .is-open-btn,
      .popup-day .pp-hero-pill .remove-lib-btn,
      .popup-day .pp-hero-pill .is-collapse-btn { color: var(--_nav-fg, var(--is-text)); }
      .popup-day .pp-hero-pill .is-open-btn:hover,
      .popup-day .pp-hero-pill .remove-lib-btn:hover { background: rgba(var(--_fill, 0, 0, 0), 0.07); }
      .popup-day .pp-hero-pill .is-open-btn.active { color: var(--_nav-on-fg, rgb(var(--_fg, 255, 255, 255))); }
      .popup-day .pp-hero-pill .mt-nav-sub-wrap .is-open-btn { background: rgba(var(--_fill, 0, 0, 0), 0.06); color: var(--_sub-fg, var(--is-text)); }
      .popup-day .pp-hero-pill .mt-nav-sub-wrap .is-open-btn:hover { background: rgba(var(--_fill, 0, 0, 0), 0.12); }
      .popup-day .pp-hero-pill .mt-nav-sub-wrap .is-open-btn.active { color: var(--_sub-on-fg, rgb(var(--_fg, 255, 255, 255))); }
      .popup-day .pp-hero-pill .mt-nav-sub-wrap .pp-armed-yes { color: rgba(190,30,25,0.95); }
      /* A dark scrim under a light capsule reads as dirt — invert it */
      .popup-day .popup-backdrop--bar::before {
        background: linear-gradient(to bottom, rgba(255,255,255,0.55), transparent);
      }
      .popup-day .popup-cast-arrow { color: var(--is-text); }

      /* No backdrop while a search panel is open — the glass is the anchor then,
         and the coordinates are the same, so the bar does not appear to move. */
      .popup-glass > .pp-hero-bar { z-index: 12; }
      /* No backdrop under the bar — the content clears it on its own: 12px above
         the bar, its 38px, and 12px of air below. */
      .popup-body--bar .popup-content,
      .popup-body--search .popup-content,
      .popup-body--sn-is .popup-content { padding-top: 64px; }
      /* Cast would sit exactly where the bar starts, so it moves under close */
      .popup-backdrop--bar ~ .popup-cast-corner,
      .popup-glass:has(.popup-backdrop--bar) .popup-cast-corner { top: 56px; right: 12px; }
      /* Cast keeps the bar now; its own content starts below it */
      @media (max-width: 600px) {
        /* Two pills don't fit side by side on a phone */
        .pp-hero-bar { flex-direction: column; align-items: flex-start; gap: 5px; right: 52px; }
        .pp-hero-pill { max-width: 100%; overflow-x: auto; scrollbar-width: none; }
        .pp-hero-pill::-webkit-scrollbar { display: none; }
        /* Every millimetre counts here — the third chip was landing under the
           close button's reserved strip with the desktop paddings. */
        .pp-hero-pill .is-btn-row { gap: 4px; }
        /* Collapsed, the glyph carries it — the word appears once the branch is
           open, which is also when there is room for it. */
        /* Nothing collapses any more. All three controls open a dropdown that
           hangs off the glass instead of growing inside the capsule, so there is
           no width to win back — every button keeps its icon and its label. */
        /* Fixed, not minimum: "Remove ›" is wider than "Search", so a floor alone
           still left the pair uneven. */
        /* border-box and a flex basis, or the 13px of padding lands outside the
           84px and Search ends up wider than Remove. */
        .pp-hero-pill .is-search-btn,
        .pp-hero-pill .is-btn-row > .remove-lib-btn,
        .pp-hero-pill > .remove-lib-btn {
          box-sizing: border-box !important;
          flex: 0 0 84px !important;
          width: 84px !important; min-width: 84px !important; max-width: 84px !important;
        }
        /* Instance chips only carry two letters — no reason for them to eat the
           room the Remove glyph needs. */
        /* One width for every sub-chip, whichever branch it belongs to — the
           remove chips carry their own classes and were slipping past this. */
        /* !important because several older per-class rules (.remove-lib-btn,
           .is-open-btn) still set width, padding and height further down. */
        .pp-hero-pill .mt-nav-sub-wrap > button {
          padding: 0 6px !important; gap: 0 !important; justify-content: center !important;
          width: 82px !important; min-width: 82px !important; max-width: 82px !important;
          box-sizing: border-box !important;
          font-size: 9px !important; height: 22px !important;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        /* The parent's glyph already says which branch this is — the sub-chips
           can drop theirs and give the room back to the label. */
        .pp-hero-pill .mt-nav-sub-wrap .is-open-btn svg { display: none; }
        /* Except the delete confirmation, which is a tick and a cross with no
           wording at all — the glyphs are the message there. */
        .pp-hero-pill .mt-nav-sub-wrap [data-action^="remove-armed"] { font-size: 0; }
        .pp-hero-pill .mt-nav-sub-wrap [data-action^="remove-armed"] svg {
          display: block; width: 13px; height: 13px;
        }
        .pp-hero-pill .mt-nav-sub-wrap { gap: 3px; }
        .pp-hero-pill .is-open-btn { padding: 0 8px 0 5px; }

        .popup-body .popup-desc {
          /* Gives way to the sources sheet rather than pushing it off screen */
          flex: 0 1 auto; min-height: 0; overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          padding: 0 16px 8px;
        }
        .popup-body .popup-desc .popup-overview { margin: 0; }
        /* Ratings run on from the subtitle instead of starting their own row;
           the instance chips keep the line below to themselves. */
        .popup-body .popup-subrow { gap: 6px 10px; margin-bottom: 6px; }
        .popup-body .popup-subrow .popup-sub { display: inline; }
        .popup-body .popup-ratings { gap: 10px; }
        .popup-body .instance-status-row { margin-top: 2px; }
        .pp-grab.is-dragging > span { background: rgba(var(--accent-rgb),0.9); }
        .popup-day .pp-grab > span { background: rgba(var(--_fill, 0, 0, 0), 0.22); }


      }

      .popup-backdrop-fade {
        position: absolute;
        bottom: 0; left: 0; right: 0;
        height: 60px;
        background: linear-gradient(to bottom, transparent, var(--is-fade-btm));
        pointer-events: none;
      }

      .popup-content {
        display: flex;
        gap: 16px;
        padding: 12px 16px 16px;
        overflow-y: auto;
      }

      .popup-poster {
        width: 90px;
        height: 135px;
        border-radius: 10px;
        object-fit: cover;
        flex-shrink: 0;
        box-shadow: 0 4px 20px rgba(var(--_shadow, 0, 0, 0), 0.6);
        margin-top: -28px; /* overlap the backdrop fade */
      }

      .popup-meta { flex: 1; min-width: 0; }
      .popup-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 4px; }
      /* Phone: a long title used to push the actions below the fold. Clamp the
         title to two lines and keep the action row pinned to the bottom of the
         scrolling body, so it is reachable whatever the title's length. */
      @media (max-width: 600px) {
        .popup-title {
          display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
          overflow: hidden; font-size: 16px;
        }
        /* Fixed height, so the sheet never grows or shrinks as its content
           changes — the middle section takes up the slack and scrolls, while
           the trailer stays parked at the bottom edge. */
        .popup-glass { height: 85vh; }
        .popup-content { flex: 1; min-height: 0; overflow: hidden; }
        /* With a panel open the middle section stops growing — what it gives up
           is the description, which rolls away rather than being cut off. */
        .popup-body--search .popup-content,
        .popup-body--sn-is .popup-content,
        .popup-body--panel .popup-content { flex: 0 1 auto; }
        /* The trailer takes the room the details leave, up to two fifths
           of the screen, instead of a strip with a gap above it */
        .popup-yt-thumb {
          margin-top: auto; flex: 1 1 auto; height: auto;
          min-height: clamp(140px, 28vh, 210px); max-height: 40vh;
        }
        /* A question before acting (added unmonitored first, run a search
           now…) stands as a card in the middle of the window, in reach of a
           thumb, not along its bottom edge by the dock */
        .popup-body > .is-panel:has(> .is-confirm-wrap > .is-confirm-msg) {
          top: 50%; bottom: auto; left: 16px; right: 16px;
          transform: translateY(-50%);
          height: auto !important; padding: 22px 16px;
          border: 1px solid var(--is-divider); border-radius: 22px;
          box-shadow: 0 12px 40px rgba(var(--_shadow, 0, 0, 0), 0.35);
        }
        /* Over the dashboard's own colour, as a category's window: the glass
           alone let the description read through the question */
        .popup-body > .is-panel:has(> .is-confirm-wrap > .is-confirm-msg)::before {
          content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
          border-radius: inherit;
          background: var(--arr-sheet-base, var(--primary-background-color, rgb(var(--_shade, 0, 0, 0))));
          opacity: .94;
        }
        /* At night, and in a title's detail by day too (.detail-day), the
           card is the night's ground: the dashboard's own background is a
           light Home Assistant's pale one under white text (Apple Home) */
        .popup-overlay:not(.popup-day) .popup-body > .is-panel:has(> .is-confirm-wrap > .is-confirm-msg)::before,
        .popup-overlay.detail-day .popup-body > .is-panel:has(> .is-confirm-wrap > .is-confirm-msg)::before {
          background: var(--arr-sheet-night, rgb(var(--arr-sheet-night-rgb, 20, 20, 26)));
        }
        /* Meta is the column: everything keeps its size, the description gives
           way, and the actions sit on the bottom edge of the middle section. */
        .popup-meta { display: flex; flex-direction: column; min-height: 0; }
        .popup-overview {
          flex: 0 1 auto; min-height: 0; overflow-y: auto;
          -webkit-overflow-scrolling: touch; margin-bottom: 8px;
        }
        .popup-actions {
          margin-top: auto; padding-top: 4px;
          /* Room for a second row, so revealing one never shifts the layout */
          min-height: 72px; align-content: flex-start;
        }
        /* Interactive/Automatic search: the middle section gives up its height
           to the sources list, and the swap is animated. */
        /* The action row keeps its reserved height in every state — IS/AS and the
           delete buttons have to stay reachable even with a panel open. */
      }
      .popup-actions .is-btn-row { margin-top: 0; }
      .popup-actions .is-open-btn { margin-top: 0; }
      .popup-actions .remove-confirm-row { margin-top: 0; }

      /* Trailer — YouTube thumbnail link */
      .popup-yt-thumb {
        display: block;
        position: relative;
        width: 100%;
        height: clamp(140px, 28vh, 210px);
        text-decoration: none;
        flex-shrink: 0;
        overflow: hidden;
      }

      /* YouTube's hqdefault is 4:3 with the 16:9 picture between black bars
         an eighth of its height each: only that picture covers the box,
         however tall the box (a phone's trailer fills the window down) */
      .popup-yt-thumb { container-type: size; }
      .popup-yt-thumb img {
        position: absolute; left: 50%; top: 50%;
        transform: translate(-50%, -50%);
        width: max(100cqw, 177.78cqh); height: auto; aspect-ratio: 4 / 3;
        max-width: none;
        display: block;
      }

      .popup-yt-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(var(--_shade, 0, 0, 0), 0.40);
        transition: background 0.15s;
      }

      .popup-yt-thumb:hover .popup-yt-overlay {
        background: rgba(var(--_shade, 0, 0, 0), 0.18);
      }

      .popup-yt-thumb::after {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 50px;
        background: linear-gradient(to bottom, var(--is-fade-btm), transparent);
        pointer-events: none;
        z-index: 1;
      }

      .popup-yt-btn {
        background: rgba(200,0,0,0.88);
        color: rgb(var(--_fg, 255, 255, 255));
        font-size: 13px;
        font-weight: 700;
        padding: 9px 22px;
        border-radius: 8px;
        letter-spacing: 0.02em;
      }
      /* The trailer on another screen (trailer: in the config): the picture is
         a link or a button of its own, the buttons stand over it in a column */
      .popup-yt-cover {
        position: absolute; inset: 0; z-index: 1; display: block;
        margin: 0; padding: 0; border: 0; background: none; cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      .popup-yt-overlay--on {
        z-index: 2; flex-direction: column; gap: 8px; pointer-events: none;
      }
      .popup-yt-overlay--on .popup-yt-btn {
        box-sizing: border-box; max-width: calc(100% - 32px);
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .popup-yt-btn--on {
        border: 0; margin: 0; font-family: inherit; line-height: inherit;
        cursor: pointer; pointer-events: auto;
      }

      /* ════════════════════════════════════
         POPUP — IS BUTTON + ADMIN BADGE
      ════════════════════════════════════ */
      .popup-title   { font-size: 18px; font-weight: 800; color: var(--is-text); margin: 0 0 5px; line-height: 1.2; display: flex; align-items: center; gap: 7px; }
      .popup-mon-btn {
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        padding: 0;
        border: none; background: transparent;
        color: var(--is-text); cursor: pointer; opacity: 0.85;
        transition: opacity 0.12s;
      }
      .popup-mon-btn:hover  { opacity: 1; }
      .popup-mon-btn.active { opacity: 1; }
      .popup-mon-row { display: flex; gap: 6px; margin: 0 0 8px; }
      .popup-subrow  { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 8px; }
      .popup-subrow .popup-sub { margin-bottom: 0; }
      .popup-ratings { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
      /* Its own line under the ratings — file facts, not title facts. The
         bottom margin is what keeps the instance chips, and the overview under
         them, clear of this row. */
      .popup-fileinfo { display: flex; gap: 5px; align-items: center; flex-wrap: wrap; margin: 7px 0 9px; }
      /* Same shape as .inst-chip directly below it: two rows of capsules that
         differ in size would read as two unrelated things. */
      .pp-fi-chip {
        display: inline-flex; align-items: center; gap: 4px;
        height: 18px; padding: 0 7px; border-radius: 10px;
        font-size: 10px; font-weight: 700; letter-spacing: 0.3px;
        color: rgba(var(--_fg2, 255, 255, 255), 0.72);
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.15 * var(--_a-line, 1)));
        background: rgba(var(--_fill, 255, 255, 255), 0.05);
      }
      .popup-day .pp-fi-chip { color: rgba(var(--_fg2, 0, 0, 0), 0.65); border-color: rgba(var(--_line, 0, 0, 0), 0.14); background: rgba(var(--_fill, 0, 0, 0), 0.04); }
      .pp-fi-chip ha-icon { opacity: 0.75; flex-shrink: 0; }
      /* A stream's facts among the chips (_streamInfoHtml): who, on what, how */
      .pp-stream-info .pp-fi-txt { white-space: nowrap; }
      .pp-st-ava { width: 12px; height: 12px; border-radius: 50%; object-fit: cover; flex-shrink: 0; margin-left: -3px; }
      .pp-st-tech.stream-tech-direct    .stream-tech-m { color: rgb(var(--arr-success-rgb, 48, 209, 88)); }
      .pp-st-tech.stream-tech-stream    .stream-tech-m { color: rgb(var(--arr-info-rgb, 90, 200, 250)); }
      .pp-st-tech.stream-tech-transcode .stream-tech-m { color: rgb(var(--arr-warning-rgb, 255, 159, 10)); }
      /* A mark sitting among the file chips keeps their height and outline,
         and only Dolby Vision brings its own colour. */
      /* Among the file chips the mark keeps their height, so it is centred in
         an 18px capsule rather than sitting on their text baseline. */
      .pp-fi-chip.hdr-logo { padding: 0 8px; color: rgba(var(--_fg, 255, 255, 255), 0.88); }
      .popup-day .pp-fi-chip.hdr-logo { color: rgba(var(--_fg2, 0, 0, 0), 0.78); }
      /* A mark is the same mark wherever it is shown, so Dolby Vision keeps
         its gold among the file chips as well; only the capsule around it
         belongs to whichever row it sits in. */
      .pp-fi-chip.hdr-logo.hdr-dv, .popup-day .pp-fi-chip.hdr-logo.hdr-dv { color: #e8c469; }
      .popup-day .pp-fi-chip.hdr-logo.hdr-dv { border-color: rgba(var(--_line, 0, 0, 0), 0.14); background: rgba(var(--_fill, 0, 0, 0), 0.04); }
      .pp-fi-chip.hdr-hlg { color: rgba(var(--_fg2, 255, 255, 255), 0.6); }
      .pp-fi-txt { text-transform: uppercase; line-height: 1; }
      .pp-fi-flags { display: inline-flex; align-items: center; gap: 3px; }
      /* Side by side rather than overlapped: the poster strip tucks flags to
         save width, but here there is room and legibility wins. */
      .pp-fi-flag { display: inline-flex; width: 14px; height: 10px; border-radius: 2px; overflow: hidden; }
      .pp-fi-flag svg, .pp-fi-flag img { width: 100%; height: 100%; display: block; }
      .pp-fi-more { opacity: 0.55; font-size: 9px; }
      .popup-fileinfo .badge { position: static; }

      .popup-backdrop--cast {
        display: flex; align-items: center; justify-content: center;
        background: rgba(var(--_btn-fg, 255, 255, 255), 0.04);
      }
      .popup-cast-fab-anchor {
        position: absolute;
        bottom: 0;
        left: 16px;
        width: 90px;
        z-index: 6;
      }
      .popup-cast-fab {
        display: flex; align-items: center; justify-content: center; gap: 5px;
        width: 100%; box-sizing: border-box;
        padding: 5px 0; border-radius: 10px 10px 0 0;
        border: none;
        background: rgba(var(--_shade, 0, 0, 0), 0.45);
        /* Light text on its dark glass, by day too (the window's text is dark then) */
        color: rgb(var(--_ptx, 255, 255, 255)); font-size: 11px; font-weight: 700; cursor: pointer;
        backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        transition: background 0.12s;
      }
      .popup-cast-fab:hover  { background: rgba(var(--_shade, 0, 0, 0), 0.65); }
      .popup-cast-fab.active { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.55); }
      .popup-cast-panel {
        position: relative;
        display: flex; flex-direction: column; gap: 2px;
        width: 100%; height: 100%;
        /* Sits right under the capsule rather than hugging the bottom edge */
        justify-content: flex-start;
        /* Top padding clears the action capsule; the sides clear the chevrons */
        padding: 58px 34px 6px;
        box-sizing: border-box;
      }
      @media (max-width: 600px) {
        .popup-cast-panel { justify-content: flex-start; padding: 56px 30px 18px; }
      }
      .popup-cast-grid {
        display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px;
      }
      @media (max-width: 600px) {
        .popup-cast-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .popup-cast-item { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px; min-width: 0; }
      .popup-cast-item img, .popup-cast-ph {
        width: 78px; height: 78px;
        border-radius: 50%; object-fit: cover;
        border: 1px solid rgba(var(--_btn-fg, 255, 255, 255), 0.18);
      }
      @media (max-width: 600px) {
        .popup-cast-item img, .popup-cast-ph { width: 50px; height: 50px; }
      }
      .popup-cast-ph {
        display: flex; align-items: center; justify-content: center;
        background: rgba(var(--_btn-fg, 255, 255, 255), 0.08);
        font-size: 20px; font-weight: 800; color: var(--is-text-sec);
      }
      .popup-cast-name { font-size: 11px; font-weight: 700; color: var(--is-text); line-height: 1.2; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .popup-cast-role { font-size: 10px; color: var(--is-text-muted); line-height: 1.2; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      /* Page arrows hug the panel's left and right edges */
      .popup-cast-arrow {
        position: absolute; top: 50%; transform: translateY(-50%);
        display: inline-flex; align-items: center; justify-content: center;
        width: 26px; height: 34px; padding: 0; z-index: 6;
        border: none; background: none;
        color: var(--is-text, rgb(var(--_fg, 255, 255, 255))); cursor: pointer;
        opacity: 0.75; transition: opacity 0.15s;
      }
      .popup-cast-arrow:hover:not(:disabled) { opacity: 1; }
      .popup-cast-arrow:disabled { opacity: 0.2; cursor: default; }
      .popup-cast-arrow--l { left: 2px; }
      .popup-cast-arrow--r { right: 2px; }
      .popup-cast-pg {
        position: absolute; left: 50%; bottom: 4px; transform: translateX(-50%);
        font-size: 10px; font-weight: 700; color: var(--is-text-sec); z-index: 6;
      }
      .popup-sub     { font-size: 11px; color: var(--is-text-sec); margin-bottom: 8px; }
      /* Age rating — a quiet capsule so the number reads on its own */
      .popup-cert {
        display: inline-flex; align-items: center; justify-content: center;
        min-width: 22px; padding: 1px 5px; border-radius: 5px;
        font-size: 10px; font-weight: 700; line-height: 1.5; letter-spacing: 0.2px;
        color: var(--is-text); background: rgba(var(--_fill, 255, 255, 255), 0.11);
        vertical-align: baseline;
      }
      .popup-day .popup-cert { background: rgba(var(--_fill, 0, 0, 0), 0.09); }
      .popup-overview { font-size: 11px; color: var(--is-text-body); line-height: 1.65; margin: 0 0 12px; }

      .instance-status-row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
      .inst-chip {
        display: inline-flex; align-items: center; gap: 4px;
        font-size: 10px; font-weight: 700; letter-spacing: 0.3px; text-transform: uppercase;
        padding: 0 7px 0 6px; height: 18px; border-radius: 10px; border: 1px solid;
      }
      .ic-icon { font-size: 11px; font-weight: 900; line-height: 1; display: inline-flex; align-items: center; }
      .ic--available   { color: rgb(var(--arr-success-rgb, 74, 222, 128)); border-color: rgba(var(--arr-success-rgb, 74, 222, 128), 0.35); background: rgba(var(--arr-success-rgb, 74, 222, 128), 0.08); }
      .is-grab-btn.is-grab-dl {
        background: rgba(var(--arr-info-rgb, 96, 165, 250), 0.08); border-color: rgba(var(--arr-info-rgb, 96, 165, 250), 0.35); color: rgb(var(--arr-info-rgb, 96, 165, 250));
      }
      .inst-chip .ic-bar {
        display: inline-block; width: 34px; height: 4px; border-radius: 2px;
        background: rgba(var(--arr-info-rgb, 96, 165, 250), 0.25); overflow: hidden; vertical-align: middle;
      }
      .is-grab-btn .ic-bar {
        display: inline-block; height: 4px; border-radius: 2px;
        background: rgba(var(--arr-info-rgb, 96, 165, 250), 0.28); overflow: hidden;
      }
      .is-grab-btn .ic-bar > span {
        display: block; height: 100%; background: rgb(var(--arr-info-rgb, 96, 165, 250)); border-radius: 2px;
        transition: width 0.4s ease;
      }
      .inst-chip .ic-bar > span {
        display: block; height: 100%; background: rgb(var(--arr-info-rgb, 96, 165, 250)); border-radius: 2px;
        transition: width 0.4s ease;
      }
      .ic--downloading { color: rgb(var(--arr-info-rgb, 96, 165, 250)); border-color: rgba(var(--arr-info-rgb, 96, 165, 250), 0.35); background: rgba(var(--arr-info-rgb, 96, 165, 250), 0.08); }
      .ic--failed      { color: rgb(var(--arr-error-rgb, 248, 113, 113)); border-color: rgba(var(--arr-error-rgb, 248, 113, 113), 0.35); background: rgba(var(--arr-error-rgb, 248, 113, 113), 0.08); }
      .ic--missing     { color: rgb(var(--arr-error-rgb, 248, 113, 113)); border-color: rgba(var(--arr-error-rgb, 248, 113, 113), 0.35); background: rgba(var(--arr-error-rgb, 248, 113, 113), 0.08); }
      .ic--added       { color: rgba(var(--_fg2, 255, 255, 255), 0.55); border-color: rgba(var(--_line, 255, 255, 255), calc(0.15 * var(--_a-line, 1))); background: rgba(var(--_fill, 255, 255, 255), 0.04); }
      .ic--partial     { color: rgb(var(--arr-warning-rgb, 255, 159, 10)); border-color: rgba(var(--arr-warning-rgb, 255, 159, 10), 0.35); background: rgba(var(--arr-warning-rgb, 255, 159, 10), 0.08); }
      .ic--none        { color: rgba(var(--_fg3, 255, 255, 255), 0.25); border-color: rgba(var(--_line, 255, 255, 255), calc(0.08 * var(--_a-line, 1))); background: transparent; }
      /* The music chips, reading the way Lidarr's own bars do: blue for an
         artist complete within what it monitors, red once part of it is here,
         neutral while none of it is. */
      .ic--monitored   { color: rgb(var(--arr-info-rgb, 96, 165, 250)); border-color: rgba(var(--arr-info-rgb, 96, 165, 250), 0.35); background: rgba(var(--arr-info-rgb, 96, 165, 250), 0.08); }
      .ic--behind      { color: rgb(var(--arr-error-rgb, 248, 113, 113)); border-color: rgba(var(--arr-error-rgb, 248, 113, 113), 0.35); background: rgba(var(--arr-error-rgb, 248, 113, 113), 0.08); }
      .ic--idle        { color: rgba(var(--_fg2, 255, 255, 255), 0.55); border-color: rgba(var(--_line, 255, 255, 255), calc(0.15 * var(--_a-line, 1))); background: rgba(var(--_fill, 255, 255, 255), 0.05); }

      .is-open-btn {
        position: relative;
        display: inline-flex; align-items: center; gap: 5px;
        padding: 0 12px 0 9px; height: 28px; box-sizing: border-box; border-radius: 20px;
        border: 1px solid var(--is-btn-bdr); background: var(--is-btn-bg);
        color: var(--is-btn-clr); font-size: 11px; font-weight: 600;
        cursor: pointer; backdrop-filter: blur(8px);
        transition: background 0.15s, color 0.15s, border-color 0.15s;
        margin-top: 4px;
      }
      .is-open-btn:hover  { background: var(--is-btn-hbg); color: var(--is-btn-hclr); }
      .is-open-btn.active { background: var(--is-btn-abg); border-color: var(--is-btn-abdr); color: var(--is-btn-aclr); }
      .is-open-btn.in-lib { background: rgba(var(--arr-success-rgb, 74, 222, 128), 0.10); border-color: rgba(var(--arr-success-rgb, 74, 222, 128), 0.38); color: rgb(var(--arr-success-rgb, 74, 222, 128)); }
      .is-open-btn.in-lib:hover { background: rgba(var(--arr-success-rgb, 74, 222, 128), 0.20); border-color: rgba(var(--arr-success-rgb, 74, 222, 128), 0.55); color: rgb(var(--arr-success-rgb, 74, 222, 128)); }
      .as-done-icon { color: rgb(var(--_as-ok, var(--arr-success-rgb, 74, 222, 128))); font-size:13px; font-weight:700; flex-shrink:0; display:inline-flex; align-items:center; justify-content:center; width:26px; }
      .as-btn-badge { position:absolute; top:-5px; right:-5px; width:13px; height:13px; border-radius:50%; font-size:8px; font-weight:900; display:flex; align-items:center; justify-content:center; z-index:2; line-height:1; pointer-events:none; }
      .as-btn-badge--ok  { background:rgb(var(--_as-ok, var(--arr-success-rgb, 74, 222, 128))); color:#000; }
      .as-btn-badge--err { background:rgb(var(--arr-error-rgb, 248, 113, 113)); color:rgb(var(--_fg, 255, 255, 255)); }
      .as-btn-badge--dl  { background:rgba(var(--_as-dl, 59, 130, 246), 0.9); color:rgb(var(--_fg, 255, 255, 255)); }
      /* An episode's search in the AS list: the button's place keeps its size
         (a spinner, a tick), what happened in words where the date stands */
      .as-ep-slot { width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; }
      .as-ep-ok { color: rgb(var(--arr-success-rgb, 48, 209, 88)); background: rgba(var(--arr-success-rgb, 48, 209, 88), 0.14); }
      .as-ep-status { font-size: 10px; color: var(--is-text-muted); white-space: nowrap; flex-shrink: 0; }
      .as-ep-status.as-ep-miss { color: rgba(var(--arr-warning-rgb, 255, 159, 10), 0.95); }
      .as-done-icon--dl  { color: rgba(var(--_as-dl, 59, 130, 246), 0.9); }
      .as-dl-bar { flex:1; height:3px; border-radius:2px; background:rgba(var(--_fill, 255, 255, 255), calc(0.12 * var(--_a-track, 1))); overflow:hidden; min-width:30px; max-width:60px; }
      .as-dl-bar-fill { height:100%; background:rgba(var(--_as-dl, 59, 130, 246), 0.8); border-radius:2px; transition:width 0.5s linear; }
      .popup-day .as-dl-bar { background:rgba(var(--_fill, 0, 0, 0), calc(0.10 * var(--_a-track, 1))); }
      .popup-day .as-dl-bar-fill { background:rgba(var(--_as-dl, 37, 99, 235), 0.75); }
      .is-btn-row { display: flex; flex-wrap: nowrap; align-items: center; gap: 6px; margin-top: 4px; height: 28px; overflow: visible; }
      .is-btn-row .is-open-btn { margin-top: 0; height: 28px; box-sizing: border-box; }
      .is-btn-row .is-open-btn[data-action="search-pick-as"],
      .is-btn-row .is-open-btn[data-action="search-pick-is"],
      .is-btn-row .is-open-btn[data-action="search-pick-inst"],
      .is-btn-row .is-open-btn[data-action="search-expand"] { width: 100px; justify-content: center; }
      .is-collapse-btn { padding: 0; width: 28px; height: 28px; border-radius: 50%; justify-content: center; flex-shrink: 0; }

      .is-admin-badge {
        font-size: 8px; font-weight: 800; text-transform: uppercase;
        letter-spacing: 0.05em; padding: 1px 5px; border-radius: 4px;
        background: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.20); border: 1px solid rgba(var(--arr-warning-rgb, 255, 149, 0), 0.40);
        color: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.90); margin-left: 1px;
      }
      .popup-day .is-admin-badge {
        background: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.14); border-color: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.40);
        color: rgba(160,80,0,0.90);
      }
      .popup-day .ic--none  { color: rgba(var(--_fg3, 0, 0, 0), 0.35); border-color: rgba(var(--_line, 0, 0, 0), 0.15); background: rgba(var(--_fill, 0, 0, 0), 0.04); }
      .popup-day .ic--added { color: rgba(var(--_fg2, 0, 0, 0), 0.50); border-color: rgba(var(--_line, 0, 0, 0), 0.18); background: rgba(var(--_fill, 0, 0, 0), 0.04); }
      .popup-day .ic--idle  { color: rgba(var(--_fg2, 0, 0, 0), 0.50); border-color: rgba(var(--_line, 0, 0, 0), 0.18); background: rgba(var(--_fill, 0, 0, 0), 0.05); }
      .popup-day .action-spinner { border-color: rgba(var(--_line, 0, 0, 0), 0.15); border-top-color: rgba(var(--_line, 0, 0, 0), 0.65); }
      .popup-day .popup-ctrl-btn { color: rgba(var(--_fg2, 0, 0, 0), 0.75); background: rgba(var(--_fill, 0, 0, 0), 0.07); }
      .popup-day .popup-ctrl-btn:hover { background: rgba(var(--_fill, 0, 0, 0), 0.13); }
      .popup-day .popup-ctrl-btn-main { background: rgba(229,160,13,0.25); color: rgba(var(--_fg2, 0, 0, 0), 0.80); }
      .popup-day .popup-ctrl-btn-main:hover { background: rgba(229,160,13,0.42); }
      .popup-day .stream-prog-track { background: rgba(var(--_fill, 0, 0, 0), calc(0.12 * var(--_a-track, 1))); }
      .popup-day .stream-paused-overlay { color: rgba(var(--_fg2, 0, 0, 0), 0.7); }
      .stream-popup-track { background: var(--_pg-track, rgba(var(--_fill, 255, 255, 255), 0.15)); }
      .stream-popup-fill  { background: var(--_pg-fill, rgba(var(--_fill, 255, 255, 255), 0.7)); }
      .popup-day .stream-popup-track { background: var(--_pg-track, rgba(var(--_fill, 0, 0, 0), 0.12)); }
      .popup-day .stream-popup-fill  { background: var(--_pg-fill, rgba(229,160,13,0.9)); }
      .popup-day .stream-popup-time { color: rgba(var(--_fg3, 0, 0, 0), 0.45) !important; }
      /* Filter selects in the capsule language: no native chrome, our own
         chevron, and the muted state when nothing is picked. */
      .is-f-select {
        appearance: none; -webkit-appearance: none;
        height: 28px; padding: 0 26px 0 12px; border-radius: 999px;
        font-size: 11px; font-weight: 600; cursor: pointer; outline: none;
        background-color: rgba(var(--_fill, 255, 255, 255), 0.06);
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1)));
        color: var(--is-text-sec);
        background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
        background-repeat: no-repeat; background-position: right 8px center; background-size: 12px;
      }
      .is-f-select.active {
        background-color: rgba(var(--accent-rgb),0.22);
        border-color: rgba(var(--accent-rgb),0.45);
        color: var(--is-text);
      }
      .is-f-select option { background: var(--is-menu-bg); color: var(--is-text); }

      /* ── The card's own dropdown (render/dropdown.js) ──
         Every select opens this instead of the system's list: the panel of
         the card's own pickers, the options down a list as the Library's sort
         has them, the current one in an accent capsule. */
      .arr-dd-overlay { z-index: 2100; background: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; display: block; }
      .arr-dd {
        position: fixed; box-sizing: border-box; overflow: hidden; overscroll-behavior: contain;
        display: flex; flex-direction: column; gap: 4px; padding: 4px;
        background: var(--is-menu-bg, #1c1c1e);
        border: 1px solid var(--is-divider, rgba(var(--_line, 255, 255, 255), 0.15));
        border-radius: 14px; box-shadow: 0 6px 24px rgba(var(--_shadow, 0, 0, 0), 0.4);
        animation: fade-in 0.12s ease;
      }
      .arr-dd-list { display: flex; flex-direction: column; gap: 1px; }
      .arr-dd-group {
        padding: 8px 12px 3px; font-size: 9px; font-weight: 700; text-transform: uppercase;
        letter-spacing: 0.09em; color: var(--is-text-label, var(--is-text-muted));
      }
      .arr-dd-opt {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        width: 100%; box-sizing: border-box; text-align: left; flex-shrink: 0;
        padding: 7px 12px; border-radius: 999px; border: none; background: transparent;
        font: inherit; font-size: 12px; color: var(--is-text); cursor: pointer;
      }
      .arr-dd-lbl { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .arr-dd-opt:hover:not(:disabled) { background: var(--is-row-hover, rgba(var(--_fill, 255, 255, 255), 0.06)); }
      .arr-dd-opt.is-sel,
      .arr-dd-opt.is-sel:hover {
        background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.32);
        box-shadow: inset 0 0 0 1px rgba(var(--arr-accent-rgb, 0, 122, 255), 0.65);
        color: rgb(var(--_fg, 255, 255, 255)); font-weight: 700;
      }
      .popup-day .arr-dd-opt.is-sel { color: var(--is-text); }
      .arr-dd-opt:disabled { opacity: 0.4; cursor: default; }
      .arr-dd-find {
        box-sizing: border-box; width: 100%; height: 30px; padding: 0 12px; border-radius: 999px; outline: none; flex-shrink: 0;
        border: 1px solid var(--is-divider); background: var(--is-btn-bg); color: var(--is-text); font: inherit; font-size: 12px;
      }
      /* A select the user sees (not the invisible one inside a toolbar capsule)
         gets the capsules' chevron instead of each system's own arrow. The
         !important outweighs inline background shorthands, which would reset
         the image. */
      select:not(.is-f-select) {
        appearance: none; -webkit-appearance: none;
        background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E") !important;
        background-repeat: no-repeat !important; background-position: right 8px center !important; background-size: 12px !important;
        padding-right: 26px !important;
      }

      .popup-day .is-f-select {
        background-color: rgba(var(--_fill, 0, 0, 0), 0.06);
        border-color: rgba(var(--_line, 0, 0, 0), 0.14);
        color: rgba(var(--_fg2, 0, 0, 0), 0.60);
      }
      .popup-day .is-f-select.active {
        background-color: rgba(var(--_fill, 0, 0, 0), 0.12);
        border-color: rgba(var(--_line, 0, 0, 0), 0.30);
        color: rgba(var(--_fg, 0, 0, 0), 0.85);
      }

      .remove-lib-btn  { border-color: rgba(255,120,30,0.45); color: rgba(255,150,80,0.9); height: 28px; box-sizing: border-box; }
      .remove-lib-btn:hover  { background: rgba(255,120,30,0.18); border-color: rgba(255,120,30,0.70); color: #ff9640; }
      .remove-disc-btn, .remove-excl-btn { border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.55); color: rgba(var(--arr-error-rgb, 255, 90, 80), 0.95); }
      .remove-disc-btn:hover, .remove-excl-btn:hover { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.20); border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.80); color: rgb(var(--arr-error-rgb, 255, 69, 58)); }
      .remove-confirm-row {
        display: inline-flex; align-items: center; flex-wrap: nowrap; gap: 6px; margin-top: 4px;
      }
      .remove-confirm-row .is-open-btn {
        margin-top: 0; height: 28px; box-sizing: border-box; flex-shrink: 1; min-width: 0;
      }
      @media (max-width: 480px) {
        .remove-confirm-row { flex-wrap: wrap; }
      }
      .remove-ic-btn {
        display: inline-flex; align-items: center; justify-content: center;
        width: 28px; height: 28px; box-sizing: border-box;
        border-radius: 50%; border: 1px solid currentColor;
        background: transparent; cursor: pointer; padding: 0; flex-shrink: 0;
        transition: background 0.15s;
      }
      .remove-ic-no    { color: rgba(var(--arr-error-rgb, 255, 100, 100), 0.75); }
      .remove-ic-no:hover { background: rgba(var(--arr-error-rgb, 255, 100, 100), 0.2); }
      /* Armed confirmation reads red; the cancel chip stays neutral */
      .pp-hero-pill .mt-nav-sub-wrap .pp-armed-yes {
        background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.20); color: rgba(255,140,130,0.98);
      }
      .pp-hero-pill .mt-nav-sub-wrap .pp-armed-yes:hover { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.32); }
      .remove-ic-btn svg { display: block; }

      /* IS confirm-add panel */
      .is-confirm-wrap {
        display: flex; flex-direction: column; align-items: center;
        gap: 16px; padding: 24px 20px; text-align: center;
      }
      .is-confirm-msg {
        font-size: 13px; color: var(--is-text-body); line-height: 1.55;
        max-width: 280px;
      }
      .is-confirm-actions {
        display: flex; gap: 10px;
      }
      /* Same round-button family as the modals' confirm/cancel */
      .is-confirm-btn {
        width: 36px; height: 36px; padding: 0; border-radius: 50%;
        border: 1px solid transparent; cursor: pointer; outline: none;
        display: inline-flex; align-items: center; justify-content: center;
        transition: background .15s, border-color .15s;
      }
      .is-confirm-btn svg { width: 15px; height: 15px; display: block; }
      .is-confirm-yes {
        background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.16);
        border-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.42);
        color: rgba(120,190,255,0.98);
      }
      .is-confirm-yes:hover { background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.28); border-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.6); }
      .is-confirm-no {
        background: rgba(var(--_fill, 255, 255, 255), 0.06);
        border-color: rgba(var(--_line, 255, 255, 255), calc(0.12 * var(--_a-line, 1)));
        color: var(--is-text-sec);
      }
      .is-confirm-no:hover { background: rgba(var(--_fill, 255, 255, 255), 0.12); color: var(--is-text); }
      .popup-day .is-confirm-yes { color: rgba(0,90,210,0.95); }
      .popup-day .is-confirm-no { background: rgba(var(--_fill, 0, 0, 0), 0.05); border-color: rgba(var(--_line, 0, 0, 0), 0.12); }

      /* ════════════════════════════════════
         INTERACTIVE SEARCH PANEL
      ════════════════════════════════════ */
      .is-panel {
        display: flex; flex-direction: column;
        border-top: 1px solid var(--is-divider);
        max-height: 380px; overflow: hidden;
        flex-shrink: 0;
      }
      .is-panel-hdr {
        display: flex; align-items: center; gap: 8px;
        padding: 7px 16px 6px;
        border-bottom: 1px solid var(--is-divider);
        flex-shrink: 0;
      }
      /* A window's own header stands over its contents without a line: they
         start in a panel of their own, and the full-screen windows part theirs
         by fading the list. A panel's header inside a window keeps its line. */
      .popup-glass > .is-panel-hdr { border-bottom: 0; }
      .is-panel-title {
        font-size: 10px; font-weight: 700; text-transform: uppercase;
        letter-spacing: 0.09em; color: var(--is-text-label);
      }
      .is-count { font-size: 10px; color: var(--is-text-muted); margin-right: auto; }

      /* Items differ in height (28px pills next to a 34px peanut), so centre
         them rather than letting the default stretch pin them to the top. */
      .is-filter { display: flex; gap: 4px; align-items: center; }
      .is-f-btn {
        padding: 3px 10px; border-radius: 20px;
        border: 1px solid var(--is-btn-bdr); background: transparent;
        color: var(--is-text-muted); font-size: 10px; font-weight: 600;
        cursor: pointer; backdrop-filter: blur(8px);
        transition: background 0.13s, color 0.13s; letter-spacing: 0.02em;
      }
      .is-f-btn:hover  { background: var(--is-btn-hbg); color: var(--is-btn-hclr); }
      .is-f-btn.active { background: var(--is-btn-bg); border-color: var(--is-btn-bdr); color: var(--is-text); }
      .is-tab-lg .is-f-btn {
        height: 28px !important; box-sizing: border-box !important; padding: 0 12px !important; font-size: 11px !important;
      }

      .is-loading {
        display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 10px;
        padding: 36px 20px; color: var(--is-text-muted); font-size: 11px;
      }

      /* Results scroll container */
      .is-results-wrap { overflow-y: auto; overflow-x: hidden; flex: 1; min-height: 0; }

      /* ── TABLE ── */
      .is-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
      .is-table thead th {
        padding: 5px 8px; text-align: left; font-size: 9px; font-weight: 700;
        text-transform: uppercase; letter-spacing: 0.09em; color: var(--is-text-label);
        border-bottom: 1px solid var(--is-divider); white-space: nowrap;
        position: sticky; top: 0;
        background: var(--is-hdr-bg); backdrop-filter: var(--is-hdr-blur);
        -webkit-backdrop-filter: var(--is-hdr-blur);
      }
      .is-table thead th:first-child { padding-left: 16px; }
      .is-table thead th:last-child  { padding-right: 16px; }
      .is-sort-arrow { margin-left: 3px; font-size: 9px; opacity: 1; }
      .is-sort-arrow.is-sort-inactive { opacity: 0.3; }
      .is-f-select {
        appearance: none; -webkit-appearance: none;
        background-color: rgba(var(--_hd,255,255,255),0.07);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='5' viewBox='0 0 8 5'%3E%3Cpath d='M1 1l3 3 3-3' stroke='%23888' stroke-width='1.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat: no-repeat; background-position: right 7px center;
        border: 1px solid rgba(var(--_hd,255,255,255),0.14);
        border-radius: 20px; color: rgba(var(--_fg2,180,180,180),0.70);
        font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em;
        padding: 3px 22px 3px 9px; cursor: pointer; outline: none;
        transition: background 0.15s, border-color 0.15s, color 0.15s;
      }
      .is-f-select.active {
        background-color: rgba(var(--_hd,255,255,255),0.16);
        border-color: rgba(var(--_hd,255,255,255),0.40);
        color: rgba(var(--_hd,255,255,255),1);
      }
      .is-f-select option { background: #1e1e2e; color: rgb(var(--_fg, 255, 255, 255)); }
      .is-table tbody tr { border-bottom: 1px solid var(--is-divider); transition: background 0.10s; }
      .is-table tbody tr:hover { background: var(--is-row-hover); }
      .is-table td { padding: 7px 8px; vertical-align: middle; }
      .is-table td:first-child { padding-left: 16px; }
      .is-table td:last-child  { padding-right: 16px; }

      /* ── CARDS (mobile) ── */
      .is-card {
        padding: 5px 12px 6px 14px; border-bottom: 1px solid var(--is-divider);
        display: flex; flex-direction: column; gap: 2px; transition: background 0.10s;
      }
      .is-card:hover { background: var(--is-row-hover); }
      .is-ic-r1 { display: flex; align-items: center; gap: 5px; }
      .is-ic-spacer { flex: 1; min-width: 4px; }
      .is-ic-title {
        font-size: 10px; font-weight: 500; color: var(--is-text-body);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        /* a button, so it is tappable — reset to read as text */
        display: block; width: 100%; text-align: left; padding: 0; margin: 0; line-height: 1.35;
        background: none; border: none; font-family: inherit; cursor: pointer;
      }
      .is-ic-meta {
        display: flex; align-items: center; gap: 5px; flex-wrap: nowrap; overflow: hidden;
        font-size: 9px; line-height: 1.3; color: var(--is-text-muted); white-space: nowrap;
      }
      .is-ic-idx { overflow: hidden; text-overflow: ellipsis; min-width: 0; }
      .is-rej-ico {
        background: none; border: none; padding: 0 2px; margin: 0; cursor: pointer;
        font-size: 11px; line-height: 1; color: var(--is-rej-clr); font-family: inherit;
      }
      .is-rel-age .is-rej-ico { margin-left: 4px; font-size: 10px; }
      .is-rel-title[data-is-info] { cursor: pointer; }
      .is-rel-title.is-rel-2l {
        white-space: normal; word-break: break-all; line-height: 1.3;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
      }
      .is-f-toggle { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; flex-shrink: 0; }
      .is-filter-wrap {
        flex-wrap: wrap; padding: 6px 12px; border-bottom: 1px solid var(--is-divider); flex-shrink: 0;
      }
      .is-filter-wrap .is-f-select { flex: 1 1 40%; min-width: 0; }
      /* The whole name of a release, and why it was passed over */
      .is-sheet-overlay { z-index: 1400; background: rgba(var(--_shade, 0, 0, 0), 0.35); backdrop-filter: none; -webkit-backdrop-filter: none; padding: 16px; }
      .is-sheet {
        width: min(520px, 100%); max-height: 70vh; overflow: auto; box-sizing: border-box;
        background: var(--is-glass-bg); border: 1px solid var(--is-glass-bdr); border-radius: 16px;
        padding: 14px 14px 12px 16px; box-shadow: 0 10px 40px rgba(var(--_shadow, 0, 0, 0), 0.5);
        backdrop-filter: var(--is-glass-blur); -webkit-backdrop-filter: var(--is-glass-blur);
      }
      .is-sheet-hdr { display: flex; align-items: flex-start; gap: 10px; }
      .is-sheet-title {
        flex: 1; min-width: 0; font-size: 13px; font-weight: 600; line-height: 1.45;
        color: var(--is-text); word-break: break-all; user-select: text; -webkit-user-select: text;
      }
      .is-sheet-lbl {
        margin-top: 12px; font-size: 9px; font-weight: 700; text-transform: uppercase;
        letter-spacing: 0.09em; color: var(--is-text-label);
      }
      .is-sheet-rej { margin: 6px 0 0; padding-left: 16px; font-size: 11px; line-height: 1.5; color: var(--is-rej-clr); }
      .is-ic-meta .sep { opacity: 0.5; }
      .is-ic-rej { font-size: 9px; color: var(--is-rej-clr); }

      /* ── Shared atoms ── */
      .is-src-pill {
        display: inline-flex; align-items: center; justify-content: center;
        font-size: 8px; font-weight: 800; padding: 2px 5px; border-radius: 5px;
        letter-spacing: 0.04em; white-space: nowrap; border: 1px solid transparent;
      }
      .is-src-tor { background: var(--is-src-tor-bg); border-color: var(--is-src-tor-bdr); color: var(--is-src-tor-clr); }
      .is-src-nzb { background: var(--is-src-nzb-bg); border-color: var(--is-src-nzb-bdr); color: var(--is-src-nzb-clr); }

      .is-q-pill {
        display: inline-flex; align-items: center; border-radius: 999px;
        border: 1px solid transparent; font-weight: 700; font-size: 9px;
        white-space: nowrap; padding: 2px 7px; letter-spacing: 0.03em;
      }
      .is-q-4k   { background: var(--is-q4k-bg);   border-color: var(--is-q4k-bdr);   color: var(--is-q4k-clr);   }
      .is-q-1080 { background: var(--is-q1080-bg); border-color: var(--is-q1080-bdr); color: var(--is-q1080-clr); }
      .is-q-720  { background: var(--is-q720-bg);  border-color: var(--is-q720-bdr);  color: var(--is-q720-clr);  }
      .is-q-sd   { background: rgba(var(--_fill, 255, 255, 255), 0.07); border-color: rgba(var(--_line, 255, 255, 255), calc(0.18 * var(--_a-line, 1))); color: var(--is-text-muted); }

      .is-score { font-size: 12px; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .is-s-pos  { color: var(--is-score-pos); }
      .is-s-neg  { color: var(--is-score-neg); }
      .is-s-zero { color: var(--is-score-zer); }

      .is-rel-title {
        display: block; font-size: 11px; font-weight: 500; color: var(--is-text-body);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .is-rel-age  { font-size: 9px; color: var(--is-text-muted); margin-top: 1px; display: block; }
      .is-rej-row  { font-size: 9px; line-height: 1.4; color: var(--is-rej-clr); margin-top: 2px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: calc(9px * 1.4 * 2); }
      .is-indexer  { font-size: 10px; color: var(--is-text-sec); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 90px; display: block; }
      .is-size     { font-size: 10px; color: var(--is-text-sec); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .is-peers    { display: flex; align-items: center; gap: 2px; font-size: 10px; white-space: nowrap; }
      .is-peers .is-s { color: var(--is-peers-s); font-weight: 700; }
      .is-peers .is-l { color: var(--is-peers-l); font-weight: 700; }
      .is-peers-na { font-size: 10px; color: var(--is-text-muted); }
      .is-lang-chip {
        font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 999px;
        background: var(--is-lang-bg); border: 1px solid var(--is-lang-bdr);
        color: var(--is-lang-clr); text-transform: uppercase; letter-spacing: 0.03em;
      }

      /* Grab button */
      .is-grab-btn {
        width: 28px; height: 28px; border-radius: 50%;
        border: 1px solid var(--is-grab-bdr); background: var(--is-grab-bg);
        color: var(--is-grab-clr); display: flex; align-items: center; justify-content: center;
        cursor: pointer; transition: all 0.14s; flex-shrink: 0; margin: 0 auto;
        backdrop-filter: blur(8px);
      }
      .is-grab-btn:hover:not(:disabled) { background: var(--is-grab-hbg); border-color: var(--is-grab-hbdr); color: var(--is-grab-hclr); }
      .is-grab-btn.force { background: var(--is-grab-f-bg); border-color: var(--is-grab-f-bdr); color: var(--is-grab-f-clr); }
      .is-grab-btn.force:hover:not(:disabled) { background: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.25); color: rgb(var(--_fg, 255, 255, 255)); }
      .is-grab-btn.is-grab-done { background: var(--is-grab-done-bg); border-color: var(--is-grab-done-bdr); color: var(--is-grab-done-clr); cursor: default; }
      .is-grab-btn.is-grab-failed { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.12); border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.35); color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.90); }
      .is-grab-btn.is-grab-failed:hover { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.22); border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.55); color: rgb(var(--_fg, 255, 255, 255)); }
      .is-grab-btn:disabled { opacity: 0.6; cursor: default; }
      /* Downloading: wider than tall, a capsule; its share legible */
      .is-grab-btn.is-grab-prog {
        width: auto; min-width: 64px; padding: 0 10px; gap: 5px; border-radius: 999px; opacity: 1;
      }
      /* A download's progress (_dlProgHtml): the same bar and share in a
         detail's chip, a release's IS button, AS's rows and an album's */
      .dl-prog { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; vertical-align: middle; color: var(--_pg-fill, rgb(var(--arr-info-rgb, 96, 165, 250))); }
      .inst-chip .dl-prog { margin-left: 5px; }
      .dl-prog-bar { display: block; width: 32px; height: 4px; border-radius: 2px; overflow: hidden; background: var(--_pg-track, rgba(var(--arr-info-rgb, 96, 165, 250), 0.25)); }
      .dl-prog-bar > span { display: block; height: 100%; border-radius: 2px; background: var(--_pg-fill, rgb(var(--arr-info-rgb, 96, 165, 250))); transition: width 0.4s ease; }
      .dl-prog b { font-size: 10px; font-weight: 700; white-space: nowrap; font-variant-numeric: tabular-nums; color: inherit; }
      .dl-prog-pill {
        height: 22px; padding: 0 9px; border-radius: 999px; box-sizing: border-box;
        background: rgba(var(--arr-info-rgb, 96, 165, 250), 0.08); border: 1px solid rgba(var(--arr-info-rgb, 96, 165, 250), 0.35);
      }

      /* Confirm wrap (inline 2-button potvrzení uvnitř výsledku).
         Scoped away from .is-confirm-btn — the add-confirm panel reuses the same
         class names but is a round-button dialog, not an inline row. */
      .is-confirm-wrap:not(:has(.is-confirm-msg)) { display: flex; gap: 4px; align-items: center; justify-content: center; }
      .is-confirm-yes:not(.is-confirm-btn) {
        padding: 3px 8px; border-radius: 7px; font-size: 11px; font-weight: 700; cursor: pointer;
        background: var(--is-confirm-yes-bg); border: 1px solid var(--is-btn-abdr);
        color: var(--is-confirm-yes-clr); transition: all 0.13s;
      }
      .is-confirm-yes.force:not(.is-confirm-btn) { background: var(--is-grab-f-bg); border-color: var(--is-grab-f-bdr); color: var(--is-grab-f-clr); }
      .is-confirm-yes:not(.is-confirm-btn):hover { filter: brightness(1.2); }
      .is-confirm-no:not(.is-confirm-btn) {
        padding: 3px 7px; border-radius: 7px; font-size: 11px; font-weight: 700; cursor: pointer;
        background: var(--is-confirm-no-bg); border: 1px solid rgba(var(--arr-error-rgb, 255, 69, 58), 0.25);
        color: var(--is-confirm-no-clr); transition: all 0.13s;
      }
      .is-confirm-no:not(.is-confirm-btn):hover { filter: brightness(1.2); }

      /* ── A phone's sources as cards (_isCards) ── */
      /* Each its own card across the width: a soft surface, no lines */
      .is-card {
        margin: 0 0 8px; padding: 10px 10px 10px 12px; border: none; border-radius: 16px;
        background: rgba(var(--_fill, 255, 255, 255), 0.06); gap: 6px;
      }
      .is-card:hover { background: rgba(var(--_fill, 255, 255, 255), 0.09); }
      /* Imported: the card says so, not only its button */
      .is-card:has(.is-grab-done) { background: rgba(var(--arr-success-rgb, 48, 209, 88), 0.12); }
      .is-ic-top { display: flex; align-items: flex-start; gap: 10px; }
      .is-ic-top .is-ic-title {
        flex: 1; min-width: 0; width: auto;
        font-size: 12px; font-weight: 600; line-height: 1.35; color: var(--is-text);
        white-space: normal; overflow-wrap: anywhere;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
      }
      .is-ic-top .is-grab-btn { flex-shrink: 0; width: 34px; height: 34px; margin: 0; }
      .is-ic-top .is-grab-btn.is-grab-prog { width: auto; height: 30px; }
      .is-card .is-ic-r1 { flex-wrap: wrap; gap: 5px; }
      .is-card .is-ic-meta { font-size: 10px; }
      /* A phone: the cards take the sheet's width, a margin each side, and
         the sheet's header stands free over them, no box, no capitals */
      @media (max-width: 600px) {
        .popup-body > :is(.is-panel, .sn-is-section) { padding-left: 10px; padding-right: 10px; }
        .popup-body .sn-is-section .sn-is-panel {
          margin: 0; background: none; border: none; border-radius: 0; max-height: none;
          flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden;
        }
        .popup-body :is(.is-panel, .sn-is-panel) > .is-panel-hdr { border-bottom: 0; padding: 2px 2px 10px; }
        .popup-body :is(.is-panel, .sn-is-panel) > .is-panel-hdr .is-panel-title {
          font-size: 13px; font-weight: 600; text-transform: none; letter-spacing: 0; color: var(--is-text);
        }
        .popup-body :is(.is-panel, .sn-is-panel) > .is-panel-hdr .is-count { font-size: 12px; }
        .popup-body :is(.is-panel, .sn-is-panel) > .is-filter-wrap { border-bottom: 0; padding: 0 0 10px; }
      }
      /* The seasons and their episodes on a phone, as the sources: a season
         is a card across the width (a soft surface, 16 px, no lines), its
         episodes inside it; the label over them free of capitals. A season
         opened from its poster lists its episodes as cards of their own. */
      @media (max-width: 600px) {
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-seasons-label {
          font-size: 13px; font-weight: 600; text-transform: none; letter-spacing: 0;
          color: var(--is-text); padding: 2px 2px 6px; margin: 0;
        }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-seasons-rows { gap: 8px !important; }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-season-row {
          border-radius: 16px; background: rgba(var(--_fill, 255, 255, 255), 0.06); flex-shrink: 0;
        }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-season-header { padding: 8px 8px 8px 10px; min-height: 48px; gap: 8px; }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-season-title { font-size: 13px; }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-season-row .sn-episodes { padding: 0 6px 8px; gap: 2px; }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-ep-row { padding: 6px 4px 6px 8px; gap: 8px; border-radius: 12px; }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-ep-num { font-size: 11px; min-width: 58px; }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-ep-title { font-size: 12px; color: var(--is-text); }
        .popup-overlay[data-modal="detail"] .sn-is-section .sn-ep-date { font-size: 10px; }
        .popup-overlay[data-modal="detail"] .sn-is-section :is(.sn-season-header, .sn-ep-row) :is(.btn-person, .btn-ep-trash) {
          width: 32px; height: 32px; border-radius: 50%;
        }
        .popup-overlay[data-modal="detail"] .sn-tile-view > .sn-episodes { padding: 0; gap: 8px; }
        .popup-overlay[data-modal="detail"] .sn-tile-view > .sn-episodes .sn-ep-row {
          padding: 10px 8px 10px 12px; border-radius: 16px; background: rgba(var(--_fill, 255, 255, 255), 0.06);
        }
        .popup-overlay[data-modal="detail"] .sn-tile-view > .sn-episodes .sn-ep-item:hover .sn-ep-row { background: rgba(var(--_fill, 255, 255, 255), 0.09); }
      }

      /* ════════════════════════════════════
         RIGHT COLUMN PAGE NAV
      ════════════════════════════════════ */
      .rp-sections { flex: 1; }

      /* TMDB key deadline notice — lives inside the search bar, pushed right.
         flex-shrink:0 everywhere so it never squeezes the input below usable. */
      .tmdb-notice {
        display: flex; align-items: center; gap: 7px;
        margin-left: auto; flex-shrink: 0;
        color: rgb(var(--arr-warning-rgb, 245, 158, 11));
      }
      .tmdb-notice-ico { width: 15px; height: 15px; flex-shrink: 0; }
      .tmdb-notice-txt {
        font-size: 11px; font-weight: 700; white-space: nowrap;
      }
      .tmdb-notice-btn {
        border: none; cursor: pointer;
        background: rgba(var(--arr-warning-rgb, 245, 158, 11), calc(0.22 * var(--_a-ctl, 1)));
        color: rgb(var(--arr-warning-rgb, 245, 158, 11));
        font-size: 11px; font-weight: 700; white-space: nowrap;
        padding: 4px 11px; border-radius: 999px; flex-shrink: 0;
      }
      .tmdb-notice-btn:hover { background: rgba(var(--arr-warning-rgb, 245, 158, 11), calc(0.34 * var(--_a-ctl, 1))); }
      .tmdb-notice-x {
        background: none; border: none; cursor: pointer;
        color: rgba(var(--arr-warning-rgb, 245, 158, 11), 0.55);
        padding: 0; width: 13px; height: 13px; flex-shrink: 0;
      }
      .tmdb-notice-x svg { width: 13px; height: 13px; display: block; }
      .tmdb-notice-x:hover { color: rgb(var(--arr-warning-rgb, 245, 158, 11)); }
      /* Narrow viewports: the sentence goes, the icon carries the warning */
      @media (max-width: 900px) {
        .tmdb-notice-txt { display: none; }
      }

      /* A phone's windows take the screen's whole height, as the categories'
         full-screen windows do: at 85vh a seventh of it stood empty under
         them. dvh, so the browser's own bars are not counted in; a margin
         and the notch's inset kept clear. Over the inline heights the
         windows set for wider screens, hence !important. */
      @media (max-width: 600px) {
        /* To the screen's edges, not the frame's: in Bubble Card's pop-up
           the frame runs on under the screen (_syncFixedFrame) */
        .popup-overlay, .to-sheet {
          top: var(--arr-frame-t, 0px); bottom: var(--arr-frame-b, 0px);
        }
        /* A bar fixed along the screen's bottom (Bubble Card's buttons,
           _syncBottomBar) is kept clear: the window ends above it */
        .popup-overlay {
          --phone-win-h: calc(100vh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px) - 24px - var(--arr-bottom-bar, 0px));
          --phone-win-h: calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px) - 24px - var(--arr-bottom-bar, 0px));
          box-sizing: border-box;
          padding-bottom: var(--arr-bottom-bar, 0px);
        }
        .popup-overlay > .popup-glass:not(.info-modal) {
          height: var(--phone-win-h) !important;
          max-height: var(--phone-win-h) !important;
        }
        /* A title's detail runs on to the screen's bottom, under a dock
           there, as a category's window does: the trailer fills down to the
           edge, its play button in the part above the dock */
        .popup-overlay[data-modal="detail"] { padding-bottom: 0; align-items: flex-end; }
        .popup-overlay[data-modal="detail"] > .popup-glass:not(.info-modal) {
          height: calc(var(--phone-win-h) + 12px + env(safe-area-inset-bottom, 0px) + var(--arr-bottom-bar, 0px)) !important;
          max-height: calc(var(--phone-win-h) + 12px + env(safe-area-inset-bottom, 0px) + var(--arr-bottom-bar, 0px)) !important;
          border-bottom-left-radius: 0 !important; border-bottom-right-radius: 0 !important;
        }
        .popup-overlay[data-modal="detail"] > .popup-glass::before { border-radius: inherit; }
        /* At most the picture's own 16:9 (and the dock under it): since the
           title's picture shrank to the cast's height, a film's trailer grew
           to fill the window and its picture was blown up to a crop */
        .popup-overlay[data-modal="detail"] .popup-yt-thumb {
          min-height: calc(clamp(140px, 28vh, 210px) + var(--arr-bottom-bar, 0px));
          max-height: calc(56.25vw + var(--arr-bottom-bar, 0px));
        }
        .popup-overlay[data-modal="detail"] .popup-yt-overlay {
          box-sizing: border-box; padding-bottom: var(--arr-bottom-bar, 0px);
        }
        /* The trailer at its own 16:9, the whole picture and no more (it was
           blown up to fill the room left): as wide as the window, its height
           from that, the dock's height under it where it runs on under one */
        .popup-overlay[data-modal="detail"] .popup-body .popup-yt-thumb.popup-yt-thumb {
          container-type: inline-size; flex: 0 0 auto !important;
          height: auto !important; min-height: 0 !important; max-height: none !important;
          box-sizing: content-box; padding-bottom: var(--arr-bottom-bar, 0px);
        }
        .popup-overlay[data-modal="detail"] .popup-body:has(> :is(.sn-tiles-sheet, .is-panel, .sn-is-panel, .sn-is-section)) .popup-yt-thumb.popup-yt-thumb { padding-bottom: 0; }
        .popup-overlay[data-modal="detail"] .popup-body .popup-yt-thumb.popup-yt-thumb img {
          position: relative; left: auto; top: auto; transform: none;
          width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover;
        }
        /* Under a dock the trailer fades back, as a category's list does:
           the dock's icons stood dark on a dark picture. Not out altogether
           (the mask's alpha only): a bare white band stood under the dock */
        :host([style*="--arr-bottom-bar"]) .popup-overlay[data-modal="detail"] .popup-yt-thumb {
          -webkit-mask-image: linear-gradient(to bottom, black calc(100% - var(--arr-bottom-bar, 0px) - 34px), rgba(var(--_shade, 0, 0, 0), 0.3) calc(100% - var(--arr-bottom-bar, 0px) + 14px));
          mask-image: linear-gradient(to bottom, black calc(100% - var(--arr-bottom-bar, 0px) - 34px), rgba(var(--_shade, 0, 0, 0), 0.3) calc(100% - var(--arr-bottom-bar, 0px) + 14px));
        }
        /* A band under a dock, behind what fades out there, so the dock's
           icons stand on a colour of their own. Soft: from just above the
           dock's top, eased in over its upper part (no edge where it starts),
           a third of the colour a little down the dock and half at the
           screen's bottom, close to how the main page fades into its ground
           (styles: modal.dockBand by
           night, modalDay.dockBand by day). The windows with a picture are at
           night always, but by day their band stays light, as the day's
           windows end there: the trailer fades into it. At night, and in the
           other windows, none unless a colour is set. */
        :host([style*="--arr-bottom-bar"]) .popup-overlay { --band: var(--arr-modal-dock-band, transparent); }
        :host([style*="--arr-bottom-bar"]) .popup-overlay.popup-day { --band: var(--arr-modal-day-dock-band, transparent); }
        :host([style*="--arr-bottom-bar"]) .popup-overlay:is([data-modal="detail"], [data-modal="stream"], [data-music-modal], [data-album-modal]).detail-day {
          --band: var(--arr-modal-day-dock-band, var(--primary-background-color));
        }
        :host([style*="--arr-bottom-bar"]) .to-sheet { --band: var(--arr-modal-dock-band, transparent); }
        :host([style*="--arr-bottom-bar"]) .to-sheet.sheet-day { --band: var(--arr-modal-day-dock-band, transparent); }
        /* Dark by day (Now Playing in Apple Home): the light band, as under a title's detail */
        :host([style*="--arr-bottom-bar"]) .to-sheet.detail-day { --band: var(--arr-modal-day-dock-band, var(--primary-background-color)); }
        :host([style*="--arr-bottom-bar"]) .popup-overlay:is([data-modal="detail"], [data-modal="stream"], [data-music-modal], [data-album-modal], .hdr-full) > .popup-glass {
          background: linear-gradient(to bottom, transparent calc(100% - var(--arr-bottom-bar, 0px) - 8px), color-mix(in srgb, var(--band, transparent) 3%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 2px), color-mix(in srgb, var(--band, transparent) 8%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 10px), color-mix(in srgb, var(--band, transparent) 15%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 18px), color-mix(in srgb, var(--band, transparent) 23%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 27px), color-mix(in srgb, var(--band, transparent) 32%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 38px), color-mix(in srgb, var(--band, transparent) 50%, transparent) 100%), var(--is-glass-bg);
        }
        /* Over the sheet's own ground (::before), under its posters */
        :host([style*="--arr-bottom-bar"]) .to-sheet::after {
          content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
          background: linear-gradient(to bottom, transparent calc(100% - var(--arr-bottom-bar, 0px) - 8px), color-mix(in srgb, var(--band, transparent) 3%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 2px), color-mix(in srgb, var(--band, transparent) 8%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 10px), color-mix(in srgb, var(--band, transparent) 15%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 18px), color-mix(in srgb, var(--band, transparent) 23%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 27px), color-mix(in srgb, var(--band, transparent) 32%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 38px), color-mix(in srgb, var(--band, transparent) 50%, transparent) 100%);
        }
        /* The question stays in the middle of what shows above the dock */
        .popup-overlay[data-modal="detail"] .popup-body > .is-panel:has(> .is-confirm-wrap > .is-confirm-msg) {
          top: calc(50% - var(--arr-bottom-bar, 0px) / 2);
        }
        /* A sources sheet along the bottom keeps its last rows above the dock */
        :host([style*="--arr-bottom-bar"]) .popup-overlay[data-modal="detail"] .popup-body > :is(.is-panel, .sn-is-panel, .sn-is-section):not(:has(> .is-confirm-wrap > .is-confirm-msg)) {
          padding-bottom: var(--arr-bottom-bar, 0px);
        }
        /* …except where its list scrolls: there the rows run on under the dock
           and fade, as a category's list does, the last one coming up above
           it at the end. A season's view, its episodes, the season list. */
        :host([style*="--arr-bottom-bar"]) .popup-overlay[data-modal="detail"] .popup-body > :is(.is-panel, .sn-is-panel, .sn-is-section):has(:is(.is-results-wrap, .sn-episodes, .sn-seasons-rows)):not(:has(> .is-confirm-wrap > .is-confirm-msg)) {
          padding-bottom: 0;
          background: linear-gradient(to bottom, transparent calc(100% - var(--arr-bottom-bar, 0px) - 8px), color-mix(in srgb, var(--band, transparent) 3%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 2px), color-mix(in srgb, var(--band, transparent) 8%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 10px), color-mix(in srgb, var(--band, transparent) 15%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 18px), color-mix(in srgb, var(--band, transparent) 23%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 27px), color-mix(in srgb, var(--band, transparent) 32%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 38px), color-mix(in srgb, var(--band, transparent) 50%, transparent) 100%), var(--is-glass-bg);
        }
        :host([style*="--arr-bottom-bar"]) .popup-overlay[data-modal="detail"] .popup-body > :is(.is-panel, .sn-is-panel, .sn-is-section) :is(.is-results-wrap, .sn-episodes, .sn-seasons-rows) {
          padding-bottom: calc(12px + var(--arr-bottom-bar, 0px)) !important; box-sizing: border-box;
          --fbar: var(--arr-bottom-bar, 0px); --fe: color-mix(in srgb, black 35%, transparent);
          -webkit-mask-image: linear-gradient(to bottom, black 0, black calc(100% - 40px - var(--fbar)), var(--fe) calc(100% - var(--fbar)), var(--fe) 100%);
          mask-image: linear-gradient(to bottom, black 0, black calc(100% - 40px - var(--fbar)), var(--fe) calc(100% - var(--fbar)), var(--fe) 100%);
        }
        /* The seasons' posters the same: under the dock they fade, over a
           band of the dock's own */
        :host([style*="--arr-bottom-bar"]) .popup-overlay[data-modal="detail"] .popup-body > .sn-tiles-sheet {
          background: linear-gradient(to bottom, transparent calc(100% - var(--arr-bottom-bar, 0px) - 8px), color-mix(in srgb, var(--band, transparent) 3%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 2px), color-mix(in srgb, var(--band, transparent) 8%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 10px), color-mix(in srgb, var(--band, transparent) 15%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 18px), color-mix(in srgb, var(--band, transparent) 23%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 27px), color-mix(in srgb, var(--band, transparent) 32%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 38px), color-mix(in srgb, var(--band, transparent) 50%, transparent) 100%), var(--is-glass-bg);
        }
        /* The posters dim under the dock. A shade laid over them, not a mask
           on the list: a mask is tied to the sheet's height, and every new
           height (each frame of a drag, a snap, switching it off and on) had
           Android paint all the posters again — they blinked */
        :host([style*="--arr-bottom-bar"]) .popup-overlay[data-modal="detail"] .popup-body > .sn-tiles-sheet::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; pointer-events: none;
          height: calc(28px + var(--arr-bottom-bar, 0px));
          background: linear-gradient(to bottom, transparent, rgba(var(--_shade, 0, 0, 0), 0.6) 28px);
          transform: translateZ(0);
        }
        /* An artist's and an album's window run on under a dock too
           (hdr-full): the covers, the sources and the tracks end above it */
        :host([hdr-take][style*="--arr-bottom-bar"]) .popup-overlay.hdr-taken .popup-body > :is(.mus-albums, .mus-search) {
          padding-bottom: calc(12px + var(--arr-bottom-bar, 0px));
        }
        /* The scrolled covers run on under the dock, fading there until the
           last row has come up above it */
        :host([hdr-take][style*="--arr-bottom-bar"]) .popup-overlay.hdr-taken .popup-body > .mus-albums:has(> .mus-alb-scroll) { padding-bottom: 0; }
        :host([hdr-take][style*="--arr-bottom-bar"]) .popup-overlay.hdr-taken .mus-albums .mus-alb-wrap.mus-alb-scroll {
          margin-bottom: 0; padding-bottom: calc(12px + var(--arr-bottom-bar, 0px));
          --fbar: var(--arr-bottom-bar, 0px); --fe: color-mix(in srgb, black 35%, transparent);
          -webkit-mask-image: linear-gradient(to bottom, black 0, black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
          mask-image: linear-gradient(to bottom, black 0, black calc(100% - var(--fb, 0px) - var(--fbar)), var(--fe-b, black) calc(100% - var(--fbar)), var(--fe-b, black) 100%);
        }
        :host([hdr-take][style*="--arr-bottom-bar"]) .popup-overlay.hdr-taken .mus-alb-scroll:not(.end-b) { --fb: 40px; --fe-b: var(--fe); }
        /* The band under the dock on the sheets too: they have a background
           of their own over the glass's */
        :host([hdr-take][style*="--arr-bottom-bar"]) .popup-overlay.hdr-taken .popup-body > :is(.mus-albums, .mus-search) {
          background: linear-gradient(to bottom, transparent calc(100% - var(--arr-bottom-bar, 0px) - 8px), color-mix(in srgb, var(--band, transparent) 3%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 2px), color-mix(in srgb, var(--band, transparent) 8%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 10px), color-mix(in srgb, var(--band, transparent) 15%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 18px), color-mix(in srgb, var(--band, transparent) 23%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 27px), color-mix(in srgb, var(--band, transparent) 32%, transparent) calc(100% - var(--arr-bottom-bar, 0px) + 38px), color-mix(in srgb, var(--band, transparent) 50%, transparent) 100%), var(--is-glass-bg);
        }
        :host([hdr-take][style*="--arr-bottom-bar"]) .popup-overlay.hdr-taken .alb-tracks {
          padding-bottom: calc(4px + var(--arr-bottom-bar, 0px));
        }
        /* No window line on a phone: a look's dark one (Apple Home by day)
           drew a black ring round every window */
        .popup-overlay > .popup-glass, .to-sheet { border-color: transparent !important; }
      }
      /* A small phone: the picture, the poster and the trailer give up some
         of their height, so the description still shows a few lines between
         them (it was squeezed to nothing under the trailer) */
      @media (max-width: 600px) and (max-height: 760px) {
        .popup-glass > .popup-backdrop { height: 24vh; min-height: 120px; }
        .popup-body .popup-poster:not(.mus-poster) { width: 72px; height: 108px; margin-top: -24px; }
        .popup-overlay[data-modal="detail"] .popup-yt-thumb {
          min-height: calc(clamp(96px, 16vh, 140px) + var(--arr-bottom-bar, 0px));
          max-height: calc(30vh + var(--arr-bottom-bar, 0px));
        }
      }
      /* A title's picture on a phone: as tall as a row of its cast needs and
         no more (the cast opens in it) — three faces with their names under
         the action capsule, or, with the capsule up in the header, just
         under the window's edge. The rest goes to the description. */
      @media (max-width: 600px) {
        .popup-overlay[data-modal="detail"] > .popup-glass > .popup-backdrop { height: 172px; min-height: 0; flex: 0 0 auto; }
        .popup-overlay[data-modal="detail"] .popup-cast-panel { padding-bottom: 28px; }
        :host([hdr-take]) .popup-overlay.hdr-taken[data-modal="detail"] > .popup-glass > .popup-backdrop { height: 128px; }
        :host([hdr-take]) .popup-overlay.hdr-taken[data-modal="detail"] .popup-cast-panel { padding-top: 12px; }
      }
      @media (max-width: 700px) {
        /* Over Bubble Card's bottom bar it ends above it, as the windows do */
        #cal-overlay .cal-modal-glass {
          height: calc(100dvh - env(safe-area-inset-top, 0px) - 12px - var(--arr-bottom-bar, 0px));
          max-height: calc(100dvh - env(safe-area-inset-top, 0px) - 12px - var(--arr-bottom-bar, 0px));
        }
      }

      /* The columns' content over a bar fixed along the screen's bottom (_syncDockFade):
         they fade out over the 64 px above it, next to nothing left under
         its icons */
      .col > .dock-fade.dock-tl {
        animation: arr-dock-y linear both;
        animation-timeline: view();
      }
      @keyframes arr-dock-y {
        from { --dock-y: var(--dock-from); }
        to   { --dock-y: var(--dock-to); }
      }
      .col > .dock-fade {
        /* A mask clips to its box: the categories' cards stand out past it
           and the shelves' rows run on into their padding, so they lost
           their edges, corners and shadows. The box takes all that in, out
           just past the column's edge — no further, or a full-width card would
           run off the screen; the layout stays where it was. */
        margin-inline: calc(-1 * (var(--_pad, 12px) + 8px));
        padding-inline: calc(var(--_pad, 12px) + 8px);
        -webkit-mask-image: linear-gradient(to bottom, black calc(var(--dock-y, 100%) - 64px), rgba(var(--_shade, 0, 0, 0), 0.08) var(--dock-y, 100%), rgba(var(--_shade, 0, 0, 0), 0.08) 100%);
        mask-image: linear-gradient(to bottom, black calc(var(--dock-y, 100%) - 64px), rgba(var(--_shade, 0, 0, 0), 0.08) var(--dock-y, 100%), rgba(var(--_shade, 0, 0, 0), 0.08) 100%);
      }

      /* A mask clips all it holds, a fixed window too: a category opened from
         the phone's list was cut to the list's box, under the downloads */
      .col > .dock-fade:has(.to-sheet) {
        -webkit-mask-image: none; mask-image: none; animation: none;
      }

      /* TMDB info modal */
      .info-modal {
        max-width: 520px; width: 100%;
        height: auto; max-height: 80vh;
        display: flex; flex-direction: column;
      }
      .info-modal-hdr {
        display: flex; align-items: center; gap: 10px;
        padding: 16px 18px 12px;
        border-bottom: 1px solid var(--is-divider);
      }
      .info-modal-title {
        font-size: 15px; font-weight: 800; color: var(--is-text);
        flex: 1; min-width: 0;
      }
      .info-modal-body {
        padding: 14px 18px 18px;
        overflow-y: auto; min-height: 0;
      }
      /* Quick actions — same capsule language as .mt-field, cascading instead
         of a select: the parent list stays put and the child opens beside it. */
      .qa-btn {
        /* Matches the Plex cast button: same 36px circle, same optical weight */
        display: flex; align-items: center; justify-content: center;
        width: 36px; height: 36px; flex-shrink: 0; padding: 0;
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1)));
        border-radius: 999px;
        background: rgba(var(--_fill, 255, 255, 255), 0.06);
        color: var(--is-text, rgb(var(--_fg, 255, 255, 255)));
        cursor: pointer;
        transition: background 0.15s, border-color 0.15s;
      }
      .qa-btn:hover, .qa-btn-on {
        background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.18);
        border-color: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.45);
      }
      .popup-day .qa-btn { color: rgb(var(--_fg, 17, 24, 31)); border-color: rgba(var(--_line, 0, 0, 0), 0.12); background: rgba(var(--_fill, 0, 0, 0), 0.05); }

      /* Anchored on .popup-glass, not on the title row: the drawer may grow past
         the details section and should be free to overlay the trailer below. */
      .qa-menu {
        /* left is set in script so the panel lines up with its own trigger */
        position: absolute; top: 62px; left: 12px; z-index: 60;
        max-width: min(340px, calc(100% - 24px));
      }
      .qa-list {
        /* Sizes to its widest row; the floor is only there so a one-word menu
           does not collapse into a sliver. Options grows past it on its own. */
        width: max-content; min-width: 150px; max-width: 100%;
        max-height: calc(100% - 24px);
        padding: 6px;
        border-radius: 16px;
        background: var(--is-menu-bg, #18182a);
        border: 1px solid var(--is-glass-bdr, rgba(var(--_line, 255, 255, 255), calc(0.20 * var(--_a-line, 1))));
        box-shadow: 0 12px 34px rgba(var(--_shadow, 0, 0, 0), 0.45);
        overflow-y: auto;
        animation: qa-drop 0.18s ease;
      }
      /* The statistics drawer carries rows wider than any label above it, so the
         Actions panel claims that width up front rather than stretching under
         the pointer once the numbers arrive. */
      .qa-list-actions { min-width: min(300px, calc(100vw - 48px)); }
      @keyframes qa-drop {
        from { opacity: 0; transform: translateY(-6px); }
        to   { opacity: 1; transform: none; }
      }
      .qa-item {
        display: flex; align-items: center; justify-content: flex-start; gap: 7px;
        width: 100%; padding: 7px 10px;
        border: none; border-radius: 11px;
        background: none; color: var(--is-text, rgb(var(--_fg, 255, 255, 255)));
        font-size: 12px; font-weight: 600; text-align: left;
        cursor: pointer;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      /* Only the label grows. Every other span in a row — the icon box, the
         spinner box — is a fixed slot, and an unscoped rule handed them flex:1
         so they split the row with the text instead of sitting beside it. */
      .qa-item > span:not(.qa-ico):not(.qa-spin):not(.qa-air-date):not(.qa-cb):not(.qa-dot) {
        flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; text-align: left;
      }
      /* Deliberately not .qa-ico: that box force-sizes its children with
         !important, which beats an inline width and collapsed the spinner. */
      .qa-spin {
        display: flex; align-items: center; justify-content: center;
        flex: 0 0 16px; width: 16px; height: 16px;
      }
      .qa-spin .action-spinner { width: 14px; height: 14px; border-width: 2px; }
      .qa-ico {
        display: flex; align-items: center; justify-content: center;
        flex: 0 0 16px; width: 16px; height: 16px; overflow: hidden;
      }
      /* Some logos carry generous padding inside their own viewBox, so at a
         shared 16px they read a size smaller than the marks that fill theirs.
         Listed one by one — Sonarr, Plex and Maintainerr need no help. */
      .qa-ico img[src*="radarr"],
      .qa-ico img[src*="tracearr"] { transform: scale(1.18); }
      .qa-ico * {
        max-width: 16px !important; max-height: 16px !important;
        width: auto !important; height: auto !important;
        margin: 0 !important; padding: 0 !important;
        display: block !important;
        --mdc-icon-size: 14px;
      }
      .qa-item:hover { background: var(--is-row-hover, rgba(var(--_fill, 255, 255, 255), 0.06)); }
      .qa-item-on {
        background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.16);
        color: rgba(var(--arr-accent-rgb, 10, 132, 255), 1);
      }
      /* Roll-down: max-height animates, the drawer clips until it settles */
      .qa-chev { flex-shrink: 0; transition: transform 0.22s ease; }
      .qa-item-on .qa-chev { transform: rotate(180deg); }
      .qa-drawer {
        max-height: 0; opacity: 0; overflow: hidden;
        transition: max-height 0.24s ease, opacity 0.18s ease;
      }
      .qa-drawer.is-open { max-height: 320px; opacity: 1; }
      .qa-sub-item { padding-left: 33px; font-weight: 500; }
      /* Air dates are information, not a target */
      .qa-static { cursor: default; }
      .qa-static:hover { background: none; }
      .qa-air-date { flex-shrink: 0; color: var(--is-text-muted); font-weight: 600; }
      /* Tick boxes sit where the app icons do on the rows above, so the column
         of glyphs stays straight; the label indent is dropped for the same
         reason. Same round mark the Library's edit mode uses. */
      .qa-cb-row { padding-left: 12px; }
      .qa-cb {
        flex-shrink: 0; width: 16px; height: 16px; border-radius: 50%;
        border: 2px solid rgba(var(--_line, 255, 255, 255), calc(0.45 * var(--_a-line, 1)));
        display: inline-flex; align-items: center; justify-content: center;
        box-sizing: border-box; color: rgb(var(--_fg, 255, 255, 255)); transition: background 0.15s, border-color 0.15s;
      }
      .popup-day .qa-cb { border-color: rgba(var(--_line, 0, 0, 0), 0.35); }
      .qa-cb.is-on { background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.95); border-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.95); }
      /* Status takes over the Actions button. The ghost keeps the original
         label's width so the pill never resizes; the overlay sits on top and
         clips rather than pushing the box wider. */
      .qa-st-btn {
        position: relative;
        color: rgba(var(--qa-st), 0.95) !important;
        border-color: rgba(var(--qa-st), 0.5) !important;
        background: rgba(var(--qa-st), 0.14) !important;
        cursor: default;
        transition: color 0.2s, border-color 0.2s, background 0.2s;
      }
      .qa-st-ghost { visibility: hidden; display: inline-flex; align-items: center; gap: 5px; }
      .qa-st-ov {
        position: absolute; inset: 0;
        display: flex; align-items: center; justify-content: center; gap: 5px;
        padding: 0 10px; overflow: hidden; white-space: nowrap;
      }
      .qa-st-ov > span { overflow: hidden; text-overflow: ellipsis; }
      /* Marks a collection the title is already in — small enough to read as an
         annotation on the row rather than a control. */
      .qa-dot {
        flex-shrink: 0; width: 6px; height: 6px; border-radius: 50%;
        background: #4da3ff; margin-left: 6px;
      }
      .qa-apply { justify-content: center; font-weight: 700; color: #4da3ff; }
      .qa-apply.is-off { opacity: 0.35; pointer-events: none; }


      .info-modal-name {
        margin: 0 0 12px;
        font-size: 12px; font-weight: 700; line-height: 1.4;
        color: var(--is-text);
        word-break: break-all;
      }
      .info-modal-p {
        margin: 0 0 10px;
        font-size: 12.5px; line-height: 1.55;
        color: var(--is-text-sec);
      }
      .info-modal-link {
        display: inline-block; margin-top: 4px;
        background: rgba(var(--arr-warning-rgb, 245, 158, 11), 0.22);
        color: rgb(var(--arr-warning-rgb, 245, 158, 11)); text-decoration: none;
        font-size: 12px; font-weight: 700;
        padding: 7px 15px; border-radius: 999px;
      }
      .info-modal-link:hover { background: rgba(var(--arr-warning-rgb, 245, 158, 11), 0.34); }
      /* Day mode: the light glass washes out #f59e0b, so drop to a darker amber */
      .popup-overlay.popup-day .info-modal-link {
        background: rgba(180, 83, 9, 0.14);
        color: #b45309;
      }
      .popup-overlay.popup-day .info-modal-link:hover { background: rgba(180, 83, 9, 0.22); }
      .rp-nav {
        position: relative;
        display: flex; align-items: center; justify-content: center;
        padding: 6px 0 2px; gap: 4px;
        margin-top: auto;
      }
      .rp-dots {
        display: flex; align-items: center; gap: 5px; justify-content: center; overflow: hidden; min-width: 0;
      }
      .rp-page-counter {
        font-size: 12px; font-weight: 600; opacity: 0.7;
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.8);
        white-space: nowrap;
      }
      .rp-dot {
        width: 6px; height: 6px; border-radius: 50%;
        background: rgba(var(--_dot, 255, 255, 255), 0.22); border: none;
        cursor: pointer; padding: 0; flex-shrink: 0;
        transition: width 0.25s cubic-bezier(0.34,1.56,0.64,1), border-radius 0.25s ease, background 0.25s ease;
      }
      .rp-dot:hover { background: rgba(var(--_dot, 255, 255, 255), 0.45); }
      .rp-dot-active {
        width: 18px; border-radius: 3px;
        background: rgba(var(--_dot-on, 255, 255, 255), 0.80);
        cursor: default; pointer-events: none;
      }
      .rp-btn {
        background: rgba(var(--_btn-bg, 255, 255, 255), calc(0.08 * var(--_a-ctl, 1)));
        border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.18 * var(--_a-line, 1)));
        border-radius: 20px;
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.65);
        font-size: 12px; font-weight: 600;
        padding: 5px 14px;
        cursor: pointer;
        display: flex; align-items: center; gap: 4px;
        backdrop-filter: blur(8px);
        transition: background 0.15s, color 0.15s;
      }
      .rp-btn:hover {
        background: rgba(var(--_fill, 255, 255, 255), calc(0.15 * var(--_a-ctl, 1)));
        color: rgba(var(--_btn-fg, 255, 255, 255), 0.9);
      }
      .rp-btn-hidden { display: none; }
      .rp-btn:disabled { opacity: 0.25; pointer-events: none; }
      .rp-btn-icon { width: 36px; height: 36px; padding: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

      @keyframes rp-ping {
        0%   { box-shadow: 0 0 0 0 rgba(var(--arr-accent-rgb, 10, 132, 255), 0.85); }
        70%  { box-shadow: 0 0 0 12px rgba(var(--arr-accent-rgb, 10, 132, 255), 0); }
        100% { box-shadow: 0 0 0 0 rgba(var(--arr-accent-rgb, 10, 132, 255), 0); }
      }
      .rp-btn-ping { animation: rp-ping 0.8s ease-out 1; }

      /* ── Responsive ── */

      /* Tablet portrait: stack columns */
      @media (max-width: 900px) {
        /* Stacked, the columns take the whole width as the cards beside the
           card do: inset by 12 px, in a Bubble Card pop-up the card stood
           narrower than every other one */
        .card-body { grid-template-columns: 1fr; padding: var(--arr-card-padding, 0 0 8px); }

        /* Floating sticky nav — glass pill, fade-in po nascrollování */
        .rp-nav {
          position: sticky;
          /* Above a bar fixed along the screen's bottom (Bubble Card's
             buttons, _syncBottomBar), which already counts its own gap */
          bottom: max(12px, var(--arr-bottom-bar, 0px));
          z-index: 10;
          align-self: stretch;
          background: rgba(var(--_fill, 255, 255, 255), calc(0.07 * var(--_a-box, 1)));
          backdrop-filter: blur(35px) saturate(180%);
          -webkit-backdrop-filter: blur(35px) saturate(180%);
          border: 1px solid rgba(var(--_line, 255, 255, 255), calc(0.25 * var(--_a-line, 1)));
          border-radius: 20px;
          padding: 8px 12px;
          margin: 10px 0 0;
          box-shadow: 0 8px 32px rgba(var(--_shadow, 0, 0, 0), 0.38);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s ease;
        }
        .rp-nav.rp-nav-visible {
          opacity: 1;
          pointer-events: auto;
        }
        /* Gradient shine */
        .rp-nav::before {
          content: "";
          position: absolute; inset: 0; border-radius: 20px;
          background: linear-gradient(
            120deg,
            rgba(255,255,255,0.55),
            rgba(255,255,255,0.15) 25%,
            rgba(255,255,255,0.05) 50%,
            transparent 70%
          );
          opacity: 0.35; pointer-events: none; z-index: 0;
        }
        .rp-nav > * { position: relative; z-index: 1; }
        .rp-nav .rp-btn {
          color: rgba(var(--_btn-fg, 255, 255, 255), 0.88);
          background: rgba(var(--_btn-bg, 255, 255, 255), calc(0.10 * var(--_a-ctl, 1)));
          border-color: rgba(var(--_line, 255, 255, 255), calc(0.22 * var(--_a-line, 1)));
          backdrop-filter: none;
        }
        .rp-nav .rp-btn:hover {
          background: rgba(var(--_fill, 255, 255, 255), calc(0.18 * var(--_a-ctl, 1)));
          color: rgba(var(--_btn-fg, 255, 255, 255), 1);
        }
        .rp-nav .rp-dot { background: rgba(var(--_dot, 255, 255, 255), 0.30); }
        .rp-nav .rp-dot-active { background: rgba(var(--_dot-on, 255, 255, 255), 0.90); }
      }

      /* Mobile: floating nav — space-between s flex dots (palce na krajích) */
      @media (max-width: 600px) {
        .rp-nav { justify-content: space-between; }
        .rp-nav .rp-dots { flex: 1; }
      }

      /* Large phone: mgrid 3 col */
      @media (max-width: 700px) {
        .mgrid   { grid-template-columns: repeat(3, 1fr) !important; }
        .tl-row  { grid-template-columns: repeat(3, 1fr) !important; }
        .dl-name { max-width: calc(100vw - 120px); }
        /* badges stay on one row — clip overflow */
        .mc-badges { flex-wrap: nowrap; overflow: hidden; }
        .badge     { font-size: 9px; padding: 0 3px; flex-shrink: 0; }
        /* Stacked under .media-type-tag, so it has to match its box, not the
           compact metrics the badge row needs. */
        .badge.b-ep { font-size: 10px; padding: 2px 6px; }
        .dl-r2 { gap: 5px; }
        .status-pill { padding: 1px 6px; }
        .dm { gap: 1px; }
        .dm-eta { display: none; }
      }

      /* Small phone: mgrid 2 col */
      @media (max-width: 480px) {
        .mgrid   { grid-template-columns: repeat(2, 1fr) !important; }
        .to-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .tl-row  { grid-template-columns: repeat(2, 1fr) !important; }
.disk-row    { flex-wrap: wrap; }
        .disk-chip   { min-width: calc(50% - 3px); }
        .col         { border-radius: var(--_radius, 24px); padding: var(--_pad, 12px); }
        .col::before { border-radius: var(--_radius, 24px); }
        .card-body   { gap: var(--arr-gap, 8px); padding: var(--arr-card-padding, 0 0 8px); }
        /* even smaller badges in 2-col grid */
        .badge { font-size: 8px; padding: 0 2px; }
        .badge ha-icon { --mdc-icon-size: 8px !important; }
        .badge.b-ep { font-size: 10px; padding: 2px 6px; }
      }

      /* ── Sonarr Interactive Search ── */

      .sn-is-section {
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .sn-seasons-label {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: .06em;
        text-transform: uppercase;
        color: var(--is-text-label);
        margin-bottom: 4px;
        padding-left: 16px;
      }

      /* Season row */
      .sn-season-row {
        border-radius: 8px;
        overflow: hidden;
        background: var(--is-row-hover);
      }

      .sn-season-header {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 8px;
        min-height: 36px;
      }

      .sn-expand {
        background: none;
        border: none;
        cursor: pointer;
        padding: 3px;
        display: flex;
        align-items: center;
        color: var(--is-btn-clr);
        flex-shrink: 0;
      }
      .sn-expand:hover { color: var(--is-btn-hclr); }

      .sn-season-chevron {
        transition: transform .2s;
      }
      .sn-season-chevron.open {
        transform: rotate(180deg);
      }

      .sn-season-title {
        font-size: 12px;
        font-weight: 600;
        color: var(--is-text);
        flex-shrink: 0;
      }

      .sn-season-stat {
        font-size: 10px;
        color: var(--is-text-muted);
        flex-shrink: 0;
      }

      .sn-season-bar {
        flex: 1;
        height: 3px;
        background: var(--_pg-track, var(--is-divider));
        border-radius: 2px;
        overflow: hidden;
        min-width: 30px;
      }
      .sn-season-bar-fill {
        height: 100%;
        background: var(--_pg-fill, var(--is-blue, #3b82f6));
        border-radius: 2px;
      }

      /* Person icon button */
      .btn-person {
        background: var(--is-btn-bg);
        border: 1px solid var(--is-btn-bdr);
        border-radius: 5px;
        cursor: pointer;
        padding: 4px 6px;
        color: var(--is-btn-clr);
        display: flex;
        align-items: center;
        flex-shrink: 0;
        transition: background .15s, color .15s, border-color .15s;
      }
      .btn-person:hover {
        background: var(--is-btn-hbg);
        color: var(--is-btn-hclr);
        border-color: var(--is-btn-bdr);
      }
      .btn-person.active {
        background: var(--is-btn-abg);
        border-color: var(--is-btn-abdr);
        color: var(--is-btn-aclr);
      }
      .btn-person-sm {
        padding: 3px 5px;
      }
      /* An album's sources open in an artist's window (a cover tapped): its
         search button lit in the accent, so it reads as the way to roll them
         back up — the faint active state left the row's chevron, which opens
         the tracks, to be tried instead */
      /* Over a look's own round buttons too (glass looks, !important, whose
         selector weighs five classes) */
      .popup-overlay .mus-search .mus-alb-header .btn-person.active[data-mus-album] {
        background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.9) !important;
        border-color: transparent !important;
        color: rgb(var(--_ptx, 255, 255, 255)) !important;
      }
      /* ── Season / episode row buttons in the new round style ──
         Sized to the row they sit in: 26px in the season header (min-height 36)
         and 20px in an episode row (content 20 + 10 of padding), so the rows
         keep their height. */
      .sn-season-header .btn-person,
      .sn-season-header .btn-ep-trash {
        width: 26px; height: 26px; padding: 0; border-radius: 50%;
        justify-content: center; flex-shrink: 0;
      }
      .sn-season-header .btn-person svg,
      .sn-season-header .btn-ep-trash svg { width: 14px; height: 14px; }
      .sn-ep-row .btn-person,
      .sn-ep-row .btn-ep-trash {
        width: 26px; height: 26px; padding: 0; border-radius: 50%;
        justify-content: center; flex-shrink: 0;
      }
      .sn-ep-row .btn-person svg,
      .sn-ep-row .btn-ep-trash svg { width: 13px; height: 13px; }
      /* The row gives back its own padding so the taller buttons fit */
      .sn-ep-row { padding: 2px 4px; }
      .sn-season-header .btn-person,
      .sn-season-header .btn-ep-trash { width: 30px; height: 30px; }
      .sn-season-header .btn-person svg,
      .sn-season-header .btn-ep-trash svg { width: 15px; height: 15px; }
      @media (max-width: 600px) {
        .sn-ep-row { padding: 1px 2px; gap: 5px; }
        .sn-season-header { padding: 4px 6px; }
        /* An album row carries a title, a count, a progress bar and three
           buttons; on a phone that is one line too many, so the title takes its
           own and the rest sits under it. */
        .mus-alb-header { flex-wrap: wrap; row-gap: 4px; }
        .mus-alb-header .sn-season-title {
          flex: 1 1 100%; min-width: 0; order: 1;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        .mus-alb-header .sn-expand { order: 0; }
        .mus-alb-header .sn-season-stat,
        .mus-alb-header .sn-season-bar,
        .mus-alb-header .btn-person,
        .mus-alb-header .btn-ep-trash,
        .mus-alb-header .action-spinner,
        .mus-alb-header .ep-del-confirm,
        .mus-alb-header .ep-del-msg { order: 2; }
        .mus-alb-header .sn-season-bar { flex: 1 1 auto; min-width: 40px; }
      }
      /* Tinted fills instead of outlines, like every other round button */
      .sn-season-header .btn-person,
      .sn-ep-row .btn-person {
        background: rgba(var(--_fill, 255, 255, 255), 0.06); border-color: rgba(var(--_line, 255, 255, 255), calc(0.10 * var(--_a-line, 1)));
      }
      .popup-day .sn-season-header .btn-person,
      .popup-day .sn-ep-row .btn-person {
        background: rgba(var(--_fill, 0, 0, 0), 0.05); border-color: rgba(var(--_line, 0, 0, 0), 0.10);
      }
      .sn-season-header .btn-ep-trash,
      .sn-ep-row .btn-ep-trash {
        background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.14); border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.38);
        color: rgba(255,120,110,0.95);
      }
      .btn-ep-trash {
        background: none;
        border: 1px solid rgba(var(--arr-error-rgb, 255, 69, 58), 0.5);
        border-radius: 5px;
        cursor: pointer;
        padding: 4px 6px;
        color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.7);
        display: flex;
        align-items: center;
        flex-shrink: 0;
        transition: background .15s, color .15s, border-color .15s;
      }
      .btn-ep-trash:hover {
        background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.15);
        color: rgb(var(--arr-error-rgb, 255, 69, 58));
        border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.5);
      }
      .ep-del-confirm {
        display: inline-flex;
        gap: 4px;
        flex-shrink: 0;
      }
      .ep-del-msg {
        font-size: 10px;
        color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.85);
        font-weight: 600;
        white-space: nowrap;
        flex: 1;
        text-align: right;
      }

      /* Episodes panel */
      .sn-episodes {
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 0 8px 6px;
      }

      .sn-episodes-loading {
        align-items: center;
        justify-content: center;
        min-height: 32px;
        flex-direction: row;
        gap: 8px;
      }

      .sn-ep-item { display: block; }
      .sn-ep-item:hover .sn-ep-row { background: var(--is-row-hover); }
      .sn-ep-row {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 4px;
        border-radius: 5px;
      }
      .sn-ep-row.has-file .sn-ep-num { color: var(--is-green); }

      .sn-ep-num {
        font-size: 10px;
        font-family: monospace;
        color: var(--is-text-sec);
        flex-shrink: 0;
        min-width: 56px;
      }

      .sn-ep-title {
        font-size: 11px;
        color: var(--is-text-body);
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .sn-ep-date {
        font-size: 10px;
        color: var(--is-text-muted);
        flex-shrink: 0;
      }

      /* IS panel (season pack or episode) */
      .sn-is-panel {
        margin: 4px 8px 8px;
        background: var(--is-hdr-bg);
        border-radius: 8px;
        border: 1px solid var(--is-divider);
        max-height: 320px;
        overflow-x: hidden;
        overflow-y: auto;
      }
      .sn-is-panel .is-indexer   { max-width: 70px; }

      /* Mobile drill-down */
      .sn-drilldown {
        margin-top: 0;
      }

      .sn-back-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: rgba(var(--_fill, 255, 255, 255), 0.08);
        border: none;
        color: rgb(var(--_fg, 255, 255, 255));
        cursor: pointer;
        flex-shrink: 0;
        transition: background .15s;
      }
      .sn-back-btn:hover {
        background: rgba(var(--_fill, 255, 255, 255), 0.15);
      }

      /* A season opened from its poster: back, its name, pack or episodes */
      .sn-tile-hdr { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; flex-shrink: 0; }
      .sn-tile-hdr .sn-drilldown-label { flex: 1; min-width: 0; margin-bottom: 0; font-size: 13px; color: var(--is-text); }
      /* Episodes and the pack: pills as the detail's buttons in the header
         (search-card .ash-take) — a grey fill, the chosen one in the accent */
      .sn-tile-tabs { display: flex; gap: 6px; flex-shrink: 0; }
      .sn-tile-tab {
        height: 30px; padding: 0 12px; border: none; border-radius: 999px; cursor: pointer;
        font: inherit; font-size: 12px; font-weight: 600; white-space: nowrap;
        background: rgba(var(--_fill, 255, 255, 255), 0.1); color: rgba(var(--_fg, 255, 255, 255), 0.92);
        -webkit-tap-highlight-color: transparent;
      }
      .sn-tile-tab.active { background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.85); color: rgb(var(--_fg, 255, 255, 255)); }
      /* Season + its automatic search: one capsule, a hairline between them */
      .sn-tile-split {
        display: inline-flex; align-items: center; height: 30px; border-radius: 999px; overflow: hidden;
        background: rgba(var(--_fill, 255, 255, 255), 0.1); flex-shrink: 0;
      }
      .sn-tile-split.active { background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.85); }
      .sn-tile-split .sn-tile-tab { background: none; padding-right: 10px; }
      .sn-tile-as {
        position: relative; height: 30px; width: 34px; padding: 0 2px 0 0; border: none; background: none; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        color: rgba(var(--_fg, 255, 255, 255), 0.92); -webkit-tap-highlight-color: transparent;
      }
      .sn-tile-as::before {
        content: ''; position: absolute; left: 0; top: 8px; bottom: 8px; width: 1px;
        background: rgba(var(--_fg, 255, 255, 255), 0.22);
      }
      .sn-tile-as:disabled { opacity: 0.35; cursor: default; }
      .sn-tile-as-ok { color: rgb(var(--arr-success-rgb, 48, 209, 88)); }
      .sn-tile-split.active .sn-tile-as-ok { color: rgb(var(--_fg, 255, 255, 255)); }
      .sn-tile-as-status { display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin: -2px 2px 8px; flex-shrink: 0; }
      .sn-tile-view .sn-episodes { display: flex; flex-direction: column; gap: 2px; }

      .sn-drilldown-label {
        font-size: 11px;
        font-weight: 600;
        color: var(--is-text-sec);
        margin-bottom: 6px;
      }

      /* ════════════════════════════════════
         LAYOUT MODES
      ════════════════════════════════════ */

      /* layout: left — hide right column, expand left to full width */
      .card-body.layout-left {
        grid-template-columns: 1fr;
      }
      .card-body.layout-left .col-right { display: none; }

      /* layout: right — hide left column, expand right to full width */
      .card-body.layout-right {
        grid-template-columns: 1fr;
      }
      .card-body.layout-right .col-left { display: none; }

      /* ════════════════════════════════════
         PERFORMANCE MODE
      ════════════════════════════════════ */

      /* Disables all backdrop-filter blur — major GPU relief on mobile */
      .card-body.perf-mode .col,
      .card-body.perf-mode *,
      .perf-mode ~ #popup-root .popup-glass,
      .perf-mode ~ #popup-root * {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      /* Compensate lost blur with higher opacity so content stays readable */
      .card-body.perf-mode .col {
        background: var(--_bg, var(--card-bg-perf, rgba(18,18,22,0.88)));
      }

      /* ════════════════════════════════════
         TAUTULLI POSTER ROW
      ════════════════════════════════════ */
      .tl-row { flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
      .tl-card {
        background: rgba(var(--_fill, 255, 255, 255), calc(0.07 * var(--_a-box, 1)));
        border-radius: 14px; padding: 11px 10px; cursor: pointer;
        position: relative; overflow: hidden; aspect-ratio: 2/3;
        display: flex; flex-direction: column;
        transition: transform .15s, box-shadow .15s;
        backdrop-filter: saturate(0%);
        -webkit-backdrop-filter: saturate(0%);
      }
      .tl-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(var(--_shadow, 0, 0, 0), 0.4); }
      .tl-card-warn { background: rgba(180,30,30,0.22); }
      .tl-accent { position: absolute; top: 0; left: 0; right: 0; height: 2px; }
      .tl-accent-blue   { background: rgba(99,140,255,0.7); }
      .tl-accent-green  { background: rgba(var(--arr-success-rgb, 60, 200, 120), 0.7); }
      .tl-accent-orange { background: rgba(var(--arr-warning-rgb, 250, 160, 40), 0.7); }
      .tl-accent-purple { background: rgba(180,80,255,0.7); }
      .tl-accent-red    { background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.8); }
      .tl-icon { width: 24px; height: 24px; border-radius: 6px; display: flex; align-items: center; justify-content: center; margin-bottom: 8px; flex-shrink: 0; }
      .tl-icon-blue   { background: rgba(99,140,255,0.15); }
      .tl-icon-green  { background: rgba(var(--arr-success-rgb, 60, 200, 120), 0.15); }
      .tl-icon-orange { background: rgba(var(--arr-warning-rgb, 250, 160, 40), 0.15); }
      .tl-icon-purple { background: rgba(180,80,255,0.15); }
      .tl-icon-red    { background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.15); }
      .tl-label { font-size: 8px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(var(--_fg3, 255, 255, 255), 0.3); margin-bottom: 6px; flex-shrink: 0; }
      .tl-label-warn { color: rgba(var(--arr-error-rgb, 255, 100, 100), 0.6); }
      .tl-stat-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
      .tl-stat-name { font-size: 10px; color: rgba(var(--_fg2, 255, 255, 255), 0.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 72px; }
      .tl-stat-val  { font-size: 10px; font-weight: 700; color: rgba(250,180,50,0.9); flex-shrink: 0; margin-left: 4px; }
      .tl-big-num   { font-size: 34px; font-weight: 800; color: rgba(var(--arr-warning-rgb, 250, 160, 40), 0.9); line-height: 1; margin-bottom: 4px; }
      .tl-big-sub   { font-size: 10px; color: rgba(var(--_fg3, 255, 255, 255), 0.35); margin-bottom: 8px; }
      .tl-sub-row   { font-size: 9px; color: rgba(var(--_fg3, 255, 255, 255), 0.4); margin-bottom: 2px; }
      .tl-sub-val   { font-weight: 600; color: rgba(var(--_fg2, 255, 255, 255), 0.6); }
      .tl-user-row  { display: flex; align-items: center; gap: 5px; margin-bottom: 5px; }
      .tl-user-row:last-of-type { margin-bottom: 0; }
      .tl-avatar { width: 18px; height: 18px; border-radius: 50%; background: rgba(var(--_fill, 255, 255, 255), 0.1); flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 7px; font-weight: 700; color: rgba(var(--_fg2, 255, 255, 255), 0.6); overflow: hidden; }
      .tl-avatar img { width: 100%; height: 100%; object-fit: cover; }
      .tl-avatar-warn { background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.2); color: rgba(var(--arr-error-rgb, 255, 120, 120), 0.9); }
      .tl-user-name  { font-size: 10px; color: rgba(var(--_fg2, 255, 255, 255), 0.75); flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .tl-user-name-warn { color: rgba(var(--arr-error-rgb, 255, 120, 120), 0.95); }
      .tl-user-plays { font-size: 9px; font-weight: 700; color: rgba(250,180,50,0.85); flex-shrink: 0; }
      .tl-user-plays-warn { color: rgba(var(--arr-error-rgb, 255, 80, 80), 0.8); }
      .tl-warn-sub   { font-size: 8px; color: rgba(var(--arr-error-rgb, 255, 80, 80), 0.6); }
      .tl-warn-badge { position: absolute; top: 8px; right: 8px; background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.2); border: 1px solid rgba(var(--arr-error-rgb, 255, 60, 60), 0.4); border-radius: 4px; padding: 1px 4px; font-size: 8px; color: rgba(var(--arr-error-rgb, 255, 100, 100), 0.9); font-weight: 700; }
      .tl-mini-bars { display: flex; align-items: flex-end; gap: 2px; flex: 1; min-height: 0; }
      .tl-bar-col   { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 1px; }
      .tl-bar { width: 100%; border-radius: 2px 2px 0 0; background: rgba(180,80,255,0.5); min-height: 2px; transition: background .15s; }
      .tl-card:hover .tl-bar { background: rgba(180,80,255,0.8); }
      .tl-bar-day   { font-size: 6px; color: rgba(var(--_fg3, 255, 255, 255), 0.2); }
      .tl-chart-sum { font-size: 9px; color: rgba(var(--_fg3, 255, 255, 255), 0.4); margin-top: 4px; flex-shrink: 0; }
      .tl-chart-sum strong { color: rgba(180,80,255,0.9); font-weight: 700; }

      /* Tautulli modal */
      /* tl-modal-* removed — now uses popup-overlay / popup-glass / popup-close / is-panel-hdr */
      /* ── Tautulli Graphs ── */
      .tl-graph-title { font-size: 10px; font-weight: 700; color: var(--is-text-label); text-transform: uppercase; letter-spacing: .06em; }
      .tl-g-card { background: var(--is-row-hover); border: 1px solid var(--is-card-bdr, rgba(var(--_line, 255, 255, 255), calc(0.09 * var(--_a-line, 1)))); border-radius: 16px; padding: 12px 12px 10px 12px; --tl-wknd: rgba(255,255,255,0.035); --tl-col-hlt: rgba(255,255,255,0.06); }
      .popup-day .tl-g-card { --tl-wknd: rgba(0,0,0,0.03); --tl-col-hlt: rgba(0,0,0,0.05); }
      .tl-g-svg { width: 100%; display: block; overflow: visible; }

      /* Bar animation: scale up from bottom of each bar's own bbox */
      @keyframes tl-g-bar-up {
        from { transform: scaleY(0); opacity: 0.4; }
        to   { transform: scaleY(1); opacity: 1; }
      }
      .tl-g-anim-bar {
        transform-box: fill-box;
        transform-origin: center bottom;
        animation: tl-g-bar-up 0.38s cubic-bezier(.22,.61,.36,1) both;
      }
      /* Hover highlight for column groups */
      .tl-g-col:hover .tl-g-anim-bar { opacity: 1 !important; filter: brightness(1.15); }
      @keyframes tl-g-bar-horiz {
        from { transform: scaleX(0); opacity: 0.4; }
        to   { transform: scaleX(1); opacity: 1; }
      }
      .tl-g-anim-bar-h {
        transform-origin: left center;
        animation: tl-g-bar-horiz 0.45s cubic-bezier(.22,.61,.36,1) both;
      }

      /* Line animation: draw left→right via stroke-dashoffset (large dasharray, no pathLength) */
      @keyframes tl-g-line-draw {
        from { stroke-dashoffset: 4000; }
        to   { stroke-dashoffset: 0; }
      }
      .tl-g-anim-line {
        stroke-dasharray: 4000;
        animation: tl-g-line-draw 2.5s ease-out both;
      }

      /* HTML x-axis label row below SVG — avoids font stretching from preserveAspectRatio:none */
      .tl-g-x-labels { position: relative; height: 16px; margin-top: 2px; overflow: visible; }
      .tl-g-x-labels span { white-space: nowrap; font-size: 10px; color: var(--is-text-muted); line-height: 1; }

      /* HTML y-axis label — consistent size regardless of chart width */
      .tl-g-ylabel { position: absolute; top: 2px; left: 2px; font-size: 10px; color: var(--is-text-muted); line-height: 1; pointer-events: none; z-index: 1; white-space: nowrap; }
      .tl-hist-table { width: 100%; border-collapse: collapse; font-size: 12px; }
      .tl-hist-table th { text-align: left; padding: 6px 8px; color: var(--is-text-label); font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--is-divider); }
      .tl-hist-table td { padding: 0 8px; height: 44px; border-bottom: 1px solid var(--is-divider); color: var(--is-text-body); vertical-align: middle; overflow: hidden; max-width: 220px; white-space: nowrap; text-overflow: ellipsis; }
      .tl-hist-table tr:last-child td { border-bottom: none; }
      .tl-hist-table tr:hover td { background: var(--is-row-hover); }
      .tl-users-table { width: 100%; border-collapse: collapse; font-size: 12px; }
      .tl-users-table th { text-align: left; padding: 6px 8px; color: var(--is-text-label); font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid var(--is-divider); }
      .tl-users-table td { padding: 9px 8px; border-bottom: 1px solid var(--is-divider); color: var(--is-text-body); vertical-align: middle; }
      .tl-users-table tr:last-child td { border-bottom: none; }
      .tl-users-table tr.tl-row-warn td { background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.04); }
      .tl-users-table tr:hover td { background: var(--is-row-hover); }
      .tl-warn-banner { display: flex; align-items: flex-start; gap: 10px; background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.08); border: 1px solid rgba(var(--arr-error-rgb, 255, 60, 60), 0.22); border-radius: 8px; padding: 10px 12px; margin-bottom: 14px; font-size: 11px; color: rgba(var(--arr-error-rgb, 255, 120, 120), 0.9); line-height: 1.5; }
      .tl-ack-btn { margin-left: auto; flex-shrink: 0; align-self: center; background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.18); border: 1px solid rgba(var(--arr-error-rgb, 255, 60, 60), 0.35); border-radius: 6px; padding: 4px 10px; font-size: 10px; font-weight: 600; color: rgba(var(--arr-error-rgb, 255, 120, 120), 0.9); cursor: pointer; transition: all .15s; white-space: nowrap; }
      .tl-ack-btn:hover { background: rgba(var(--arr-error-rgb, 255, 60, 60), 0.3); color: rgb(var(--_fg, 255, 255, 255)); }
      .tl-pagination { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 14px; }
      .tl-page-btn { padding: 0 12px; height: 28px; box-sizing: border-box; border-radius: 6px; border: 1px solid var(--is-btn-bdr); background: var(--is-btn-bg); color: var(--is-btn-clr); cursor: pointer; font-size: 12px; line-height: 1; transition: all .15s; display: inline-flex; align-items: center; justify-content: center; }
      .tl-page-btn:disabled { opacity: 0.3; pointer-events: none; }
      .tl-page-btn:hover:not(:disabled) { background: rgba(var(--_fill, 255, 255, 255), 0.1); }
      .tl-page-btn.active { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.28); border-color: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.55); color: rgb(var(--_fg, 255, 255, 255)); }
      .tl-col-item { display: flex; align-items: center; gap: 8px; padding: 6px 14px; cursor: pointer; font-size: 12px; color: var(--is-text-body,rgba(var(--_fg2, 255, 255, 255), 0.8)); white-space: nowrap; transition: background .1s; }
      .tl-col-item:hover { background: var(--is-row-hover,rgba(var(--_fill, 255, 255, 255), 0.05)); }
      .tl-col-chk { width: 14px; height: 14px; border-radius: 3px; border: 1px solid var(--is-btn-bdr); background: transparent; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; transition: all .15s; }
      .tl-col-chk.on { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.85); border-color: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.9); }
      .tl-col-chk.on::after { content: "✓"; font-size: 9px; color: rgb(var(--_fg, 255, 255, 255)); font-weight: 900; line-height: 1; }
      .tl-toolbar { display:flex; align-items:center; gap:8px; margin-bottom:12px; flex-wrap:wrap; width:100%; box-sizing:border-box; }
      .tl-toolbar-actions { margin-left:auto; display:flex; align-items:center; gap:6px; }
      .tl-edit-btn { display: inline-flex; align-items: center; gap: 3px; padding: 3px 7px; border-radius: 4px; border: 1px solid; cursor: pointer; font-size: 10px; font-weight: 600; transition: all .15s; white-space: nowrap; }
      .tl-del-btn   { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.18);  border-color: rgba(var(--arr-error-rgb, 255, 69, 58), 0.4);  color: rgba(var(--arr-error-rgb, 255, 100, 90), 0.9); }
      .tl-del-btn:hover   { background: rgba(var(--arr-error-rgb, 255, 69, 58), 0.35); }
      .tl-purge-btn { background: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.18); border-color: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.4); color: rgba(255,180,50,0.9); }
      .tl-purge-btn:hover { background: rgba(var(--arr-warning-rgb, 255, 149, 0), 0.35); }
      .tl-tog-btn   { background: rgba(var(--_fill, 255, 255, 255), 0.06); border-color: rgba(var(--_line, 255, 255, 255), calc(0.15 * var(--_a-line, 1))); color: rgba(var(--_fg3, 255, 255, 255), 0.4); width: 26px; height: 26px; padding: 0; justify-content: center; border-radius: 50%; }
      .tl-tog-btn.on { background: rgba(var(--arr-success-rgb, 48, 209, 88), 0.18); border-color: rgba(var(--arr-success-rgb, 48, 209, 88), 0.4); color: rgba(80,220,110,0.9); }
      .tl-tog-btn:hover { opacity: 0.8; }
      .tl-page-counter { font-size: 12px; color: rgba(var(--_fg3, 255, 255, 255), 0.4); }
      .tl-badge-movie  { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 9px; font-weight: 700; text-transform: uppercase; background: rgba(99,120,255,0.18); color: rgba(140,155,255,0.9); border: 1px solid rgba(99,120,255,0.28); }
      .tl-badge-tv     { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 9px; font-weight: 700; text-transform: uppercase; background: rgba(var(--arr-success-rgb, 80, 200, 120), 0.13); color: rgba(100,220,140,0.9); border: 1px solid rgba(var(--arr-success-rgb, 80, 200, 120), 0.22); }
      .tl-badge-music  { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 9px; font-weight: 700; text-transform: uppercase; background: rgba(250,180,50,0.13); color: rgba(250,200,80,0.9); border: 1px solid rgba(250,180,50,0.22); }
      .tl-mob-card { padding: 10px 12px; border-bottom: 1px solid var(--is-divider); transition: background 0.1s; }
      .tl-mob-card:last-child { border-bottom: none; }
      .tl-mob-card:hover { background: var(--is-row-hover); }
      .tl-mob-r1 { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; min-width: 0; }
      .tl-mob-name { flex: 1; min-width: 0; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--is-text); }
      .tl-mob-meta { display: flex; gap: 10px; font-size: 11px; color: var(--is-text-label); flex-wrap: wrap; }
      .tl-mob-edit { display: flex; gap: 4px; margin-top: 7px; flex-wrap: wrap; }
      .tl-icon-btn { width: 36px; height: 36px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; }
      .tl-pill-btn { height: 36px; border-radius: 20px; padding: 0 16px; font-size: 12px; }
      /* "This week"/"This month" is inert while you are already there. Dimming
         it read as broken, so it takes the filled active look instead — the
         same signal a selected tab gives — and overrides :disabled's opacity. */
      .tl-page-btn.is-here:disabled {
        opacity: 1;
        background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.5);
        border-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.8);
        color: rgb(var(--_fg, 255, 255, 255));
        font-weight: 700;
      }
      .popup-day .tl-page-btn.is-here:disabled {
        background: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.85);
        border-color: rgba(var(--arr-accent-rgb, 0, 122, 255), 0.95);
      }
      .tl-mob-pag { display: flex; align-items: center; gap: 8px; margin-top: 12px; }
      .tl-mob-pag-info { flex: 1; text-align: center; font-size: 12px; color: var(--is-text-label); }

      /* ════════════════════════════════════

      /* ── Utility classes (extracted from repeated inline styles) ── */

      /* Layout — flex column */
      .u-col      { display: flex; flex-direction: column; }
      .u-col-fill { display: flex; flex-direction: column; flex: 1; min-height: 0; }
      .u-sec-body { display: flex; flex-direction: column; gap: 0; padding: 10px 10px 8px; }

      /* Layout — flex row */
      .u-row-4    { display: flex; align-items: center; gap: 4px; }
      .u-row-5    { display: flex; align-items: center; gap: 5px; }
      .u-row-6    { display: flex; align-items: center; gap: 6px; }
      .u-row-8    { display: flex; align-items: center; gap: 8px; }
      .u-row-10   { display: flex; align-items: center; gap: 10px; }
      .u-panel-hdr { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
      .u-row-sb   { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; position: relative; z-index: 2; gap: 4px; }
      .u-row-sb-w { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; position: relative; z-index: 2; gap: 4px; flex-wrap: nowrap; }
      .u-inline-row { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; }

      /* Layout — flex child */
      .u-flex-ovh     { flex: 1; overflow: hidden; }
      .u-flex-rel     { flex: 1; position: relative; z-index: 2; }
      .u-flex-ovh-rel { flex: 1; overflow: hidden; position: relative; z-index: 2; }
      .u-rel-shrink0  { position: relative; top: 0; right: 0; flex-shrink: 0; }

      /* Text */
      .u-truncate    { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .u-nowrap-sm   { white-space: nowrap; font-size: 11px; }
      .u-xs-muted    { font-size: 10px; color: var(--is-text-muted); }
      .u-xxs-muted   { font-size: 9px; color: var(--is-text-muted); }
      .u-xxs-dim     { font-size: 9px; color: rgba(var(--_fg3, 255, 255, 255), 0.3); padding: 8px 0; }
      .u-sm-label    { font-size: 11px; color: var(--is-text-label); }
      .u-sm-text     { font-size: 12px; font-weight: 600; color: var(--is-text); }
      .u-section-hdr { font-size: 11px; font-weight: 600; color: var(--is-text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
      .u-cell-pad    { padding: 7px 8px; white-space: nowrap; font-size: 10px; color: var(--is-text-sec); }

      /* Empty states */
      .u-empty     { text-align: center; color: var(--is-text-muted); padding: 30px; }
      .u-empty-lg  { text-align: center; color: var(--is-text-muted); padding: 40px; }
      .u-empty-dim { text-align: center; color: rgba(var(--_fg3, 255, 255, 255), 0.3); padding: 40px; }

      /* Structural */
      .u-panel     { background: rgba(var(--_fill, 255, 255, 255), calc(0.04 * var(--_a-box, 1))); border-radius: 10px; padding: 10px 14px; }
      .u-bg-icon   { position: absolute; bottom: -15px; right: -15px; opacity: 0.025; pointer-events: none; z-index: 0; color: rgb(var(--_fg, 255, 255, 255)); line-height: 0; }
      .u-divider-b { border-bottom: 1px solid var(--is-divider); }
      .u-fade-in   { animation: fade-in 0.8s ease-out both; }
      .u-media-badge   { font-size: 10px; font-weight: 800; color: rgba(var(--_ptx, 255, 255, 255), 0.92); background: rgba(var(--_shade, 0, 0, 0), calc(0.45 * var(--_a-tag, 1))); backdrop-filter: blur(4px); padding: 2px 6px; border-radius: 4px; line-height: 1; }
      /* On narrow cards the title must yield to the count badge, not push it out */
      .u-row-sb .u-media-badge, .u-row-sb-w .u-media-badge { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .u-row-sb .ui-badge, .u-row-sb-w .ui-badge { max-width: 60%; overflow: hidden; text-overflow: ellipsis; }
      .u-media-badge-s { font-size: 10px; font-weight: 800; color: rgba(var(--_ptx, 255, 255, 255), 0.92); background: rgba(var(--_shade, 0, 0, 0), calc(0.45 * var(--_a-tag, 1))); backdrop-filter: blur(4px); padding: 2px 6px; border-radius: 4px; line-height: 1; flex-shrink: 0; }

      /* Icon sizes */
      .icon-15   { --mdc-icon-size: 15px; }
      .icon-11-st { --mdc-icon-size: 11px; color: rgba(var(--_fg2, 255, 255, 255), 0.85); }

      /* ── Library category ── */
      .lib-tile-card { position: relative; cursor: pointer; border-radius: 10px; overflow: hidden; }
      .lib-tile-grid {
        position: relative; aspect-ratio: 2/3;
        display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;
        overflow: hidden; border-radius: 10px;
      }
      .lib-sub-poster { overflow: hidden; }
      .lib-sub-poster img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .lib-sub-empty { background: rgba(var(--_fill, 255, 255, 255), 0.05); }
      .lib-tile-dim {
        position: absolute; inset: 0; background: rgba(var(--_shade, 0, 0, 0), 0.15);
        z-index: 1; pointer-events: none;
      }
      .lib-tile-arrow {
        position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
        z-index: 2; pointer-events: none;
        opacity: 0; transition: opacity .18s;
      }
      .lib-tile-card:hover .lib-tile-arrow { opacity: 1; }
      .lib-tile-card:hover .smp-btn { transform: scale(1.1); }
      .lib-tile-card .media-type-tag { z-index: 3; }

      /* ── Library modal controls ── */
      .lib-search-input {
        flex: 1; min-width: 0; height: 30px; border-radius: 7px; padding: 0 10px;
        border: 1px solid var(--is-btn-bdr); background: var(--is-btn-bg);
        color: var(--is-text-body); font-size: 12px; font-family: inherit; outline: none;
      }
      .lib-search-input::placeholder { opacity: 0.45; }
      .lib-sort-sel {
        height: 30px; border-radius: 7px; padding: 0 8px;
        border: 1px solid var(--is-btn-bdr); background: var(--is-btn-bg);
        color: var(--is-text-body); font-size: 12px; font-family: inherit; outline: none; cursor: pointer;
      }
      .lib-sort-dir-btn {
        height: 30px; width: 30px; border-radius: 7px; flex-shrink: 0;
        border: 1px solid var(--is-btn-bdr); background: var(--is-btn-bg);
        color: var(--is-text-body); font-size: 14px; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
      }
      .lib-view-btn {
        height: 28px; width: 28px; border-radius: 6px; flex-shrink: 0;
        border: 1px solid var(--is-btn-bdr); background: var(--is-btn-bg);
        color: var(--is-text-body); cursor: pointer;
        display: flex; align-items: center; justify-content: center; transition: all .15s;
      }
      .lib-view-active { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.25); border-color: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.5); }
      .lib-fb {
        height: 26px; padding: 0 10px; border-radius: 6px; font-size: 11px; font-weight: 600;
        border: 1px solid var(--is-btn-bdr); background: var(--is-btn-bg);
        color: var(--is-text-body); cursor: pointer; transition: all .15s;
      }
      .lib-fb-active { background: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.25); border-color: rgba(var(--arr-accent-rgb, 10, 132, 255), 0.5); }
      .lib-table-row { cursor: pointer; }
      .lib-table-row:hover td { background: var(--is-row-hover, rgba(var(--_fill, 255, 255, 255), 0.05)); }

      /* Maintainerr */
      .mt-col-card:hover { transform: scale(1.02); }
      .mt-col-poster:hover .mt-col-excl-overlay { opacity: 1 !important; }
    
      /* Touch targets: the container query shrinks these for narrow cards, which
         on a phone means a 22px tap area — override it back up. */
      @media (max-width: 600px) {
        /* 36px = the paging buttons' size, the card's mobile touch-target floor */
        .btn-add, .req-withdraw { width: 36px; height: 36px; }
        .btn-add ha-icon, .btn-add svg { --mdc-icon-size: 19px; width: 19px; height: 19px; }
        .req-overlay .req-cancel,
        .req-overlay .req-confirm { width: 36px; height: 36px; }
        .req-overlay .req-cancel svg,
        .req-overlay .req-confirm svg { width: 16px; height: 16px; }
        .is-confirm-btn { width: 44px; height: 44px; }
        .is-confirm-btn svg { width: 18px; height: 18px; }
        .is-confirm-actions { gap: 12px; }
        /* The add overlay has room on a phone — give its controls a real tap size */
        .req-overlay .req-tabs { --req-tab-pad: 3px; }
        .req-overlay .req-tab { height: 28px; font-size: 11px; }
        .req-overlay .req-panel .mt-fsel { height: 30px; font-size: 11px; }
        .req-overlay .req-label { font-size: 10px; }
      }
    
      /* The OS "reduce motion" setting. The card runs endless animations
         (spinners, the download stripe, skeletons) that keep a frame
         scheduled for as long as it is on screen. Shortened rather than
         removed, so code waiting for animationend still hears it. */
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
      }
    `;
