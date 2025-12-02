export function renderRentalForm() {
    return `
        <section id="rental" class="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div class="max-w-3xl mx-auto">
                <div class="text-center mb-12">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Form Peminjaman Peralatan</h2>
                    <div class="w-24 h-1 bg-primary mx-auto"></div>
                    <p class="mt-4 text-gray-600">Silakan isi form berikut untuk meminjam peralatan</p>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6 md:p-8">
                    <form id="rentalForm" class="space-y-6">
                        <!-- Nama Peminjam -->
                        <div class="space-y-2">
                            <label for="name" class="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                            <input type="text" id="name" name="name" required 
                                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                   placeholder="Masukkan nama lengkap">
                        </div>

                        <!-- Asal Organisasi -->
                        <div class="space-y-2">
                            <label for="organization" class="block text-sm font-medium text-gray-700">Asal Organisasi</label>
                            <input type="text" id="organization" name="organization" required
                                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                   placeholder="Contoh: MAPALA Universitas X">
                        </div>

                        <!-- Nomor WhatsApp -->
                        <div class="space-y-2">
                            <label for="phone" class="block text-sm font-medium text-gray-700">Nomor WhatsApp</label>
                            <div class="relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span class="text-gray-500">+62</span>
                                </div>
                                <input type="tel" id="phone" name="phone" required
                                       class="w-full pl-12 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                       placeholder="812-3456-7890"
                                       pattern="[0-9]{3}-[0-9]{4}-[0-9]{4}">
                            </div>
                            <p class="text-xs text-gray-500">Format: 812-3456-7890</p>
                        </div>

                        <!-- Peralatan yang Dipinjam -->
                        <div class="space-y-2">
                            <label for="equipment" class="block text-sm font-medium text-gray-700">Peralatan yang Dipinjam</label>
                            <select id="equipment" name="equipment" required
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white">
                                <option value="" disabled selected>Pilih peralatan</option>
                                <option value="Tenda">Tenda (Kapasitas: 2-4 orang)</option>
                                <option value="Kompor">Kompor Portable</option>
                                <option value="Tali">Tali Karmantel (50m)</option>
                                <option value="Carabiner">Carabiner</option>
                                <option value="Harness">Harness</option>
                                <option value="Helm">Helm Panjat</option>
                                <option value="Figure8">Figure 8</option>
                                <option value="Matras">Matras</option>
                                <option value="Nesting">Nesting Set</option>
                            </select>
                        </div>

                        <!-- Jumlah -->
                        <div class="space-y-2">
                            <label for="quantity" class="block text-sm font-medium text-gray-700">Jumlah</label>
                            <input type="number" id="quantity" name="quantity" min="1" value="1" required
                                   class="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                        </div>

                        <!-- Tanggal Peminjaman -->
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="space-y-2">
                                <label for="startDate" class="block text-sm font-medium text-gray-700">Tanggal Pinjam</label>
                                <input type="date" id="startDate" name="startDate" required
                                       class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                            </div>
                            <div class="space-y-2">
                                <label for="endDate" class="block text-sm font-medium text-gray-700">Tanggal Kembali</label>
                                <input type="date" id="endDate" name="endDate" required
                                       class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                            </div>
                        </div>

                        <!-- Keterangan -->
                        <div class="space-y-2">
                            <label for="notes" class="block text-sm font-medium text-gray-700">Keterangan Tambahan</label>
                            <textarea id="notes" name="notes" rows="3"
                                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                      placeholder="Contoh: Untuk kegiatan pendakian Gunung X tanggal..."></textarea>
                        </div>

                        <!-- Syarat dan Ketentuan -->
                        <div class="flex items-start">
                            <div class="flex items-center h-5">
                                <input id="terms" name="terms" type="checkbox" required
                                       class="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded">
                            </div>
                            <div class="ml-3 text-sm">
                                <label for="terms" class="font-medium text-gray-700">Saya menyetujui</label>
                                <p class="text-gray-500">Dengan mencentang kotak ini, saya menyetujui <a href="#" class="text-primary hover:underline">syarat dan ketentuan</a> yang berlaku untuk peminjaman peralatan.</p>
                            </div>
                        </div>

                        <!-- Tombol Submit -->
                        <div class="pt-4">
                            <button type="submit"
                                    class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition duration-300">
                                Ajukan Peminjaman
                            </button>
                        </div>
                    </form>
                </div>

                <!-- Informasi Tambahan -->
                <div class="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                    <div class="flex">
                        <div class="flex-shrink-0">
                            <svg class="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h2a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                            </svg>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-blue-800">Informasi Penting</h3>
                            <div class="mt-2 text-sm text-blue-700">
                                <ul class="list-disc pl-5 space-y-1">
                                    <li>Peminjaman minimal H-3 dari tanggal peminjaman</li>
                                    <li>Maksimal peminjaman 7 hari</li>
                                    <li>Harap mengambil dan mengembalikan peralatan tepat waktu</li>
                                    <li>Dikenakan denda keterlambatan pengembalian</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

export function setupRentalForm() {
    const form = document.getElementById('rentalForm');
    if (!form) return;

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('startDate').min = today;

    // Update end date min when start date changes
    document.getElementById('startDate').addEventListener('change', function() {
        document.getElementById('endDate').min = this.value;
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });

        // Here you would typically send the data to a server
        console.log('Form submitted:', formObject);
        
        // Show success message
        alert('Permohonan peminjaman berhasil diajukan! Kami akan menghubungi Anda segera.');
        form.reset();
    });
}
