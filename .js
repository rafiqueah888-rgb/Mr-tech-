

// Attractive UI helper for Photo Video Editor
// This script injects a modern, beautiful floating toolbar and animated background
(() => {
    const css = `
	:root{
		--accent:#6C5CE7;
		--accent-2:#00b894;
		--bg:#0f1724;
		--panel:#0b1220aa;
		--glass: rgba(255,255,255,0.04);
	}
	.pve-overlay{position:fixed;inset:0;pointer-events:none;background:linear-gradient(120deg, rgba(108,92,231,0.08), rgba(0,184,148,0.04));backdrop-filter: blur(6px);z-index:9998}
	.pve-canvas{position:fixed;right:24px;top:24px;width:360px;max-width:calc(100% - 48px);pointer-events:auto;z-index:9999;font-family:Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto;}
	.pve-panel{background:var(--panel);border-radius:14px;padding:14px;box-shadow:0 10px 30px rgba(2,6,23,0.6);color:#e6eef8;border:1px solid rgba(255,255,255,0.03);overflow:hidden}
	.pve-title{display:flex;align-items:center;gap:10px;margin-bottom:10px}
	.pve-logo{width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,var(--accent),var(--accent-2));display:flex;align-items:center;justify-content:center;color:white;font-weight:700;box-shadow:0 6px 20px rgba(108,92,231,0.28)}
	.pve-h{font-size:15px;font-weight:600}
	.pve-sub{font-size:12px;color:rgba(230,238,248,0.75)}
	.pve-controls{display:flex;gap:8px;flex-wrap:wrap}
	.pve-btn{background:var(--glass);border:1px solid rgba(255,255,255,0.03);padding:8px 12px;border-radius:10px;color:#eaf4ff;font-weight:600;cursor:pointer;transition:transform .18s ease, box-shadow .18s ease}
	.pve-btn:hover{transform:translateY(-4px);box-shadow:0 8px 20px rgba(3,6,23,0.6)}
	.pve-range{width:100%;accent-color:var(--accent)}
	.pve-footer{display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:12px;color:rgba(230,238,248,0.7)}
	.pve-badge{background:rgba(255,255,255,0.04);padding:6px 8px;border-radius:8px}
	/* subtle animated orbs */
	.pve-orb{position:absolute;border-radius:50%;filter:blur(34px);opacity:.7;mix-blend-mode:screen}
	`;

    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.className = 'pve-overlay';
    document.body.appendChild(overlay);

    const container = document.createElement('div');
    container.className = 'pve-canvas';
    container.innerHTML = `
		<div class="pve-panel">
			<div class="pve-title">
				<div class="pve-logo">PV</div>
				<div>
					<div class="pve-h">Photo & Video Editor</div>
					<div class="pve-sub">Creative tools — fast & beautiful</div>
				</div>
			</div>
			<div class="pve-controls">
				<button class="pve-btn" data-action="import">Import</button>
				<button class="pve-btn" data-action="crop">Crop</button>
				<button class="pve-btn" data-action="filter">Filters</button>
				<button class="pve-btn" data-action="export">Export</button>
			</div>
			<div style="margin-top:12px">
				<label style="font-size:12px;color:rgba(230,238,248,0.75)">Brightness</label>
				<input type="range" min="0" max="200" value="100" class="pve-range" data-prop="brightness">
			</div>
			<div class="pve-footer">
				<div class="pve-badge">Auto save • On</div>
				<div style="opacity:.85">v1.0</div>
			</div>
		</div>
	`;
    document.body.appendChild(container);

    // Add decorative orbs
    const orb1 = document.createElement('div'); orb1.className = 'pve-orb'; orb1.style.width = '260px'; orb1.style.height = '260px'; orb1.style.left = '-80px'; orb1.style.top = '40%'; orb1.style.background = 'linear-gradient(90deg, rgba(108,92,231,0.9), rgba(0,184,148,0.6))'; overlay.appendChild(orb1);
    const orb2 = document.createElement('div'); orb2.className = 'pve-orb'; orb2.style.width = '180px'; orb2.style.height = '180px'; orb2.style.right = '-60px'; orb2.style.bottom = '10%'; orb2.style.background = 'linear-gradient(90deg, rgba(0,184,148,0.7), rgba(108,92,231,0.4))'; overlay.appendChild(orb2);

    // Simple floating animation
    const animate = (el, dx, dy, dur, delay = 0) => {
        el.animate([
            { transform: `translate(0px,0px)` },
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: `translate(0px,0px)` }
        ], { duration: dur, iterations: Infinity, easing: 'ease-in-out', delay });
    }
    animate(orb1, 40, -20, 8000);
    animate(orb2, -30, 30, 10000, 300);

    // Lightweight actions (no heavy logic) to keep UI interactive
    container.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const act = btn.getAttribute('data-action');
        // dispatch custom event so host app can handle actions
        window.dispatchEvent(new CustomEvent('pve-action', { detail: { action: act } }));
        btn.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], { duration: 240 });
    });

    container.querySelectorAll('[data-prop]').forEach(inp => {
        inp.addEventListener('input', () => {
            const prop = inp.getAttribute('data-prop');
            window.dispatchEvent(new CustomEvent('pve-change', { detail: { prop, value: inp.value } }));
        });
    });

})();

