# Device acceptance — v0.6.0 (all pending)
Use disposable test records, never the only copy of real data. Install from same HTTPS origin on each device. iPad role master; iPhone/Windows capture.
- [ ] Each device: install, close/reopen, verify all 16 routes, Arabic RTL, English LTR, dark/light, no horizontal clipping.
- [ ] Each device: create supplier, product, BOQ, quotation; edit, search, delete; verify linked deletion blocked.
- [ ] Each device: attach original photo and PDF, download and compare bytes/hash; repeat with representative large files.
- [ ] Each device: verify quote and landed cost manually; Excel opens with five sheets; print PDF readable.
- [ ] iPhone: export capture to Files, AirDrop to iPad without internet; import and compare records and attachment bytes.
- [ ] iPad: repeat import; no duplicate records; conflicting edits require explicit choice; older backup does not resurrect deleted record.
- [ ] iPad: export full backup to Files, copy to another device; restore in clean test profile; compare records and attachment hashes.
- [ ] iPad: export distribution; import on capture device; preserve unresolved local edits.
- [ ] Each device: reject truncated/corrupted package; verify no records changed.
- [ ] Each device: enable airplane mode (Windows disable network), close/reopen app, create records and export backup; restart device and repeat.
- [ ] Each device: update from v0.5.0 on same origin with test data; close all app windows, reopen; verify v0.6.0 and data retained.
- [ ] Each device: verify saved backup exists outside app; record available storage and maximum tested package size.
Release gate: all critical checks pass on actual devices; document failures and retest. Do not delete production browser storage to test recovery.

## RC release gates (all pending on actual devices)
- Verify successful GitHub Actions build, scanner asset download and Pages HTTPS URL.
- Fresh install: no private project data appears; create project/buildings in Settings.
- Upgrade on same origin: old records remain; restore full backup on a separate test profile.
- OCR real English, simplified Chinese, traditional Chinese and Arabic cards; QR from actual image; repeat offline after cold restart.
- Transfer original card images from iPhone to iPad and compare original bytes; test duplicate contact on separate devices (known limitation).
- Verify full backup exists outside app and restore it; never delete sole copy.
- Record device, OS/browser, test date, expected/actual result and issue. No v1.0.0 approval until critical tests pass.
