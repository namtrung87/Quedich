/**
 * Can Chi & Lunar Calendar Utilities
 * Provides conversion between Gregorian dates and Sexagenary cycle (Can Chi)
 */

const THIEN_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const DIA_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const LUC_THU = [
    { name: "Thanh Long", element: "Mộc", color: "#22c55e" },
    { name: "Chu Tước", element: "Hỏa", color: "#ef4444" },
    { name: "Câu Trần", element: "Thổ", color: "#f59e0b" },
    { name: "Đằng Xà", element: "Thổ", color: "#eab308" },
    { name: "Bạch Hổ", element: "Kim", color: "#f8fafc" },
    { name: "Huyền Vũ", element: "Thủy", color: "#3b82f6" }
];

const CanChi = {
    /**
     * Julian Day Number calculation
     */
    getJDN: function (d, m, y) {
        let a = Math.floor((14 - m) / 12);
        let y_val = y + 4800 - a;
        let m_val = m + 12 * a - 3;
        let jd = d + Math.floor((153 * m_val + 2) / 5) + 365 * y_val + Math.floor(y_val / 4) - Math.floor(y_val / 100) + Math.floor(y_val / 400) - 32045;
        return jd;
    },

    /**
     * Get Can Chi of Day
     */
    getCanChiOfDay: function (day, month, year) {
        let jd = this.getJDN(day, month, year);
        // JD 2458119 is a Giáp Tý day (2018-01-01 is JD 2458119.5, let's use a known anchor)
        // JD % 10 = index of Can, JD % 12 = index of Chi
        // Actually, JD starting point for Giáp Tý (0,0) is offset
        // Offset for Giáp (index 0): (jd + 9) % 10
        // Offset for Tý (index 0): (jd + 1) % 12
        let canIdx = (jd + 9) % 10;
        let chiIdx = (jd + 1) % 12;
        return {
            can: THIEN_CAN[canIdx],
            chi: DIA_CHI[chiIdx],
            canIdx, chiIdx
        };
    },

    /**
     * Get Can Chi of Month
     */
    getCanChiOfMonth: function (month, year) {
        // Based on the Year's Can
        let yearCanIdx = (year + 6) % 10;
        // Month Can starts from a specific offset based on year Can
        // Formula: (YearCan * 2 + Month) % 10
        let monthCanIdx = (yearCanIdx * 2 + month) % 10;
        let monthChiIdx = (month + 1) % 12; // Month 1 (Jan) is Dần (index 2) -> (1+1)%12 = 2
        return {
            can: THIEN_CAN[monthCanIdx],
            chi: DIA_CHI[monthChiIdx]
        };
    },

    /**
     * Get Can Chi of Year
     */
    getCanChiOfYear: function (year) {
        let canIdx = (year + 6) % 10;
        let chiIdx = (year + 8) % 12;
        return {
            can: THIEN_CAN[canIdx],
            chi: DIA_CHI[chiIdx]
        };
    },

    /**
     * Get Can Chi of Hour
     */
    getCanChiOfHour: function (dayCanIdx, hour24) {
        // 23h-1h is Tý (0), 1h-3h is Sửu (1), etc.
        let chiIdx = Math.floor((hour24 + 1) / 2) % 12;
        // Hour Can starts based on Day Can
        // Formula: (DayCanIdx * 2 + ChiIdx) % 10
        let canIdx = (dayCanIdx * 2 + chiIdx) % 10;
        return {
            can: THIEN_CAN[canIdx],
            chi: DIA_CHI[chiIdx],
            chiIdx
        };
    },

    /**
     * Assign Luc Thu (Six Animals) to 6 hao based on the day's Thien Can
     */
    assignLucThu: function (dayCan) {
        let startIndex = 0;
        // Mapping: Giáp/Ất -> Thanh Long (0)
        // Bính/Đinh -> Chu Tước (1)
        // Mậu -> Câu Trần (2)
        // Kỷ -> Đằng Xà (3)
        // Canh/Tân -> Bạch Hổ (4)
        // Nhâm/Quý -> Huyền Vũ (5)

        if (dayCan === "Giáp" || dayCan === "Ất") startIndex = 0;
        else if (dayCan === "Bính" || dayCan === "Đinh") startIndex = 1;
        else if (dayCan === "Mậu") startIndex = 2;
        else if (dayCan === "Kỷ") startIndex = 3;
        else if (dayCan === "Canh" || dayCan === "Tân") startIndex = 4;
        else if (dayCan === "Nhâm" || dayCan === "Quý") startIndex = 5;

        let result = [];
        for (let i = 0; i < 6; i++) {
            result.push(LUC_THU[(startIndex + i) % 6]);
        }
        return result; // From Hao 1 to Hao 6
    },

    /**
     * Get Wu Xing Element of a Chi
     */
    getElementOfChi: function (chi) {
        const map = {
            "Tý": "Thủy", "Hợi": "Thủy",
            "Dần": "Mộc", "Mão": "Mộc",
            "Tỵ": "Hỏa", "Ngọ": "Hỏa",
            "Thân": "Kim", "Dậu": "Kim",
            "Sửu": "Thổ", "Thìn": "Thổ", "Mùi": "Thổ", "Tuất": "Thổ"
        };
        return map[chi];
    },

    /**
     * Check Vuong Suy status (Ngu Hanh comparison)
     */
    getVuongSuy: function (targetHanh, monthHanh) {
        const relations = {
            "Thủy": { "Mộc": "Tướng", "Hỏa": "Tù", "Thổ": "Tử", "Kim": "Hưu", "Thủy": "Vượng" },
            "Mộc": { "Hỏa": "Tướng", "Thổ": "Tù", "Kim": "Tử", "Thủy": "Hưu", "Mộc": "Vượng" },
            "Hỏa": { "Thổ": "Tướng", "Kim": "Tù", "Thủy": "Tử", "Mộc": "Hưu", "Hỏa": "Vượng" },
            "Thổ": { "Kim": "Tướng", "Thủy": "Tù", "Mộc": "Tử", "Hỏa": "Hưu", "Thổ": "Vượng" },
            "Kim": { "Thủy": "Tướng", "Mộc": "Tù", "Hỏa": "Tử", "Thổ": "Hưu", "Kim": "Vượng" }
        };
        // Month Hanh is the source of energy
        // If Month Hanh == Target Hanh -> Vượng
        // If Month Hanh sinh Target Hanh -> Tướng
        // If Target Hanh sinh Month Hanh -> Hưu
        // If Target Hanh khắc Month Hanh -> Tù
        // If Month Hanh khắc Target Hanh -> Tử

        // Wait, the standard "Vuong Tuong Huu Tu Tu" rules are:
        // Đương lệnh giả Vượng (Month element = Hao element)
        // Ngã sinh giả Tướng (Hao element produces Month element) -> NO, opposite
        // Sinh ngã giả Tướng (Month element produces Hao element) -> YES
        // Ngã khắc giả Tù (Hao element controls Month element) -> YES
        // Khắc ngã giả Tử (Month element controls Hao element) -> YES
        // Sinh ngã giả Tướng, ngã sinh giả Hưu.

        // Correct Rule:
        // Vượng: Month == Target
        // Tướng: Month produces Target
        // Hưu: Target produces Month
        // Tù: Target controls Month
        // Tử: Month controls Target

        const sinhArr = { "Thủy": "Mộc", "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy" };
        const khacArr = { "Thủy": "Hỏa", "Hỏa": "Kim", "Kim": "Mộc", "Mộc": "Thổ", "Thổ": "Thủy" };

        if (targetHanh === monthHanh) return "Vượng";
        if (sinhArr[monthHanh] === targetHanh) return "Tướng";
        if (sinhArr[targetHanh] === monthHanh) return "Hưu";
        if (khacArr[targetHanh] === monthHanh) return "Tù";
        if (khacArr[monthHanh] === targetHanh) return "Tử";

        return "Bình";
    }
};
