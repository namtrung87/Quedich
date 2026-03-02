// --- existing content ... ---
const TOPIC_MAP = {
    "tien_bac": { label: "Tiền bạc / Tài lộc", dung_than: "Thê Tài", icon: "💰", desc: "Hỏi về thu nhập, đầu tư, nợ nần, buôn bán." },
    "su_nghiep": { label: "Sự nghiệp / Công danh", dung_than: "Quan Quỷ", icon: "🏛️", desc: "Hỏi về thăng tiến, chức vụ, thi cử, cấp trên." },
    "hon_nhan": { label: "Hôn nhân / Tình duyen", dung_than: "Thê Tài/Quan Quỷ", icon: "💍", desc: "Nam hỏi vợ lấy Thê Tài, Nữ hỏi chồng lấy Quan Quỷ." },
    "nha_cua": { label: "Nhà cửa / Hợp đồng", dung_than: "Phụ Mẫu", icon: "🏠", desc: "Hỏi về đất đai, nhà ở, bằng cấp, giấy tờ pháp lý." },
    "con_cai": { label: "Con cái / Niềm vui", dung_than: "Tử Tôn", icon: "👶", desc: "Hỏi về con cái, thai nghén, giải tỏa ưu phiền." },
    "benh_tat": { label: "Bệnh tật / Sức khỏe", dung_than: "Quan Quỷ/Tử Tôn", icon: "🏥", desc: "Hào Quan Quỷ là bệnh, hào Tử Tôn là thuốc/bác sĩ." },
    "phap_ly": { label: "Pháp lý / Kiện tụng", dung_than: "Quan Quỷ", icon: "⚖️", desc: "Hỏi về tranh chấp, tòa án, chính quyền." },
    "di_xa": { label: "Đi xa / Xuất hành", dung_than: "Thế Hào", icon: "✈️", desc: "Xem sự an toàn và thuận lợi của bản thân khi đi xa." },
    "mat_cua": { label: "Mất của / Tìm đồ", dung_than: "Thê Tài", icon: "🔍", desc: "Hỏi về của cải bị mất, khả năng tìm lại được." },
    "doi_nguoi": { label: "Đợi người / Tin tức", dung_than: "Thế Hợp/Ứng", icon: "✉️", desc: "Tùy mối quan hệ (Bạn bè=Huynh, Cha mẹ=Phụ...)." },
    "lam_nha": { label: "Làm nhà / Phong thủy", dung_than: "Phụ Mẫu", icon: "🏗️", desc: "Hỏi về việc xây dựng, sửa sang, long mạch." },
    "khac": { label: "Chủ đề khác", dung_than: "Thế Hào", icon: "❓", desc: "Luận giải tổng quát dựa trên Thế-Ứng và Nhật Nguyệt." }
};

const GLOSSARY = {
    "Dụng Thần": {
        short: "Nhân vật chính của quẻ",
        desc: "Dụng thần tượng trưng cho sự việc, con người mà ta đang muốn hỏi đến trong quẻ. Ví dụ: Hỏi công danh lấy Quan Quỷ, hỏi tiền bạc lấy Thê Tài làm Dụng Thần.",
        source: "Tăng San Bốc Dịch"
    },
    "Nguyên Thần": {
        short: "Nguồn sinh trợ cho Dụng Thần",
        desc: "Hào sinh ra Dụng Thần được gọi là Nguyên Thần. Nguyên Thần vượng thì Dụng Thần mạnh, sự việc dễ thành tựu.",
        source: "Lục Hào Phệ Cốt"
    },
    "Kỵ Thần": {
        short: "Kẻ thù của Dụng Thần",
        desc: "Hào khắc chế Dụng Thần. Kỵ Thần mà vượng, lại thêm động thì sự việc dở dang, gặp tiểu nhân quấy phá hoặc tai họa.",
        source: "Tăng San Bốc Dịch"
    },
    "Cừu Thần": {
        short: "Nguồn sinh trợ cho Kỵ Thần",
        desc: "Hào sinh ra Kỵ Thần và khắc chế Nguyên Thần. Cừu Thần vượng báo hiệu gian nan chồng chất.",
        source: "Lục Hào Cơ Bản"
    },
    "Phi Thần": {
        short: "Hào che khuất",
        desc: "Khi Dụng Thần không xuất hiện trên quẻ (Phục Thần), hào nằm đè lên nó gọi là Phi Thần. Cần Phi Thần suy yếu để Phục Thần xuất hiện.",
        source: "Bốc Phệ Chính Tông"
    },
    "Phục Thần": {
        short: "Hào ẩn nấp",
        desc: "Dụng thần không hiện trên quẻ chính mà phải tìm ở quẻ gốc (Bát Thuần), gọi là Phục Thần. Chủ sự việc đang nghẽn, bị che giấu.",
        source: "Tăng San Bốc Dịch"
    },
    "Tuần Không": {
        short: "Trạng thái trống rỗng",
        desc: "Dựa vào ngày gieo quẻ, có những hào rơi vào vòng Không Vong (Không có lực). Hào Không thì sự việc hư ảo, chưa thành sự thực hoặc mất mát.",
        source: "Dã Hạc Toàn Thư"
    },
    "Nguyệt Phá": {
        short: "Đại kỵ của Hào",
        desc: "Hào bị tháng (Nguyệt Kiến) xung khắc gọi là Phá. Hào Phá như cây gãy cành, vô dụng và không thể thành sự.",
        source: "Tăng San Bốc Dịch"
    },
    "Ám Động": {
        short: "Sự xoay chuyển ngầm",
        desc: "Hào tĩnh vượng tướng nhưng bị Nhật xung gọi là Ám Động. Tượng trưng cho sự việc đang âm thầm diễn ra mà chưa bộc lộ rõ.",
        source: "Lục Hào Chuyên Sâu"
    },
    "Nhật Phá": {
        short: "Tán loạn",
        desc: "Hào hưu tù, suy yếu lại bị Nhật xung gọi là Nhật Phá. Tượng trưng cho sự đổ vỡ hoàn toàn, không thể vãn hồi.",
        source: "Bốc Phệ Chính Tông"
    },
    "Lục Thân": {
        short: "Sáu mối quan hệ",
        desc: "Phụ Mẫu, Huynh Đệ, Tử Tôn, Thê Tài, Quan Quỷ và Bản Thân (Thế). Dùng để xác định các phương diện của cuộc sống.",
        source: "Bốc Phệ Đại Toàn"
    },
    "Thanh Long": {
        short: "Thần của sự vui vẻ, may mắn",
        desc: "Chủ về hỷ sự, tiền bạc, cưới xin, quý nhân. Nếu động ở hào Thê Tài hoặc Quan Quỷ thì rất tốt.",
        source: "Lục Thú Bí Truyền"
    },
    "Bạch Hổ": {
        short: "Thần của sự hung dữ, tang tóc",
        desc: "Chủ về tai nạn, đổ máu, tang gia, bệnh tật cấp tính. Rất kỵ khi động ở hào Dụng Thần.",
        source: "Lục Thú Bí Truyền"
    },
    "Chu Tước": {
        short: "Thần của lời nói, tin tức",
        desc: "Chủ về khẩu thiệt, thị phi, văn thư, tin nhắn, tranh cãi. Nếu động ở hào Quan Quỷ dễ có kiện cáo.",
        source: "Lục Thú Bí Truyền"
    },
    "Huyền Vũ": {
        short: "Thần của sự đen tối, trộm cắp",
        desc: "Chủ về mờ ám, gian xảo, mất mát tài sản, ngoại tình. Nếu lâm vào hào Kỵ Thần thì chủ sự dối trá.",
        source: "Lục Thú Bí Truyền"
    },
    "Cổ Trần": {
        short: "Thần của sự trì trệ, đất đai",
        desc: "Chủ về ổn định nhưng chậm chạp, tranh chấp đất đai, nhà cửa. Lâm vào hào Thế chủ tính cách thật thà nhưng cố chấp.",
        source: "Lục Thú Bí Truyền"
    },
    "Đằng Xà": {
        short: "Thần của sự lo âu, kỳ quái",
        desc: "Chủ về giấc mơ, hoảng hốt, quái dị, lo lắng vô cớ. Nếu động hào Quan Quỷ chủ gặp chuyện kỳ lạ khó giải.",
        source: "Lục Thú Bí Truyền"
    },
    "Thế Hào": {
        short: "Hào của mình",
        desc: "Đại diện cho người gieo quẻ (chủ thể). Thế vượng thì mình mạnh, Thế suy thì mình gặp bất lợi.",
        source: "Tăng San Bốc Dịch"
    },
    "Ứng Hào": {
        short: "Hào của đối phương",
        desc: "Đại diện cho đối tượng giao dịch, đối thủ, hoặc nơi mình định đến. Mối quan hệ Thế-Ứng cho biết sự tương tác.",
        source: "Tăng San Bốc Dịch"
    },
    "Quái Cung": {
        short: "Nhà của quẻ",
        desc: "64 quẻ được chia vào 8 cung (Càn, Khảm, Cấn, Chấn, Tốn, Ly, Khôn, Đoài). Ngũ hành của cung định ra Lục Thân cho quẻ.",
        source: "Nạp Giáp Pháp"
    },
    "Tiến Thần": {
        short: "Sự phát triển đi lên",
        desc: "Hào động hóa ra hào cùng hành vượng hơn (VD: Dần hóa Mão). Chủ sự việc đang tiến triển thuận lợi, bền vững.",
        source: "Tăng San Bốc Dịch"
    },
    "Thoái Thần": {
        short: "Sự suy giảm, rút lui",
        desc: "Hào động hóa ra hào cùng hành nhưng yếu hơn (VD: Mão hóa Dần). Chủ sự việc đang tàn lụi, nản lòng thoái chí.",
        source: "Tăng San Bốc Dịch"
    },
    "Nguyệt Kiến": {
        short: "Tháng gieo quẻ",
        desc: "Đóng vai trò như Tể tướng, nắm quyền sinh sát trong tháng. Hào được Nguyệt sinh là vượng, bị Nguyệt khắc là suy.",
        source: "Lục Hào Cơ Bản"
    },
    "Nhật Kiến": {
        short: "Ngày gieo quẻ",
        desc: "Đóng vai trò như Thiên tử, nắm quyền tối cao xuyên suốt các thời điểm. Có khả năng xung động hào tĩnh hoặc xung sát hào vượng.",
        source: "Lục Hào Cơ Bản"
    },
    "Nạp Giáp": {
        short: "Gắn nạp Thiên Can Địa Chi",
        desc: "Phương pháp đưa 12 Địa Chi và 10 Thiên Can vào 6 hào của quẻ để tính toán ngũ hành.",
        source: "Kinh Dịch Bí Lục"
    },
    "Lục Thú": {
        short: "Sáu thần thú",
        desc: "Thanh Long, Chu Tước, Cẩu Trần, Đằng Xà, Bạch Hổ, Huyền Vũ. Dùng để hỗ trợ luận đoán tính chất sự việc.",
        source: "Lục Hào Chuyên Sâu"
    },
    "Phản Ngâm": {
        short: "Sự lộn xộn, bất an",
        desc: "Hào động hóa ra hào xung ngược lại mình (VD: Tý hóa Ngọ). Chủ sự việc đảo điên, lo lắng kéo dài.",
        source: "Tăng San Bốc Dịch"
    },
    "Phục Ngâm": {
        short: "Sự bế tắc, đau khổ",
        desc: "Hào động hóa ra hào giống hệt mình. Chủ sự việc đình trệ, rầu rĩ, không thể tiến thoái.",
        source: "Tăng San Bốc Dịch"
    },
    "Tuyệt": {
        short: "Trạng thái diệt vong",
        desc: "Hào động hóa ra hào là đất Tuyệt của nó (VD: Thủy hóa Tỵ). Chủ sự việc đi vào ngõ cụt, biến mất.",
        source: "Trường Sinh Thập Nhị Thần"
    },
    "Trường Sinh": {
        short: "Trạng thái khởi đầu",
        desc: "Hào động hóa ra đất Trường sinh. Chủ sự việc đang ở giai đoạn bắt đầu đầy triển vọng.",
        source: "Trường Sinh Thập Nhị Thần"
    },
    "Mộ": {
        short: "Trạng thái ẩn nấp, chôn vùi",
        desc: "Hào rơi vào đất Mộ. Chủ sự việc bị che giấu, u mê hoặc người gieo đang bị kìm kẹp.",
        source: "Tăng San Bốc Dịch"
    },
    "Xung Khởi": {
        short: "Xung cho đứng dậy",
        desc: "Hào tĩnh vượng được Nhật xung gọi là Xung khởi. Nó có sức mạnh như hào động.",
        source: "Bốc Phệ Chính Tông"
    },
    "Tán": {
        short: "Tan rã",
        desc: "Hào hưu tù (yếu) bị Nhật xung gọi là Xung tán. Sự việc sẽ tan vỡ, không thành.",
        source: "Dã Hạc Toàn Thư"
    },
    "Tam Hợp Cục": {
        short: "Sự liên kết lớn",
        desc: "Ba hào kết hợp tạo thành một Ngũ hành mới mạnh mẽ (VD: Hợi Mão Mùi hóa Mộc). Chủ sự hợp tác, sức mạnh tập thể.",
        source: "Lục Hào Đại Toàn"
    },
    "Lục Hợp": {
        short: "Sự hòa hợp, trói buộc",
        desc: "Hai hào có địa chi hợp nhau (VD: Tý Sửu). Chủ sự việc gắn kết, thâm giao hoặc bị cản trở do tình cảm.",
        source: "Lục Hào Cơ Bản"
    },
    "Lục Xung": {
        short: "Sự va chạm, tan rã",
        desc: "Hai hào có địa chi đối nghịch (VD: Tý Ngọ). Chủ sự chia ly, xung đột, nhanh chóng tan biến.",
        source: "Lục Hào Cơ Bản"
    },
    "Quý Nhân": {
        short: "Người giúp đỡ",
        desc: "Thần sát mang lại may mắn. Nếu Dụng Thần lâm Thiên Ất Quý Nhân thì gặp họa hóa phúc.",
        source: "Thần Sát Tổng Luận"
    },
    "Đào Hoa": {
        short: "Thần của duyên dáng, tửu sắc",
        desc: "Chủ về tình duyên, sự lãng mạn nhưng cũng chủ về dâm dật, ăn chơi nếu lâm vào hào xấu.",
        source: "Thần Sát Tổng Luận"
    },
    "Dịch Mã": {
        short: "Thần của sự di chuyển",
        desc: "Chủ về đi xa, xuất ngoại, thay đổi chỗ ở hoặc công việc nhanh chóng.",
        source: "Thần Sát Tổng Luận"
    },
    "Hưu Tù": {
        short: "Trạng thái yếu ớt",
        desc: "Hào không được thời gian (Nhật Nguyệt) hỗ trợ, bị khắc hoặc sinh ra bên ngoài quá nhiều nên mất lực.",
        source: "Lục Hào Cơ Bản"
    },
    "Vượng Tướng": {
        short: "Trạng thái mạnh mẽ",
        desc: "Hào được Nhật Nguyệt sinh phù hoặc cùng hành, mang năng lượng cao nhất để thực thi sự việc.",
        source: "Lục Hào Cơ Bản"
    },
    "Hỏa": { short: "Hành Hỏa", desc: "Chủ về lễ nghĩa, nóng nảy, phương Nam, màu đỏ.", source: "Ngũ Hành Luận" },
    "Thủy": { short: "Hành Thủy", desc: "Chủ về trí tuệ, uyển chuyển, phương Bắc, màu đen.", source: "Ngũ Hành Luận" },
    "Mộc": { short: "Hành Mộc", desc: "Chủ về lòng nhân, tăng trưởng, phương Đông, màu xanh.", source: "Ngũ Hành Luận" },
    "Kim": { short: "Hành Kim", desc: "Chủ về nghĩa khí, cứng rắn, phương Tây, màu trắng.", source: "Ngũ Hành Luận" },
    "Thổ": { short: "Hành Thổ", desc: "Chủ về uy tín, trung tâm, sườn núi, màu vàng.", source: "Ngũ Hành Luận" }
};

// ... copy paste the rest of data.js to not lose it ...
const TRIGRAMS = {
    "☰": { name: "Càn", nature: "Thiên", attribute: "Mạnh mẽ", direction: "Tây Bắc", element: "Kim" },
    "☷": { name: "Khôn", nature: "Địa", attribute: "Nhu thuận", direction: "Tây Nam", element: "Thổ" },
    "☳": { name: "Chấn", nature: "Lôi", attribute: "Chuyển động", direction: "Đông", element: "Mộc" },
    "☵": { name: "Khảm", nature: "Thủy", attribute: "Hiểm trở", direction: "Bắc", element: "Thủy" },
    "☶": { name: "Cấn", nature: "Sơn", attribute: "Ngưng nghỉ", direction: "Đông Bắc", element: "Thồ" },
    "☲": { name: "Ly", nature: "Hỏa", attribute: "Sáng sủa", direction: "Nam", element: "Hỏa" },
    "☴": { name: "Tốn", nature: "Phong", attribute: "Thâm nhập", direction: "Đông Nam", element: "Mộc" },
    "☱": { name: "Đoài", nature: "Trạch", attribute: "Vui vẻ", direction: "Tây", element: "Kim" }
};

const HEXAGRAMS = [
    {
        id: 1, symbol: "䷀", name: "Thuần Càn", pinyin: "Qián", upper: "☰", lower: "☰",
        summary: "Quẻ Càn đại diện cho sức mạnh sáng tạo của Trời, sự kiên trì và tiến thủ không ngừng.",
        thoan_tu: "Càn. Nguyên, hanh, lợi, trinh.",
        tuong_truyen: "Thiên hành kiện, quân tử dĩ tự cường bất tức. (Trời vận hành mạnh mẽ, bậc quân tử nên tự cường không nghỉ)."
    },
    {
        id: 2, symbol: "䷁", name: "Thuần Khôn", pinyin: "Kūn", upper: "☷", lower: "☷",
        summary: "Quẻ Khôn đại diện cho đất, sự bao dung, nhu thuận và hỗ trợ.",
        thoan_tu: "Khôn. Nguyên, hanh, lợi tẫn mã chi trinh.",
        tuong_truyen: "Địa thế khôn, quân tử dĩ hậu đức tải vật. (Đất có thế dày, bậc quân tử nên lấy đức dày mà nâng đỡ vạn vật)."
    },
    {
        id: 3, symbol: "䷂", name: "Thủy Lôi Truân", pinyin: "Zhūn", upper: "☵", lower: "☳",
        summary: "Gian nan ban đầu, giống như mầm non mới nhú lên từ lòng đất.",
        thoan_tu: "Truân. Nguyên, hanh, lợi, trinh. Vật dụng hữu vãng, lợi kiến hầu.",
        tuong_truyen: "Vân lôi, truân. Quân tử dĩ kinh luân. (Mây sấm cuộn lại là quẻ Truân. Bậc quân tử nên ra sức kinh bang tế thế)."
    },
    {
        id: 4, symbol: "䷃", name: "Sơn Thủy Mông", pinyin: "Méng", upper: "☶", lower: "☵",
        summary: "Sự non nớt, mờ mịt, cần sự giáo dục và khai sáng.",
        thoan_tu: "Mông. Hanh. Phỉ ngã cầu đồng mông, đồng mông cầu ngã.",
        tuong_truyen: "Sơn hạ xuất tuyền, mông. Quân tử dĩ quả hạnh dục đức. (Dưới núi có suối chảy ra là quẻ Mông. Bậc quân tử nên lấy nết thận trọng để nuôi đức)."
    },
    {
        id: 5, symbol: "䷄", name: "Thủy Thiên Nhu", pinyin: "Xū", upper: "☵", lower: "☰",
        summary: "Chờ đợi thời cơ, kiên nhẫn tích lũy sức mạnh trước khi hành động.",
        thoan_tu: "Nhu. Hữu phu, quang hanh, trinh cát. Lợi thiệp đại xuyên.",
        tuong_truyen: "Vân thượng ư thiên, nhu. Quân tử dĩ ẩm thực yến nhạc. (Mây ở trên trời là quẻ Nhu. Bậc quân tử nên ăn uống tiệc tùng vui vẻ để chờ thời)."
    },
    {
        id: 6, symbol: "䷅", name: "Thiên Thủy Tụng", pinyin: "Sòng", upper: "☰", lower: "☵",
        summary: "Sự tranh chấp, bất hòa, cần thận trọng trong lời nói và hành động.",
        thoan_tu: "Tụng. Hữu phu, túng, dịch, trung cát, chung hung. Lợi kiến đại nhân, bất lợi thiệp đại xuyên.",
        tuong_truyen: "Thiên dữ thủy vi hành, tụng. Quân tử dĩ tác sự mưu thủy. (Trời và nước đi ngược nhau là quẻ Tụng. Bậc quân tử khi làm việc nên mưu tính từ lúc đầu)."
    },
    {
        id: 7, symbol: "䷆", name: "Địa Thủy Sư", pinyin: "Shī", upper: "☷", lower: "☵",
        summary: "Đạo dùng binh, sự tổ chức, kỷ luật và sức mạnh tập thể.",
        thoan_tu: "Sư. Trinh, trượng nhân cát, vô cửu.",
        tuong_truyen: "Địa trung hữu thủy, sư. Quân tử dĩ dung dân súc chúng. (Trong đất có nước là quẻ Sư. Bậc quân tử nên lấy đức bao dung dân chúng)."
    },
    {
        id: 8, symbol: "䷇", name: "Thủy Địa Tỷ", pinyin: "Bǐ", upper: "☵", lower: "☷",
        summary: "Sự đoàn kết, thân thiện, tìm kiếm sự đồng lòng và hỗ trợ.",
        thoan_tu: "Tỷ. Cát. Nguyên phệ, nguyên vĩnh trinh, vô cửu.",
        tuong_truyen: "Địa thượng hữu thủy, tỷ. Tiên vương dĩ kiến vạn quốc, thân chư hầu. (Trên đất có nước là quẻ Tỷ. Các bậc tiên vương lấy đó để lập muôn nước, thân với chư hầu)."
    },
    {
        id: 9, symbol: "䷈", name: "Thiên Phong Tiểu Súc", pinyin: "Xiǎo Xù", upper: "☰", lower: "☴",
        summary: "Sự ngăn cản nhỏ, cần kiên trì và chờ đợi gió thổi mây tan.",
        thoan_tu: "Tiểu Súc: Hanh. Mật vân bất vũ, tự ngã tây giao. (Quẻ Tiểu Súc: Hanh thông. Mây dày mà không mưa, từ bờ cõi phía Tây của ta.)",
        tuong_truyen: "Thiên thượng hữu phong, tiểu súc. Quân tử dĩ nghị văn đức. (Trên trời có gió, là quẻ Tiểu Súc. Người quân tử noi theo đó mà bàn luận về văn đức của mình.)"
    },
    {
        id: 10, symbol: "䷉", name: "Thiên Trạch Lý", pinyin: "Lǚ", upper: "☰", lower: "☱",
        summary: "Phép ứng xử, dẫm lên đuôi hổ mà không bị cắn nhờ thái độ đúng mực.",
        thoan_tu: "履虎尾，不咥人，亨。(Dẫm đuôi cọp mà cọp không cắn người, hanh thông.)",
        tuong_truyen: "天上天下，履。君子以辨上下，定民志。(Trời ở trên, hồ ở dưới: là quẻ Lý. Người quân tử noi theo đó mà phân biệt trên dưới, định rõ chí hướng của dân.)"
    },
    {
        id: 11, symbol: "䷊", name: "Địa Thiên Thái", pinyin: "Tài", upper: "☷", lower: "☰",
        summary: "Thời kỳ hưng thịnh, giao hòa tốt đẹp giữa trời và đất.",
        thoan_tu: "泰：小往大來，吉亨。(Thái: Cái nhỏ đi, cái lớn đến, tốt đẹp, hanh thông.)",
        tuong_truyen: "象曰：天地交泰，后以財成天地之道，輔相天地之宜，以左右民。(Tượng viết: Trời đất giao hòa, tạo nên quẻ Thái. Bậc quân tử noi theo đó mà giúp thành đạo của trời đất, trợ giúp sự thích hợp của trời đất, để nâng đỡ muôn dân.)"
    },
    {
        id: 12, symbol: "䷋", name: "Thiên Địa Bĩ", pinyin: "Pǐ", upper: "☰", lower: "☷",
        summary: "Sự bế tắc, không thông, thời kỳ khó khăn cần ẩn nhẫn.",
        thoan_tu: "否之匪人，不利君子貞。大往小來。 (Sự bĩ tắc là phi nhân, không lợi cho người quân tử giữ sự chính đáng. Cái lớn đi, cái nhỏ đến.)",
        tuong_truyen: "天地不交，否。君子以儉德辟難，不可榮以祿。 (Trời đất không giao hòa, đó là quẻ Bĩ. Người quân tử lấy sự tiết kiệm đức hạnh để tránh tai họa, không thể hưởng vinh hoa bằng bổng lộc.)"
    },
    {
        id: 13, symbol: "䷌", name: "Thiên Hỏa Đồng Nhân", pinyin: "Tóng Rén", upper: "☰", lower: "☲",
        summary: "Sự hòa đồng giữa người với người, cùng hướng tới mục tiêu chung.",
        thoan_tu: "同人于野，亨。利涉大川。利君子貞。(Hòa đồng với mọi người ở nơi đồng nội, hanh thông. Lợi vượt sông lớn. Lợi cho người quân tử giữ sự chính đáng.)",
        tuong_truyen: "天與火，同人。君子以類族辨物。(Trời cùng với lửa, là quẻ Đồng Nhân. Người quân tử noi theo đó mà phân loại các giống loài, phân biệt các sự vật.)"
    },
    {
        id: 14, symbol: "䷍", name: "Hỏa Thiên Đại Hữu", pinyin: "Dà Yǒu", upper: "☲", lower: "☰",
        summary: "Sự sở hữu lớn lao, thời kỳ sung túc và giàu sang.",
        thoan_tu: "大有：元亨。(Đại Hữu: Nguyên hanh. - Đại Hữu: Rất hanh thông.)",
        tuong_truyen: "天在火上，大有。君子以竭惡揚善，順天休命。(Thiên tại Hỏa thượng, Đại Hữu. Quân tử dĩ kiệt ác dương thiện, thuận Thiên hưu mệnh. - Trời ở trên lửa, là quẻ Đại Hữu. Người quân tử noi theo đó mà dẹp bỏ điều ác, đề cao điều thiện, thuận theo mệnh tốt của Trời.)"
    },
    {
        id: 15, symbol: "䷎", name: "Địa Sơn Khiêm", pinyin: "Qiān", upper: "☷", lower: "☶",
        summary: "Sự khiêm tốn, lấy thấp làm cao, là quẻ tốt nhất trong Kinh Dịch.",
        thoan_tu: "謙，亨。君子有終。",
        tuong_truyen: "地中有山，謙。君子以裒多益寡，稱物平施。"
    },
    {
        id: 16, symbol: "䷏", name: "Lôi Địa Dự", pinyin: "Yù", upper: "☳", lower: "☷",
        summary: "Sự vui vẻ, chuẩn bị sẵn sàng, dự đoán và hưng phấn.",
        thoan_tu: "豫，剛應而志行，順以動，豫。豫，順以動，故天地如之，而況建侯行師乎？天地以順動，故日月不過而四時不忒，聖人以順動，則刑罰清而民服。豫之時義大矣哉！",
        tuong_truyen: "雷出地奮，豫。先王以作樂崇德，殷薦之上帝，以配祖考。"
    },
    {
        id: 17, symbol: "䷐", name: "Trạch Lôi Tùy", pinyin: "Suí", upper: "☱", lower: "☳",
        summary: "Sự thuận theo thời thế, tùy hỷ công đức, không cưỡng cầu.",
        thoan_tu: "Thoán viết: Tùy, Cương lai nhi hạ nhu, Động nhi thuyết, Tùy. Đại hanh trinh, vô cữu, nhi thiên hạ tùy thời. Tùy thời chi nghĩa đại hĩ tai!",
        tuong_truyen: "Tượng viết: Trạch trung hữu Lôi, Tùy. Quân tử dĩ hướng hối nhập yến tức."
    },
    {
        id: 18, symbol: "䷑", name: "Sơn Phong Cổ", pinyin: "Gǔ", upper: "☶", lower: "☴",
        summary: "Sự đổ nát, mục nát, cần cải cách và chấn chỉnh lại từ đầu.",
        thoan_tu: "蠱，元亨，利涉大川。先甲三日，後甲三日。",
        tuong_truyen: "山下有風，蠱。君子以振民育德。"
    },
    {
        id: 19, symbol: "䷒", name: "Địa Trạch Lâm", pinyin: "Lín", upper: "☷", lower: "☱",
        summary: "Sự tiến đến, giám sát, thời điểm bắt đầu hành động mạnh mẽ.",
        thoan_tu: "臨，元亨利貞。至于八月有凶。",
        tuong_truyen: "象曰：澤上有地，臨。君子以教思無窮，容保民無疆。"
    },
    {
        id: 20, symbol: "䷓", name: "Phong Địa Quan", pinyin: "Guān", upper: "☴", lower: "☷",
        summary: "Sự quan sát, xem xét, làm gương cho người khác noi theo.",
        thoan_tu: "觀。盥而不薦，有孚顒若。",
        tuong_truyen: "象曰：風行地上，觀。先王以省方觀民設教。"
    },
    {
        id: 21, symbol: "䷔", name: "Hỏa Lôi Phệ Hạp", pinyin: "Shì Hé", upper: "☲", lower: "☳",
        summary: "Cắn đứt trở ngại, thực thi pháp luật và công lý.",
        thoan_tu: "噬嗑，亨。 利用獄。",
        tuong_truyen: "雷電噬嗑。 先王以明罰勅法。"
    },
    {
        id: 22, symbol: "䷕", name: "Sơn Hỏa Bí", pinyin: "Bì", upper: "☶", lower: "☲",
        summary: "Sự trang sức, vẻ đẹp bên ngoài, văn hóa và lễ nghi.",
        thoan_tu: "賁，亨。小利有攸往。",
        tuong_truyen: "山下有火，賁。君子以明庶政，无敢折獄。"
    },
    {
        id: 23, symbol: "䷖", name: "Sơn Địa Bác", pinyin: "Bō", upper: "☶", lower: "☷",
        summary: "Sự tiêu tán, sụp đổ, thời kỳ tiểu nhân đắc thế, cần ẩn náu.",
        thoan_tu: "剝，不利有攸往。",
        tuong_truyen: "山附於地，剝。君子以厚下安宅。"
    },
    {
        id: 24, symbol: "䷗", name: "Địa Lôi Phục", pinyin: "Fù", upper: "☷", lower: "☳",
        summary: "Sự quay lại, phục hồi, ánh sáng trở lại sau bóng tối.",
        thoan_tu: "復亨。出入無疾。朋來无咎。反復其道。七日來復。利有攸往。",
        tuong_truyen: "雷在地中。復。先王以至日閉關。商旅不行。后不省方。"
    },
    {
        id: 25, symbol: "䷘", name: "Thiên Lôi Vô Vọng", pinyin: "Wú Wàng", upper: "☰", lower: "☳",
        summary: "Sự ngay thẳng, không làm càn, thuận theo tự nhiên.",
        thoan_tu: "Vô Vọng, nguyên hanh, lợi trinh. Kỳ phỉ chính hữu sảnh, bất lợi hữu du vãng.",
        tuong_truyen: "Tượng viết: Thiên hạ hữu lôi, Vô Vọng. Quân tử dĩ tư bất xuất kỳ vị."
    },
    {
        id: 26, symbol: "䷙", name: "Sơn Thiên Đại Súc", pinyin: "Dà Xù", upper: "☶", lower: "☰",
        summary: "Sự tích lũy lớn, nuôi dưỡng tài năng và đức độ.",
        thoan_tu: "大畜：利貞。不家食吉，利涉大川。",
        tuong_truyen: "象曰：天在山中，大畜。君子以多識前言往行，以畜其德。"
    },
    {
        id: 27, symbol: "䷚", name: "Sơn Lôi Di", pinyin: "Yí", upper: "☶", lower: "☳",
        summary: "Nuôi dưỡng, lời ăn tiếng nói và cách chăm sóc bản thân.",
        thoan_tu: "頤: 貞吉。觀頤，自求口實。",
        tuong_truyen: "象曰: 山下有雷，頤。君子以慎言語，節飲食。"
    },
    {
        id: 28, symbol: "䷛", name: "Trạch Phong Đại Quá", pinyin: "Dà Guò", upper: "☱", lower: "☴",
        summary: "Sự quá mức, cột kèo cong gãy, cần hành động phi thường.",
        thoan_tu: "大過：棟撓，利有攸往，亨。",
        tuong_truyen: "象曰：澤滅木，大過。君子以獨立不懼，遯世無悶。"
    },
    {
        id: 29, symbol: "䷜", name: "Thuần Khảm", pinyin: "Kǎn", upper: "☵", lower: "☵",
        summary: "Sự hiểm nguy chồng chất, cần lòng tin và sự kiên trì vượt khó.",
        thoan_tu: "Khảm trùng điệp, có lòng tin, giữ lòng thì hanh thông, hành động có sự tôn quý.",
        tuong_truyen: "Nước chảy liên tục, là quẻ Tập Khảm. Người quân tử noi đó mà giữ đức hạnh thường xuyên, và học tập, rèn luyện việc giáo hóa."
    },
    {
        id: 30, symbol: "䷝", name: "Thuần Ly", pinyin: "Lí", upper: "☲", lower: "☲",
        summary: "Sự rạng rỡ, văn minh, sự bám víu vào chính nghĩa.",
        thoan_tu: "離，利貞，亨。畜牝牛吉。",
        tuong_truyen: "明兩作，離。大人以繼明照于四方。"
    },
    {
        id: 31, symbol: "䷞", name: "Trạch Sơn Hàm", pinyin: "Xián", upper: "☱", lower: "☶",
        summary: "Sự giao cảm, tình yêu, tác động lẫn nhau một cách tự nhiên.",
        thoan_tu: "咸：亨，利貞，取女吉。",
        tuong_truyen: "象曰：山上有澤，咸；君子以虛受人。"
    },
    {
        id: 32, symbol: "䷟", name: "Lôi Phong Hằng", pinyin: "Héng", upper: "☳", lower: "☴",
        summary: "Sự lâu bền, đạo phu thê, kiên định với đường lối đúng đắn.",
        thoan_tu: "Hằng, hanh, vô cữu, lợi trinh, lợi hữu du vãng.",
        tuong_truyen: "Lôi phong, Hằng. Quân tử dĩ lập bất dịch phương."
    },
    {
        id: 33, symbol: "䷠", name: "Thiên Sơn Độn", pinyin: "Dùn", upper: "☰", lower: "☶",
        summary: "Sự ẩn lui, rút lui để bảo toàn lực lượng khi thời cơ chưa tới.",
        thoan_tu: "遁，亨。小利貞。",
        tuong_truyen: "象曰：天下有山，遁。君子以遠小人，不惡而嚴。"
    },
    {
        id: 34, symbol: "䷡", name: "Lôi Thiên Đại Tráng", pinyin: "Dà Zhuàng", upper: "☳", lower: "☰",
        summary: "Sức mạnh to lớn, cần dùng đức để tiết chế sức mạnh.",
        thoan_tu: "大壯，利貞。大者壯也。剛以動，故壯。大壯利貞，大者正也。正大而天地之情可見矣。",
        tuong_truyen: "雷在天上，大壯。君子以非禮勿履。"
    },
    {
        id: 35, symbol: "䷢", name: "Hỏa Địa Tấn", pinyin: "Jìn", upper: "☲", lower: "☷",
        summary: "Sự tiến bộ, thăng tiến, giống như mặt trời mọc lên khỏi mặt đất.",
        thoan_tu: "晉：康侯用錫馬蕃庶，晝日三接。",
        tuong_truyen: "明出地上，晉。君子以自昭明德。"
    },
    {
        id: 36, symbol: "䷣", name: "Địa Hỏa Minh Di", pinyin: "Míng Yí", upper: "☷", lower: "☲",
        summary: "Sự tổn thương ánh sáng, thời kỳ đen tối cần giấu mình.",
        thoan_tu: "明夷，利艱貞。亨。 彖曰：明夷，傷于外也。內文明而外柔順，以蒙大難，文王以之。利艱貞，亨，以正其位也。",
        tuong_truyen: "明入地中，明夷。君子以莅眾用晦而明。"
    },
    {
        id: 37, symbol: "䷤", name: "Phong Hỏa Gia Nhân", pinyin: "Jiā Rén", upper: "☴", lower: "☲",
        summary: "Đạo gia đình, sự tề gia, kỷ luật và tình thương trong nhà.",
        thoan_tu: "Gia Nhân, nữ chính vị hồ nội, nam chính vị hồ ngoại. Nam nữ chính, thiên địa chi đại nghĩa dã. Gia Nhân hữu nghiêm quân yên, phụ mẫu chi vị dã. Phụ phụ, tử tử, huynh huynh, đệ đệ, phu phu, phụ phụ, nhi gia đạo chính. Chính gia nhi thiên hạ định hĩ.",
        tuong_truyen: "Phong tự hỏa xuất, Gia Nhân. Quân tử dĩ ngôn hữu vật nhi hành hữu hằng."
    },
    {
        id: 38, symbol: "䷥", name: "Hỏa Trạch Khuê", pinyin: "Kuí", upper: "☲", lower: "☱",
        summary: "Sự chống đối, khác biệt, tìm điểm chung trong những điều khác biệt.",
        thoan_tu: "睽: 小事吉.",
        tuong_truyen: "象曰: 上火下澤，睽。君子以同而異。"
    },
    {
        id: 39, symbol: "䷦", name: "Thủy Sơn Kiển", pinyin: "Jiǎn", upper: "☵", lower: "☶",
        summary: "Sự khó khăn, què quặt, cần tìm kiếm sự trợ giúp từ bậc hiền triết.",
        thoan_tu: "Kiển: Nạn dã. Hiểm tại tiền dã. Kiến hiểm nhi năng chỉ, tri hĩ tai! Kiển lợi Tây Nam, vãng đắc trung dã. Bất lợi Đông Bắc, kì đạo cùng dã. Lợi kiến đại nhân, vãng hữu công dã. Thiên địa kiển nhi lợi trinh, kì nạn khả tri hĩ. Kiển chi thời dụng đại hĩ tai!",
        tuong_truyen: "Sơn thượng hữu thủy, Kiển. Quân tử dĩ phản thân tu đức."
    },
    {
        id: 40, symbol: "䷧", name: "Lôi Thủy Giải", pinyin: "Xiè", upper: "☳", lower: "☵",
        summary: "Sự giải tỏa, cởi trói khó khăn, mâu thuẫn được hóa giải.",
        thoan_tu: "解：利西南，无所往，其来復吉。有攸往，夙吉。",
        tuong_truyen: "象曰：雷雨作，解。君子以赦過宥罪。"
    },
    {
        id: 41, symbol: "䷨", name: "Sơn Trạch Tổn", pinyin: "Sǔn", upper: "☶", lower: "☱",
        summary: "Sự bớt đi, tiết chế ham muốn để nuôi dưỡng tinh thần.",
        thoan_tu: "損，損下益上，其道上行。損而有孚，元吉，無咎，可貞，利有攸往。何謂也？益動而損。損其圜者，莫非益也。損以時動，損剛益柔。時損益也。損益盈虛，與時偕行。",
        tuong_truyen: "山下有澤，損。君子以懲忿窒欲。"
    },
    {
        id: 42, symbol: "䷩", name: "Phong Lôi Ích", pinyin: "Yì", upper: "☴", lower: "☳",
        summary: "Sự tăng thêm, lợi ích, thời cơ để đầu tư và bứt phá.",
        thoan_tu: "Thoán viết: Ích, tổn thượng ích hạ, dân duyệt vô cương. Tự thượng hạ hạ, kì đạo đại quang. Lợi hữu du vãng, trung chính hữu khánh. Lợi thiệp đại xuyên, mộc đạo nãi hành. Ích động nhi tốn, nhật tiến vô cương. Thiên thi địa sinh, kì ích vô phương. Phàm ích chi đạo, dữ thời giai hành.",
        tuong_truyen: "Tượng viết: Phong Lôi, Ích. Quân tử dĩ kiến thiện tắc thiên, hữu quá tắc cải."
    },
    {
        id: 43, symbol: "䷪", name: "Trạch Thiên Quải", pinyin: "Guài", upper: "☱", lower: "☰",
        summary: "Sự cương quyết, trừ khử cái xấu, quyết định dứt khoát.",
        thoan_tu: "夬：揚于王庭，孚號有厲。告自邑，不利即戎，利有攸往。",
        tuong_truyen: "象曰：澤上有天，夬。君子以施祿及下，居德則忌。"
    },
    {
        id: 44, symbol: "䷫", name: "Thiên Phong Cấu", pinyin: "Gòu", upper: "☰", lower: "☴",
        summary: "Sự gặp gỡ bất ngờ, sự xâm nhập của cái xấu (một hào âm).",
        thoan_tu: "姤：女壯，勿用取女。",
        tuong_truyen: "天山有風，姤。君子以施命誥四方。"
    },
    {
        id: 45, symbol: "䷬", name: "Trạch Địa Tụy", pinyin: "Cuì", upper: "☱", lower: "☷",
        summary: "Sự tụ họp, đoàn kết quần chúng, cần có tinh thần chính nghĩa.",
        thoan_tu: "Tụy, hanh. Vương giả hữu miếu, lợi kiến đại nhân, hanh, lợi trinh. Dụng đại sinh cát, lợi hữu du vãng. Thoán viết: Tụy, tụ dã. Thuận dĩ duyệt, cương trung nhi ứng, cố tụ dã. Vương giả hữu miếu, trí hiếu hưởng dã. Lợi kiến đại nhân, tụ dĩ chính dã. Dụng đại sinh cát, lợi hữu du vãng, nãi thuận thiên mệnh dã. Quan kỳ sở tụ, nhi thiên địa vạn vật chi tình khả kiến hĩ.",
        tuong_truyen: "Tượng viết: Trạch thượng hữu Địa, Tụy. Quân tử dĩ trừ nhung khí, giới bất ngu."
    },
    {
        id: 46, symbol: "䷭", name: "Địa Phong Thăng", pinyin: "Shēng", upper: "☷", lower: "☴",
        summary: "Sự đi lên, thăng tiến dần dần bằng nỗ lực tự thân.",
        thoan_tu: "彖曰：升，順而巽，剛中而應，是以大亨。用見大人，勿恤，有慶也。南征吉，志行也。",
        tuong_truyen: "象曰：地中生木，升。君子以順德，積小以高大。"
    },
    {
        id: 47, symbol: "䷮", name: "Trạch Thủy Khốn", pinyin: "Kùn", upper: "☱", lower: "☵",
        summary: "Sự khốn cùng, bế tắc, thử thách lòng kiên trì và niềm tin.",
        thoan_tu: "困，亨，貞，大人吉，无咎。有言不信。",
        tuong_truyen: "澤无水，困。君子以致命遂志。"
    },
    {
        id: 48, symbol: "䷯", name: "Thủy Phong Tỉnh", pinyin: "Jǐng", upper: "☵", lower: "☴",
        summary: "Quẻ Giếng, sự cung cấp không ngừng, giá trị cốt lõi không đổi.",
        thoan_tu: "Tỉnh: Cải ấp bất cải tỉnh. Vô táng vô đắc. Vãng lai tỉnh tỉnh. Chí chí kỳ phạp, hựu tỉnh dĩ mạc, hung.",
        tuong_truyen: "Tượng viết: Mộc thượng hữu thủy, Tỉnh. Quân tử dĩ lao dân khuyến tương."
    },
    {
        id: 49, symbol: "䷰", name: "Trạch Hỏa Cách", pinyin: "Gé", upper: "☱", lower: "☲",
        summary: "Sự cải cách, đổi mới, thay đổi triệt để để tiến lên.",
        thoan_tu: "革，巳日乃孚，元亨利貞，悔亡。",
        tuong_truyen: "澤中有火，革。 君子以治曆明時。"
    },
    {
        id: 50, symbol: "䷱", name: "Hỏa Phong Đỉnh", pinyin: "Dǐng", upper: "☲", lower: "☴",
        summary: "Cái Đỉnh, sự luyện tài, thành tựu mới, sự vững chắc.",
        thoan_tu: "鼎，元吉，亨。",
        tuong_truyen: "木上有火，鼎。君子以正位凝命。"
    },
    {
        id: 51, symbol: "䷲", name: "Thuần Chấn", pinyin: "Zhèn", upper: "☳", lower: "☳",
        summary: "Sự chấn động, sấm sét, thức tỉnh lòng người sau cơn mê ngủ.",
        thoan_tu: "震: 亨。震來虩虩，笑言啞啞。震驚百里，不喪匕鬯。",
        tuong_truyen: "象曰：洊雷，震。君子以恐懼修省。"
    },
    {
        id: 52, symbol: "䷳", name: "Thuần Cấn", pinyin: "Gèn", upper: "☶", lower: "☶",
        summary: "Sự đình chỉ, giữ vững lập trường, biết điểm dừng.",
        thoan_tu: "彖曰：艮，止也。時止則止，時行則行，動靜不失其時，其道光明。艮其止，止其所也。上下敵應，不相與也。是以小者吉亨。",
        tuong_truyen: "象曰：兼山，艮。君子以思不出其位。"
    },
    {
        id: 53, symbol: "䷴", name: "Phong Sơn Tiệm", pinyin: "Jiàn", upper: "☴", lower: "☶",
        summary: "Tiến trình tuần tự, chậm rãi nhưng chắc chắc, như chim hồng bay.",
        thoan_tu: "漸：女歸吉，利貞。",
        tuong_truyen: "象曰：山上有木，漸。君子以居賢德善俗。"
    },
    {
        id: 54, symbol: "䷵", name: "Lôi Trạch Quy Muội", pinyin: "Guī Mèi", upper: "☳", lower: "☱",
        summary: "Sự nhầm lẫn vị trí, kết thúc không tốt đẹp nếu không thận trọng.",
        thoan_tu: "歸妹：天地之大義也。天地不交，而萬物不興。歸妹，人之終始也。說以動，所歸妹也。征凶，位不當也。無攸利，柔乘剛也。",
        tuong_truyen: "象曰：澤上有雷，歸妹。君子以永終知敝。"
    },
    {
        id: 55, symbol: "䷶", name: "Lôi Hỏa Phong", pinyin: "Fēng", upper: "☳", lower: "☲",
        summary: "Sự thịnh vượng cực độ, đỉnh cao của ánh sáng và sức mạnh.",
        thoan_tu: "豐，亨，王假之。勿憂，宜日中。",
        tuong_truyen: "雷電皆至，豐。君子以折獄致刑。"
    },
    {
        id: 56, symbol: "䷷", name: "Hỏa Sơn Lữ", pinyin: "Lǚ", upper: "☲", lower: "☶",
        summary: "Sự phiêu bạt, khách lạ, thời kỳ lưu động không cố định.",
        thoan_tu: "旅：小亨，旅貞吉。",
        tuong_truyen: "山上有火，旅。君子以明慎用刑，而不留獄。"
    },
    {
        id: 57, symbol: "䷸", name: "Thuần Tốn", pinyin: "Xùn", upper: "☴", lower: "☴",
        summary: "Sự mềm mỏng, thâm nhập dần dần như gió, sự phục tùng đúng đắn.",
        thoan_tu: "Tốn, tiểu hanh, lợi hữu du vãng, lợi kiến đại nhân.",
        tuong_truyen: "Tùy phong, Tốn. Quân tử dĩ thân mệnh hành sự."
    },
    {
        id: 58, symbol: "䷹", name: "Thuần Đoài", pinyin: "Duì", upper: "☱", lower: "☱",
        summary: "Sự vui thích, trao đổi, dùng lời nói để cảm hóa lòng người.",
        thoan_tu: "Đoài hanh. Lợi trinh. Hối vong.",
        tuong_truyen: "Lệ trạch Đoài. Quân tử dĩ bằng hữu giảng tập."
    },
    {
        id: 59, symbol: "䷺", name: "Phong Thủy Hoán", pinyin: "Huàn", upper: "☴", lower: "☵",
        summary: "Sự tan chảy mây mù, vượt qua ranh giới, cứu vãn sự chia rẽ.",
        thoan_tu: "彖曰：涣，亨。王假有庙，利涉大川，利贞。",
        tuong_truyen: "象曰：风行水上，涣。先王以享于帝立庙。"
    },
    {
        id: 60, symbol: "䷻", name: "Thủy Trạch Tiết", pinyin: "Jié", upper: "☵", lower: "☱",
        summary: "Sự chừng mực, tiết chế, hạn chế để giữ gìn sự ổn định.",
        thoan_tu: "節，亨。苦節不可貞。",
        tuong_truyen: "澤上有水，節。君子以制數度，議德行。"
    },
    {
        id: 61, symbol: "䷼", name: "Phong Trạch Trung Phu", pinyin: "Zhōng Fú", upper: "☴", lower: "☱",
        summary: "Sự chân thành từ nội tâm, niềm tin tuyệt đối giữa lòng trời và đất.",
        thoan_tu: "中孚，豚魚吉，利涉大川。貞吉。 (Trung Phu, heo cá tốt, lợi qua sông lớn. Giữ chính đạo thì tốt lành.)",
        tuong_truyen: "風在澤上，中孚。君子以議獄緩死。 (Gió ở trên đầm, là quẻ Trung Phu. Quân tử coi đó mà bàn việc kiện tụng, giảm nhẹ hình phạt chết.)"
    },
    {
        id: 62, symbol: "䷽", name: "Lôi Sơn Tiểu Quá", pinyin: "Xiǎo Guò", upper: "☳", lower: "☶",
        summary: "Vượt mức nhỏ, cần làm những việc nhỏ nhưng tỉ mỉ và thận trọng.",
        thoan_tu: "小過，亨，利貞。可小事，不可大事。飛鳥遺之音，不宜上，宜下。大吉。 (Tiểu Quá, hanh thông, lợi về sự chính đáng. Có thể làm việc nhỏ, không thể làm việc lớn. Chim bay để lại tiếng, không nên lên cao, nên xuống thấp. Rất tốt lành.)",
        tuong_truyen: "山上有雷，小過。君子以行過乎恭，喪過乎哀，用過乎儉。 (Trên núi có sấm, là quẻ Tiểu Quá. Quân tử coi đó mà hành động quá cung kính, tang lễ quá bi ai, chi dùng quá tiết kiệm.)"
    },
    {
        id: 63, symbol: "䷾", name: "Thủy Hỏa Ký Tế", pinyin: "Jì Jì", upper: "☵", lower: "☲",
        summary: "Đã hoàn thành, mọi việc vào đúng vị trí, cần giữ vững thành quả.",
        thoan_tu: "既濟，亨小，利貞。初吉終亂。 (Ký Tế, hanh thông nhỏ, lợi về sự chính đáng. Ban đầu tốt lành nhưng cuối cùng sẽ loạn.)",
        tuong_truyen: "水在火上，既濟。君子以思患而豫防之。 (Nước ở trên lửa, là quẻ Ký Tế. Quân tử coi đó mà nghĩ đến tai họa trước mà phòng bị.)"
    },
    {
        id: 64, symbol: "䷿", name: "Hỏa Thủy Vị Tế", pinyin: "Wèi Jì", upper: "☲", lower: "☵",
        summary: "Chưa hoàn thành, chu kỳ mới bắt đầu, hy vọng và nỗ lực.",
        thoan_tu: "未濟，亨。小狐汔濟，濡其尾，无攸利。 (Vị Tế, hanh thông. Con cáo nhỏ gần qua sông, làm ướt đuôi nó, không có gì lợi.)",
        tuong_truyen: "火在水上，未濟。君子以慎辨物居方。 (Lửa ở trên nước, là quẻ Vị Tế. Quân tử coi đó mà cẩn thận phân biệt các vật và ở đúng vị trí.)"
    }
];

const LESSONS = {
    "basic_intro": {
        title: "1. Nhập môn Âm Dương",
        subtitle: "Nền tảng của vạn vật",
        content: `<h3>Vũ trụ quan của Kinh Dịch</h3>
        <p>Kinh Dịch không chỉ là bói toán, mà là một hệ thống triết học về sự biến đổi. Mọi sự bắt đầu từ <b>Thái Cực</b> (trạng thái vô hình nhưng chứa đựng mọi tiềm năng). Từ Thái Cực sinh ra <b>Lưỡng Nghi</b>: Âm và Dương.</p>
        <div class="callout">"Dịch hữu Thái cực, thị sinh Lưỡng nghi" - Dịch có Thái cực, sinh ra hai nghi.</div>
        <ul>
            <li><b>Dương (⚊):</b> Tượng trưng cho sự cứng rắn, ánh sáng, ban ngày, phía trên, đàn ông, sự chuyển động tích cực. Trong hào gọi là Hào Dương.</li>
            <li><b>Âm (⚋):</b> Tượng trưng cho sự mềm mỏng, bóng tối, ban đêm, phía dưới, phụ nữ, sự tĩnh lặng, bao dung. Trong hào gọi là Hào Âm.</li>
        </ul>
        <p>Âm Dương không tách rời mà luôn chuyển hóa lẫn nhau: Dương cực thì sinh Âm, Âm cực thì sinh Dương. Đây chính là quy luật vận hành của trời đất.</p>`
    },
    "trigrams": {
        title: "2. Bát Quái & Tính Chất",
        subtitle: "8 biểu tượng cơ bản của vũ trụ",
        content: `<h3>Từ Lưỡng Nghi đến Bát Quái</h3>
        <p>Âm Dương chồng lên nhau tạo thành Tứ Tượng (Thái Dương, Thiếu Âm, Thiếu Dương, Thái Âm). Tiếp tục chồng thêm một hào nữa ta được <b>Bát Quái</b> (8 quẻ đơn). Mỗi quẻ gồm 3 hào.</p>
        <p>Mỗi quẻ đại diện cho một yếu tố tự nhiên và một tính chất tâm lý:</p>
        <table class="trigram-table">
            <thead>
                <tr><th>Hình</th><th>Tên</th><th>Tượng</th><th>Tính chất</th><th>Ngũ Hành</th></tr>
            </thead>
            <tbody>
                <tr><td>☰</td><td><b>Càn</b></td><td>Thiên (Trời)</td><td>Mạnh mẽ, cương kiện</td><td>Kim</td></tr>
                <tr><td>☷</td><td><b>Khôn</b></td><td>Địa (Đất)</td><td>Nhu thuận, bao dung</td><td>Thổ</td></tr>
                <tr><td>☳</td><td><b>Chấn</b></td><td>Lôi (Sấm)</td><td>Chuyển động, hăng hái</td><td>Mộc</td></tr>
                <tr><td>☵</td><td><b>Khảm</b></td><td>Thủy (Nước)</td><td>Hiểm trở, sâu sắc</td><td>Thủy</td></tr>
                <tr><td>☶</td><td><b>Cấn</b></td><td>Sơn (Núi)</td><td>Ngưng nghỉ, vững vàng</td><td>Thổ</td></tr>
                <tr><td>☲</td><td><b>Ly</b></td><td>Hỏa (Lửa)</td><td>Sáng sủa, văn minh</td><td>Hỏa</td></tr>
                <tr><td>☴</td><td><b>Tốn</b></td><td>Phong (Gió)</td><td>Thâm nhập, uyển chuyển</td><td>Mộc</td></tr>
                <tr><td>☱</td><td><b>Đoài</b></td><td>Trạch (Hồ)</td><td>Vui vẻ, trao đổi</td><td>Kim</td></tr>
            </tbody>
        </table>
        <p>Bát quái chia làm Tiên Thiên Bát Quái (do Phục Hy tìm ra, chỉ quy luật tự nhiên) và Hậu Thiên Bát Quái (do Chu Văn Vương tìm ra, chỉ quy luật biến đổi trong nhân gian).</p>`
    },
    "hex64": {
        title: "3. Hình thành 64 Quẻ",
        subtitle: "Sự kết hợp hoàn hảo",
        content: `<h3>Trùng Quái (Quẻ Kép)</h3>
        <p>Cuộc đời vốn phức tạp hơn 8 trạng thái cơ bản. Vì vậy, các quẻ đơn được chồng lên nhau (8 x 8) tạo thành <b>64 quẻ kép</b> (Trùng Quái). Mỗi quẻ kép có 6 hào.</p>
        <p>Cấu trúc một quẻ kép gồm:</p>
        <ul>
            <li><b>Ngoại Quái (Thượng Quái):</b> 3 hào nằm trên, đại diện cho môi trường bên ngoài, xã hội, kết quả sau cùng.</li>
            <li><b>Nội Quái (Hạ Quái):</b> 3 hào nằm dưới, đại diện cho nội tâm, gia đình, giai đoạn khởi đầu.</li>
        </ul>
        <div class="callout">Cách gọi tên quẻ: [Thượng Tượng] [Hạ Tượng] [Tên Quẻ]. Ví dụ: Quẻ có trên là Nước, dưới là Sấm gọi là <b>Thủy Lôi Truân</b>.</div>
        <p>64 quẻ này bao quát toàn bộ các tình huống mà con người có thể gặp phải trong cuộc sống từ kinh doanh, tình cảm đến chính trị.</p>`
    },
    "reading": {
        title: "4. Cách đọc một Quẻ",
        subtitle: "Lớp vỏ ngôn ngữ của Dịch học",
        content: `<h3>Bộ phận của một quẻ trong Kinh Dịch</h3>
        <p>Để hiểu một quẻ, ta cần đọc 3 lớp thông tin chính:</p>
        <ol>
            <li><b>Quái Từ (Thoán Từ):</b> Do Chu Văn Vương viết. Đây là lời phán tổng quát về cát hung của cả quẻ. (VD: "Nguyên, hanh, lợi, trinh").</li>
            <li><b>Hào Từ:</b> Do Chu Công Đán viết. Có 6 hào từ cho mỗi quẻ, mỗi hào đại diện cho một bước tiến triển của sự việc. Hào 1 là bắt đầu, hào 6 là kết thúc.</li>
            <li><b>Thập Dực:</b> Những lời giải thích thêm do Khổng Tử và học trò biên soạn, giúp làm rõ triết lý nhân sinh trong quẻ. Trong đó quan trọng nhất là <i>Đại Tượng Truyện</i> dạy cách tu thân.</li>
        </ol>
        <p><b>Quy tắc quan trọng:</b> Hào Dương gọi là "Cửu", hào Âm gọi là "Lục". Hào 1 gọi là Sơ, hào 6 gọi là Thượng. (VD: Hào 1 Dương gọi là Sơ Cửu; hào 2 Âm gọi là Lục Nhị).</p>`
    },
    "luchao_intro": {
        title: "5. Lục Hào Bốc Phệ",
        subtitle: "Dự đoán định lượng chuyên sâu",
        content: `<h3>Tại sao dùng Lục Hào?</h3>
        <p>Kinh Dịch cổ (Chu Dịch) dùng lời văn để đoán, đôi khi mang tính trừu tượng. <b>Lục Hào</b> (phát triển mạnh thời Hán và Minh-Thanh) đưa ngũ hành, can chi và thần sát vào hào để việc dự đoán trở nên chi tiết và có mốc thời gian rõ ràng.</p>
        <h3>Hệ thống Lục Hào dựa trên:</h3>
        <ul>
            <li><b>Nạp Giáp:</b> Gắn Can Chi vào từng hào.</li>
            <li><b>Lục Thân:</b> Xác định vai trò của hào (Phụ, Huynh, Tử, Tài, Quan).</li>
            <li><b>Nhật Nguyệt:</b> So sánh năng lượng hào với ngày tháng gieo quẻ.</li>
        </ul>
        <div class="callout">Cuốn "Tăng San Bốc Dịch" là kim chỉ nam cho phương pháp này, tập trung vào thực tiễn và loại bỏ các yếu tố rườm rà.</div>
        <p>Lục Hào trả lời được những câu hỏi cực kỳ cụ thể như: "Ngày nào nhận được tiền?", "Người đó đang ở hướng nào?", "Bệnh này có chữa được không?".</p>`
    },
    "dungphan": {
        title: "6. Dụng Thần & Phân Loại",
        subtitle: "Xác định tiêu điểm luận quẻ",
        content: `<h3>Linh hồn của quẻ Lục Hào</h3>
        <p>Khi gieo một quẻ, bạn không đọc hết cả quẻ mà phải tìm <b>Dụng Thần</b> - hào đại diện cho việc bạn đang hỏi. Nếu không tìm đúng Dụng Thần, việc luận giải sẽ hoàn toàn sai lệch.</p>
        <p>Cách phân loại Dụng Thần phổ biến:</p>
        <ul>
            <li><b>Dụng Thần Thê Tài:</b> Hỏi về tiền bạc, vợ, nhân viên, hàng hóa, thức ăn.</li>
            <li><b>Dụng Thần Quan Quỷ:</b> Hỏi về sự nghiệp, sếp, chồng, bệnh tật, trộm cắp, pháp luật.</li>
            <li><b>Dụng Thần Phụ Mẫu:</b> Hỏi về nhà cửa, giấy tờ, hợp đồng, cha mẹ, học hành, xe cộ.</li>
            <li><b>Dụng Thần Tử Tôn:</b> Hỏi về niềm vui, con cái, thuốc men, giải hạn, phúc đức.</li>
            <li><b>Dụng Thần Huynh Đệ:</b> Hỏi về bạn bè, đối tác (cũng là hào chủ về hao tài).</li>
        </ul>
        <p>Ngoài ra còn có <b>Thế Hào</b> đại diện cho chính mình. Nếu Thế và Dụng Thần sinh hợp nhau thì việc cực dễ thành.</p>`
    },
    "nhat_nguyet": {
        title: "7. Nhật Nguyệt Vượng Suy",
        subtitle: "Sức mạnh của Thiên thời",
        content: `<h3>Thời gian là tối thượng</h3>
        <p>Trong Lục Hào, ngày gieo (Nhật) và tháng gieo (Nguyệt) quyết định 70% cát hung. Một hào dù có tốt đến đâu mà bị ngày tháng xung phá thì cũng trở nên vô dụng.</p>
        <ul>
            <li><b>Vượng (Mạnh):</b> Hào cùng hành hoặc được ngày tháng sinh cho. Sự việc có lực, dễ thành sự thực.</li>
            <li><b>Suy (Yếu):</b> Hào bị ngày tháng khắc hoặc hưu tù. Sự việc khó thành, mệt mỏi.</li>
            <li><b>Tuần Không:</b> Hào bị "rỗng", dù vượng cũng tạm thời chưa có tác dụng, phải đợi đến ngày "xuất không".</li>
            <li><b>Nguyệt Phá:</b> Đại kỵ nhất, hào bị tháng xung nát, coi như hỏng hoàn toàn trong tháng đó.</li>
        </ul>
        <p><b>Quy tắc vàng:</b> "Nhật kiến năng xung tán vượng hào, năng khởi suy hào" - Ngày có thể làm tan hào mạnh, cũng có thể vực dậy hào yếu.</p>`
    },
    "dongho": {
        title: "8. Hào Động & Hào Hóa",
        subtitle: "Nhân và Quả trong Dịch học",
        content: `<h3> Sự biến đổi của vạn vật</h3>
        <p>Quẻ tĩnh là trạng thái đứng yên. Quẻ có <b>Hào Động</b> là trạng thái đang chuyển biến. Hào động chính là "động cơ" của sự việc.</p>
        <ul>
            <li><b>Hào Động:</b> Biểu thị nguyên nhân hoặc hành động hiện tại.</li>
            <li><b>Hào Biến (Hào Hóa):</b> Biểu thị kết quả hoặc xu hướng tương lai.</li>
        </ul>
        <div class="callout">Ví dụ: Dụng Thần là Thê Tài (tiền) động nhưng lại hóa thành Quan Quỷ (tai họa). Nghĩa là tiền đến nhưng sau đó sẽ mang lại họa.</div>
        <p>Phân tích <b>Hóa Sinh, Hóa Khắc, Hóa Tuyệt</b>... giúp ta biết được hậu quả lâu dài của một quyết định. Đây là phần tinh túy nhất giúp người xem quẻ đưa ra lời khuyên "nên làm tiếp hay dừng lại".</p>`
    },
    "tangsanboc": {
        title: "9. Tăng San Bốc Dịch",
        subtitle: "Đỉnh cao thực chiến Lục Hào",
        content: `<h3>Di sản của Dã Hạc Lão Nhân</h3>
        <p>"Tăng San Bốc Dịch" là cuốn sách gối đầu giường của bất luận dịch sư nào. Dã Hạc Lão Nhân đã dành cả đời để kiểm chứng hàng ngàn quẻ dịch thực tế, từ đó lược bỏ những quy tắc rườm rà không chính xác của cổ nhân.</p>
        <p><b>Triết lý của bộ sách:</b></p>
        <ul>
            <li>Tập trung vào sự thực, không nói suông.</li>
            <li>Ly giải rõ ràng các mối quan hệ phức tạp của ngũ hành.</li>
            <li>Nhấn mạnh vào việc dùng tâm thành kính khi gieo quẻ.</li>
        </ul>
        <p>Hệ thống Orchesta IChing mà bạn đang dùng đã được huấn luyện dựa trên cấu trúc tư duy của bộ sách này để đưa ra những lời luận giải sát thực tế nhất.</p>`
    },
    "quycoc_intro": {
        title: "10. Quỷ Cốc Tử Nhập Môn",
        subtitle: "Toán mệnh bằng Lưỡng Đầu Kiềm",
        content: `<h3>Số mệnh thiên định</h3>
        <p>Khác với Lục Hào dùng để gieo quẻ hỏi việc, <b>Quỷ Cốc Tử Toán Mệnh</b> dùng Can của Năm sinh và Giờ sinh để đúc kết cả một đời người vào một "Cục" (vở kịch mệnh phận).</p>
        <p>Mỗi Cục sẽ có:</p>
        <ul>
            <li><b>Tên Quẻ:</b> (VD: Lô Trung Đắc Hỏa - Được lửa trong lò).</li>
            <li><b>Thi phú giải đoán:</b> Những bài thơ ẩn dụ về tài lộc, anh em, vợ chồng và hậu vận.</li>
            <li><b>Cách cục:</b> Cho biết bạn thuộc dạng người nào (Văn chương, võ nghiệp, hay bôn ba...).</li>
        </ul>
        <p>Phương pháp này đơn giản nhưng cực kỳ ứng nghiệm trong việc nhìn nhận tổng quát đường đời một con người.</p>`
    },
    "fengshui_adv": {
        title: "11. Phong Thủy Lục Hào",
        subtitle: "Khám phá năng lượng không gian",
        content: `<h3>Ngôi nhà qua những hào dịch</h3>
        <p>Lục Hào có thể dùng như một chiếc máy X-quang soi chiếu phong thủy ngôi nhà mà không cần đến tận nơi. Mỗi hào trong quẻ đại diện cho một phần của căn nhà:</p>
        <ul>
            <li><b>Hào 1:</b> Nền móng, giếng nước, sân trước.</li>
            <li><b>Hào 2:</b> Bếp, cửa trong, chính căn nhà (Trạch).</li>
            <li><b>Hào 3:</b> Cửa ra vào, giường ngủ.</li>
            <li><b>Hào 4:</b> Cửa sổ, nhà vệ sinh.</li>
            <li><b>Hào 5:</b> Con người (Nhân), đường đi trước nhà.</li>
            <li><b>Hào 6:</b> Mái nhà, tường bao, hướng nhà.</li>
        </ul>
        <p>Nếu hào 2 bị khắc bởi Bạch Hổ và Quan Quỷ, nhà đó dễ có vong lượng hoặc phong thủy đang bị phạm rất nặng. Việc điều chỉnh ngũ hành trong quẻ có thể gợi ý cách hóa giải phong thủy thực tế.</p>`
    },
    "practice": {
        title: "12. Thực Hành Luận Quẻ",
        subtitle: "Trở thành Dịch sư cho chính mình",
        content: `<h3>Tiến trình tự học</h3>
        <p>Học Kinh Dịch là hành trình học cách tĩnh tâm. Để có một quẻ linh ứng, bạn cần tuân thủ:</p>
        <ol>
            <li><b>Tĩnh tâm:</b> Loại bỏ tạp niệm, tập trung hoàn toàn vào 1 câu hỏi duy nhất.</li>
            <li><b>Thành tâm:</b> Không gieo quẻ thử AI, không gieo 1 việc nhiều lần trong ngày.</li>
            <li><b>Quan sát:</b> Đối chiếu kết luận của AI với thực tế diễn ra sau đó để rút kinh nghiệm.</li>
        </ol>
        <div class="callout">Lời khuyên: Hãy bắt đầu bằng việc gieo quẻ "Ngày nay vận thế thế nào?" mỗi sáng. Đọc kỹ phân tích Lục Hào, và tối về xem lại những sự việc đã xảy ra. Bạn sẽ thấy sự kỳ diệu của Dịch học hiện hữu trong từng phút giây.</div>
        <p>Bây giờ, hãy sang mục <b>🎲 Gieo Quẻ</b> để thực hành ván quẻ đầu tiên của mình!</p>`
    }
};


const HEX_ENRICHMENT = {
    1: { // Thuần Càn
        hao_tu: [
            "Sơ Cửu: Tiềm long vật dụng. (Rồng ẩn náu, đừng dùng)",
            "Cửu Nhị: Hiện long tại điền, lợi kiến đại nhân. (Rồng hiện ở ruộng, lợi gặp đại nhân)",
            "Cửu Tam: Quân tử chung nhật kiền kiền, tịch dịch nhược, lệ, vô cửu. (Người quân tử suốt ngày hăng hái, đêm lo sợ, nguy rành rành nhưng không lỗi)",
            "Cửu Tứ: Hoặc dược tại uyên, vô cửu. (Hoặc nhảy ở vực, không lỗi)",
            "Cửu Ngũ: Phi long tại thiên, lợi kiến đại nhân. (Rồng bay trên trời, lợi gặp đại nhân)",
            "Thượng Cửu: Kháng long hữu hối. (Rồng lên quá cao có hối hận)"
        ],
        nap_giap: {
            cung: "Càn", hanh: "Kim", the: 6, ung: 3,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Tử Tôn" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Thê Tài" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" }
            ]
        }
    },
    2: { // Thuần Khôn
        hao_tu: [
            "Sơ Lục: Lý sương, kiên băng chí. (Giẫm lên sương, băng dày sẽ đến)",
            "Lục Nhị: Trực phương đại, bất tập vô bất lợi. (Thẳng ngoài lớn, không học tập cũng không gì không lợi)",
            "Lục Tam: Hàm chương khả trinh. Hoặc tòng vương sự, vô thành hữu chung. (Ngậm vẻ đẹp, có thể giữ lòng bền vững. Hoặc theo việc vua, không thành công đầu nhưng có kết cục sau)",
            "Lục Tứ: Quát nang, vô cửu, vô dự. (Buộc túi, không lỗi, không khen)",
            "Lục Ngũ: Hoàng thường, nguyên cát. (Xiêm vàng, rất tốt)",
            "Thượng Lục: Long chiến vu dã, kỳ huyết huyền hoàng. (Rồng đánh nhau ở đồng nội, máu nó màu đen và vàng)"
        ],
        nap_giap: {
            cung: "Khôn", hanh: "Thổ", the: 6, ung: 3,
            hao: [
                { chi: "Mùi", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Tử Tôn" }
            ]
        }
    },
    3: { // Thủy Lôi Truân
        hao_tu: [
            "Sơ Cửu: Bàn hoàn, lợi cư trinh, lợi kiến hầu. (Quẩn quanh, lợi về giữ vững lòng bền, lợi về dựng tước hầu)",
            "Lục Nhị: Truân như chiên như, thừa mã ban như. Phỉ khấu hôn cấu, nữ tử trinh bất tự, thập niên nãi tự. (Truân chuyên khó khăn, ngựa đi quanh quẩn. Không phải là giặc mà là người cầu hôn, con gái giữ trinh không hứa, mười năm mới hứa)",
            "Lục Tam: Tức lộc vô ngu, duy nhập vu lâm trung, quân tử cơ, xả, vãng lận. (Đuổi hươu không có người dẫn đường, chỉ vào trong rừng sâu, người quân tử thấy thế bỏ đi, đi tiếp thì hổ thẹn)",
            "Lục Tứ: Thừa mã ban như, cầu hôn cấu, vãng cát, vô bất lợi. (Ngựa đi quanh quẩn, cầu người hôn phối, đi thì tốt, không gì không lợi)",
            "Cửu Ngũ: Truân kỳ cao, tiểu trinh cát, đại trinh hung. (Khó khăn ở mỡ dày, việc nhỏ giữ vững thì tốt, việc lớn giữ vững thì xấu)",
            "Thượng Lục: Thừa mã ban như, khấp huyết liên như. (Ngựa đi quanh quẩn, khóc ra máu dàn dụa)"
        ],
        nap_giap: {
            cung: "Khảm", hanh: "Thủy", the: 2, ung: 5,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Huynh Đệ" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Tử Tôn" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Quan Quỷ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Phụ Mẫu" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Quan Quỷ" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Huynh Đệ" }
            ]
        }
    },
    4: { // Sơn Thủy Mông
        hao_tu: [
            "Sơ Lục: Phát mông, lợi dụng hình nhân, dụng thuyết桎hộc, dĩ vãng lận.",
            "Cửu Nhị: Bao mông cát, nạp phụ cát, tử khắc gia.",
            "Lục Tam: Vật dụng thủ nữ, kiến kim phu, bất hữu cung, vô du vãng.",
            "Lục Tứ: Khốn mông, lận.",
            "Lục Ngũ: Đồng mông, cát.",
            "Thượng Cửu: Kích mông, bất lợi vi khấu, lợi ngữ khấu."
        ],
        nap_giap: {
            cung: "Ly", hanh: "Hỏa", the: 4, ung: 1,
            hao: [
                { chi: "Dần", hanh: "Mộc", luc_than: "Phụ Mẫu" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Thân", hanh: "Kim", luc_than: "Thê Tài" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Quan Quỷ" }
            ]
        }
    },
    5: { // Thủy Thiên Nhu
        hao_tu: [
            "Sơ Cửu: Nhu vu giao, lợi dụng hằng, vô cửu.",
            "Cửu Nhị: Nhu vu sa, tiểu hữu ngôn, chung cát.",
            "Cửu Tam: Nhu vu bùn, chí khấu chí.",
            "Lục Tứ: Nhu vu huyết, xuất tự huyệt.",
            "Cửu Ngũ: Nhu vu tửu thực, trinh cát.",
            "Thượng Lục: Nhập vu huyệt, hữu bất tốc chi khách tam nhân lai, kính chi chung cát."
        ],
        nap_giap: {
            cung: "Khôn", hanh: "Thổ", the: 4, ung: 1,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }
            ]
        }
    },
    6: { // Thiên Thủy Tụng
        hao_tu: [
            "Sơ Lục: Bất vĩnh sở sự, tiểu hữu ngôn, chung cát.",
            "Cửu Nhị: Bất khắc tụng, quy nhi bô kỳ ấp nhân tam bách hộ, vô sảnh.",
            "Lục Tam: Thực cựu đức, trinh lệ, chung cát. Hoặc tòng vương sự, vô thành.",
            "Cửu Tứ: Bất khặc tụng, phục tự mệnh, du an trinh, cát.",
            "Cửu Ngũ: Tụng, nguyên cát.",
            "Thượng Cửu: Hoặc tích chi bàn đới, chung triều tam siết chi."
        ],
        nap_giap: {
            cung: "Ly", hanh: "Hỏa", the: 3, ung: 6,
            hao: [
                { chi: "Dần", hanh: "Mộc", luc_than: "Phụ Mẫu" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Thê Tài" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Tử Tôn" }
            ]
        }
    },
    7: { // Địa Thủy Sư
        hao_tu: [
            "Sơ Lục: Sư xuất dĩ luật, phủ tang hung.",
            "Cửu Nhị: Tại sư trung, cát, vô cửu, vương tam tích mệnh.",
            "Lục Tam: Sư hoặc dư thi, hung.",
            "Lục Tứ: Sư tả thứ, vô cửu.",
            "Lục Ngũ: Điền hữu cầm, lợi chấp ngôn, vô cửu. Trưởng tử suất sư, đệ tử dư thi, trinh hung.",
            "Thượng Lục: Đại quân hữu mệnh, khai quốc thừa gia, tiểu nhân vật dụng."
        ],
        nap_giap: {
            cung: "Khảm", hanh: "Thủy", the: 3, ung: 6,
            hao: [
                { chi: "Dần", hanh: "Mộc", luc_than: "Tử Tôn" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Quan Quỷ" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Thê Tài" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Quan Quỷ" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Huynh Đệ" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Phụ Mẫu" }
            ]
        }
    },
    8: { // Thủy Địa Tỷ
        hao_tu: [
            "Sơ Lục: Hữu phu tỷ chi, vô cửu. Hữu phu doanh phẫu, chung lai hữu tha cát.",
            "Lục Nhị: Tỷ chi tự nội, trinh cát.",
            "Lục Tam: Tỷ chi phỉ nhân.",
            "Lục Tứ: Ngoại tỷ chi, trinh cát.",
            "Cửu Ngũ: Hiển tỷ. Vương dụng tam khu, thất tiền cầm, ấp nhân bất giới, cát.",
            "Thượng Lục: Tỷ chi vô thủ, hung."
        ],
        nap_giap: {
            cung: "Khôn", hanh: "Thổ", the: 3, ung: 6,
            hao: [
                { chi: "Mùi", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }
            ]
        }
    },
    9: { // Thiên Phong Tiểu Súc
        hao_tu: [
            "Sơ Cửu: Phục tự đạo, hà kỳ cửu, cát.",
            "Cửu Nhị: Khiên phục, cát.",
            "Cửu Tam: Dư thuyết bức, phu thê phản mục.",
            "Lục Tứ: Hữu phu, huyết khứ dịch xuất, vô cửu.",
            "Cửu Ngũ: Hữu phu luyên như, phú dĩ kỳ lân.",
            "Thượng Cửu: Ký vũ ký xử, thượng đức tái, phụ trinh lệ. Nguyệt kỷ vọng, quân tử chinh hung."
        ],
        nap_giap: {
            cung: "Tốn", hanh: "Mộc", the: 4, ung: 1,
            hao: [
                { chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Mùi", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }
            ]
        }
    },
    10: { // Thiên Trạch Lý
        hao_tu: [
            "Sơ Cửu: Tố lý, vãng vô cửu.",
            "Cửu Nhị: Lý đạo thản thản, u nhân trinh cát.",
            "Lục Tam: Di năng thị, bối năng lý, lý hổ vĩ, tiệt nhân, hung. Võ nhân vi vu đại quân.",
            "Cửu Tứ: Lý hổ vĩ, tố tố chung cát.",
            "Cửu Ngũ: Quái lý, trinh lệ.",
            "Thượng Cửu: Thị lý khảo tường, kỳ toàn nguyên cát."
        ],
        nap_giap: {
            cung: "Cấn", hanh: "Thổ", the: 5, ung: 2,
            hao: [
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }
            ]
        }
    },
    11: { // Địa Thiên Thái
        hao_tu: [
            "Sơ Cửu: Bạt mao như, dĩ kỳ vĩ, chinh cát.",
            "Cửu Nhị: Bao hoang, dụng bằng hà, bất di di, đắc trung đạo.",
            "Cửu Tam: Vô bình bất bì, vô vãng bất phục, gian trinh vô cửu. Vật tuất kỳ phu, vu thực hữu phúc.",
            "Lục Tứ: Phiên phiên bất phú, dĩ kỳ lân, bất giới dĩ phu.",
            "Lục Ngũ: Đế Ất quy muội, dĩ chỉ nguyên cát.",
            "Thượng Lục: Thành phục vu quặc, vật dụng sư. Tự ấp cáo mệnh, trinh lận."
        ],
        nap_giap: {
            cung: "Khôn", hanh: "Thổ", the: 3, ung: 6,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Tử Tôn" }
            ]
        }
    },
    12: { // Thiên Địa Bĩ
        hao_tu: [
            "Sơ Lục: Bạt mao như, dĩ kỳ vĩ, trinh cát hanh.",
            "Lục Nhị: Bao thừa, tiểu nhân cát, đại nhân bĩ hanh.",
            "Lục Tam: Bao tu.",
            "Cửu Tứ: Hữu mệnh vô cửu, trù ly chỉ.",
            "Cửu Ngũ: Hưu bĩ, đại nhân cát. Kỳ vong kỳ vong, hệ vu bao tang.",
            "Thượng Cửu: Khuynh bĩ, tiên bĩ hậu hỷ."
        ],
        nap_giap: {
            cung: "Càn", hanh: "Kim", the: 3, ung: 6,
            hao: [
                { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" }
            ]
        }
    },
    13: { // Thiên Hỏa Đồng Nhân
        hao_tu: [
            "Sơ Cửu: Đồng nhân vu môn, vô cửu.",
            "Lục Nhị: Đồng nhân vu tông, lận.",
            "Cửu Tam: Phục nhung vu mãng, thăng kỳ cao lăng, tam tuế bất hưng.",
            "Cửu Tứ: Thừa kỳ cung, phỉ khắc công, cát.",
            "Cửu Ngũ: Đồng nhân tiên hào đào nhi hậu tiếu, đại sư khắc tương ngộ.",
            "Thượng Cửu: Đồng nhân vu giao, vô hối."
        ],
        nap_giap: {
            cung: "Ly", hanh: "Hỏa", the: 2, ung: 5,
            hao: [
                { chi: "Mão", hanh: "Mộc", luc_than: "Phụ Mẫu" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Quan Quỷ" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Thê Tài" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Tử Tôn" }
            ]
        }
    },
    14: { // Hỏa Thiên Đại Hữu
        hao_tu: [
            "Sơ Cửu: Vô giao hại, phỉ cửu, gian tắc vô cửu.",
            "Cửu Nhị: Đại xa dĩ tải, hữu du vãng, vô cửu.",
            "Cửu Tam: Công dụng hưởng vu thiên tử, tiểu nhân phỉ khắc.",
            "Cửu Tứ: Phỉ kỳ bành, vô cửu.",
            "Lục Ngũ: Quyết phu giao như, uy như, cát.",
            "Thượng Cửu: Tự thiên hữu chi, cát vô bất lợi."
        ],
        nap_giap: {
            cung: "Càn", hanh: "Kim", the: 3, ung: 6,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Tử Tôn" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Thê Tài" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Phụ Mẫu" }
            ]
        }
    },
    15: { // Địa Sơn Khiêm
        hao_tu: [
            "Sơ Lục: Khiêm khiêm quân tử, dụng thiệp đại xuyên, cát.",
            "Lục Nhị: Minh khiêm, trinh cát.",
            "Cửu Tam: Lao khiêm quân tử, hữu chung cát.",
            "Lục Tứ: Vô bất lợi, huy khiêm.",
            "Lục Ngũ: Bất phú dĩ kỳ lân, lợi dụng xâm phạt, vô bất lợi.",
            "Thượng Lục: Minh khiêm, lợi dụng hành sư, chinh ấp quốc."
        ],
        nap_giap: {
            cung: "Đoài", hanh: "Kim", the: 5, ung: 2,
            hao: [
                { chi: "Thìn", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" }
            ]
        }
    },
    16: { // Lôi Địa Dự
        hao_tu: [
            "Sơ Lục: Minh dự, hung.",
            "Lục Nhị: Giới vu thạch, bất chung nhật, trinh cát.",
            "Lục Tam: Huy dự hối, trì hữu hối.",
            "Cửu Tứ: Do dự, đại đắc, vật nghi bằng hạp trâm.",
            "Lục Ngũ: Trinh tật, hằng bất tử.",
            "Thượng Lục: Minh dự thành hữu du, vô cửu."
        ],
        nap_giap: {
            cung: "Chấn", hanh: "Mộc", the: 4, ung: 1,
            hao: [
                { chi: "Mùi", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Tử Tôn" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Huynh Đệ" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Tử Tôn" },
                { chi: "Thân", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }
            ]
        }
    },
    17: { // Trạch Lôi Tùy
        hao_tu: [
            "Sơ Cửu: Quan hữu du, trinh cát. Xuất môn giao hữu công.",
            "Lục Nhị: Hệ tiểu tử, thất trượng phu.",
            "Lục Tam: Hệ trượng phu, thất tiểu tử. Tùy hữu cầu đắc, lợi cư trinh.",
            "Cửu Tứ: Tùy hữu hoạch, trinh hung. Hữu phu tại đạo dĩ minh, hà cửu.",
            "Cửu Ngũ: Phu vu gia, cát.",
            "Thượng Lục: Câu hệ chi, nãi tòng duy chi. Vương dụng hanh vu Tây Sơn."
        ],
        nap_giap: {
            cung: "Chấn", hanh: "Mộc", the: 3, ung: 6,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Huynh Đệ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Mùi", hanh: "Thổ", luc_than: "Thê Tài" }
            ]
        }
    },
    18: { // Sơn Phong Cổ
        hao_tu: [
            "Sơ Lục: Cán phụ chi cổ, hữu tử, khảo vô cửu. Lệ, chung cát.",
            "Cửu Nhị: Cán mẫu chi cổ, bất khả trinh.",
            "Cửu Tam: Cán phụ chi cổ, tiểu hữu hối, vô đại cửu.",
            "Lục Tứ: Dụ phụ chi cổ, vãng kiến lận.",
            "Lục Ngũ: Cán phụ chi cổ, dụng dự.",
            "Thượng Cửu: Bất sự vương hầu, cao thượng kỳ sự."
        ],
        nap_giap: {
            cung: "Tốn", hanh: "Mộc", the: 3, ung: 6,
            hao: [
                { chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" }
            ]
        }
    },
    19: { // Địa Trạch Lâm
        hao_tu: [
            "Sơ Cửu: Hàm lâm, trinh cát.",
            "Cửu Nhị: Hàm lâm, cát vô bất lợi.",
            "Lục Tam: Cam lâm, vô du vãng. Ký ưu chi, vô cửu.",
            "Lục Tứ: Chí lâm, vô cửu.",
            "Lục Ngũ: Tri lâm, đại quân chi nghi, cát.",
            "Thượng Lục: Đôn lâm, cát vô cửu."
        ],
        nap_giap: {
            cung: "Khôn", hanh: "Thổ", the: 2, ung: 5,
            hao: [
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Tử Tôn" }
            ]
        }
    },
    20: { // Phong Địa Quan
        hao_tu: [
            "Sơ Lục: Đồng quan, tiểu nhân vô cửu, quân tử lận.",
            "Lục Nhị: Khuy quan, lợi nữ trinh.",
            "Lục Tam: Quan ngã sinh, tiến thoái.",
            "Lục Tứ: Quan quốc chi quang, lợi dụng tân vu vương.",
            "Cửu Ngũ: Quan ngã sinh, quân tử vô cửu.",
            "Thượng Cửu: Quan kỳ sinh, quân tử vô cửu."
        ],
        nap_giap: {
            cung: "Càn", hanh: "Kim", the: 4, ung: 1,
            hao: [
                { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" },
                { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" }
            ]
        }
    },
    21: { // Hỏa Lôi Phệ Hạp
        hao_tu: [
            "Sơ Cửu: Tế hiệu diệt chỉ, vô cửu.",
            "Lục Nhị: Phệ phu diệt tị, vô cửu.",
            "Lục Tam: Phệ lạp nhục, đắc độc thỉ. Tiểu lận, vô cửu.",
            "Cửu Tứ: Phệ can tốn, đắc kim thỉ. Lợi gian trinh, cát.",
            "Lục Ngũ: Phệ can nhục, đắc hoàng kim. Trinh lệ, vô cửu.",
            "Thượng Cửu: Hà hiệu diệt nhĩ, hung."
        ],
        nap_giap: {
            cung: "Tốn", hanh: "Mộc", the: 5, ung: 2,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Huynh Đệ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Tử Tôn" },
                { chi: "Thân", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }
            ]
        }
    },
    22: { // Sơn Hỏa Bí
        hao_tu: [
            "Sơ Cửu: Bí kỳ chỉ, xả xa nhi đồ.",
            "Lục Nhị: Bí kỳ tu.",
            "Cửu Tam: Bí như nhu như, vĩnh trinh cát.",
            "Lục Tứ: Bí như phả như, bạch mã hàn như. Phỉ khấu hôn cấu.",
            "Lục Ngũ: Bí vu khâu viên, thúc bạch tiên tiên. Lận, chung cát.",
            "Thượng Cửu: Bạch bí, vô cửu."
        ],
        nap_giap: {
            cung: "Ly", hanh: "Hỏa", the: 1, ung: 4,
            hao: [
                { chi: "Mão", hanh: "Mộc", luc_than: "Phụ Mẫu" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Quan Quỷ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Thân", hanh: "Kim", luc_than: "Thê Tài" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Quan Quỷ" }
            ]
        }
    },
    23: { // Sơn Địa Bác
        hao_tu: [
            "Sơ Lục: Bác sàng dĩ túc, miệt trinh hung.",
            "Lục Nhị: Bác sàng dĩ biện, miệt trinh hung.",
            "Lục Tam: Bác chi, vô cửu.",
            "Lục Tứ: Bác sàng dĩ phu, hung.",
            "Lục Ngũ: Quán ngư, dĩ cung nhân sủng, vô bất lợi.",
            "Thượng Cửu: Thạc quả bất thực, quân tử đắc dư, tiểu nhân bác xa."
        ],
        nap_giap: {
            cung: "Càn", hanh: "Kim", the: 5, ung: 2,
            hao: [
                { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" }
            ]
        }
    },
    24: { // Địa Lôi Phục
        hao_tu: [
            "Sơ Cửu: Bất viễn phục, vô chỉ hối, nguyên cát.",
            "Lục Nhị: Hưu phục, cát.",
            "Lục Tam: Tần phục, lệ vô cửu.",
            "Lục Tứ: Trung hành độc phục.",
            "Lục Ngũ: Đôn phục, vô hối.",
            "Thượng Lục: Mê phục, hung, hữu tai sảnh. Dụng hành sư, chung hữu đại bại, dĩ kỳ quốc quân hung, chí vu thập niên bất khắc chinh."
        ],
        nap_giap: {
            cung: "Khôn", hanh: "Thổ", the: 1, ung: 4,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Tử Tôn" }
            ]
        }
    },
    25: { // Thiên Lôi Vô Vọng
        hao_tu: [
            "Sơ Cửu: Vô vọng vãng, cát.",
            "Lục Nhị: Bất canh hoạch, bất ty dư, tắc lợi hữu du vãng.",
            "Lục Tam: Vô vọng chi tai, hoặc hệ chi ngưu, hành nhân chi đắc, ấp nhân chi tai.",
            "Cửu Tứ: Khả trinh, vô cửu.",
            "Cửu Ngũ: Vô vọng chi tật, vật dược hữu hỷ.",
            "Thượng Cửu: Vô vọng hành, hữu sảnh, vô du vãng."
        ],
        nap_giap: {
            cung: "Tốn", hanh: "Mộc", the: 4, ung: 1,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Huynh Đệ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Tử Tôn" },
                { chi: "Thân", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }
            ]
        }
    },
    26: { // Sơn Thiên Đại Súc
        hao_tu: [
            "Sơ Cửu: Hữu lệ, lợi dĩ.",
            "Cửu Nhị: Dư thuyết bức.",
            "Cửu Tam: Lương mã trục, lợi gian trinh. Nhật nhàn dư vệ, lợi hữu du vãng.",
            "Lục Tứ: Đồng ngưu chi cốc, nguyên cát.",
            "Lục Ngũ: Phù thỉ chi nha, cát.",
            "Thượng Cửu: Hà thiên chi cù, hanh."
        ],
        nap_giap: {
            cung: "Cấn", hanh: "Thổ", the: 2, ung: 5,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Quan Quỷ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }
            ]
        }
    },
    27: { // Sơn Lôi Di
        hao_tu: [
            "Sơ Cửu: Xả nhĩ linh quy, quan ngã đóa di, hung.",
            "Lục Nhị: Điên di, phất kinh vu khâu di, chinh hung.",
            "Lục Tam: Phất di, trinh hung. Thập niên vật dụng, vô du vãng.",
            "Lục Tứ: Điên di cát, hổ thị đam đam, kỳ dục trục trục, vô cửu.",
            "Lục Ngũ: Phất kinh, cư trinh cát, bất khả thiệp đại xuyên.",
            "Thượng Cửu: Do di, lệ cát, lợi thiệp đại xuyên."
        ],
        nap_giap: {
            cung: "Tốn", hanh: "Mộc", the: 4, ung: 1,
            hao: [
                { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dần", hanh: "Mộc", luc_than: "Huynh Đệ" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Thân", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Tử Tôn" }
            ]
        }
    },
    28: { // Trạch Phong Đại Quá
        hao_tu: [
            "Sơ Lục: Tạ dụng bạch mao, vô cửu.",
            "Cửu Nhị: Khô dương sinh đê, lão phu đắc kỳ nữ thê, vô bất lợi.",
            "Cửu Tam: Đống nạo, hung.",
            "Cửu Tứ: Đống long, cát. Hữu tha lận.",
            "Cửu Ngũ: Khô dương sinh hoa, lão phụ đắc kỳ sĩ phu, vô cửu vô dự.",
            "Thượng Lục: Quá thiệp diệt đỉnh, hung, vô cửu."
        ],
        nap_giap: {
            cung: "Chấn", hanh: "Mộc", the: 4, ung: 1,
            hao: [
                { chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Mùi", hanh: "Thổ", luc_than: "Thê Tài" }
            ]
        }
    },
    29: { // Thuần Khảm
        hao_tu: [
            "Sơ Lục: Tập khảm, nhập vu khảm tận, hung.",
            "Cửu Nhị: Khảm hữu hiểm, cầu tiểu đắc.",
            "Lục Tam: Lai đoài khảm, hiểm thả chẩm, nhập vu khảm tận, vật dụng.",
            "Lục Tứ: Tuân tửu quỹ nhị, dụng phẫu, nạp ước tự dũ, chung vô cửu.",
            "Cửu Ngũ: Khảm bất doanh, kỳ ký bình, vô cửu.",
            "Thượng Lục: Hệ dụng huy mặc, trí vu tùng cức, tam tuế bất đắc, hung."
        ],
        nap_giap: {
            cung: "Khảm", hanh: "Thủy", the: 6, ung: 3,
            hao: [
                { chi: "Dần", hanh: "Mộc", luc_than: "Tử Tôn" },
                { chi: "Thìn", hanh: "Thổ", luc_than: "Quan Quỷ" },
                { chi: "Ngọ", hanh: "Hỏa", luc_than: "Thê Tài" },
                { chi: "Thân", hanh: "Kim", luc_than: "Phụ Mẫu" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Quan Quỷ" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Huynh Đệ" }
            ]
        }
    },
    30: { // Thuần Ly
        hao_tu: [
            "Sơ Cửu: Lý thác nhiên, kính chi vô cửu.",
            "Lục Nhị: Hoàng ly, nguyên cát.",
            "Cửu Tam: Nhật điểu chi ly, bất cổ phẫu nhi ca, tắc đại điệt chi ta, hung.",
            "Cửu Tứ: Đột như kỳ lai như, phần như, tử như, khí như.",
            "Lục Ngũ: Xuất thế đà nhược, thích ta nhược, cát.",
            "Thượng Cửu: Vương dụng xuất chinh, hữu gia chiết thủ, hoạch phỉ kỳ sửu, vô cửu."
        ],
        nap_giap: {
            cung: "Ly", hanh: "Hỏa", the: 6, ung: 3,
            hao: [
                { chi: "Mão", hanh: "Mộc", luc_than: "Phụ Mẫu" },
                { chi: "Sửu", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Quan Quỷ" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Thê Tài" },
                { chi: "Mùi", hanh: "Thổ", luc_than: "Tử Tôn" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Huynh Đệ" }
            ]
        }
    },
    31: { // Trạch Sơn Hàm
        hao_tu: [
            "Sơ Lục: Hàm kỳ mẫu.",
            "Lục Nhị: Hàm kỳ phi, hung, cư cát.",
            "Cửu Tam: Hàm kỳ cổ, chấp kỳ tùy, vãng lận.",
            "Cửu Tứ: Trinh cát, hối vong. Tràng tràng vãng lai, bằng tòng nhĩ tư.",
            "Cửu Ngũ: Hàm kỳ lân, vô hối.",
            "Thượng Lục: Hàm kỳ phụ giáp thiệt."
        ],
        nap_giap: {
            cung: "Đoài", hanh: "Kim", the: 3, ung: 6,
            hao: [
                { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" },
                { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" },
                { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Tử Tôn" }
            ]
        }
    },
    32: { // Lôi Phong Hằng
        hao_tu: [
            "Sơ Lục: Tuấn hằng, trinh hung, vô du vãng.",
            "Cửu Nhị: Hối vong.",
            "Cửu Tam: Bất hằng kỳ đức, hoặc thừa chi tu, trinh lận.",
            "Cửu Tứ: Điền vô cầm.",
            "Lục Ngũ: Hằng kỳ đức, trinh, phụ nhân cát, phu tử hung.",
            "Thượng Lục: Chấn hằng, hung."
        ],
        nap_giap: {
            cung: "Chấn", hanh: "Mộc", the: 3, ung: 6,
            hao: [
                { chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" },
                { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" },
                { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" }
            ]
        }
    }
    ,
    33: { // Thiên Sơn Độn
        hao_tu: ["Sơ Lục: Độn vĩ, lệ. Vật dụng hữu du vãng.", "Lục Nhị: Chấp chi dụng hoàng ngưu chi cách, hãm chi bất khắc thoát.", "Cửu Tam: Hệ độn, hữu tật lệ. Súc thần thiếp cát.", "Cửu Tứ: Hiếu độn, quân tử cát, tiểu nhân phủ.", "Cửu Ngũ: Gia độn, trinh cát.", "Thượng Cửu: Phì độn, vô bất lợi."],
        nap_giap: { cung: "Càn", hanh: "Kim", the: 2, ung: 5, hao: [{ chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Tý", hanh: "Thủy", luc_than: "Tử Tôn" }] }
    },
    34: { // Lôi Thiên Đại Tráng
        hao_tu: ["Sơ Cửu: Tráng vu chỉ, chinh hung hữu phu.", "Cửu Nhị: Trinh cát.", "Cửu Tam: Tiểu nhân dụng tráng, quân tử dụng võng. Trinh lệ, độc dương phiên phiên, hãm kỳ giác.", "Cửu Tứ: Trinh cát, hối vong. Phiên quyết bất hoành, tráng vu đại xa chi phúc.", "Lục Ngũ: Tang dương vu dịch, vô hối.", "Thượng Lục: Dương phiên vu phiên, bất khắc thoái, bất khắc toại, gian tắc cát."],
        nap_giap: { cung: "Khôn", hanh: "Thổ", the: 4, ung: 1, hao: [{ chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }, { chi: "Dần", hanh: "Mộc", luc_than: "Quan Quỷ" }, { chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" }] }
    },
    35: { // Hỏa Địa Tấn
        hao_tu: ["Sơ Lục: Tấn như tồi như, trinh cát. Võng phu, dụ an trinh, vô cửu.", "Lục Nhị: Tấn như sầu như, trinh cát. Thụ tư giới phúc, vu kỳ vương mẫu.", "Lục Tam: Chúng duân, hối vong.", "Cửu Tứ: Tấn như thử trinh, lệ.", "Lục Ngũ: Hối vong, thất đắc vật tuất. Vãng cát, vô bất lợi.", "Thượng Cửu: Tấn kỳ giác, duy dụng phạt ấp. Lệ cát, vô cửu, trinh lận."],
        nap_giap: { cung: "Càn", hanh: "Kim", the: 4, ung: 1, hao: [{ chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" }, { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Phụ Mẫu" }] }
    },
    36: { // Địa Hỏa Minh Di
        hao_tu: ["Sơ Cửu: Minh di vu phi, thùy kỳ dực. Quân tử vu hành, tam nhật bất thực. Hữu du vãng, chủ nhân hữu ngôn.", "Lục Nhị: Minh di, di vu tả cổ, dụng chưng mã tráng, cát.", "Cửu Tam: Minh di vu nam phệ, đắc kỳ đại thủ. Bất khả tật trinh.", "Lục Tứ: Nhập vu tả phúc, hoạch minh di chi tâm, vu xuất môn đình.", "Lục Ngũ: Cơ Tử chi minh di, lợi trinh.", "Thượng Lục: Bất minh hối, sơ đăng vu thiên, hậu nhập vu địa."],
        nap_giap: { cung: "Khảm", hanh: "Thủy", the: 4, ung: 1, hao: [{ chi: "Mão", hanh: "Mộc", luc_than: "Tử Tôn" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Huynh Đệ" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Huynh Đệ" }, { chi: "Dậu", hanh: "Kim", luc_than: "Phụ Mẫu" }] }
    },
    37: { // Phong Hỏa Gia Nhân
        hao_tu: ["Sơ Cửu: Nhàn hữu gia, hối vong.", "Lục Nhị: Vô du toại, tại trung quỹ, trinh cát.", "Cửu Tam: Gia nhân hạc hạc, hối lệ cát. Phụ tử hy hy, chung lận.", "Lục Tứ: Phú gia, đại cát.", "Cửu Ngũ: Vương giả giả hữu gia, vật tuất cát.", "Thượng Cửu: Hữu phu uy như, chung cát."],
        nap_giap: { cung: "Tốn", hanh: "Mộc", the: 2, ung: 5, hao: [{ chi: "Mão", hanh: "Mộc", luc_than: "Huynh Đệ" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }] }
    },
    38: { // Hỏa Trạch Khuê
        hao_tu: ["Sơ Cửu: Hối vong. Tang mã vật trục, tự phục. Kiến ác nhân, vô cửu.", "Cửu Nhị: Ngộ chủ vu hẻm, vô cửu.", "Lục Tam: Kiến dư duệ, kỳ ngưu khiết, kỳ nhân thiên thả tị, vô sơ hữu chung.", "Cửu Tứ: Khuê cô, ngộ nguyên phu, giao phu lục, lệ vô cửu.", "Lục Ngũ: Hối vong. Quyết tông phệ phu, vãng hà cửu.", "Thượng Cửu: Khuê cô, kiến trư phụ đồ, tải quỷ nhất xa. Tiên trương chi cung, hậu thoát chi cung, phỉ khấu hôn cấu, vãng ngộ vũ tắc cát."],
        nap_giap: { cung: "Cấn", hanh: "Thổ", the: 3, ung: 6, hao: [{ chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }] }
    },
    39: { // Thủy Sơn Kiển
        hao_tu: ["Sơ Lục: Vãng kiển, lai dự.", "Lục Nhị: Vương thần kiển kiển, phỉ cung chi cố.", "Cửu Tam: Vãng kiển, lai phản.", "Lục Tứ: Vãng kiển, lai liên.", "Cửu Ngũ: Đại kiển, bằng lai.", "Thượng Lục: Vãng kiển, lai thích, cát. Lợi kiến đại nhân."],
        nap_giap: { cung: "Đoài", hanh: "Kim", the: 4, ung: 1, hao: [{ chi: "Thìn", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Tý", hanh: "Thủy", luc_than: "Tử Tôn" }] }
    },
    40: { // Lôi Thủy Giải
        hao_tu: ["Sơ Lục: Vô cửu.", "Cửu Nhị: Điền hoạch tam hồ, đắc hoàng thỉ, trinh cát.", "Lục Tam: Phụ thả thừa, chí khấu chí, trinh lận.", "Cửu Tứ: Giải nhi mẫu, bằng chí tư phu.", "Lục Ngũ: Quân tử duy hữu giải, cát. Hữu phu vu tiểu nhân.", "Thượng Lục: Công dụng xạ chuẩn vu cao dong chi thượng, hoạch chi, vô bất lợi."],
        nap_giap: { cung: "Chấn", hanh: "Mộc", the: 2, ung: 5, hao: [{ chi: "Dần", hanh: "Mộc", luc_than: "Huynh Đệ" }, { chi: "Thìn", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Tử Tôn" }, { chi: "Thân", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" }] }
    },
    41: { // Sơn Trạch Tổn
        hao_tu: ["Sơ Cửu: Di sự sủy vãng, vô cửu, hưu tổn chi.", "Cửu Nhị: Lợi trinh, chinh hung, phất tổn ích chi.", "Lục Tam: Tam nhân hành, tắc tổn nhất nhân. Nhất nhân hành, tắc đắc kỳ hữu.", "Lục Tứ: Tổn kỳ tật, sử thuyên hữu hỷ, vô cửu.", "Lục Ngũ: Hoặc ích chi thập bằng chi quy, phất khắc vi, nguyên cát.", "Thượng Cửu: Phất tổn ích chi, vô cửu, trinh cát. Lợi hữu du vãng, đắc thần vô gia."],
        nap_giap: { cung: "Cấn", hanh: "Thổ", the: 3, ung: 6, hao: [{ chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }] }
    },
    42: { // Phong Lôi Ích
        hao_tu: ["Sơ Cửu: Lợi dụng vi đại tác, nguyên cát, vô cửu.", "Cửu Nhị: Hoặc ích chi thập bằng chi quy, phất khắc vi, vĩnh trinh cát. Vương dụng hanh vu đế, cát.", "Lục Tam: Ích chi dụng hung sự, vô cửu. Hữu phu trung hành, cáo công dụng khuê.", "Cửu Tứ: Trung hành cáo công tòng, lợi dụng vi y thiên quốc.", "Cửu Ngũ: Hữu phu huệ tâm, vật vấn nguyên cát. Hữu phu huệ ngã đức.", "Thượng Cửu: Mạc ích chi, hoặc kích chi. Lập tâm vật hằng, hung."],
        nap_giap: { cung: "Tốn", hanh: "Mộc", the: 3, ung: 6, hao: [{ chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" }, { chi: "Dần", hanh: "Mộc", luc_than: "Huynh Đệ" }, { chi: "Thìn", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }] }
    },
    43: { // Trạch Thiên Quải
        hao_tu: ["Sơ Cửu: Tráng vu tiền chỉ, vãng bất thắng vì lận. (Ngón chân mạnh bước, đi không thắng là lỗi)", "Cửu Nhị: Dịch hào đào, mạc dạ hữu nhung, vật tuất. (Tiếng reo báo động, đêm tối có giặc, đừng lo)", "Cửu Tam: Tráng vu hôi, hữu hung. Quân tử quải quải, độc hành ngộ vũ, nhược nhu hữu uẩn, vô cửu. (Mạnh ở gò má, có điềm hung. Người quân tử quyết liệt, đi một mình gặp mưa, ướt át bực bội nhưng không lỗi)", "Cửu Tứ: Ngạn vô phu, kỳ hành thứ thư. Khiên dương hối vong, văn ngôn bất tín. (Mông không có thịt, đi đứng khó khăn. Dắt dê thì hối hận mất, nghe lời nói không tin)", "Cửu Ngũ: Hiện lục quải quải, trung hành vô cửu. (Nhổ rau quyết liệt, đi đường giữa không lỗi)", "Thượng Lục: Vô hào, chung hữu hung. (Không có tiếng kêu, cuối cùng có điềm hung)"],
        nap_giap: { cung: "Khôn", hanh: "Thổ", the: 5, ung: 2, hao: [{ chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }, { chi: "Dần", hanh: "Mộc", luc_than: "Quan Quỷ" }, { chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" }] }
    },
    44: { // Thiên Phong Cấu
        hao_tu: ["Sơ Lục: Hệ vu kim nê, trinh cát. Hữu du vãng, kiến hung, nhi thí luy xoa. (Buộc vào thắng xe bằng sắt, giữ vững thì tốt. Có chỗ đi, thấy hung, như con lợn gầy cứ nhảy nhót)", "Cửu Nhị: Bao hữu ngư, vô cửu, bất lợi tân. (Trong bọc có cá, không lỗi, không lợi cho khách)", "Cửu Tam: Ngạn vô phu, kỳ hành thứ thư, lệ, vô đại cửu. (Mông không thịt, đi đứng khó khăn, nguy, không lỗi lớn)", "Cửu Tứ: Bao vô ngư, khởi hung. (Trong bọc không cá, gây ra điềm hung)", "Cửu Ngũ: Dĩ kỵ bao qua, hàm chương, hữu vận tự thiên. (Dùng lá dưa bao quả dưa, ngậm vẻ đẹp, có vận từ trời xuống)", "Thượng Cửu: Cấu kỳ giác, lận, vô cửu. (Gặp ở sừng, hối tiếc, không lỗi)"],
        nap_giap: { cung: "Càn", hanh: "Kim", the: 1, ung: 4, hao: [{ chi: "Sửu", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" }, { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" }] }
    },
    45: { // Trạch Địa Tụy
        hao_tu: ["Sơ Lục: Hữu phu bất chung, nãi loạn nãi tụ. Nhược hiệu, nhất ác vi tiếu, vật tuất, vãng vô cửu.", "Lục Nhị: Dẫn cát, vô cửu. Phụ nãi lợi dụng thược.", "Lục Tam: Tụy như ta như, vô du lợi. Vãng vô cửu, tiểu lận.", "Cửu Tứ: Đại cát, vô hối.", "Cửu Ngũ: Tụy hữu vị, vô cửu. Phỉ quang, nguyên vĩnh trinh, hối vong.", "Thượng Lục: Tai thê thế thệ, vô cửu."],
        nap_giap: { cung: "Đoài", hanh: "Kim", the: 2, ung: 5, hao: [{ chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" }, { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" }] }
    },
    46: { // Địa Phong Thăng
        hao_tu: ["Sơ Lục: Doãn thăng, đại cát.", "Cửu Nhị: Phù nãi lợi dụng thược, vô cửu.", "Cửu Tam: Thăng hư ấp.", "Lục Tứ: Vương dụng hanh vu Kỳ Sơn, cát vô cửu.", "Lục Ngũ: Trinh cát, thăng giai.", "Thượng Lục: Minh thăng, lợi vu bất tức chi trinh."],
        nap_giap: { cung: "Chấn", hanh: "Mộc", the: 2, ung: 5, hao: [{ chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" }, { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" }, { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" }] }
    },
    47: { // Trạch Thủy Khốn
        hao_tu: ["Sơ Lục: Đồn thâu vu chu mộc, nhập vu u cốc, tam tuế bất điêu.", "Cửu Nhị: Khốn vu tửu thực, chu phu phương lai, lợi dụng hanh tự. Chinh hung, vô cửu.", "Cửu Tam: Khốn vu thạch, cứ vu tật lệ. Nhập vu kỳ gia, bất kiến kỳ thê, hung.", "Cửu Tứ: Lai từ từ, khốn vu kim xa, lận, hữu chung.", "Cửu Ngũ: Tỵ duyệt, khốn vu xích phu, nãi từ hữu thuyết, lợi dụng tế tự.", "Thượng Lục: Khốn vu cát luy, vu niết ngột, viết động hối. Hữu hối, chinh cát."],
        nap_giap: { cung: "Đoài", hanh: "Kim", the: 1, ung: 4, hao: [{ chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" }, { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" }] }
    },
    48: { // Thủy Phong Tỉnh
        hao_tu: ["Sơ Lục: Tỉnh nê bất thực, cựu tỉnh vô cầm.", "Cửu Nhị: Tỉnh cốc xạ phụ, úng tệ lậu.", "Cửu Tam: Tỉnh khiết bất thực, làm ngã tâm trắc, khả dĩ cấp. Vương minh, tinh thụ kỳ phúc.", "Lục Tứ: Tỉnh trù, vô cửu.", "Cửu Ngũ: Tỉnh liệt, hàn tuyền thực.", "Thượng Lục: Tỉnh thu vật mạc, hữu phu nguyên cát."],
        nap_giap: { cung: "Chấn", hanh: "Mộc", the: 5, ung: 2, hao: [{ chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" }, { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Thân", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" }] }
    },
    49: { // Trạch Hỏa Cách
        hao_tu: ["Sơ Cửu: Củng dụng hoàng ngưu chi cách.", "Lục Nhị: Tỵ nhật nãi cách chi, chinh cát, vô cửu.", "Cửu Tam: Chinh hung, trinh lệ. Cách ngôn tam tựu, hữu phu.", "Cửu Tứ: Hối vong, hữu phu cải mệnh, cát.", "Cửu Ngũ: Đại nhân hổ biến, vị chi hữu phu.", "Thượng Lục: Quân tử báo biến, tiểu nhân cách diện. Chinh hung, cư trinh cát."],
        nap_giap: { cung: "Khảm", hanh: "Thủy", the: 4, ung: 1, hao: [{ chi: "Mão", hanh: "Mộc", luc_than: "Tử Tôn" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Huynh Đệ" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Huynh Đệ" }, { chi: "Dậu", hanh: "Kim", luc_than: "Phụ Mẫu" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Quan Quỷ" }] }
    },
    50: { // Hỏa Phong Đỉnh
        hao_tu: ["Sơ Lục: Đỉnh điên chỉ, lợi xuất bĩ. Đắc thiếp dĩ kỳ tử, vô cửu.", "Cửu Nhị: Đỉnh hữu thực, ngã cừu hữu tật, phỉ ngã năng chi, cát.", "Cửu Tam: Đỉnh nhĩ cách, kỳ hành tắc. Thê cao bất thực, phương vũ khuy hối, chung cát.", "Cửu Tứ: Đỉnh chiết túc, phúc công tố, kỳ hình ác, hung.", "Lục Ngũ: Đỉnh hoàng nhĩ kim huyền, lợi trinh.", "Thượng Cửu: Đỉnh ngọc huyền, đại cát, vô bất lợi."],
        nap_giap: { cung: "Ly", hanh: "Hỏa", the: 2, ung: 5, hao: [{ chi: "Sửu", hanh: "Thổ", luc_than: "Tử Tôn" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Quan Quỷ" }, { chi: "Dậu", hanh: "Kim", luc_than: "Thê Tài" }, { chi: "Dậu", hanh: "Kim", luc_than: "Thê Tài" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Tử Tôn" }, { chi: "Tỵ", hanh: "Hỏa", luc_than: "Huynh Đệ" }] }
    },
    51: { // Thuần Chấn
        hao_tu: ["Sơ Cửu: Chấn lai hặc hặc, hậu tiếu ngôn ách ách, cát.", "Lục Nhị: Chấn lai lệ, ức tang bối, tê vu cửu lăng, vật trục, thất nhật đắc.", "Lục Tam: Chấn tô tô, chấn hành vô sảnh.", "Cửu Tứ: Chấn toại bùn.", "Lục Ngũ: Chấn vãng lai lệ, ức vô tang hữu sự.", "Thượng Lục: Chấn sách sách, thị quặc quặc, chinh hung. Chấn bất vu kỳ cung, vu kỳ lân, vô cửu. Hôn cấu hữu ngôn."],
        nap_giap: { cung: "Chấn", hanh: "Mộc", the: 6, ung: 3, hao: [{ chi: "Tý", hanh: "Thủy", luc_than: "Phụ Mẫu" }, { chi: "Dần", hanh: "Mộc", luc_than: "Huynh Đệ" }, { chi: "Thìn", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Tử Tôn" }, { chi: "Thân", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }] }
    },
    52: { // Thuần Cấn
        hao_tu: ["Sơ Lục: Cấn kỳ chỉ, vô cửu, lợi vĩnh trinh.", "Lục Nhị: Cấn kỳ phỉ, bất cứu kỳ tùy, kỳ tâm bất khoái.", "Cửu Tam: Cấn kỳ hạn, liệt kỳ dần, lệ huân tâm.", "Lục Tứ: Cấn kỳ thân, vô cửu.", "Lục Ngũ: Cấn kỳ phụ, ngôn hữu tự, hối vong.", "Thượng Cửu: Đôn cấn, cát."],
        nap_giap: { cung: "Cấn", hanh: "Thổ", the: 6, ung: 3, hao: [{ chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Tý", hanh: "Thủy", luc_than: "Thê Tài" }, { chi: "Dần", hanh: "Mộc", luc_than: "Quan Quỷ" }] }
    },
    53: { // Phong Sơn Tiệm
        hao_tu: ["Sơ Lục: Hồng tiệm vu can, tiểu tử lệ, hữu ngôn, vô cửu.", "Lục Nhị: Hồng tiệm vu ban, ẩm thực khán khán, cát.", "Cửu Tam: Hồng tiệm vu lục, phu chinh bất phục, phụ thai bất dục, hung, lợi ngữ khấu.", "Lục Tứ: Hồng tiệm vu mộc, hoặc đắc kỳ tu, vô cửu.", "Cửu Ngũ: Hồng tiệm vu lăng, phụ tam tuế bất dựng, chung mạc chi thắng, cát.", "Thượng Cửu: Hồng tiệm vu lục, kỳ vũ khả dụng vi nghi, cát."],
        nap_giap: { cung: "Cấn", hanh: "Thổ", the: 3, ung: 6, hao: [{ chi: "Thìn", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Thân", hanh: "Kim", luc_than: "Tử Tôn" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" }] }
    },
    54: { // Lôi Trạch Quy Muội
        hao_tu: ["Sơ Cửu: Quy muội dĩ đệ, bối năng lý, chinh cát.", "Cửu Nhị: Di năng thị, lợi u nhân chi trinh.", "Lục Tam: Quy muội dĩ tu, phản quy dĩ đệ.", "Cửu Tứ: Quy muội khiên kỳ, trì quy hữu thời.", "Lục Ngũ: Đế Ất quy muội, kỳ quân chi duệ, phó dĩ kỳ đệ chi duệ, nguyệt kỷ vọng, cát.", "Thượng Lục: Nữ thừa khuông vô thực, sĩ quái dương vô huyết, vô du lợi."],
        nap_giap: { cung: "Đoài", hanh: "Kim", the: 3, ung: 6, hao: [{ chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" }, { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" }] }
    },
    55: { // Lôi Hỏa Phong
        hao_tu: ["Sơ Cửu: Ngộ kỳ phối chủ, tuy tuần vô cửu, vãng hữu thượng.", "Lục Nhị: Phong kỳ bộ, nhật trung kiến đẩu, vãng đắc nghi tật. Hữu phu phát nhược, cát.", "Cửu Tam: Phong kỳ phái, nhật trung kiến mạt, chiết kỳ hữu quăng, vô cửu.", "Cửu Tứ: Phong kỳ bộ, nhật trung kiến đẩu, ngộ kỳ di chủ, cát.", "Lục Ngũ: Lai chương hữu khánh dự, cát.", "Thượng Lục: Phong kỳ ốc, bộ kỳ gia, khuy kỳ hộ, hạc kỳ vô nhân, tam tuế bất địch, hung."],
        nap_giap: { cung: "Khảm", hanh: "Thủy", the: 5, ung: 2, hao: [{ chi: "Mão", hanh: "Mộc", luc_than: "Tử Tôn" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Thê Tài" }, { chi: "Thân", hanh: "Kim", luc_than: "Phụ Mẫu" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Quan Quỷ" }] }
    },
    56: { // Hỏa Sơn Lữ
        hao_tu: ["Sơ Lục: Lữ tỏa tỏa, tư kỳ sở dĩ thủ tai.", "Lục Nhị: Lữ tức thứ, hoài kỳ tư, đắc đồng bộc trinh.", "Cửu Tam: Lữ phần kỳ thứ, tang kỳ đồng bộc, trinh lệ.", "Cửu Tứ: Lữ vu xử, đắc kỳ tư phủ, ngã tâm bất khoái.", "Lục Ngũ: Xạ trị nhất thỉ vong, chung dĩ dự mệnh.", "Thượng Cửu: Điểu phần kỳ sào, lữ nhân tiên tiếu hậu hào đào. Tang ngưu vu dịch, hung."],
        nap_giap: { cung: "Ly", hanh: "Hỏa", the: 5, ung: 2, hao: [{ chi: "Thìn", hanh: "Thổ", luc_than: "Tử Tôn" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" }, { chi: "Thân", hanh: "Kim", luc_than: "Thê Tài" }, { chi: "Dậu", hanh: "Kim", luc_than: "Thê Tài" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Tử Tôn" }, { chi: "Tỵ", hanh: "Hỏa", luc_than: "Huynh Đệ" }] }
    },
    57: { // Thuần Tốn
        hao_tu: ["Sơ Lục: Tiến thoái, lợi võ nhân chi trinh.", "Cửu Nhị: Tốn tại sàng hạ, dụng sử vu chúc phân nhược, cát vô cửu.", "Cửu Tam: Tần tốn, lận.", "Lục Tứ: Hối vong, điền hoạch tam phẩm.", "Cửu Ngũ: Trinh cát hối vong, vô bất lợi. Vô sơ hữu chung, tiên canh tam nhật, hậu canh tam nhật, cát.", "Thượng Cửu: Tốn tại sàng hạ, tang kỳ tư phủ, trinh hung."],
        nap_giap: { cung: "Tốn", hanh: "Mộc", the: 6, ung: 3, hao: [{ chi: "Sửu", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Phụ Mẫu" }, { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Thê Tài" }, { chi: "Dậu", hanh: "Kim", luc_than: "Quan Quỷ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Thê Tài" }] }
    },
    58: { // Thuần Đoài
        hao_tu: ["Sơ Cửu: Hòa đoài, cát.", "Cửu Nhị: Phu đoài, cát, hối vong.", "Lục Tam: Lai đoài, hung.", "Cửu Tứ: Thương đoài, vị ninh, giới tật hữu hỷ.", "Cửu Ngũ: Phu vu bác, hữu lệ.", "Thượng Lục: Dẫn đoài."],
        nap_giap: { cung: "Đoài", hanh: "Kim", the: 6, ung: 3, hao: [{ chi: "Tỵ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Mão", hanh: "Mộc", luc_than: "Thê Tài" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Tử Tôn" }, { chi: "Dậu", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Phụ Mẫu" }] }
    },
    59: { // Phong Thủy Hoán
        hao_tu: ["Sơ Lục: Dụng chưng mã tráng, cát.", "Cửu Nhị: Hoán bôn kỳ thê, hối vong.", "Lục Tam: Hoán kỳ cung, vô hối.", "Lục Tứ: Hoán kỳ quần, nguyên cát. Hoán kỳ khâu, phỉ di sở tư.", "Cửu Ngũ: Hoán hằng kỳ đại hào, hoán vương cư, vô cửu.", "Thượng Cửu: Hoán kỳ huyết khứ dịch xuất, vô cửu."],
        nap_giap: { cung: "Ly", hanh: "Hỏa", the: 4, ung: 1, hao: [{ chi: "Dần", hanh: "Mộc", luc_than: "Phụ Mẫu" }, { chi: "Thìn", hanh: "Thổ", luc_than: "Tử Tôn" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" }, { chi: "Thân", hanh: "Kim", luc_than: "Thê Tài" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Tử Tôn" }] }
    },
    60: { // Trạch Thủy Tiết
        hao_tu: ["Sơ Cửu: Bất xuất môn đình, vô cửu.", "Cửu Nhị: Bất xuất môn đình, hung.", "Lục Tam: Bất tiết nhược, tắc ta nhược, vô cửu.", "Cửu Tứ: An tiết, hanh.", "Cửu Ngũ: Cam tiết, cát, vãng hữu thượng.", "Thượng Lục: Khổ tiết, trinh hung, hối vong."],
        nap_giap: { cung: "Khảm", hanh: "Thủy", the: 4, ung: 1, hao: [{ chi: "Tỵ", hanh: "Hỏa", luc_than: "Thê Tài" }, { chi: "Mão", hanh: "Mộc", luc_than: "Tử Tôn" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Thân", hanh: "Kim", luc_than: "Phụ Mẫu" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Tý", hanh: "Thủy", luc_than: "Huynh Đệ" }] }
    },
    61: { // Phong Trạch Trung Phu
        hao_tu: ["Sơ Cửu: Ngu cát, hữu tha bất yến.", "Cửu Nhị: Minh hạc tại âm, kỳ tử hòa chi. Ngã hữu hảo tước, ngô dữ nhĩ mỹ chi.", "Lục Tam: Đắc địch, hoặc cổ hoặc bãi, hoặc khấp hoặc ca.", "Lục Tứ: Nguyệt kỷ vọng, mã thất lân, vô cửu.", "Cửu Ngũ: Hữu phu luyên như, vô cửu.", "Thượng Cửu: Hàn âm đăng vu thiên, trinh hung."],
        nap_giap: { cung: "Cấn", hanh: "Thổ", the: 4, ung: 1, hao: [{ chi: "Tỵ", hanh: "Hỏa", luc_than: "Phụ Mẫu" }, { chi: "Mão", hanh: "Mộc", luc_than: "Quan Quỷ" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Huynh Đệ" }, { chi: "Dậu", hanh: "Kim", luc_than: "Tử Tôn" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Thê Tài" }] }
    },
    62: { // Lôi Sơn Tiểu Quá
        hao_tu: ["Sơ Lục: Phi điểu dĩ hung.", "Lục Nhị: Quá kỳ tổ, ngộ kỳ tỷ. Bất cập kỳ quân, ngộ kỳ thần, vô cửu.", "Cửu Tam: Phất quá phòng chi, tòng hoặc hại chi, hung.", "Cửu Tứ: Vô cửu, phất quá ngộ chi. Vãng lệ tất giới, vật dụng vĩnh trinh.", "Lục Ngũ: Mật vân bất vũ, tự ngã tây giao. Công dặc thủ bỉ tại huyệt.", "Thượng Lục: Phất ngộ quá chi, phi điểu ly chi, hung, thị vị tai sảnh."],
        nap_giap: { cung: "Đoài", hanh: "Kim", the: 4, ung: 1, hao: [{ chi: "Thìn", hanh: "Thổ", luc_than: "Phụ Mẫu" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Quan Quỷ" }, { chi: "Thân", hanh: "Kim", luc_than: "Huynh Đệ" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Phụ Mẫu" }] }
    },
    63: { // Thủy Hỏa Ký Tế
        hao_tu: ["Sơ Cửu: Di kỳ luân, nhu kỳ vĩ, vô cửu.", "Lục Nhị: Phụ thất kỳ phất, vật trục, thất nhật đắc.", "Cửu Tam: Cao tông phạt quỷ phương, tam tuế khắc chi, tiểu nhân vật dụng.", "Lục Tứ: Nhu hữu y nhu, chung nhật giới.", "Cửu Ngũ: Đông lân sát ngưu, bất như tây lân chi thược tế, thực thụ kỳ phúc.", "Thượng Lục: Nhu kỳ thủ, lệ."],
        nap_giap: { cung: "Khảm", hanh: "Thủy", the: 3, ung: 6, hao: [{ chi: "Mão", hanh: "Mộc", luc_than: "Tử Tôn" }, { chi: "Sửu", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Hợi", hanh: "Thủy", luc_than: "Huynh Đệ" }, { chi: "Thân", hanh: "Kim", luc_than: "Phụ Mẫu" }, { chi: "Tuất", hanh: "Thổ", luc_than: "Quan Quỷ" }, { chi: "Tý", hanh: "Thủy", luc_than: "Huynh Đệ" }] }
    },
    64: { // Hỏa Thủy Vị Tế
        hao_tu: ["Sơ Lục: Nhu kỳ vĩ, lận.", "Cửu Nhị: Di kỳ luân, trinh cát.", "Lục Tam: Vị tế, chinh hung, lợi thiệp đại xuyên.", "Cửu Tứ: Trinh cát hối vong, chấn dụng phạt quỷ phương, tam tuế hữu thưởng vu đại quốc.", "Lục Ngũ: Trinh cát vô hối, quân tử chi quang, hữu phu cát.", "Thượng Cửu: Hữu phu vu ẩm tửu, vô cửu. Nhu kỳ thủ, hữu phu thất thị."],
        nap_giap: { cung: "Ly", hanh: "Hỏa", the: 3, ung: 6, hao: [{ chi: "Dần", hanh: "Mộc", luc_than: "Phụ Mẫu" }, { chi: "Thìn", hanh: "Thổ", luc_than: "Tử Tôn" }, { chi: "Ngọ", hanh: "Hỏa", luc_than: "Huynh Đệ" }, { chi: "Dậu", hanh: "Kim", luc_than: "Thê Tài" }, { chi: "Mùi", hanh: "Thổ", luc_than: "Tử Tôn" }, { chi: "Tỵ", hanh: "Hỏa", luc_than: "Huynh Đệ" }] }
    }

};

// Enrich HEXAGRAMS array
HEXAGRAMS.forEach(hex => {
    const extra = HEX_ENRICHMENT[hex.id];
    if (extra) {
        hex.hao_tu = extra.hao_tu;
        hex.nap_giap = extra.nap_giap;
    }
});
