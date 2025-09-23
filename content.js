(function() {
    'use strict';

    function maskSpan(span, realNumber) {
        const wrapper = document.createElement('span');
        wrapper.className = 'masked-phone';
        wrapper.textContent = '************';

        const hidden = document.createElement('span');
        hidden.textContent = realNumber;
        hidden.style.position = 'absolute';
        hidden.style.left = '-9999px';
        wrapper.appendChild(hidden);

        span.replaceWith(wrapper);

        const parentLink = wrapper.closest('a[href^="tel:"]');
        if (parentLink) {
            parentLink.removeAttribute('href');
            parentLink.style.pointerEvents = 'none';
            parentLink.style.cursor = 'default';
        }

        const targetButton = wrapper.closest('button.ymUhCn.bINQmj.cnKsTd.Dmxgvi.APwJTj.mkRYWc.XofGvm.eohKQl.JJEUJm.NSmUEf.EGWSnd.pOovWi.WrNoSc.uikJoc.shlKBl.eltgej');
        if (targetButton) {
            targetButton.style.pointerEvents = 'none';
            targetButton.style.cursor = 'default';
        }
    }

    function maskPhoneSpans() {
        const generalSpans = document.querySelectorAll('span.pJgAug');
        generalSpans.forEach(span => {
            if (span.classList.contains('masked-phone')) return;

            let realNumber = null;
            const parentLink = span.closest('a[href^="tel:"]');
            if (parentLink) {
                const href = parentLink.getAttribute('href');
                if (href && href.startsWith('tel:')) {
                    realNumber = href.replace('tel:', '').trim();
                }
            }

            if (!realNumber) {
                const raw = span.textContent.trim();
                if (/^\+?\d[\d\s\-()]+$/.test(raw)) {
                    realNumber = raw;
                }
            }

            if (realNumber) {
                maskSpan(span, realNumber);
            }
        });

        const specificSpans = document.querySelectorAll('span.nQTIhf.gcNCn.psSvQc.pJgAug');
        specificSpans.forEach(span => {
            if (span.classList.contains('masked-phone')) return;

            const raw = span.textContent.trim();
            if (/^\+?\d[\d\s\-()]+$/.test(raw)) {
                maskSpan(span, raw);
            }
        });
    }

    function blockPhoneInput() {
        const input = document.querySelector('input[name="driver_profile.phones[0]"]');
        if (input) {
            input.style.opacity = '0';
            input.style.pointerEvents = 'none';
            input.style.userSelect = 'none';
            input.style.position = 'absolute';
            input.style.left = '-9999px';
            input.setAttribute('readonly', 'true');
            input.setAttribute('disabled', 'true');
            input.setAttribute('tabindex', '-1');
        }
    }

    function maskSipInTableCells() {
        const cells = document.querySelectorAll('td.NativeTable_td__eXkFF.AHKGfe.ifCXel.WHeBXi.BYgkNh.RenMsh.rxOjwe.LxvCei');
        cells.forEach(cell => {
            const link = cell.querySelector('a[href^="sip:"]');
            if (link) {
                const realNumber = link.textContent.trim();

                const masked = document.createElement('span');
                masked.className = 'masked-sip';
                masked.textContent = '************';

                const hidden = document.createElement('span');
                hidden.textContent = realNumber;
                hidden.style.position = 'absolute';
                hidden.style.left = '-9999px';
                masked.appendChild(hidden);

                link.replaceWith(masked);
            }
        });
    }

    function runAll() {
        maskPhoneSpans();
        blockPhoneInput();
        maskSipInTableCells();
    }

    setInterval(runAll, 200);

    const observer = new MutationObserver(() => blockPhoneInput());
    observer.observe(document.body, { childList: true, subtree: true });
})();
