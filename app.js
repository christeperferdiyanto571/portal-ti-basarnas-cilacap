// app.js - Otak Interaktif, Web Audio Sirene, & Simulator Real-Time Portal TI Basarnas Cilacap (Tema Orange & White)

document.addEventListener('DOMContentLoaded', () => {
    // State Aplikasi in-memory (diambil dari data.js)
    let assets = [...BASARNAS_DATA.assets];
    let tickets = [...BASARNAS_DATA.tickets];
    let nodes = [...BASARNAS_DATA.networkNodes];
    let locations = [...BASARNAS_DATA.gisLocations];
    let sops = [...BASARNAS_DATA.sops];

    let sarMap = null;
    let mapMarkers = {};
    let currentSlideIndex = 0;
    let audioCtx = null;

    // --- FITUR AUDIO: WEB AUDIO API SIRENE KEDARURATAN ---
    function initAudioContext() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    function playEmergencySiren() {
        initAudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.type = 'sawtooth';
        // Sweep frekuensi dari 400Hz ke 900Hz untuk efek alarm Command Center
        const now = audioCtx.currentTime;
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.linearRampToValueAtTime(900, now + 0.4);
        osc.frequency.linearRampToValueAtTime(400, now + 0.8);
        osc.frequency.linearRampToValueAtTime(900, now + 1.2);
        osc.frequency.linearRampToValueAtTime(400, now + 1.6);

        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.8);
        gain.gain.linearRampToValueAtTime(0.0, now + 1.8);

        osc.start(now);
        osc.stop(now + 1.8);
    }

    function playNormalChime() {
        initAudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.type = 'sine';
        const now = audioCtx.currentTime;
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.15); // E5

        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc.start(now);
        osc.stop(now + 0.5);
    }

    // 1. JAM DIGITAL & KALENDER WIB (Realtime)
    function initClock() {
        const clockEl = document.getElementById('digital-clock');
        setInterval(() => {
            const now = new Date();
            const options = { timeZone: 'Asia/Jakarta', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
            if (clockEl) clockEl.textContent = now.toLocaleTimeString('id-ID', options).replace(/\\./g, ':');
        }, 1000);
    }

    // 2. TOGGLE STATUS KESIAGAAN (Normal <-> Darurat dengan Audio)
    function initSiagaToggle() {
        const btnToggle = document.getElementById('btn-toggle-siaga');
        const labelSiaga = document.getElementById('label-siaga');
        let isNormal = true;

        btnToggle?.addEventListener('click', () => {
            isNormal = !isNormal;
            if (isNormal) {
                btnToggle.className = 'status-pill normal';
                labelSiaga.textContent = 'SIAGA 24 JAM : NORMAL';
                playNormalChime();
                showToast('Status Kesiagaan dirubah ke Mode: Normal Siaga 24');
            } else {
                btnToggle.className = 'status-pill darurat';
                labelSiaga.textContent = 'SIAGA DARURAT OPERASI SAR!';
                playEmergencySiren();
                showToast('PERHATIAN: Kantor masuk Mode Siaga Darurat Bencana/SAR!');
            }
        });
    }

    // 3. SISTEM NAVIGASI TAB MODUL (Single Page Application)
    function initNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        const views = document.querySelectorAll('.module-view');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const targetId = item.getAttribute('data-target');
                
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                views.forEach(v => v.classList.remove('active'));
                const targetView = document.getElementById(`view-${targetId}`);
                if (targetView) targetView.classList.add('active');

                // Khusus Leaflet Map perlu resize saat container baru visible
                if (targetId === 'gis' && sarMap) {
                    setTimeout(() => sarMap.invalidateSize(), 100);
                }
            });
        });
    }

    // 4. MODAL & OVERLAY HANDLERS
    function initModals() {
        const modalCloses = document.querySelectorAll('[data-close]');
        modalCloses.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = e.currentTarget.getAttribute('data-close');
                document.getElementById(modalId)?.classList.remove('show');
            });
        });

        document.getElementById('btn-show-add-asset')?.addEventListener('click', () => {
            document.getElementById('modal-add-asset').classList.add('show');
        });

        document.getElementById('btn-show-add-ticket')?.addEventListener('click', () => {
            document.getElementById('modal-add-ticket').classList.add('show');
        });
    }

    // 5. TOAST NOTIFICATION UTILITY
    window.showToast = function(msg) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-msg');
        if (toastMsg && toast) {
            toastMsg.textContent = msg;
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 3500);
        }
    };

    // --- FITUR EKSPOR CSV / EXCEL ---
    function exportToCSV(filename, rows) {
        const processRow = function(row) {
            let finalVal = '';
            for (let j = 0; j < row.length; j++) {
                let innerValue = row[j] === null ? '' : row[j].toString();
                if (row[j] instanceof Date) {
                    innerValue = row[j].toLocaleString();
                }
                let result = innerValue.replace(/"/g, '""');
                if (result.search(/("|,|\n)/g) >= 0)
                    result = '"' + result + '"';
                if (j > 0)
                    finalVal += ',';
                finalVal += result;
            }
            return finalVal + '\n';
        };

        let csvFile = '';
        for (let i = 0; i < rows.length; i++) {
            csvFile += processRow(rows[i]);
        }

        const blob = new Blob([csvFile], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
        showToast(`Berkas rekap "${filename}" berhasil diunduh ke komputer Anda!`);
    }

    function initExportControls() {
        // Ekspor Aset CSV
        document.getElementById('btn-export-csv-assets')?.addEventListener('click', () => {
            const data = [['ID Aset', 'Nama Perangkat', 'Kategori', 'Merk', 'Lokasi Deploy', 'Alamat IP', 'Status', 'Terakhir Pemeliharaan']];
            assets.forEach(a => data.push([a.id, a.name, a.category, a.brand, a.location, a.ipAddress, a.status, a.lastMaintenance]));
            exportToCSV(`Rekap_Inventaris_TI_Basarnas_Cilacap_${new Date().toISOString().split('T')[0]}.csv`, data);
        });

        // Ekspor Tiket Helpdesk CSV
        document.getElementById('btn-export-csv-tickets')?.addEventListener('click', () => {
            const data = [['ID Tiket', 'Pelapor', 'Bidang/Unit', 'Judul Masalah', 'Prioritas', 'Status', 'Waktu Lapor', 'Solusi Perbaikan']];
            tickets.forEach(t => data.push([t.id, t.reporter, t.department, t.title, t.priority, t.status, t.createdAt, t.resolution]));
            exportToCSV(`Log_Helpdesk_TI_Basarnas_Cilacap_${new Date().toISOString().split('T')[0]}.csv`, data);
        });

        // Ekspor Summary Dasbor
        document.getElementById('btn-dash-export-summary')?.addEventListener('click', () => {
            const data = [
                ['STATISTIK EKSEKUTIF PORTAL TI BASARNAS CILACAP'],
                ['Tanggal Eksport', new Date().toLocaleDateString('id-ID')],
                ['Total Aset Terdaftar', assets.length + ' Unit'],
                ['Total Tiket Helpdesk', tickets.length + ' Laporan'],
                ['Kesehatan Jaringan NMS', '99.8% Online'],
                ['Status Kesiagaan', document.getElementById('label-siaga').textContent]
            ];
            exportToCSV(`Summary_Executive_TI_Cilacap.csv`, data);
        });

        // Tampilkan Pratinjau Cetak Laporan Resmi
        document.getElementById('btn-show-print-report')?.addEventListener('click', () => {
            const tbody = document.getElementById('report-table-body');
            if (tbody) {
                tbody.innerHTML = '';
                assets.forEach((a, index) => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${index + 1}</td>
                        <td style="font-family:'JetBrains Mono',monospace;"><b>${a.id}</b></td>
                        <td>${a.name} (${a.brand})</td>
                        <td>${a.category}</td>
                        <td>${a.location}</td>
                        <td><b>${a.status}</b></td>
                    `;
                    tbody.appendChild(tr);
                });
            }
            document.getElementById('modal-official-report').classList.add('show');
        });

        // Cetak Draf Laporan Akademik
        document.getElementById('btn-print-academic-report')?.addEventListener('click', () => {
            document.body.className = 'printing-academic';
            window.print();
            setTimeout(() => document.body.className = '', 1000);
        });
    }

    window.printOfficialDoc = function() {
        document.body.className = 'printing-report';
        window.print();
        setTimeout(() => document.body.className = '', 1000);
    };

    // 6. RENDER DASHBOARD & CHARTS (Chart.js dengan tema Orange & White)
    function updateDashboardKPIs() {
        const elAssets = document.getElementById('dash-stat-assets');
        const elTickets = document.getElementById('dash-stat-tickets');
        if (elAssets) elAssets.textContent = assets.length;
        
        const activeTickets = tickets.filter(t => t.status !== 'Selesai').length;
        if (elTickets) elTickets.textContent = activeTickets;
        
        const badgeAsset = document.getElementById('badge-asset-count');
        const badgeTicket = document.getElementById('badge-ticket-count');
        if (badgeAsset) badgeAsset.textContent = assets.length;
        if (badgeTicket) badgeTicket.textContent = activeTickets;
    }

    let trafficChartInstance = null;
    let assetChartInstance = null;

    function initCharts() {
        const ctxTrafficEl = document.getElementById('trafficChart');
        if (ctxTrafficEl && typeof Chart !== 'undefined') {
            const ctxTraffic = ctxTrafficEl.getContext('2d');
            const initialLabels = ['10s lalu', '8s lalu', '6s lalu', '4s lalu', '2s lalu', 'Sekarang'];
            const initialData = [45, 52, 38, 65, 48, 55];

            trafficChartInstance = new Chart(ctxTraffic, {
                type: 'line',
                data: {
                    labels: initialLabels,
                    datasets: [{
                        label: 'Bandwidth LAN (Mbps)',
                        data: initialData,
                        borderColor: '#ff6600',
                        backgroundColor: 'rgba(255, 102, 0, 0.12)',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#0f172a',
                        pointRadius: 5
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: '#0f172a', font: { weight: 'bold', size: 13 } } } },
                    scales: {
                        y: { min: 0, max: 100, ticks: { color: '#64748b', font: { weight: 'bold' } }, grid: { color: 'rgba(0,0,0,0.05)' } },
                        x: { ticks: { color: '#64748b', font: { weight: 'bold' } }, grid: { color: 'rgba(0,0,0,0.05)' } }
                    }
                }
            });

            setInterval(() => {
                if (trafficChartInstance && trafficChartInstance.data) {
                    const dataArr = trafficChartInstance.data.datasets[0].data;
                    dataArr.shift();
                    const newVal = Math.floor(Math.random() * (85 - 30 + 1)) + 30;
                    dataArr.push(newVal);
                    trafficChartInstance.update('none');
                }
            }, 4000);
        }

        const ctxAssetEl = document.getElementById('assetChart');
        if (ctxAssetEl && typeof Chart !== 'undefined') {
            const ctxAsset = ctxAssetEl.getContext('2d');
            const catCounts = {};
            assets.forEach(a => { catCounts[a.category] = (catCounts[a.category] || 0) + 1; });

            assetChartInstance = new Chart(ctxAsset, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(catCounts),
                    datasets: [{
                        data: Object.values(catCounts),
                        backgroundColor: ['#ff6600', '#ff9933', '#10b981', '#0284c7'],
                        borderColor: '#ffffff',
                        borderWidth: 3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { color: '#0f172a', font: { weight: '600', size: 13 } } }
                    }
                }
            });
        }
    }

    // 7. MODUL E-ASSET (INVENTARIS DIGITAL)
    function renderAssets() {
        const tbody = document.getElementById('asset-table-body');
        const filterCat = document.getElementById('filter-asset-cat')?.value || 'ALL';
        const searchQuery = (document.getElementById('search-asset')?.value || '').toLowerCase();

        if (!tbody) return;
        tbody.innerHTML = '';
        const filtered = assets.filter(a => {
            const matchCat = filterCat === 'ALL' || a.category === filterCat;
            const matchSearch = a.name.toLowerCase().includes(searchQuery) || 
                              a.location.toLowerCase().includes(searchQuery) || 
                              a.id.toLowerCase().includes(searchQuery);
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 20px; font-weight:600;">Tidak ada aset ditemukan.</td></tr>';
            return;
        }

        filtered.forEach(item => {
            let statusBadge = `<span class="pill-green">${item.status}</span>`;
            if (item.status === 'Perlu Servis') statusBadge = `<span class="pill-red">${item.status}</span>`;
            if (item.status === 'Siaga Operasi') statusBadge = `<span class="pill-cyan">${item.status}</span>`;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><b style="font-family:'JetBrains Mono',monospace; color:#ff6600;">${item.id}</b></td>
                <td><b style="color:#0f172a;">${item.name}</b><br><small style="color:#64748b; font-weight:600;">${item.brand}</small></td>
                <td><span class="tag-badge orange">${item.category}</span></td>
                <td style="font-weight:600; color:#334155;">${item.location}</td>
                <td style="font-family:'JetBrains Mono',monospace; font-weight:700; color:#0284c7;">${item.ipAddress}</td>
                <td>${statusBadge}</td>
                <td>
                    <button class="btn-secondary" onclick="viewQRCode('${item.id}')" title="Lihat Label QR Code"><i class="fa-solid fa-qrcode text-orange"></i> Label QR</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    function initAssetControls() {
        document.getElementById('filter-asset-cat')?.addEventListener('change', renderAssets);
        document.getElementById('search-asset')?.addEventListener('input', renderAssets);

        document.getElementById('form-add-asset')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('input-asset-name').value;
            const cat = document.getElementById('input-asset-cat').value;
            const ip = document.getElementById('input-asset-ip').value || 'N/A';
            const loc = document.getElementById('input-asset-loc').value;
            const notes = document.getElementById('input-asset-notes').value;

            const newId = `SAR-CLP-NEW-0${assets.length + 1}`;
            assets.unshift({
                id: newId,
                name: name,
                category: cat,
                brand: 'Umum',
                location: loc,
                ipAddress: ip,
                status: 'Baik',
                lastMaintenance: new Date().toISOString().split('T')[0],
                notes: notes
            });

            document.getElementById('modal-add-asset').classList.remove('show');
            document.getElementById('form-add-asset').reset();
            renderAssets();
            updateDashboardKPIs();
            showToast(`Aset baru (${newId}) berhasil ditambahkan ke inventaris!`);
        });
    }

    window.viewQRCode = function(assetId) {
        const item = assets.find(a => a.id === assetId);
        if (!item) return;

        document.getElementById('qr-asset-id').textContent = item.id;
        document.getElementById('qr-asset-name').textContent = item.name;
        
        const qrContent = `BASARNAS-CILACAP|ID:${item.id}|NAME:${item.name}|LOC:${item.location}`;
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=190x190&data=${encodeURIComponent(qrContent)}`;
        document.getElementById('qr-image').src = qrUrl;

        document.getElementById('modal-qr-view').classList.add('show');
    };

    // 8. MODUL HELPDESK & TICKETING TI
    let activeTicketFilter = 'ALL';

    function renderTickets() {
        const container = document.getElementById('ticket-list-container');
        if (!container) return;
        container.innerHTML = '';

        document.getElementById('count-tkt-all').textContent = tickets.length;
        document.getElementById('count-tkt-baru').textContent = tickets.filter(t => t.status === 'Baru').length;
        document.getElementById('count-tkt-proses').textContent = tickets.filter(t => t.status === 'Proses').length;
        document.getElementById('count-tkt-selesai').textContent = tickets.filter(t => t.status === 'Selesai').length;

        const filtered = tickets.filter(t => activeTicketFilter === 'ALL' ? true : t.status === activeTicketFilter);

        if (filtered.length === 0) {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; font-weight:700; color: #64748b;">Tidak ada tiket dengan status ini.</div>`;
            return;
        }

        filtered.forEach(tkt => {
            let statusPill = `<span class="pill-orange"><i class="fa-solid fa-spinner fa-spin"></i> Diproses</span>`;
            if (tkt.status === 'Baru') statusPill = `<span class="pill-red"><i class="fa-solid fa-bell"></i> Baru</span>`;
            if (tkt.status === 'Selesai') statusPill = `<span class="pill-green"><i class="fa-solid fa-check"></i> Selesai</span>`;

            let actionButtons = '';
            if (tkt.status === 'Baru') {
                actionButtons = `<button class="btn-primary cyan" onclick="updateTicketStatus('${tkt.id}', 'Proses')"><i class="fa-solid fa-wrench"></i> Proses Tiket</button>`;
            } else if (tkt.status === 'Proses') {
                actionButtons = `<button class="btn-primary" onclick="updateTicketStatus('${tkt.id}', 'Selesai')"><i class="fa-solid fa-check-double"></i> Selesaikan</button>`;
            } else {
                actionButtons = `<span style="font-size:13px; font-weight:700; color:#10b981;"><i class="fa-solid fa-flag-checkered"></i> Tiket Ditutup</span>`;
            }

            const div = document.createElement('div');
            div.className = `ticket-card glass-card prio-${tkt.priority}`;
            div.innerHTML = `
                <div>
                    <div class="ticket-head">
                        <span class="ticket-id">${tkt.id}</span>
                        ${statusPill}
                    </div>
                    <h4 class="ticket-title">${tkt.title}</h4>
                    <div class="ticket-meta"><i class="fa-solid fa-user text-orange"></i> ${tkt.reporter} (${tkt.department})</div>
                    <div style="margin: 8px 0;"><span class="tag-badge orange">Prioritas: ${tkt.priority}</span></div>
                    <div class="ticket-desc">${tkt.description}</div>
                </div>
                <div class="ticket-footer">
                    <small style="color:#64748b; font-weight:600;"><i class="fa-regular fa-clock"></i> ${tkt.createdAt}</small>
                    ${actionButtons}
                </div>
            `;
            container.appendChild(div);
        });
    }

    function initTicketControls() {
        const pills = document.querySelectorAll('.filter-pill');
        pills.forEach(p => {
            if (p.getAttribute('data-filter')) {
                p.addEventListener('click', () => {
                    document.querySelectorAll('[data-filter]').forEach(pl => pl.classList.remove('active'));
                    p.classList.add('active');
                    activeTicketFilter = p.getAttribute('data-filter');
                    renderTickets();
                });
            }
        });

        document.getElementById('form-add-ticket')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('input-tkt-name').value;
            const dept = document.getElementById('input-tkt-dept').value;
            const title = document.getElementById('input-tkt-title').value;
            const desc = document.getElementById('input-tkt-desc').value;
            const prio = document.getElementById('input-tkt-prio').value;

            const newId = `TKT-202607-0${tickets.length + 1}`;
            const nowStr = new Date().toLocaleDateString('id-ID', {day: '2-digit', month: '2-digit', year: 'numeric'}) + ' ' + new Date().toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'}) + ' WIB';
            
            tickets.unshift({
                id: newId,
                reporter: name,
                department: dept,
                title: title,
                description: desc,
                priority: prio,
                status: 'Baru',
                createdAt: nowStr,
                assignedTo: 'Tim TI Magang',
                resolution: '-'
            });

            document.getElementById('modal-add-ticket').classList.remove('show');
            document.getElementById('form-add-ticket').reset();
            renderTickets();
            updateDashboardKPIs();
            showToast(`Tiket laporan (${newId}) berhasil dikirim ke Helpdesk TI!`);
        });
    }

    window.updateTicketStatus = function(tktId, newStatus) {
        const tkt = tickets.find(t => t.id === tktId);
        if (tkt) {
            tkt.status = newStatus;
            renderTickets();
            updateDashboardKPIs();
            showToast(`Status Tiket ${tkt.id} diperbarui menjadi: ${newStatus}`);
        }
    };

    // 9. MODUL NMS & TOPOLOGI (PING SIMULATOR)
    function renderNMSNodes() {
        const grid = document.getElementById('nms-nodes-grid');
        if (!grid) return;
        grid.innerHTML = '';

        nodes.forEach(n => {
            const card = document.createElement('div');
            card.className = 'node-card glass-card online';
            card.id = `node-${n.id}`;
            card.innerHTML = `
                <div class="node-card-head">
                    <span class="node-name"><i class="fa-solid fa-server text-orange"></i> ${n.name}</span>
                    <span class="pill-green">ONLINE</span>
                </div>
                <span class="node-ip">${n.ip} (${n.type})</span>
                <p style="font-size: 13px; color: #475569; font-weight: 500; margin-bottom: 14px;">${n.desc}</p>
                <div class="flex-between" style="border-top: 1px solid #e2e8f0; padding-top: 12px;">
                    <small style="color:#64748b; font-weight:600;">Uptime: <b style="color:#0f172a;">${n.uptime}</b></small>
                    <div class="ping-stat">
                        <span class="pulse-circle"></span>
                        <span id="ping-${n.id}">${n.basePing} ms</span>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        setInterval(() => {
            nodes.forEach(n => {
                const pingEl = document.getElementById(`ping-${n.id}`);
                if (pingEl) {
                    const jitter = Math.floor(Math.random() * 5) - 2;
                    const livePing = Math.max(1, n.basePing + jitter);
                    pingEl.textContent = `${livePing} ms`;
                }
            });
        }, 3000);
    }

    // 10. MODUL WEB-GIS OPERASI SAR (Leaflet.js)
    function initWebGIS() {
        const mapEl = document.getElementById('sar-leaflet-map');
        if (typeof L === 'undefined' || !mapEl || sarMap !== null) return;

        sarMap = L.map('sar-leaflet-map', {
            zoomControl: true,
            attributionControl: false
        }).setView([-7.6500, 109.1000], 10);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18
        }).addTo(sarMap);

        const locationListEl = document.getElementById('gis-location-list');
        if (locationListEl) locationListEl.innerHTML = '';

        locations.forEach(loc => {
            let markerColor = '#ff6600';
            if (loc.type === 'POS_SAR') markerColor = '#10b981';
            if (loc.type === 'SHIP') markerColor = '#0284c7';
            if (loc.type === 'INCIDENT_ALERT') markerColor = '#ef4444';

            let iconClass = 'fa-building-shield';
            if (loc.type === 'POS_SAR') iconClass = 'fa-house-signal';
            if (loc.type === 'SHIP') iconClass = 'fa-ship';
            if (loc.type === 'INCIDENT_ALERT') iconClass = 'fa-triangle-exclamation';

            const customIcon = L.divIcon({
                className: 'custom-map-marker',
                html: `<div style="background-color: ${markerColor}; width: 38px; height: 38px; border-radius: 50%; border: 3px solid #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.3); color: #fff; font-size: 17px;"><i class="fa-solid ${iconClass}"></i></div>`,
                iconSize: [38, 38],
                iconAnchor: [19, 19],
                popupAnchor: [0, -22]
            });

            const marker = L.marker(loc.coords, { icon: customIcon }).addTo(sarMap);
            
            const popupContent = `
                <div style="color: #0f172a; font-family: 'Outfit', sans-serif; padding: 4px; min-width: 230px;">
                    <b style="font-size: 16px; color: ${markerColor}; font-weight:800; text-transform: uppercase;">${loc.name}</b><br>
                    <span style="font-size: 11px; font-weight:700; background: #f1f5f9; color: #334155; padding: 3px 10px; border-radius: 4px; margin: 6px 0; display: inline-block;">Status: ${loc.status}</span>
                    <p style="font-size: 13px; margin-top: 6px; line-height: 1.5; color:#475569; font-weight:500;">${loc.description}</p>
                    <hr style="margin: 10px 0; border: none; border-top: 1px solid #e2e8f0;">
                    <div style="font-size: 12px; color:#334155; font-weight:700;">Sinyal Telemetri RoIP: <b style="color:#10b981;">${loc.signalStrength}</b></div>
                </div>
            `;
            marker.bindPopup(popupContent);

            if (!mapMarkers[loc.type]) mapMarkers[loc.type] = [];
            mapMarkers[loc.type].push(marker);

            if (locationListEl) {
                const li = document.createElement('li');
                li.className = 'location-item';
                li.innerHTML = `
                    <div>
                        <b style="color:#0f172a;">${loc.name.split('(')[0]}</b><br>
                        <small style="color:${markerColor}; font-weight:700;">${loc.status}</small>
                    </div>
                    <i class="fa-solid fa-location-crosshairs" style="color:#ff6600; font-size:16px;"></i>
                `;
                li.addEventListener('click', () => {
                    sarMap.flyTo(loc.coords, 14, { duration: 1.5 });
                    marker.openPopup();
                });
                locationListEl.appendChild(li);
            }
        });

        document.querySelectorAll('.layer-toggle').forEach(chk => {
            chk.addEventListener('change', (e) => {
                const layerType = e.target.getAttribute('data-layer');
                const isChecked = e.target.checked;
                if (mapMarkers[layerType]) {
                    mapMarkers[layerType].forEach(m => {
                        if (isChecked) sarMap.addLayer(m);
                        else sarMap.removeLayer(m);
                    });
                }
            });
        });
    }

    // 11. MODUL BUKU SAKU DIGITAL SOP (ACCORDION & SEARCH)
    function renderSOPs(searchVal = '') {
        const container = document.getElementById('sops-container');
        if (!container) return;
        container.innerHTML = '';

        const filtered = sops.filter(s => {
            const query = searchVal.toLowerCase();
            const titleMatch = s.title.toLowerCase().includes(query);
            const contentMatch = s.steps.some(st => st.toLowerCase().includes(query));
            return titleMatch || contentMatch;
        });

        if (filtered.length === 0) {
            container.innerHTML = `<div style="text-align:center; padding: 40px; font-weight:700; color: #64748b;">SOP dengan kata kunci "${searchVal}" tidak ditemukan.</div>`;
            return;
        }

        filtered.forEach((sop, idx) => {
            const div = document.createElement('div');
            div.className = `sop-item ${idx === 0 ? 'open' : ''}`;
            
            let stepsHtml = '';
            sop.steps.forEach(stepText => {
                stepsHtml += `<li class="sop-step-item">${stepText}</li>`;
            });

            div.innerHTML = `
                <div class="sop-header" onclick="this.parentElement.classList.toggle('open')">
                    <div class="sop-title-box">
                        <h3><i class="fa-solid fa-bookmark text-orange"></i> ${sop.title}</h3>
                        <div class="sop-meta">Kategori: <b style="color:#0f172a;">${sop.category}</b> &bull; Disusun oleh: ${sop.author} (${sop.updatedAt})</div>
                    </div>
                    <div class="sop-arrow"><i class="fa-solid fa-chevron-down"></i></div>
                </div>
                <div class="sop-body">
                    <ul class="sop-steps-list">
                        ${stepsHtml}
                    </ul>
                </div>
            `;
            container.appendChild(div);
        });
    }

    function initSOPControls() {
        document.getElementById('search-sop')?.addEventListener('input', (e) => {
            renderSOPs(e.target.value);
        });
    }

    // 12. MODUL PRESENTASI INTERAKTIF (SLIDES & REPORT DENGAN TEMA ORANGE & WHITE)
    const slidesData = [
        {
            title: "PORTAL TI TERPADU BASARNAS CILACAP",
            subtitle: "Evaluasi Proyek Akhir Magang Bidang Teknologi Informasi (Bulan ke-6)",
            content: `
                <div class="slide-hero-grid">
                    <div class="slide-stat-box">
                        <small style="color:#64748b; font-weight:700;">Lokasi Operasi Magang</small>
                        <h3 style="color:#ff6600; font-size:22px; margin-top:4px;">Kantor SAR Kelas B Cilacap</h3>
                        <p style="font-size:14px; color:#334155; font-weight:500; margin-top:6px;">Jl. Raya Wangon - Cilacap Km 10</p>
                    </div>
                    <div class="slide-stat-box">
                        <small style="color:#64748b; font-weight:700;">Pelatihan &amp; Kompetensi</small>
                        <h3 style="color:#0284c7; font-size:22px; margin-top:4px;">6 Modul Terintegrasi</h3>
                        <p style="font-size:14px; color:#334155; font-weight:500; margin-top:6px;">Helpdesk, NMS, Server, &amp; Web-GIS</p>
                    </div>
                </div>
                <p style="margin-top: 28px; font-size: 17px; color:#1e293b; font-weight:600;">Selamat datang dalam sesi demonstrasi salindia interaktif proyek magang (Tema Resmi Basarnas: Orange &amp; Putih). Silakan tekan tombol <b>Selanjutnya</b> atau tombol panah kanan di keyboard untuk menavigasi materi pemantauan layanan TI ini.</p>
            `
        },
        {
            title: "Latar Belakang & Tantangan Operasional TI",
            subtitle: "Mengapa Kantor Pencarian dan Pertolongan Membutuhkan Portal TI Terpadu?",
            content: `
                <ul class="slide-body-list">
                    <li><i class="fa-solid fa-triangle-exclamation" style="color:#ff6600;"></i> <div><b>Kebutuhan Siaga 24 Jam:</b> Basarnas merespon keadaan darurat tanpa prediksi. Kerusakan koneksi Wi-Fi atau printer kantor harus memiliki pencatatan jejak pemecahan masalah (*troubleshooting*) yang rapi dan terukur.</div></li>
                    <li><i class="fa-solid fa-triangle-exclamation" style="color:#ff6600;"></i> <div><b>Wilayah Kerja Luas (Darat &amp; Laut):</b> Dari Pos SAR Majenang di utara hingga Kapal KN SAR Setyaki di Samudera Hindia, operator TI membutuhkan satu jendela pemetaan gelembung sinyal radio dan satelit terpusat (Web-GIS).</div></li>
                    <li><i class="fa-solid fa-triangle-exclamation" style="color:#ff6600;"></i> <div><b>Efisien Audit &amp; Inventarisasi:</b> Penggantian manual buku teks aset TI menjadi sistem E-Asset berlabel QR Code yang dapat langsung dipindai dengan smartphone.</div></li>
                </ul>
            `
        },
        {
            title: "Realisasi Kompetensi Bulan ke-1 hingga ke-5",
            subtitle: "Pencapaian Praktek Keterampilan Lapangan selama Program Magang",
            content: `
                <ul class="slide-body-list" style="gap:14px;">
                    <li><i class="fa-solid fa-check-circle" style="color:#10b981;"></i> <div><b>Bulan ke-1 &amp; ke-2 (Helpdesk &amp; Aset):</b> Berhasil menata dokumen inventaris 40+ hardware kantor dan menyelesaikan pelaporan gangguan printer/PC di divisi TU serta Bidang Operasi.</div></li>
                    <li><i class="fa-solid fa-check-circle" style="color:#10b981;"></i> <div><b>Bulan ke-3 (Topologi Jaringan):</b> Pembuatan dokumen bagan Topologi Router MikroTik CCR1036 dan Core Switch Cisco berstatus aktif termonitor.</div></li>
                    <li><i class="fa-solid fa-check-circle" style="color:#10b981;"></i> <div><b>Bulan ke-4 (Server &amp; Backup):</b> Implementasi jadwal pencadangan repositori file magang otomatis setiap Jumat malam ke Server Linux Debian.</div></li>
                    <li><i class="fa-solid fa-check-circle" style="color:#10b981;"></i> <div><b>Bulan ke-5 (Dukungan Operasi SAR):</b> Pengawalan jalur khusus bandwidth Command Center untuk Video Conference dengan Pusdalops Jakarta tanpa jeda/lag.</div></li>
                </ul>
            `
        },
        {
            title: "Arsitektur & Fitur Utama Proyek Akhir (Bulan ke-6)",
            subtitle: "Inovasi Pengembangan Prototipe Aplikasi Web Portal TI Terpadu",
            content: `
                <div class="slide-hero-grid">
                    <div class="slide-stat-box" style="border-color:#ff6600;">
                        <b style="color:#ff6600; font-size:18px;">1. E-Asset &amp; QR Generator</b>
                        <p style="font-size:14px; color:#334155; margin-top:8px; font-weight:500;">Pembuatan label stiker otomatis untuk setiap server, radio portable, dan drone.</p>
                    </div>
                    <div class="slide-stat-box" style="border-color:#0284c7;">
                        <b style="color:#0284c7; font-size:18px;">2. NMS Ping Simulator</b>
                        <p style="font-size:14px; color:#334155; margin-top:8px; font-weight:500;">Dasbor pemantauan denyut latensi server secara live dengan peringatan down.</p>
                    </div>
                    <div class="slide-stat-box" style="border-color:#10b981;">
                        <b style="color:#10b981; font-size:18px;">3. Web-GIS OpenStreetMap</b>
                        <p style="font-size:14px; color:#334155; margin-top:8px; font-weight:500;">Integrasi pemetaan posisi kapal dan cakupan sinyal repeater Motorola di Cilacap.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Demonstrasi Ekspor Data &amp; Audio Sirene Kedaruratan",
            subtitle: "Pengalaman Pengguna Interaktif (Interactive User Experience)",
            content: `
                <ul class="slide-body-list">
                    <li><i class="fa-solid fa-bell" style="color:#ef4444;"></i> <div><b>Simulator Audio Sirene Web Audio API:</b> Menguji ketangguhan operator saat tombol Siaga Darurat ditekan pada bilah atas, memancarkan frekuensi audio kedaruratan command center tanpa file external.</div></li>
                    <li><i class="fa-solid fa-file-excel" style="color:#0284c7;"></i> <div><b>Ekspor Berita Acara (CSV / Print):</b> Kemampuan mencetak laporan rekapitulasi inventarisasi ber-KOP Resmi Kantor SAR Cilacap yang siap ditandatangani Kepala Kantor dan Mentor TI.</div></li>
                </ul>
            `
        },
        {
            title: "Kesimpulan &amp; Langkah Selanjutnya",
            subtitle: "Penutup Sesi Evaluasi Bersama Mentor Bidang TI",
            content: `
                <p style="font-size:18px; line-height:1.7; color:#0f172a; font-weight:600;">Portal TI Terpadu Basarnas Cilacap ini membuktikan bahwa sinergi antara ilmu pemrograman, administrasi jaringan, dan teknologi komunikasi radio maritim dapat mendongkrak keandalan operasi kemanusiaan Kantor SAR.</p>
                <div style="margin-top:30px; padding:20px; background:#fff2e8; border-left:5px solid var(--orange-primary); border-radius:10px;">
                    <b style="color:var(--orange-primary); font-size:16px;"><i class="fa-solid fa-clipboard-check"></i> Siap untuk Evaluasi &amp; Penilaian Mentor:</b><br>
                    <span style="font-size:15px; color:#334155; font-weight:600; display:block; margin-top:6px;">Anda juga dapat membaca dan mencetak draf Laporan Akhir Magang (Bab I - V) dengan mengklik tab <b>"Draf Laporan Magang"</b> di atas. Terima kasih atas bimbingan selama 6 bulan program magang ini!</span>
                </div>
            `
        }
    ];

    function renderSlide(idx) {
        const stage = document.getElementById('slide-stage');
        const numEl = document.getElementById('slide-number');
        const dotsContainer = document.getElementById('slide-dots');
        
        if (!stage || !numEl) return;

        const data = slidesData[idx];
        numEl.textContent = `Slide ${idx + 1} dari ${slidesData.length}`;
        stage.innerHTML = `
            <h2 class="slide-title">${data.title}</h2>
            <div class="slide-subtitle">${data.subtitle}</div>
            <div class="slide-body">${data.content}</div>
        `;

        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            slidesData.forEach((_, dIdx) => {
                const dot = document.createElement('div');
                dot.className = `dot-item ${dIdx === idx ? 'active' : ''}`;
                dot.addEventListener('click', () => {
                    currentSlideIndex = dIdx;
                    renderSlide(currentSlideIndex);
                });
                dotsContainer.appendChild(dot);
            });
        }
    }

    function initSlideControls() {
        renderSlide(currentSlideIndex);

        document.getElementById('btn-prev-slide')?.addEventListener('click', () => {
            if (currentSlideIndex > 0) {
                currentSlideIndex--;
                renderSlide(currentSlideIndex);
            } else {
                showToast('Ini adalah slide pertama.');
            }
        });

        document.getElementById('btn-next-slide')?.addEventListener('click', () => {
            if (currentSlideIndex < slidesData.length - 1) {
                currentSlideIndex++;
                renderSlide(currentSlideIndex);
            } else {
                showToast('Anda telah mencapai slide terakhir presentasi.');
            }
        });

        // Keyboard Arrow Left/Right Navigation
        document.addEventListener('keydown', (e) => {
            const presView = document.getElementById('view-presentation');
            if (presView && presView.classList.contains('active')) {
                if (e.key === 'ArrowRight') {
                    if (currentSlideIndex < slidesData.length - 1) { currentSlideIndex++; renderSlide(currentSlideIndex); }
                } else if (e.key === 'ArrowLeft') {
                    if (currentSlideIndex > 0) { currentSlideIndex--; renderSlide(currentSlideIndex); }
                }
            }
        });
    }

    window.switchSubTab = function(tab) {
        const btnSlides = document.getElementById('subtab-btn-slides');
        const btnReport = document.getElementById('subtab-btn-report');
        const viewSlides = document.getElementById('subview-slides');
        const viewReport = document.getElementById('subview-report');

        if (tab === 'slides') {
            btnSlides?.classList.add('active');
            btnReport?.classList.remove('active');
            if (viewSlides) { viewSlides.classList.remove('hidden'); viewSlides.classList.add('block'); }
            if (viewReport) { viewReport.classList.remove('block'); viewReport.classList.add('hidden'); }
        } else {
            btnReport?.classList.add('active');
            btnSlides?.classList.remove('active');
            if (viewReport) { viewReport.classList.remove('hidden'); viewReport.classList.add('block'); }
            if (viewSlides) { viewSlides.classList.remove('block'); viewSlides.classList.add('hidden'); }
        }
    };

    // --- EKSEKUSI INISIALISASI SELURUH SISTEM ---
    initClock();
    initSiagaToggle();
    initNavigation();
    initModals();
    initCharts();
    
    renderAssets();
    initAssetControls();
    
    renderTickets();
    initTicketControls();
    
    renderNMSNodes();
    initWebGIS();
    
    renderSOPs();
    initSOPControls();

    initExportControls();
    initSlideControls();
    
    updateDashboardKPIs();
    console.log("Portal TI Terpadu Basarnas Cilacap (v2.0 - Orange & White Theme) - Sistem Aktif dan Siaga!");
});
