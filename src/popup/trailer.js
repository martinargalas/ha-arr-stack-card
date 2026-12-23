import { POPUP_TYPE } from '../constants.js';

// The detail's trailer on another screen (#53): a second button in the trailer
// block, or the only one, that hands the trailer to the user's own script.
//
//   trailer:
//     script: script.play_trailer
//     name: Kitchen          # optional, what the button calls the device
//     show: both             # both | display

class _PopupTrailerMethods {

// null without a script: the block then stays the plain YouTube link
_trDevice() {
  const cfg = this._config?.trailer;
  const script = String(cfg?.script || '').trim();
  if (!script) return null;
  return { script, name: String(cfg.name || '').trim(), only: cfg.show === 'display' };
}

_trLabel(dev) {
  return dev.name ? this._t('watchTrailerOn').replace('{n}', () => dev.name) : this._t('watchTrailerDisplay');
}

// The picture does what the first button does; the buttons lie over it
_trBlockHtml(key, dev) {
  const id  = encodeURIComponent(key);
  const url = `https://www.youtube.com/watch?v=${id}`;
  const own = this._escHtml(this._trLabel(dev));
  const cover = dev.only
    ? `<button class="popup-yt-cover" data-action="trailer-play-on" aria-label="${own}"></button>`
    : `<a class="popup-yt-cover" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${this._escHtml(this._t('watchTrailer'))}"></a>`;
  const buttons = dev.only
    ? `<div class="popup-yt-btn">▶ ${own}</div>`
    : `<div class="popup-yt-btn">▶ ${this._t('watchTrailer')}</div>
       <button class="popup-yt-btn popup-yt-btn--on" data-action="trailer-play-on">▶ ${own}</button>`;
  return `<div class="popup-yt-thumb">
      <img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" loading="lazy" onerror="this.style.display='none'" />
      ${cover}
      <div class="popup-yt-overlay popup-yt-overlay--on">${buttons}</div>
    </div>`;
}

// A small phone's button on the title's picture; short, the picture is small
_trBackdropBtnHtml(dev) {
  const name = dev.name || this._t('trailerDisplay');
  return `<button class="pp-bd-trailer pp-bd-trailer--on" data-action="trailer-play-on" aria-label="${this._escHtml(this._trLabel(dev))}"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>${this._escHtml(`${this._t('snTileTrailer')} · ${name}`)}</span></button>`;
}

_trToast(message) {
  this.dispatchEvent(new CustomEvent('hass-notification', { detail: { message }, bubbles: true, composed: true }));
}

// script.turn_on returns once the script has started, so one that waits for the
// trailer to end holds nothing up. It also takes an entity that does not exist
// without a word, hence the check first.
async _ppActTrailerPlayOn() {
  const d = this._popup;
  const dev = this._trDevice();
  const videos = Array.isArray(d?.relatedVideos) ? d.relatedVideos : [];
  const key = (videos.find(v => v.site === 'YouTube' && v.type === 'Trailer') || videos.find(v => v.site === 'YouTube'))?.key;
  if (!dev || !key) return;
  this._markActivated();
  if (!dev.script.startsWith('script.') || !this._hass?.states?.[dev.script]) {
    this._trToast(`${this._t('trailerNoScript')}: ${dev.script}`);
    return;
  }
  const isTv = d._type === POPUP_TYPE.SONARR || d._type === POPUP_TYPE.TV;
  try {
    await this._hass.callService('script', 'turn_on', {
      entity_id: dev.script,
      variables: {
        url: `https://www.youtube.com/watch?v=${encodeURIComponent(key)}`,
        video_id: key,
        title: d.title || d.name || '',
        type: isTv ? 'tv' : 'movie',
      },
    });
    this._trToast(`${this._t('trailerSent')}: ${dev.name || this._t('trailerDisplay')}`);
  } catch (e) {
    this._trToast(`${this._t('trailerFailed')}: ${this._qaErrText(e)}`);
  }
}

}

export const popupTrailerMixin = _PopupTrailerMethods.prototype;
