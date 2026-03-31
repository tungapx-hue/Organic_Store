/**
 * Mini Mart - Authentication & Global Favorite System
 * Handles Login Modal, State Persistence, and Protected Actions
 */

const Auth = {
    // Simulated User Data
    user: {
        name: "Tú Nga",
        rank: "Khách hàng Thân thiết",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nga"
    },

    init() {
        this.injectModal();
        this.syncUI();
        this.initListeners();
    },

    isLoggedIn() {
        return localStorage.getItem('mini_mart_logged_in') === 'true';
    },

    login() {
        localStorage.setItem('mini_mart_logged_in', 'true');
        this.hideModal();
        this.syncUI();
        // Optional: Show success toast if available on page
        if (window.showToast) window.showToast('Đăng nhập thành công!');
        else alert('Đăng nhập thành công!');
        location.reload(); // Reload to update all components
    },

    logout() {
        localStorage.removeItem('mini_mart_logged_in');
        location.reload();
    },

    injectModal() {
        if (document.getElementById('auth-modal')) return;

        const modalHTML = `
        <div id="auth-modal" class="fixed inset-0 z-[100] hidden flex items-center justify-center bg-blue-950/40 backdrop-blur-sm transition-all duration-300 opacity-0">
            <div class="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden transform scale-95 transition-transform duration-300 relative">
                <button onclick="Auth.hideModal()" class="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                    <span class="material-symbols-outlined">close</span>
                </button>

                <div class="p-8">
                    <div class="text-center mb-8">
                        <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <span class="material-symbols-outlined text-blue-700 text-3xl">redeem</span>
                        </div>
                        <h2 class="text-2xl font-black text-blue-950 font-headline">Chào mừng trở lại!</h2>
                        <p class="text-slate-400 text-sm mt-1">Vui lòng đăng nhập để tiếp tục mua sắm.</p>
                    </div>

                    <div class="space-y-4">
                        <div class="space-y-2">
                            <label class="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Email</label>
                            <input type="email" placeholder="email@example.com" class="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-700/20 focus:bg-white transition-all outline-none">
                        </div>
                        <div class="space-y-2">
                            <label class="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Mật khẩu</label>
                            <input type="password" placeholder="••••••••" class="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-700/20 focus:bg-white transition-all outline-none">
                        </div>
                        
                        <div class="flex items-center justify-between py-2">
                            <label class="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" class="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700/20">
                                <span class="text-xs text-slate-500 font-medium group-hover:text-slate-700">Ghi nhớ tôi</span>
                            </label>
                            <a href="#" class="text-xs text-blue-700 font-bold hover:underline">Quên mật khẩu?</a>
                        </div>

                        <button onclick="Auth.login()" class="w-full py-4 bg-blue-700 text-white font-black rounded-xl hover:bg-blue-800 transition-all shadow-lg shadow-blue-700/20 active:scale-95 mt-2 font-headline">ĐĂNG NHẬP</button>
                    </div>

                    <div class="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p class="text-sm text-slate-400">Chưa có tài khoản? <a href="#" class="text-blue-700 font-bold hover:underline">Đăng ký ngay</a></p>
                    </div>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    showModal() {
        const modal = document.getElementById('auth-modal');
        const content = modal.querySelector('div');
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.add('opacity-100');
            content.classList.remove('scale-95');
            content.classList.add('scale-100');
        }, 10);
    },

    hideModal() {
        const modal = document.getElementById('auth-modal');
        const content = modal.querySelector('div');
        modal.classList.remove('opacity-100');
        content.classList.add('scale-95');
        content.classList.remove('scale-100');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    },

    syncUI() {
        const accountSection = document.querySelector('aside .mt-auto');
        if (!accountSection) return;

        if (this.isLoggedIn()) {
            accountSection.innerHTML = `
                <div class="flex items-center gap-3 mb-4">
                    <img src="${this.user.avatar}" class="w-10 h-10 rounded-full border-2 border-blue-400" alt="User">
                    <div class="overflow-hidden">
                        <p class="text-xs font-bold text-white truncate leading-none">${this.user.name}</p>
                        <p class="text-[10px] text-blue-300 uppercase mt-1 font-bold">${this.user.rank}</p>
                    </div>
                </div>
                <button onclick="Auth.logout()" class="w-full py-2 bg-red-500/20 hover:bg-red-500 text-red-200 font-bold rounded-xl text-[10px] transition-all border border-red-500/30 font-headline uppercase tracking-widest">Đăng xuất</button>
            `;
        } else {
            accountSection.innerHTML = `
                <div class="mb-4">
                    <p class="text-[10px] text-blue-300 uppercase font-bold text-center mb-2">Đăng nhập để nhận ưu đãi</p>
                    <button onclick="Auth.showModal()" class="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2">
                        <span class="material-symbols-outlined text-sm">login</span>
                        ĐĂNG NHẬP
                    </button>
                </div>
                <p class="text-[9px] text-blue-400 text-center">Hoặc <a href="#" class="text-white hover:underline">Đăng ký thành viên mới</a></p>
            `;
        }
    },

    initListeners() {
        // Global click interceptor for protected actions
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-auth="true"]');
            if (btn && !this.isLoggedIn()) {
                e.preventDefault();
                e.stopPropagation();
                this.showModal();
            }
        });

        // Initialize Favorites from LocalStorage
        const favorites = JSON.parse(localStorage.getItem('mini_mart_favorites') || '[]');
        document.querySelectorAll('.btn-favorite').forEach(btn => {
            const id = btn.dataset.id;
            if (favorites.includes(id)) {
                btn.classList.add('text-red-500', 'fill-current');
                btn.querySelector('span').classList.add('fill-1');
            }
        });
    },

    toggleFavorite(btn, productId) {
        if (!this.isLoggedIn()) {
            this.showModal();
            return;
        }

        let favorites = JSON.parse(localStorage.getItem('mini_mart_favorites') || '[]');
        const isFav = favorites.includes(productId);

        if (isFav) {
            favorites = favorites.filter(id => id !== productId);
            btn.classList.remove('text-red-500');
            btn.querySelector('span').style.fontVariationSettings = "'FILL' 0";
        } else {
            favorites.push(productId);
            btn.classList.add('text-red-500');
            btn.querySelector('span').style.fontVariationSettings = "'FILL' 1";
            
            // Redirect to favorite page as requested
            setTimeout(() => {
                const isRoot = !window.location.pathname.includes('/pages/');
                const target = isRoot ? 'pages/user/favorite.html' : 'favorite.html';
                window.location.href = target;
            }, 500);
        }

        localStorage.setItem('mini_mart_favorites', JSON.stringify(favorites));
    }
};

// Auto-init
document.addEventListener('DOMContentLoaded', () => Auth.init());
