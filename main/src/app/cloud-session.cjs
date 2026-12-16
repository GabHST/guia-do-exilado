'use strict';
// A cloud stream is not a local game process. Do not trust a generic Steam Link window,
// a browser tab or the presence of a local, potentially stale Client.txt.
const STREAM_TITLE = 'Path of Exile 2 [Streaming]';
const normalize = (v) => String(v || '').trim().replace(/\s+/g, ' ').toLowerCase();
const isStreamTitle = (v) => normalize(v) === normalize(STREAM_TITLE);
const isSteamLinkExe = (v) => /^steamlink\.exe$/i.test(String(v || '').split(/[\\/]/).pop());
const isSteamLinkWindow = (title, exe) => isStreamTitle(title) && isSteamLinkExe(exe);
const cloudManual = (cfg) => isStreamTitle(cfg?.window?.gameTitle) && !cfg?.log?.file;
const manualHud = (cfg, fg) => cloudManual(cfg) && fg?.poeFocused === true && fg?.via === 'Steam Link';
module.exports = { STREAM_TITLE, isStreamTitle, isSteamLinkExe, isSteamLinkWindow, cloudManual, manualHud };
