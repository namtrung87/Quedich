/**
 * Mai Hoa Dich So (Plum Blossom Divination) Logic
 */

const MaiHua = {
    /**
     * Divine using Mai Hoa formula
     * @param {number} lunarYear - Year index (Can + Chi sum or simplified)
     * @param {number} lunarMonth - Lunar month (1-12)
     * @param {number} lunarDay - Lunar day (1-30)
     * @param {number} hourChiIdx - Hour index (1-12, Tý=1, Sửu=2, ...)
     * @returns {Object} - Results with upper/lower trigrams and moving line
     */
    divine: function (lunarYear, lunarMonth, lunarDay, hourChiIdx) {
        // Upper Trigram = (Year + Month + Day) % 8
        // Ordering: 1=Càn, 2=Đoài, 3=Ly, 4=Chấn, 5=Tốn, 6=Khảm, 7=Cấn, 8=Khôn (Tien Thien)
        const trigramsTienThien = ["", "☰", "☱", "☲", "☳", "☴", "☵", "☶", "☷"];

        let upperVal = (lunarYear + lunarMonth + lunarDay) % 8;
        if (upperVal === 0) upperVal = 8;
        const upper = trigramsTienThien[upperVal];

        // Lower Trigram = (Year + Month + Day + Hour) % 8
        let lowerVal = (lunarYear + lunarMonth + lunarDay + hourChiIdx) % 8;
        if (lowerVal === 0) lowerVal = 8;
        const lower = trigramsTienThien[lowerVal];

        // Moving Line = (Year + Month + Day + Hour) % 6
        let movingLine = (lunarYear + lunarMonth + lunarDay + hourChiIdx) % 6;
        if (movingLine === 0) movingLine = 6;

        return {
            upper,
            lower,
            movingLine,
            primary: HEXAGRAMS.find(h => h.upper === upper && h.lower === lower),
            lines: this.getLinesFromHex(upper, lower, movingLine)
        };
    },

    getLinesFromHex: function (upper, lower, movingLine) {
        const trigramToBits = {
            '☰': '111', '☷': '000', '☳': '100', '☵': '010',
            '☶': '001', '☲': '101', '☴': '011', '☱': '110'
        };
        const lowerBits = trigramToBits[lower];
        const upperBits = trigramToBits[upper];
        const allBits = (lowerBits + upperBits).split('');

        // Convert bits to Lục Hào values (7 for yang, 8 for yin)
        // If it's the moving line, change to 9 (old yang) or 6 (old yin)
        return allBits.map((bit, idx) => {
            const lineNum = idx + 1;
            const isYang = bit === '1';
            const isMoving = lineNum === movingLine;

            if (isYang) return isMoving ? 9 : 7;
            else return isMoving ? 6 : 8;
        });
    }
};
