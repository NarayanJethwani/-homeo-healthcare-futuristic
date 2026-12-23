/* Public clinic guide: replay approved first-party speech assets, never synthesize visitor text. */
(function (window) {
    'use strict';
    const pack = window.LUCY_MITHI_PACK?.clips || {};
    let playing = null;
    let generation = 0;

    function stop() {
        generation++;
        if (!playing) return;
        const old = playing;
        playing = null;
        old.onplaying = old.onended = old.onerror = null;
        old.pause();
        old.removeAttribute('src');
        old.load();
    }

    function pathsFor(text, lang) {
        const clips = pack[lang];
        if (!clips || typeof text !== 'string') return [];
        // Clinic reply combines fixed phrases with optional action links.
        const parts = text.split(/<br\s*\/?\s*>\s*<br\s*\/?\s*>/gi)
            .map(p => p.trim()).filter(p => p && !/^<a\b[^>]*>[^<]*<\/a>$/i.test(p));
        if (!parts.length) return [];
        const paths = parts.map(part => Object.prototype.hasOwnProperty.call(clips, part) ? clips[part] : null);
        const valid = /^\/lucy\/voice\/mithi\/(en|hi|mr)-(welcome|locations|book|plans|offline)\.mp3$/;
        return paths.every(path => typeof path === 'string' && valid.test(path)) ? paths : [];
    }

    function hasLanguage(lang) {
        return !!pack[lang] && Object.keys(pack[lang]).length === 5;
    }

    function speak(text, lang, rate, hooks) {
        stop();
        const paths = pathsFor(text, lang);
        if (!paths.length || typeof window.Audio !== 'function') return false;
        const token = generation;
        let index = 0;
        let began = false;

        function fail() {
            if (token !== generation) return;
            stop();
            hooks.onEnd?.();
            hooks.onError?.();
        }

        function next() {
            if (token !== generation) return;
            if (index >= paths.length) {
                playing = null;
                hooks.onEnd?.();
                return;
            }
            const audio = new window.Audio(paths[index++]);
            playing = audio;
            audio.playbackRate = rate;
            audio.onplaying = () => {
                if (token === generation && !began) {
                    began = true;
                    hooks.onStart?.();
                }
            };
            audio.onended = next;
            audio.onerror = fail;
            try { Promise.resolve(audio.play()).catch(fail); } catch (_) { fail(); }
        }
        next();
        return true;
    }

    window.LucyMithiPlayer = { speak, stop, hasLanguage, voiceName: window.LUCY_MITHI_PACK?.voice || 'Mithi' };
})(window);
