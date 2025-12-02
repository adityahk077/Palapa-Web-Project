export function renderHome() {
    return `
        <section id="beranda" class="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-800 to-emerald-700 text-white">
            <div class="text-center px-4">
                <h1 class="text-4xl md:text-6xl font-bold mb-6">PALAPA</h1>
                <p class="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
                    Pecinta Alam Politeknik Pajajaran - Mencetak Generasi Pecinta Alam yang Berkarakter
                </p>
                <div class="flex flex-col sm:flex-row justify-center gap-4">
                    <a href="#tentang" class="btn btn-primary">Tentang Kami</a>
                    <a href="#ekspedisi" class="btn btn-outline">Lihat Ekspedisi</a>
                </div>
            </div>
        </section>
    `;
}
