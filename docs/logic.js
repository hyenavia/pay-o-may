(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.PayOMayLogic = factory();
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    var STEP_CHOICES = {
        0: {
            save_emergency: {
                uangDelta: -300000,
                danaDelta: 300000,
                hutangDelta: 0,
                skorDelta: 2,
                sfx: 'sfx_koin',
                sprites: { left: 'billa senang.png', right: null }
            },
            keep_one: {
                uangDelta: 0,
                danaDelta: 0,
                hutangDelta: 0,
                skorDelta: 1,
                sfx: 'sfx_click',
                sprites: { left: 'billa netral.png', right: null }
            },
            buy_sneakers: {
                uangDelta: -350000,
                danaDelta: 0,
                hutangDelta: 0,
                skorDelta: 0,
                sfx: 'sfx_peringatan',
                sprites: { left: 'billa khawatir.png', right: null }
            }
        },
        1: {
            cafe_splurge: {
                uangDelta: -250000,
                danaDelta: 0,
                hutangDelta: 0,
                skorDelta: 0,
                sfx: 'sfx_koin',
                sprites: { left: 'billa senang.png', right: 'axel.png' }
            },
            cafe_tumbler: {
                uangDelta: -40000,
                danaDelta: 0,
                hutangDelta: 0,
                skorDelta: 2,
                sfx: 'sfx_koin',
                sprites: { left: 'billa netral.png', right: 'dimas netral.png' }
            },
            cafe_decline: {
                uangDelta: 0,
                danaDelta: 0,
                hutangDelta: 0,
                skorDelta: 1,
                sfx: 'sfx_click',
                sprites: { left: 'billa khawatir.png', right: 'dimas kecewa.png' }
            }
        },
        2: {
            flash_paylater: {
                uangDelta: 0,
                danaDelta: 0,
                hutangDelta: 399000,
                skorDelta: 0,
                sfx: 'sfx_peringatan',
                sprites: { left: 'billa senang.png', right: null }
            },
            flash_cash: {
                uangDelta: -399000,
                danaDelta: 0,
                hutangDelta: 0,
                skorDelta: 1,
                sfx: 'sfx_koin',
                sprites: { left: 'billa khawatir.png', right: null }
            },
            flash_wait: {
                uangDelta: 0,
                danaDelta: 0,
                hutangDelta: 0,
                skorDelta: 2,
                sfx: 'sfx_tip',
                sprites: { left: 'billa netral.png', right: null }
            }
        }
    };

    var STEP_TRANSITION_NEEDS = {
        0: 550000,
        1: 500000
    };

    function createInitialVnState() {
        return {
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
        };
    }

    /**
     * Mirrors game/script.rpy ubah_uang(): deducts from uang and moves any shortfall into hutang.
     */
    function applyCashExpense(uang, hutang, cost) {
        if (cost <= 0) {
            return { uang: uang, hutang: hutang, uangDelta: 0, overdraft: 0 };
        }
        if (uang >= cost) {
            return { uang: uang - cost, hutang: hutang, uangDelta: -cost, overdraft: 0 };
        }
        var leftover = Math.max(0, uang);
        var deficit = cost - leftover;
        return {
            uang: 0,
            hutang: hutang + deficit,
            uangDelta: -leftover,
            overdraft: deficit
        };
    }

    function applyVnChoice(state, choiceId) {
        if (!state || state.phase !== 'choice') {
            throw new Error('Invalid phase: choices can only be applied during choice phase.');
        }
        var stepMap = STEP_CHOICES[state.step];
        var rule = stepMap && stepMap[choiceId];
        if (!rule) {
            throw new Error('Invalid choice "' + choiceId + '" for step ' + state.step);
        }

        var nextUang = state.uang;
        var nextHutang = state.hutang + rule.hutangDelta;
        var effectiveUangDelta = rule.uangDelta;
        var overdraft = 0;

        if (rule.uangDelta < 0) {
            var cashResult = applyCashExpense(state.uang, nextHutang, Math.abs(rule.uangDelta));
            nextUang = cashResult.uang;
            nextHutang = cashResult.hutang;
            effectiveUangDelta = cashResult.uangDelta;
            overdraft = cashResult.overdraft;
        }

        var nextDana = state.dana + rule.danaDelta;
        var nextSkor = state.skor + rule.skorDelta;
        var lastDelta = {
            uang: effectiveUangDelta,
            dana: rule.danaDelta,
            hutang: rule.hutangDelta + overdraft,
            skor: rule.skorDelta
        };

        var nextState = {
            step: state.step,
            phase: 'reaction',
            uang: nextUang,
            dana: nextDana,
            hutang: nextHutang,
            skor: nextSkor,
            skorMax: state.skorMax,
            lastDelta: lastDelta,
            lastChoiceId: choiceId,
            history: state.history.concat([{ step: state.step, choiceId: choiceId, delta: lastDelta }])
        };

        return {
            state: nextState,
            outcomeMeta: {
                sfx: overdraft > 0 ? 'sfx_peringatan' : rule.sfx,
                overdraft: overdraft,
                sprites: rule.sprites
            }
        };
    }

    function advanceVnStep(state) {
        if (!state || state.phase !== 'reaction') {
            throw new Error('Invalid phase: can only advance after reaction phase.');
        }

        var nextStep = state.step + 1;
        var needsCost = STEP_TRANSITION_NEEDS[state.step] || 0;
        var nextUang = state.uang;
        var nextHutang = state.hutang;
        var overdraft = 0;

        if (needsCost > 0) {
            var res = applyCashExpense(state.uang, state.hutang, needsCost);
            nextUang = res.uang;
            nextHutang = res.hutang;
            overdraft = res.overdraft;
        }

        var isOutcome = nextStep >= 3;
        return {
            state: {
                step: nextStep,
                phase: isOutcome ? 'outcome' : 'choice',
                uang: nextUang,
                dana: state.dana,
                hutang: nextHutang,
                skor: state.skor,
                skorMax: state.skorMax,
                lastDelta: { uang: -needsCost, dana: 0, hutang: overdraft, skor: 0 },
                lastChoiceId: state.lastChoiceId,
                history: state.history.slice()
            },
            transitionEvent: {
                needsCost: needsCost,
                overdraft: overdraft,
                isOutcome: isOutcome
            }
        };
    }

    /**
     * Exact priority order from game/script.rpy lines 1931-1938:
     * uang <= 0 -> D; hutang > 0 -> C; uang >= 300k && dana >= 100k && pct >= 75 -> A; else -> B.
     */
    function evaluateMiniEnding(state) {
        var scorePercent = state.skorMax > 0 ? Math.floor((state.skor * 100) / state.skorMax) : 0;
        var id = 'B';

        if (state.uang <= 0) {
            id = 'D';
        } else if (state.hutang > 0) {
            id = 'C';
        } else if (state.uang >= 300000 && state.dana >= 100000 && scorePercent >= 75) {
            id = 'A';
        }

        return { id: id, scorePercent: scorePercent };
    }

    function calculateBudget(allowance) {
        var safe = Math.max(0, Math.round(Number(allowance) || 0));
        return {
            allowance: safe,
            needs: Math.round(safe * 0.5),
            wants: Math.round(safe * 0.3),
            savings: Math.round(safe * 0.2)
        };
    }

    function calculateEmergencyInterest(dana) {
        var safe = Math.max(0, Math.round(Number(dana) || 0));
        if (safe <= 0) return 0;
        return Math.max(500, Math.round(safe * 0.0025));
    }

    function transferPocket(pocketState, delta) {
        var amount = Math.round(Number(delta) || 0);
        var uangSaku = Math.max(0, Math.round(Number(pocketState && pocketState.uangSaku) || 0));
        var danaDarurat = Math.max(0, Math.round(Number(pocketState && pocketState.danaDarurat) || 0));

        if (amount === 0) {
            return { state: { uangSaku: uangSaku, danaDarurat: danaDarurat }, ok: false, reason: 'zero' };
        }
        if (amount > 0) {
            if (uangSaku < amount) {
                return { state: { uangSaku: uangSaku, danaDarurat: danaDarurat }, ok: false, reason: 'insufficient_allowance' };
            }
            return {
                state: { uangSaku: uangSaku - amount, danaDarurat: danaDarurat + amount },
                ok: true,
                reason: 'deposited'
            };
        }

        var withdraw = Math.abs(amount);
        if (danaDarurat < withdraw) {
            return { state: { uangSaku: uangSaku, danaDarurat: danaDarurat }, ok: false, reason: 'insufficient_emergency' };
        }
        return {
            state: { uangSaku: uangSaku + withdraw, danaDarurat: danaDarurat - withdraw },
            ok: true,
            reason: 'withdrawn'
        };
    }

    function calculatePayLater(principal, weeks, allowance) {
        var safePrincipal = Math.max(0, Math.round(Number(principal) || 0));
        var safeWeeks = Math.max(1, Math.min(4, Math.round(Number(weeks) || 1)));
        var safeAllowance = Math.max(1, Math.round(Number(allowance) || 2000000));
        var total = Math.round(safePrincipal * Math.pow(1.05, safeWeeks));
        var interest = total - safePrincipal;
        var allowancePercent = Math.round((total * 100) / safeAllowance);

        return {
            principal: safePrincipal,
            weeks: safeWeeks,
            total: total,
            interest: interest,
            allowancePercent: allowancePercent
        };
    }

    function formatRupiah(amount) {
        var num = Math.round(Number(amount) || 0);
        var formatted = Math.abs(num).toLocaleString('id-ID');
        return (num < 0 ? '-Rp ' : 'Rp ') + formatted;
    }

    return {
        createInitialVnState: createInitialVnState,
        applyVnChoice: applyVnChoice,
        advanceVnStep: advanceVnStep,
        evaluateMiniEnding: evaluateMiniEnding,
        calculateBudget: calculateBudget,
        calculateEmergencyInterest: calculateEmergencyInterest,
        transferPocket: transferPocket,
        calculatePayLater: calculatePayLater,
        formatRupiah: formatRupiah
    };
}));
