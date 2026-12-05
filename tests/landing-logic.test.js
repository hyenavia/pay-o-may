'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const {
    createInitialVnState,
    applyVnChoice,
    advanceVnStep,
    evaluateMiniEnding,
    calculateBudget,
    calculateEmergencyInterest,
    transferPocket,
    calculatePayLater,
    formatRupiah
} = require('../docs/logic.js');

test('createInitialVnState returns expected starting state', () => {
    const state = createInitialVnState();
    assert.deepEqual(state, {
        step: 0,
        phase: 'choice',
        uang: 2000000,
        dana: 0,
        hutang: 0,
        skor: 0,
        skorMax: 6,
        lastDelta: { uang: 0, dana: 0, hutang: 0, skor: 0 },
        lastChoiceId: null,
        history: []
    });
});

test('Mini-VN path reaches Ending A (Bendahara Handal)', () => {
    let s = createInitialVnState();
    ({ state: s } = applyVnChoice(s, 'save_emergency'));
    assert.equal(s.phase, 'reaction');
    assert.equal(s.uang, 1700000);
    assert.equal(s.dana, 300000);
    assert.equal(s.skor, 2);

    ({ state: s } = advanceVnStep(s));
    assert.equal(s.step, 1);
    assert.equal(s.phase, 'choice');
    assert.equal(s.uang, 1150000);

    ({ state: s } = applyVnChoice(s, 'cafe_tumbler'));
    assert.equal(s.uang, 1110000);
    assert.equal(s.skor, 4);

    ({ state: s } = advanceVnStep(s));
    assert.equal(s.step, 2);
    assert.equal(s.uang, 610000);

    ({ state: s } = applyVnChoice(s, 'flash_wait'));
    assert.equal(s.uang, 610000);
    assert.equal(s.skor, 6);

    ({ state: s } = advanceVnStep(s));
    assert.equal(s.step, 3);
    assert.equal(s.phase, 'outcome');

    const ending = evaluateMiniEnding(s);
    assert.equal(ending.id, 'A');
    assert.equal(ending.scorePercent, 100);
});

test('Mini-VN path reaches Ending B (Selamat Sampai Akhir Bulan)', () => {
    let s = createInitialVnState();
    ({ state: s } = applyVnChoice(s, 'keep_one'));
    ({ state: s } = advanceVnStep(s));
    ({ state: s } = applyVnChoice(s, 'cafe_tumbler'));
    ({ state: s } = advanceVnStep(s));
    ({ state: s } = applyVnChoice(s, 'flash_cash'));
    ({ state: s } = advanceVnStep(s));

    assert.equal(s.uang, 511000);
    assert.equal(s.dana, 0);
    assert.equal(s.hutang, 0);
    assert.equal(evaluateMiniEnding(s).id, 'B');
});

test('Mini-VN path reaches Ending C (Terjerat PayLater)', () => {
    let s = createInitialVnState();
    ({ state: s } = applyVnChoice(s, 'save_emergency'));
    ({ state: s } = advanceVnStep(s));
    ({ state: s } = applyVnChoice(s, 'cafe_tumbler'));
    ({ state: s } = advanceVnStep(s));
    ({ state: s } = applyVnChoice(s, 'flash_paylater'));
    ({ state: s } = advanceVnStep(s));

    assert.equal(s.uang, 610000);
    assert.equal(s.hutang, 399000);
    assert.equal(evaluateMiniEnding(s).id, 'C');
});

test('Mini-VN Step 2 cash overdraft clamps uang to 0, shifts deficit to hutang, and evaluates Ending D', () => {
    let s = createInitialVnState();
    ({ state: s } = applyVnChoice(s, 'buy_sneakers')); // -350k => 1.65M
    ({ state: s } = advanceVnStep(s));                // -550k => 1.10M
    ({ state: s } = applyVnChoice(s, 'cafe_splurge')); // -250k => 850k
    ({ state: s } = advanceVnStep(s));                // -500k => 350k
    ({ state: s } = applyVnChoice(s, 'flash_cash'));   // -399k => uang 0, hutang 49k

    assert.equal(s.uang, 0);
    assert.equal(s.hutang, 49000);

    ({ state: s } = advanceVnStep(s));
    assert.equal(evaluateMiniEnding(s).id, 'D');
});

test('applyVnChoice rejects invalid choiceId or wrong phase', () => {
    const s = createInitialVnState();
    assert.throws(() => applyVnChoice(s, 'invalid_choice'), /Invalid choice/);

    const { state: reactionState } = applyVnChoice(s, 'keep_one');
    assert.throws(() => applyVnChoice(reactionState, 'cafe_tumbler'), /Invalid phase/);
});

test('calculateBudget computes 50/30/20 split accurately', () => {
    assert.deepEqual(calculateBudget(2000000), {
        allowance: 2000000,
        needs: 1000000,
        wants: 600000,
        savings: 400000
    });
});

test('transferPocket enforces two-way bounds and calculates digital bank weekly interest', () => {
    let pocket = { uangSaku: 2000000, danaDarurat: 0 };
    assert.equal(calculateEmergencyInterest(0), 0);

    let res = transferPocket(pocket, 100000);
    assert.equal(res.ok, true);
    assert.deepEqual(res.state, { uangSaku: 1900000, danaDarurat: 100000 });
    assert.equal(calculateEmergencyInterest(res.state.danaDarurat), 500);

    res = transferPocket({ uangSaku: 1600000, danaDarurat: 400000 }, 100000);
    assert.equal(calculateEmergencyInterest(500000), 1250);

    const overWithdraw = transferPocket(pocket, -50000);
    assert.equal(overWithdraw.ok, false);
    assert.deepEqual(overWithdraw.state, pocket);

    const overDeposit = transferPocket({ uangSaku: 40000, danaDarurat: 1960000 }, 50000);
    assert.equal(overDeposit.ok, false);
});

test('calculatePayLater computes 5% weekly compound interest and next-month impact %', () => {
    const res = calculatePayLater(399000, 4, 2000000);
    assert.deepEqual(res, {
        principal: 399000,
        weeks: 4,
        total: 484987,
        interest: 85987,
        allowancePercent: 24
    });
});

test('formatRupiah formats positive and negative Rupiah values cleanly', () => {
    assert.equal(formatRupiah(2000000), 'Rp 2.000.000');
    assert.equal(formatRupiah(-50000), '-Rp 50.000');
    assert.equal(formatRupiah(0), 'Rp 0');
});


test('docs/script.js exports complete bilingual translations and valid image assets for docs/index.html', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'docs', 'index.html'), 'utf8');
    const dataKeys = [...new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]))];
    assert.ok(dataKeys.length > 0, 'Expected data-i18n keys in docs/index.html');

    const { translations, vnScenes, vnOutcomes, contactProfiles, estatementPresets } = require('../docs/script.js');

    assert.ok(translations && translations.id && translations.en, 'Missing translations.id/en exports');
    assert.deepEqual(Object.keys(translations.id).sort(), Object.keys(translations.en).sort());

    for (const key of dataKeys) {
        assert.ok(key in translations.id, `Missing ID translation for "${key}"`);
        assert.ok(key in translations.en, `Missing EN translation for "${key}"`);
    }

    assert.match(translations.id.hero_badge, /0\.3\.114/);
    assert.match(translations.en.hero_badge, /0\.3\.114/);
    assert.ok('sfx_on' in translations.id && 'sfx_on' in translations.en);

    for (const lang of ['id', 'en']) {
        assert.equal(vnScenes[lang].length, 3);
        for (const scene of vnScenes[lang]) {
            assert.ok(fs.existsSync(path.join(__dirname, '..', 'docs', scene.bg)), `Missing bg: ${scene.bg}`);
            if (scene.leftSprite) {
                assert.ok(fs.existsSync(path.join(__dirname, '..', 'docs', scene.leftSprite)), `Missing leftSprite: ${scene.leftSprite}`);
            }
            if (scene.rightSprite) {
                assert.ok(fs.existsSync(path.join(__dirname, '..', 'docs', scene.rightSprite)), `Missing rightSprite: ${scene.rightSprite}`);
            }
            assert.equal(scene.choices.length, 3);
        }
        for (const endId of ['A', 'B', 'C', 'D']) {
            assert.ok(vnOutcomes[lang][endId], `Missing vnOutcomes.${lang}.${endId}`);
            assert.ok(estatementPresets[lang][endId], `Missing estatementPresets.${lang}.${endId}`);
        }
    }

    for (const charKey of ['billa', 'axel', 'michelle', 'mama']) {
        const profile = contactProfiles[charKey];
        assert.ok(profile, `Missing contactProfiles.${charKey}`);
        for (const mood of ['senang', 'netral', 'khawatir', 'kecewa']) {
            const imgPath = profile.sprites[mood];
            assert.ok(imgPath && fs.existsSync(path.join(__dirname, '..', 'docs', imgPath)), `Missing ${charKey}.${mood}: ${imgPath}`);
            assert.ok(profile.quotes.id[mood] && profile.quotes.en[mood], `Missing quote for ${charKey}.${mood}`);
        }
    }
});


function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return [0, 2, 4].map(i => parseInt(clean.slice(i, i + 2), 16) / 255);
}

function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
    const l1 = luminance(hexA);
    const l2 = luminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test('Minimal Dark theme meets WCAG AA 4.5:1 contrast for primary text, accent pills, semantic mint, and airy glass', () => {
    const css = fs.readFileSync(path.join(__dirname, '..', 'docs', 'style.css'), 'utf8');
    const blockMatch = css.match(/:root\s*\{([\s\S]*?)\}/);
    assert.ok(blockMatch, 'Root Minimal Dark theme block missing');
    const block = blockMatch[1];
    const getHex = (token) => {
        const m = block.match(new RegExp(`${token}:\\s*(#[0-9a-fA-F]{6})`));
        assert.ok(m, `Missing hex token ${token}`);
        return m[1];
    };
    const compositeOver = (fgRgb, alpha, bgHex) => {
        const [br, bg, bb] = hexToRgb(bgHex).map(v => Math.round(v * 255));
        const r = Math.round(fgRgb[0] * alpha + br * (1 - alpha));
        const g = Math.round(fgRgb[1] * alpha + bg * (1 - alpha));
        const b = Math.round(fgRgb[2] * alpha + bb * (1 - alpha));
        return `#${[r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')}`;
    };

    const primaryTextContrast = contrastRatio(getHex('--text-main'), getHex('--bg-surface'));
    const mutedTextContrast = contrastRatio(getHex('--text-muted'), getHex('--bg-band'));
    const accentContrast = contrastRatio(getHex('--accent-ink'), getHex('--accent'));
    const mintOnBgContrast = contrastRatio(getHex('--accent-mint'), getHex('--accent-mint-bg'));
    const airyGlassComposite = compositeOver([19, 28, 49], 0.42, getHex('--bg-canvas'));
    const mutedOnAiryGlass = contrastRatio(getHex('--text-muted'), airyGlassComposite);
    assert.ok(primaryTextContrast >= 4.5, `Expected --text-main on --bg-surface >= 4.5:1, got ${primaryTextContrast.toFixed(2)}:1`);
    assert.ok(mutedTextContrast >= 4.5, `Expected --text-muted on --bg-band >= 4.5:1, got ${mutedTextContrast.toFixed(2)}:1`);
    assert.ok(accentContrast >= 4.5, `Expected --accent-ink on --accent >= 4.5:1, got ${accentContrast.toFixed(2)}:1`);
    assert.ok(mintOnBgContrast >= 4.5, `Expected --accent-mint on --accent-mint-bg >= 4.5:1, got ${mintOnBgContrast.toFixed(2)}:1`);
    assert.ok(mutedOnAiryGlass >= 4.5, `Expected --text-muted on Airy 42% glass >= 4.5:1, got ${mutedOnAiryGlass.toFixed(2)}:1`);
});

test('Mobile 360px layout stacks .vn-hud statically so stage overlays never collide', () => {
    const css = fs.readFileSync(path.join(__dirname, '..', 'docs', 'style.css'), 'utf8');
    const mobileMatch = css.match(/@media\s*\(max-width:\s*680px\)\s*\{([\s\S]*)\}\s*$/);
    assert.ok(mobileMatch, 'Missing max-width: 680px media block');
    assert.match(mobileMatch[1], /\.vn-hud\s*\{[\s\S]*position:\s*static;/);
});

test('Flash Sale store header and PayLater rate badge use data-i18n attributes in both languages', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'docs', 'index.html'), 'utf8');
    const { translations } = require('../docs/script.js');

    assert.match(html, /data-i18n="vn_phone_store"/);
    assert.match(html, /data-i18n="pl_rate_badge"/);
    assert.ok(translations.id.vn_phone_store && translations.en.vn_phone_store);
    assert.ok(translations.id.pl_rate_badge && translations.en.pl_rate_badge);
    assert.notEqual(translations.id.vn_phone_store, translations.en.vn_phone_store);
    assert.notEqual(translations.id.pl_rate_badge, translations.en.pl_rate_badge);
});
