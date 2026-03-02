/**
 * I Ching Offline Interpreter Engine
 * Logic for Lục Hào calculation and hexagram analysis without AI.
 */

const Interpreter = {
    /**
     * Interprets a hexagram reading
     * @param {number[]} lines - Array of 6 lines (6=old yin, 7=young yang, 8=young yin, 9=old yang)
     * @param {string} question - User question
     * @param {string} topicKey - Selected topic key
     * @returns {string} - Formatted HTML interpretation
     */
    interpret: function (lines, question, topicKey = 'khac', dateStr = null, timeStr = null, isSimpleMode = false) {
        const primaryId = this.getHexId(lines);
        const changingLines = lines.map((l, i) => (l === 6 || l === 9) ? i + 1 : null).filter(l => l !== null);

        // Date/Time Processing
        let dateObj = dateStr ? new Date(dateStr) : new Date();
        let hour = timeStr ? parseInt(timeStr.split(':')[0]) : dateObj.getHours();

        const canChiDay = CanChi.getCanChiOfDay(dateObj.getDate(), dateObj.getMonth() + 1, dateObj.getFullYear());
        const canChiMonth = CanChi.getCanChiOfMonth(dateObj.getMonth() + 1, dateObj.getFullYear());
        const canChiHour = CanChi.getCanChiOfHour(canChiDay.canIdx, hour);
        const lucThuArray = CanChi.assignLucThu(canChiDay.can);
        const monthElement = CanChi.getElementOfChi(canChiMonth.chi);
        const transformedLines = lines.map(l => {
            if (l === 6) return 7; // Old Yin -> Young Yang
            if (l === 9) return 8; // Old Yang -> Young Yin
            return l;
        });
        const transformedId = this.getHexId(transformedLines);

        const primary = HEXAGRAMS.find(h => h.id === primaryId);
        const transformed = HEXAGRAMS.find(h => h.id === transformedId);

        let html = `<div class="offline-interpretation">
            <h3>Kết Quả Luận Giải Offline</h3>
            <p><b>Câu hỏi:</b> ${question || "Không có câu hỏi cụ thể"}</p>
            <p><b>Chủ đề:</b> ${TOPIC_MAP[topicKey]?.label || "Chủ đề khác"}</p>
            
            <div class="hex-pair">
                <div class="hex-item">
                    <span class="hex-symbol">${primary.symbol}</span>
                    <span class="hex-name">Quẻ Chủ: ${primary.name}</span>
                </div>
                ${primaryId !== transformedId ? `
                <div class="hex-arrow">→</div>
                <div class="hex-item">
                    <span class="hex-symbol">${transformed.symbol}</span>
                    <span class="hex-name">Quẻ Biến: ${transformed.name}</span>
                </div>` : '<p><i>(Quẻ Tĩnh - Sự việc đang ở trạng thái ổn định)</i></p>'}
            </div>

            <div class="canchi-info">
                <p>📅 Ngày: <b>${canChiDay.can} ${canChiDay.chi}</b> | Tháng: <b>${canChiMonth.can} ${canChiMonth.chi}</b> | Giờ: <b>${canChiHour.can} ${canChiHour.chi}</b></p>
                <p>Ngu Hanh Tháng: <b style="color: var(--gold)">${monthElement}</b></p>
            </div>

            <div class="interpretation-section">
                <h4>1. Phân Tích Lục Hào (Bản Thể)</h4>
                ${isSimpleMode ? '<p><i>(Chế độ Dễ hiểu: Chỉ hiển thị bảng tóm tắt Dụng Thần bên dưới)</i></p>' : `
                <ul>
                    <li><b>Cung:</b> ${primary.nap_giap.cung} (${primary.nap_giap.hanh})</li>
                    <li><b>Thế Hào:</b> Hào ${primary.nap_giap.the}</li>
                    <li><b>Ứng Hào:</b> Hào ${primary.nap_giap.ung}</li>
                </ul>
                <table class="nap-giap-table">
                    <thead>
                        <tr><th>Hào</th><th>Nạp Giáp</th><th>Lục Thân</th><th>Lục Thú</th><th>Vượng Suy</th></tr>
                    </thead>
                    <tbody>
                        ${primary.nap_giap.hao.slice().reverse().map((h, i) => {
            const lineIdx = 6 - i;
            const isChanging = changingLines.includes(lineIdx);
            const lineVal = lines[lineIdx - 1];
            const symbol = (lineVal === 7 || lineVal === 9) ? "⚊" : "⚋";
            const lucThu = lucThuArray[i];
            const vuongSuy = CanChi.getVuongSuy(h.hanh, monthElement);
            return `
                            <tr class="${isChanging ? 'changing-line' : ''}">
                                <td>${lineIdx} ${symbol}</td>
                                <td>${h.chi} (${h.hanh})</td>
                                <td>${h.luc_than}</td>
                                <td style="color: ${lucThu.color}">${lucThu.name}</td>
                                <td><b>${vuongSuy}</b></td>
                            </tr>`;
        }).join('')}
                    </tbody>
                </table>
                `}
            </div>

            <div class="interpretation-section">
                <h4>2. Lời Kinh (Thoán Từ & Tượng Truyện)</h4>
                <p><b>Thoán:</b> ${primary.thoan_tu}</p>
                <p><b>Tượng:</b> ${primary.tuong_truyen}</p>
            </div>`;

        if (changingLines.length > 0) {
            html += `<div class="interpretation-section">
                <h4>3. Lời Hào Động</h4>
                <ul>
                    ${changingLines.map(idx => `<li><b>Hào ${idx}:</b> ${primary.hao_tu[idx - 1]}</li>`).join('')}
                </ul>
                <p><i>Sự thay đổi từ ${primary.name} sang ${transformed.name} cho thấy sự việc đang có sự chuyển dịch về mặt ${this.getTransitionMeaning(primary, transformed)}.</i></p>
            </div>`;
        }

        // Add Topic-specific analysis
        html += this.interpretWithTopic(lines, topicKey, primary);

        html += `
            <div class="edu-note">
                <p>💡 <b>Gợi ý học tập:</b> Bạn nên tra cứu các thuật ngữ <span class="glossary-term">Dụng Thần</span> và <span class="glossary-term">Thế Hào</span> trong mục Kiến Thức để hiểu sâu hơn về bản quẻ này.</p>
            </div>
        </div>`;

        return html;
    },

    getHexId: function (lines) {
        // Convert lines to binary (0 for yin, 1 for yang)
        // Note: lines 1 is bottom (LSB)
        const binary = lines.map(l => (l === 7 || l === 9) ? "1" : "0").reverse().join("");
        // find hex with matching trigrams
        const bottom3 = lines.slice(0, 3).map(l => (l === 7 || l === 9) ? "1" : "0").join("");
        const top3 = lines.slice(3, 6).map(l => (l === 7 || l === 9) ? "1" : "0").join("");

        const trigramMap = {
            "111": "☰", "000": "☷", "100": "☳", "010": "☵",
            "001": "☶", "101": "☲", "011": "☴", "110": "☱"
        };

        const upper = trigramMap[top3];
        const lower = trigramMap[bottom3];

        const hex = HEXAGRAMS.find(h => h.upper === upper && h.lower === lower);
        return hex ? hex.id : 1;
    },

    interpretWithTopic: function (lines, topicKey, primary) {
        if (topicKey === 'khac') return '';

        const dungThanTarget = this.getDungThan(topicKey, primary);
        const dungThanHao = primary.nap_giap.hao.findIndex(h => h.luc_than === dungThanTarget);

        if (dungThanHao === -1) return ''; // Should not happen with standard hexagram data

        const haoData = primary.nap_giap.hao[dungThanHao];
        const lineIdx = dungThanHao + 1;
        const lineVal = lines[lineIdx - 1];
        const isMoving = lineVal === 6 || lineVal === 9;

        let verdict = "";
        if (isMoving) {
            verdict = "Dụng Thần đang <b>ĐỘNG</b>, cho thấy sự việc đang có sự biến chuyển mạnh mẽ, cần chú ý vào kết quả của hào biến.";
        } else {
            verdict = "Dụng Thần đang <b>TĨNH</b>, cho thấy sự việc hiện tại chưa có sự thay đổi lớn, cần kiên nhẫn.";
        }

        return `
            <div class="interpretation-section topic-analysis">
                <h4>3. Phân Tích Chuyên Sâu: ${TOPIC_MAP[topicKey].label}</h4>
                <div class="dung-than-box">
                    <p><b>Dụng Thần:</b> ${dungThanTarget} (Hào ${lineIdx})</p>
                    <p><b>Ngũ Hành:</b> ${haoData.hanh}</p>
                    <p><b>Trạng thái:</b> ${isMoving ? 'Động' : 'Tĩnh'}</p>
                    <p><b>Lục Thú:</b> <span>${this.getLucThuForHao(lineIdx, lines, primary).name}</span></p>
                </div>
                <p class="verdict-text"><b>Nhận định:</b> ${verdict}</p>
                <p><i>(Dựa trên ngũ hành tháng ${CanChi.getCanChiOfMonth(new Date().getMonth() + 1, new Date().getFullYear()).chi} hành ${CanChi.getElementOfChi(CanChi.getCanChiOfMonth(new Date().getMonth() + 1, new Date().getFullYear()).chi)}, Dụng Thần đang ở trạng thái <b>${CanChi.getVuongSuy(haoData.hanh, CanChi.getElementOfChi(CanChi.getCanChiOfMonth(new Date().getMonth() + 1, new Date().getFullYear()).chi))}</b>).</i></p>
            </div>
        `;
    },

    getLucThuForHao: function (haoIdx, lines, primary) {
        // This is a helper for the topic analysis box
        // Needs the same date logic or just pass it in
        const dateObj = new Date(); // Simplified for now
        const canChiDay = CanChi.getCanChiOfDay(dateObj.getDate(), dateObj.getMonth() + 1, dateObj.getFullYear());
        const lucThuArray = CanChi.assignLucThu(canChiDay.can);
        return lucThuArray[haoIdx - 1];
    },

    getDungThan: function (topicKey, primary) {
        const map = {
            "tien_bac": "Thê Tài",
            "su_nghiep": "Quan Quỷ",
            "hon_nhan": "Quan Quỷ", // Simplified for now, logic can be added later for male/female
            "nha_cua": "Phụ Mẫu",
            "con_cai": "Tử Tôn",
            "benh_tat": "Quan Quỷ", // Often Quan Quỷ is the disease
            "phap_ly": "Quan Quỷ",
            "di_xa": "Thế Hào", // Special case handled by label "Thế"
            "mat_cua": "Thê Tài",
            "doi_nguoi": "Ứng Hào", // Simplified
            "lam_nha": "Phụ Mẫu",
            "khac": "Thế Hào"
        };

        let target = map[topicKey] || "Thế Hào";
        if (target === "Thế Hào") return "Thế"; // Match with data shorthand if needed
        return target;
    },

    getTransitionMeaning: function (p, t) {
        if (p.nap_giap.hanh === t.nap_giap.hanh) return "Trạng thái (cùng hành)";
        return `${p.nap_giap.hanh} sang ${t.nap_giap.hanh}`;
    }
};
