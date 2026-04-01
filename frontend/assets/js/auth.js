/**
 * Mini Mart - Authentication & Global Favorite System
 * Handles Login Redirect, State Persistence, and Protected Actions
 */

const Auth = {
    // Simulated User Data (loaded from localStorage after login)
    get user() {
        const name = localStorage.getItem('mini_mart_user_name') || 'Tú Nga';
        return {
            name: name,
            rank: "Khách hàng Thân thiết",
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`
        };
    },

    init() {
        this.syncUI();
        this.initListeners();
    },

    isLoggedIn() {
        return localStorage.getItem('mini_mart_logged_in') === 'true';
    },

    /**
     * Redirect to login page, preserving the current page as returnUrl
     */
    redirectToLogin() {
        const currentPage = window.location.href;
        const loginPath = this.getLoginPath();
        window.location.href = loginPath + '?redirect=1&returnUrl=' + encodeURIComponent(currentPage);
    },

    /**
     * Compute the relative path to login.html based on current page location
     */
    getLoginPath() {
        const path = window.location.pathname;
        // If we're in /pages/ or /pages/user/ or similar subdirectory
        if (path.includes('/pages/user/')) {
            return 'login.html';
        } else if (path.includes('/pages/')) {
            return 'user/login.html';
        } else {
            // Root level or other
            return 'pages/user/login.html';
        }
    },

    logout() {
        localStorage.removeItem('mini_mart_logged_in');
        localStorage.removeItem('mini_mart_user_name');
        location.reload();
    },

    syncUI() {
        const accountSection = document.querySelector('aside .mt-auto');
        if (!accountSection) return;

        if (this.isLoggedIn()) {
            const user = this.user;
            accountSection.innerHTML = `
                <div class="flex items-center gap-3 mb-4">
                    <img src="${user.avatar}" class="w-10 h-10 rounded-full border-2 border-blue-400" alt="User">
                    <div class="overflow-hidden">
                        <p class="text-xs font-bold text-white truncate leading-none">${user.name}</p>
                        <p class="text-[10px] text-blue-300 uppercase mt-1 font-bold">${user.rank}</p>
                    </div>
                </div>
                <button onclick="Auth.logout()" class="w-full py-2 bg-red-500/20 hover:bg-red-500 text-red-200 font-bold rounded-xl text-[10px] transition-all border border-red-500/30 font-headline uppercase tracking-widest">Đăng xuất</button>
            `;
        } else {
            accountSection.innerHTML = `
                <div class="mb-4">
                    <p class="text-[10px] text-blue-300 uppercase font-bold text-center mb-2">Đăng nhập để nhận ưu đãi</p>
                    <button onclick="Auth.redirectToLogin()" class="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2">
                        <span class="material-symbols-outlined text-sm" style="font-size:16px!important;">login</span>
                        ĐĂNG NHẬP
                    </button>
                </div>
                <p class="text-[9px] text-blue-400 text-center">Hoặc <button onclick="Auth.redirectToRegister()" class="text-white hover:underline font-bold bg-transparent border-none cursor-pointer p-0">Đăng ký thành viên mới</button></p>
            `;
        }
    },

    redirectToRegister() {
        const currentPage = window.location.href;
        const loginPath = this.getLoginPath();
        window.location.href = loginPath + '?redirect=1&tab=register&returnUrl=' + encodeURIComponent(currentPage);
    },

    initListeners() {
        // Global click interceptor for protected actions
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-auth="true"]');
            if (btn && !this.isLoggedIn()) {
                e.preventDefault();
                e.stopPropagation();
                this.redirectToLogin();
            }
        });

        // Initialize Favorites from LocalStorage
        const favorites = JSON.parse(localStorage.getItem('mini_mart_favorites') || '[]');
        document.querySelectorAll('[data-fav-id]').forEach(btn => {
            const id = btn.dataset.favId;
            if (favorites.includes(id)) {
                btn.classList.add('text-red-500');
                const icon = btn.querySelector('span');
                if (icon) icon.style.fontVariationSettings = "'FILL' 1";
            }
        });

        // Also handle classic .btn-favorite for older code
        document.querySelectorAll('.btn-favorite').forEach(btn => {
            const id = btn.dataset.id;
            if (favorites.includes(id)) {
                btn.classList.add('text-red-500', 'fill-current');
                const icon = btn.querySelector('span');
                if (icon) icon.style.fontVariationSettings = "'FILL' 1";
            }
        });
    },

    toggleFavorite(btn, productId) {
        if (!this.isLoggedIn()) {
            this.redirectToLogin();
            return;
        }

        let favorites = JSON.parse(localStorage.getItem('mini_mart_favorites') || '[]');
        const isFav = favorites.includes(productId);

        if (isFav) {
            favorites = favorites.filter(id => id !== productId);
            btn.classList.remove('text-red-500');
            const icon = btn.querySelector('span');
            if (icon) icon.style.fontVariationSettings = "'FILL' 0";
        } else {
            favorites.push(productId);
            btn.classList.add('text-red-500');
            const icon = btn.querySelector('span');
            if (icon) icon.style.fontVariationSettings = "'FILL' 1";
        }

        localStorage.setItem('mini_mart_favorites', JSON.stringify(favorites));
    }
};

// Auto-init
document.addEventListener('DOMContentLoaded', () => Auth.init());
