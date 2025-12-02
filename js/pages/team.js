import { teamMembers } from '../../data/team.js';

export function renderTeam() {
    return `
        <section class="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div class="max-w-7xl mx-auto">
                <div class="text-center mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Struktur Organisasi</h2>
                    <div class="w-24 h-1 bg-primary mx-auto"></div>
                    <p class="mt-4 text-gray-600 max-w-2xl mx-auto">Kepengurusan PALAPA Periode 2025/2026</p>
                </div>
                
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="team-members">
                    ${renderTeamMembers()}
                </div>
            </div>
        </section>
    `;
}

function renderTeamMembers() {
    return teamMembers.map(member => `
        <div class="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">${member.position}</h3>
            <p class="text-primary font-medium">${member.name} (${member.nickname})</p>
            <p class="text-sm text-gray-500 mt-1">Periode ${member.period}</p>
        </div>
    `).join('');
}
