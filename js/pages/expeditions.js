import { expeditions } from '../../data/expeditions.js';

export function renderExpeditions() {
    return `
        <section id="ekspedisi" class="py-20 px-4 sm:px-6 lg:px-8">
            <div class="max-w-7xl mx-auto">
                <div class="text-center mb-12">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ekspedisi</h2>
                    <div class="w-24 h-1 bg-primary mx-auto"></div>
                    <p class="mt-4 text-gray-600 max-w-2xl mx-auto">Perjalanan dan petualangan yang telah kami lakukan</p>
                </div>
                
                <div class="mb-8">
                    <input type="text" id="searchExpedition" 
                           class="w-full max-w-md mx-auto p-2 border rounded-lg" 
                           placeholder="Cari ekspedisi...">
                </div>
                
                <div class="overflow-x-auto">
                    <table class="min-w-full bg-white rounded-lg overflow-hidden">
                        <thead class="bg-green-800 text-white">
                            <tr>
                                <th class="py-3 px-4 text-left">No</th>
                                <th class="py-3 px-4 text-left">Tempat</th>
                                <th class="py-3 px-4 text-left">Tanggal</th>
                                <th class="py-3 px-4 text-left">Keterangan</th>
                                <th class="py-3 px-4 text-left">Dokumentasi</th>
                            </tr>
                        </thead>
                        <tbody id="expeditionsTable" class="divide-y divide-gray-200">
                            ${renderExpeditionsList()}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    `;
}

function renderExpeditionsList(filteredExpeditions = null) {
    const expeditionsToRender = filteredExpeditions || expeditions;
    return expeditionsToRender.map((expedition, index) => `
        <tr class="hover:bg-gray-50">
            <td class="py-4 px-4">${index + 1}</td>
            <td class="py-4 px-4 font-medium">${expedition.place}</td>
            <td class="py-4 px-4">${expedition.date}</td>
            <td class="py-4 px-4">${expedition.description}</td>
            <td class="py-4 px-4">
                <a href="#" class="gallery-image text-primary hover:underline" 
                   data-src="${expedition.image}" 
                   data-caption="${expedition.place} - ${expedition.description}">
                    Lihat Foto
                </a>
            </td>
        </tr>
    `).join('');
}
