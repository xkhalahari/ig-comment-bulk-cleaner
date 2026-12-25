// ==UserScript==
// @name         IG Comment Bulk Cleaner (Sua Atividade)
// @namespace    http://tampermonkey.net/
// @version      1.3
// @description  Seleciona bolinhas circle__outline no Instagram em lote rápido e pausa para exclusão manual / Bulk-select Instagram comment checkboxes on Your Activity and pause for manual deletion / Пакетный выбор галочек комментариев в Instagram «Ваша активность»
// @author       xkhalahari
// @license      MIT
// @contributionURL     https://xkhalahari.github.io/apoio/
// @contributionAmount  R$ 5,00
// @homepageURL  https://github.com/xkhalahari/ig-comment-bulk-cleaner
// @downloadURL  https://raw.githubusercontent.com/xkhalahari/ig-comment-bulk-cleaner/main/ig-comment-bulk-cleaner.user.js
// @updateURL    https://raw.githubusercontent.com/xkhalahari/ig-comment-bulk-cleaner/main/ig-comment-bulk-cleaner.user.js
// @match        https://www.instagram.com/your_activity/interactions/comments/*
// @match        https://www.instagram.com/your_activity/interactions/comments/
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    let rodando = false;

    const painel = document.createElement('div');
    painel.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 99999;
        background: #120c14;
        color: #f5edf4;
        border: 1px solid #e11d48;
        border-radius: 12px;
        padding: 14px;
        width: 280px;
        font-family: system-ui, sans-serif;
        font-size: 13px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.6);
    `;

    painel.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 8px; color: #f43f5e;">IG Comment Cleaner v1.3</div>
        <label style="display:block; margin-bottom:4px; opacity:0.85;">Filtrar por @perfil (opcional):</label>
        <input id="ig-target-user" type="text" placeholder="ex: usuario_alvo" style="width:100%; box-sizing:border-box; padding:6px; border-radius:6px; border:1px solid #4c1d3d; background:#1c111f; color:#fff; margin-bottom:8px;" />
        <div style="display:flex; gap:8px; margin-bottom:10px;">
            <div style="flex:1;">
                <label style="display:block; margin-bottom:4px; opacity:0.85;">Qtd. no lote:</label>
                <input id="ig-batch-size" type="number" value="25" min="1" max="100" style="width:100%; box-sizing:border-box; padding:6px; border-radius:6px; border:1px solid #4c1d3d; background:#1c111f; color:#fff;" />
            </div>
            <div style="flex:1;">
                <label style="display:block; margin-bottom:4px; opacity:0.85;">Delay (ms):</label>
                <input id="ig-delay" type="number" value="100" min="0" step="50" style="width:100%; box-sizing:border-box; padding:6px; border-radius:6px; border:1px solid #4c1d3d; background:#1c111f; color:#fff;" />
            </div>
        </div>
        <div style="display:flex; gap:8px;">
            <button id="ig-btn-start" style="flex:1; padding:8px; border:none; border-radius:6px; background:#be123c; color:#fff; font-weight:600; cursor:pointer;">Selecionar lote</button>
            <button id="ig-btn-stop" style="flex:1; padding:8px; border:1px solid #52525b; border-radius:6px; background:#18181b; color:#fff; font-weight:600; cursor:pointer;">Parar</button>
        </div>
        <div id="ig-status" style="margin-top:8px; font-size:12px; color:#a992a6;">Pronto. Abra "Selecionar" na pagina.</div>
    `;
    document.body.appendChild(painel);

    const statusEl = document.getElementById('ig-status');
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    const setStatus = (msg) => { statusEl.textContent = msg; };

    function buscarBolinhas() {
        const icones = Array.from(document.querySelectorAll('div[style*="circle__outline"]'));
        return icones
            .map(icone => icone.closest('button, [role="button"], [tabindex="0"]') || icone.parentElement || icone)
            .filter((el, idx, arr) => {
                if (!el || arr.indexOf(el) !== idx) return false;
                const r = el.getBoundingClientRect();
                return r.left > 120 && r.width > 0 && r.height > 0;
            });
    }

    function clicarBolinha(el) {
        el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        el.click();
        el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
        el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    }

    async function executarLote() {
        const alvo = document.getElementById('ig-target-user').value.trim().toLowerCase().replace(/^@/, '');
        const metaLote = Math.max(1, parseInt(document.getElementById('ig-batch-size').value, 10) || 25);
        const delayInput = parseInt(document.getElementById('ig-delay').value, 10);
        const delay = Number.isNaN(delayInput) ? 100 : Math.max(0, delayInput);

        rodando = true;
        const clicados = new WeakSet();
        let selecionados = 0;
        let semNovos = 0;

        while (rodando && selecionados < metaLote) {
            const bolinhas = buscarBolinhas();

            if (bolinhas.length === 0) {
                setStatus('Nenhuma bolinha encontrada. Clique em "Selecionar" primeiro.');
                break;
            }

            let clicouNoCiclo = false;

            for (const alvoBtn of bolinhas) {
                if (!rodando || selecionados >= metaLote) break;
                if (clicados.has(alvoBtn)) continue;

                const linha = alvoBtn.closest('[role="listitem"]') || alvoBtn.parentElement?.parentElement?.parentElement;
                const textoLinha = (linha?.innerText || '').toLowerCase();
                if (alvo && !textoLinha.includes(alvo)) continue;

                alvoBtn.scrollIntoView({ behavior: 'auto', block: 'center' });
                clicarBolinha(alvoBtn);
                clicados.add(alvoBtn);
                selecionados++;
                clicouNoCiclo = true;
                setStatus(`Selecionados: ${selecionados}/${metaLote}...`);
                if (delay > 0) await sleep(delay);
            }

            if (selecionados >= metaLote) break;

            if (!clicouNoCiclo) {
                semNovos++;
                if (semNovos >= 6) {
                    setStatus(`Fim da lista ou sem correspondencias (${selecionados} marcados).`);
                    break;
                }
                window.scrollBy(0, 700);
                setStatus(`Rolando para carregar mais (${selecionados}/${metaLote})...`);
                await sleep(Math.max(delay, 800));
            } else {
                semNovos = 0;
            }
        }

        rodando = false;
        if (selecionados > 0) {
            setStatus(`Lote pronto (${selecionados} marcados). Clique em Excluir no Instagram.`);
        }
    }

    document.getElementById('ig-btn-start').addEventListener('click', () => {
        if (!rodando) executarLote();
    });

    document.getElementById('ig-btn-stop').addEventListener('click', () => {
        rodando = false;
        setStatus('Parado manualmente.');
    });
})();
