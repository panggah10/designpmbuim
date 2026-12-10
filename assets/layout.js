/* Komponen tata letak bersama (Top Bar, Header, Footer) untuk seluruh halaman PMB UIM Yogyakarta */
(function () {
    'use strict';

    var WA_URL = 'https://wa.me/6285173298929';

    function islamicPatternSvg(id) {
        return (
            '<svg class="absolute inset-0 w-full h-full opacity-10 pointer-events-none text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
            '<pattern id="' + id + '" width="72" height="72" patternUnits="userSpaceOnUse">' +
            '<path d="M36 4 L45 27 L68 36 L45 45 L36 68 L27 45 L4 36 L27 27 Z" fill="none" stroke="currentColor" stroke-width="1"></path>' +
            '<rect x="18" y="18" width="36" height="36" fill="none" stroke="currentColor" stroke-width="0.75" transform="rotate(45 36 36)"></rect>' +
            '<circle cx="36" cy="36" r="7" fill="none" stroke="currentColor" stroke-width="0.75"></circle>' +
            '</pattern>' +
            '</defs>' +
            '<rect width="100%" height="100%" fill="url(#' + id + ')"></rect>' +
            '</svg>'
        );
    }

    function renderTopBar(mode) {
        if (mode === 'auth-mobile') return '';

        var leftText = 'Gelombang 2 dibuka • tutup [TANGGAL]';
        var rightHtml =
            '<span class="font-body text-body-sm text-light-on-primary-container">Sisa waktu pendaftaran:</span>' +
            '<span class="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-dark-on-secondary font-label text-label-sm tabular-nums">[HARI]h : [JAM]j</span>';

        if (mode === 'register') {
            leftText = 'Pendaftaran Mahasiswa Baru • Tahun Akademik [2027/2028]';
            rightHtml =
                '<span class="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-dark-on-secondary font-label text-label-sm">Gelombang 2 Dibuka</span>' +
                '<a href="' + WA_URL + '" target="_blank" rel="noopener" class="font-label text-label-sm text-white/95 hover:text-light-secondary-container underline underline-offset-4 transition-colors">Butuh bantuan?</a>';
        } else if (mode === 'dashboard') {
            leftText = 'Portal Pendaftar • Universitas Islam Mulia Yogyakarta';
            rightHtml =
                '<span class="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-dark-on-secondary font-label text-label-sm">Gelombang 2 Aktif</span>' +
                '<a href="index.html#jadwal" class="font-label text-label-sm text-white/95 hover:text-light-secondary-container underline underline-offset-4 transition-colors">Lihat Jadwal PMB</a>';
        }

        return (
            '<div class="on-dark bg-light-primary text-light-on-primary border-b-2 border-light-secondary-container px-gutter-md sm:px-gutter-lg py-2">' +
            '<div class="max-w-6xl mx-auto flex items-center justify-center sm:justify-between gap-gutter-md text-center sm:text-left">' +
            '<p class="font-body text-body-sm flex items-center justify-center sm:justify-start gap-2">' +
            '<span class="inline-block w-2 h-2 rounded-full bg-light-secondary-container shrink-0" aria-hidden="true"></span>' +
            '<span>' + leftText + '</span>' +
            '</p>' +
            '<div class="hidden sm:flex items-center gap-gutter-sm shrink-0">' + rightHtml + '</div>' +
            '</div>' +
            '</div>'
        );
    }

    function renderBrandLockup(mode) {
        var href = mode === 'landing' ? '#beranda' : 'index.html';
        var title = mode === 'dashboard' ? 'Portal Pendaftar' : 'PMB UIM Yogyakarta';
        var subtitle = mode === 'dashboard' ? 'PMB UIM Yogyakarta' : 'Penerimaan Mahasiswa Baru';
        var imgSize = mode === 'landing' ? 'h-9 lg:h-11' : 'h-9';

        return (
            '<a href="' + href + '" class="flex items-center gap-gutter-sm min-w-0">' +
            '<img src="img/logo-uim.png" alt="Logo Universitas Islam Mulia Yogyakarta" class="' + imgSize + ' w-auto object-contain shrink-0">' +
            '<span class="flex flex-col min-w-0">' +
            '<span class="font-headline text-title-md text-light-primary leading-tight truncate">' + title + '</span>' +
            '<span class="hidden sm:block font-body text-body-sm text-light-on-surface-variant truncate">' + subtitle + '</span>' +
            '</span>' +
            '</a>'
        );
    }

    function renderCenterNav(mode) {
        if (mode === 'landing') {
            return (
                '<nav aria-label="Navigasi Utama" class="hidden lg:flex items-center gap-gutter-lg">' +
                '<a href="#prodi" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">Program Studi</a>' +
                '<a href="#biaya-beasiswa" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">Biaya &amp; Beasiswa</a>' +
                '<a href="#alur" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">Alur</a>' +
                '<a href="#jadwal" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">Jadwal</a>' +
                '<a href="#faq" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">FAQ</a>' +
                '</nav>'
            );
        }
        if (mode === 'dashboard') {
            return (
                '<nav aria-label="Navigasi Portal" class="hidden lg:flex items-center gap-gutter-lg">' +
                '<a href="#status-card" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">Status</a>' +
                '<a href="#tahapan" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">Tahapan</a>' +
                '<a href="#dokumen" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">Dokumen</a>' +
                '<a href="index.html#faq" class="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">FAQ PMB</a>' +
                '</nav>'
            );
        }
        return '';
    }

    function renderRightActions(mode) {
        if (mode === 'landing') {
            return (
                '<div class="flex items-center gap-gutter-xs sm:gap-gutter-md shrink-0">' +
                '<a href="login.html" class="hidden lg:inline font-label text-label-lg text-light-primary hover:underline underline-offset-4">Masuk Portal</a>' +
                '<a href="register.html" class="inline-flex items-center justify-center px-gutter-md lg:px-gutter-lg py-2 lg:py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change">' +
                '<span class="font-label text-label-lg"><span class="sm:hidden">Daftar</span><span class="hidden sm:inline">Daftar Sekarang</span></span>' +
                '</a>' +
                '<button type="button" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Buka menu" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change">' +
                '<span class="material-symbols-outlined" aria-hidden="true">menu</span>' +
                '</button>' +
                '</div>'
            );
        }
        if (mode === 'register') {
            return (
                '<div class="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">' +
                '<a href="index.html" class="hidden md:inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors">' +
                '<span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>Beranda' +
                '</a>' +
                '<span class="hidden sm:inline font-body text-body-md text-light-on-surface-variant">Sudah punya akun?</span>' +
                '<a href="login.html" class="inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors">Masuk</a>' +
                '</div>'
            );
        }
        if (mode === 'dashboard') {
            return (
                '<div class="flex items-center gap-gutter-sm shrink-0">' +
                '<span class="flex items-center gap-gutter-sm">' +
                '<span data-initials class="w-9 h-9 rounded-full bg-light-primary text-light-on-primary ring-2 ring-light-secondary-container flex items-center justify-center font-label text-label-lg" aria-hidden="true">CM</span>' +
                '<span data-out="nama" class="hidden md:block font-label text-label-lg text-light-on-surface max-w-[200px] truncate"></span>' +
                '</span>' +
                '<button type="button" id="btn-keluar" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors">' +
                '<span class="material-symbols-outlined text-title-md" aria-hidden="true">logout</span><span class="hidden sm:inline">Keluar</span><span class="sm:hidden sr-only">Keluar</span>' +
                '</button>' +
                '</div>'
            );
        }
        if (mode === 'auth-mobile') {
            return (
                '<div class="flex items-center gap-gutter-sm shrink-0">' +
                '<a href="register.html" class="inline-flex items-center justify-center px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">Daftar</a>' +
                '</div>'
            );
        }
        return '';
    }

    function renderMobileMenu(mode) {
        if (mode !== 'landing') return '';
        return (
            '<div id="mobile-menu" class="hidden lg:hidden absolute inset-x-0 top-full bg-light-surface-container-lowest border-b border-light-outline-variant shadow-md">' +
            '<nav aria-label="Navigasi Seluler" class="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-sm flex flex-col">' +
            '<a href="#prodi" class="px-gutter-sm py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Program Studi</a>' +
            '<a href="#biaya-beasiswa" class="px-gutter-sm py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Biaya &amp; Beasiswa</a>' +
            '<a href="#alur" class="px-gutter-sm py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Alur Pendaftaran</a>' +
            '<a href="#jadwal" class="px-gutter-sm py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Jadwal Gelombang</a>' +
            '<a href="#faq" class="px-gutter-sm py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">FAQ</a>' +
            '<div class="my-gutter-xs border-t border-light-outline-variant"></div>' +
            '<a href="login.html" class="px-gutter-sm py-3 rounded-md font-label text-label-lg text-light-primary hover:bg-light-surface-container-low">Masuk Portal</a>' +
            '</nav>' +
            '</div>'
        );
    }

    function bindLandingMenu(root) {
        var btn = root.querySelector('#menu-toggle');
        var menu = root.querySelector('#mobile-menu');
        if (!btn || !menu) return;
        var icon = btn.querySelector('.material-symbols-outlined');
        function setOpen(open) {
            menu.classList.toggle('hidden', !open);
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
            if (icon) icon.textContent = open ? 'close' : 'menu';
        }
        btn.addEventListener('click', function () { setOpen(menu.classList.contains('hidden')); });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !menu.classList.contains('hidden')) { setOpen(false); btn.focus(); }
        });
        window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) {
            if (e.matches) setOpen(false);
        });
    }

    class PmbHeader extends HTMLElement {
        connectedCallback() {
            if (this._rendered) return;
            this._rendered = true;
            var mode = this.getAttribute('mode') || 'landing';
            var headerHeight = mode === 'landing' ? 'h-16 lg:h-20' : 'h-16';
            var stickyClass = mode === 'auth-mobile' ? '' : 'sticky top-0 z-30 ';

            if (mode !== 'auth-mobile') {
                this.className = 'contents';
            }

            this.innerHTML =
                renderTopBar(mode) +
                '<header class="' + stickyClass + 'bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md sm:px-gutter-lg">' +
                '<div class="max-w-6xl mx-auto ' + headerHeight + ' flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">' +
                renderBrandLockup(mode) +
                renderCenterNav(mode) +
                renderRightActions(mode) +
                '</div>' +
                renderMobileMenu(mode) +
                '</header>';

            if (mode === 'landing') {
                bindLandingMenu(this);
            }
        }
    }

    class PmbFooter extends HTMLElement {
        connectedCallback() {
            if (this._rendered) return;
            this._rendered = true;
            var mode = this.getAttribute('mode') || 'portal';

            if (mode === 'auth') {
                this.innerHTML =
                    '<footer class="px-gutter-md sm:px-gutter-lg py-gutter-md border-t border-light-outline-variant bg-light-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">' +
                    '<span>Butuh bantuan? <a href="' + WA_URL + '" target="_blank" rel="noopener" class="text-light-primary font-label underline underline-offset-2">Hubungi admisi lewat WhatsApp</a></span>' +
                    '<span>© 2026 PMB Universitas Islam Mulia Yogyakarta</span>' +
                    '</footer>';
                return;
            }

            var prefix = mode === 'landing' ? '' : 'index.html';
            var bottomPad = mode === 'landing' ? 'pb-28' : 'pb-10';

            this.className = 'block mt-auto';
            this.innerHTML =
                '<footer class="on-dark bg-[#00292C] text-light-inverse-on-surface border-t-4 border-light-secondary-container px-gutter-md sm:px-gutter-lg pt-10 lg:pt-section ' + bottomPad + '">' +
                '<div class="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg lg:gap-gutter-xl">' +
                '<div class="flex flex-col gap-gutter-xs">' +
                '<div class="flex items-center gap-2 mb-1">' +
                '<span class="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0"><img src="img/logo-uim.png" alt="" class="h-5 w-auto"></span>' +
                '<h3 class="font-headline text-title-md text-white">Universitas Islam Mulia Yogyakarta</h3>' +
                '</div>' +
                '<p class="font-body text-body-md text-white/75">Jl. Wates Km 7, Bantul, Daerah Istimewa Yogyakarta</p>' +
                '<a href="https://maps.app.goo.gl/5EgDNUsGJ2Z4ZF7B7" target="_blank" class="inline-flex items-center gap-1 font-label text-label-md text-light-secondary-container hover:text-brand-mustard underline underline-offset-4 self-start">' +
                '<span class="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>' +
                '<span>Buka di Google Maps</span>' +
                '</a>' +
                '</div>' +

                '<div class="flex flex-col gap-gutter-xs">' +
                '<span class="font-label text-label-md text-light-secondary-container uppercase tracking-wide">Kontak Admisi</span>' +
                '<a href="' + WA_URL + '" target="_blank" rel="noopener" class="font-body text-body-md text-white/80 hover:text-white hover:underline underline-offset-4 self-start">WhatsApp: 0851-7329-8929</a>' +
                '<a href="mailto: admisi@uim-yogya.ac.id" class="font-body text-body-md text-white/80 hover:text-white hover:underline underline-offset-4 self-start">Email: admisi@uim-yogya.ac.id</a>' +
                '</div>' +

                '<div class="flex flex-col gap-gutter-xs">' +
                '<span class="font-label text-label-md text-light-secondary-container uppercase tracking-wide">Tautan Cepat</span>' +
                '<a href="' + prefix + '#prodi" class="font-body text-body-md text-white/80 hover:text-white">Program Studi</a>' +
                '<a href="' + prefix + '#biaya-beasiswa" class="font-body text-body-md text-white/80 hover:text-white">Biaya &amp; Beasiswa</a>' +
                '<a href="' + prefix + '#alur" class="font-body text-body-md text-white/80 hover:text-white">Alur Pendaftaran</a>' +
                '<a href="' + prefix + '#faq" class="font-body text-body-md text-white/80 hover:text-white">FAQ</a>' +
                '</div>' +

                '<div class="flex flex-col gap-gutter-sm">' +
                '<span class="font-label text-label-md text-light-secondary-container uppercase tracking-wide">Ikuti Kami</span>' +
                '<div class="flex items-center gap-gutter-md">' +
                '<a href="https://www.instagram.com/uim_yogya/" target="_blank" aria-label="Instagram UIM Yogyakarta" class="text-white/85 hover:text-light-secondary-container transition-colors">' +
                '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg>' +
                '</a>' +
                '<a href="https://www.tiktok.com/@uim_yogya" target="_blank" aria-label="TikTok UIM Yogyakarta" class="text-white/85 hover:text-light-secondary-container transition-colors">' +
                '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>' +
                '</a>' +
                '<a href="https://www.youtube.com/@uimyogya" target="_blank" aria-label="YouTube UIM Yogyakarta" class="text-white/85 hover:text-light-secondary-container transition-colors">' +
                '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"></polygon></svg>' +
                '</a>' +
                '</div>' +
                '<p class="font-body text-body-sm text-white/60 mt-1">© 2026 PMB Universitas Islam Mulia Yogyakarta</p>' +
                '</div>' +
                '</div>' +
                '</footer>';
        }
    }

    if (!customElements.get('pmb-header')) {
        customElements.define('pmb-header', PmbHeader);
    }
    if (!customElements.get('pmb-footer')) {
        customElements.define('pmb-footer', PmbFooter);
    }

    globalThis.PMBLayout = {
        islamicPatternSvg: islamicPatternSvg
    };
})();
