'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { STREAM_TITLE, isSteamLinkWindow, cloudManual, manualHud } = require('../main/src/app/cloud-session.cjs');
test('only verified PoE2 Steam Link window is accepted', () => {
  assert.equal(isSteamLinkWindow(STREAM_TITLE, 'C:\\Steam Link\\SteamLink.exe'), true);
  assert.equal(isSteamLinkWindow(' Path of Exile 2 [Streaming] ', 'STEAMLINK.EXE'), true);
  assert.equal(isSteamLinkWindow(STREAM_TITLE, 'firefox.exe'), false);
  assert.equal(isSteamLinkWindow('Other Game [Streaming]', 'SteamLink.exe'), false);
  assert.equal(isSteamLinkWindow('Steam Link', 'SteamLink.exe'), false);
});
test('manual HUD needs the verified foreground and no explicitly selected log', () => {
  const cfg = { window: {gameTitle: STREAM_TITLE}, hud:{hideOutsideCampaign:true},log:{file:null} };
  assert.equal(cloudManual(cfg), true);
  assert.equal(manualHud(cfg,{poeFocused:true,via:'Steam Link'}), true);
  assert.equal(manualHud(cfg,{poeFocused:false,via:'Steam Link'}), false);
  assert.equal(manualHud(cfg,{poeFocused:true,via:'só título'}), false);
  assert.equal(manualHud({...cfg,log:{file:'C:/remote/Client.txt'}},{poeFocused:true,via:'Steam Link'}), false);
});
