const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ============================================================
// 1. KHO ẢNH CHẤT LƯỢNG CAO (Không bao giờ lỗi)
// ============================================================
const IMAGES = {
    // Trong nước
    sapa: "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=800&auto=format&fit=crop",
    sapa_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    hagiang: "https://images.unsplash.com/photo-1528127220108-1e6fb526c1d5?w=800&auto=format&fit=crop",
    hagiang_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    halong: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop",
    halong_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    ninhbinh: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&auto=format&fit=crop",
    ninhbinh_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    danang: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    danang_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    hoian: "https://images.unsplash.com/photo-1557750255-c76072a7aad1?w=800&auto=format&fit=crop",
    hoian_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    hue: "https://images.unsplash.com/photo-1590259677334-754641957248?w=800&auto=format&fit=crop",
    hue_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    nhatrang: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    nhatrang_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    dalat: "https://images.unsplash.com/photo-1625409579339-4d8253106e23?w=800&auto=format&fit=crop",
    dalat_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    phuquoc: "https://images.unsplash.com/photo-1540202404-a6f29645756d?w=800&auto=format&fit=crop",
    phuquoc_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    
    // Ngoài nước
    japan: "https://images.unsplash.com/photo-1528164344705-475426879f93?w=800&auto=format&fit=crop",
    japan_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    korea: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&auto=format&fit=crop",
    korea_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    thailand: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop",
    thailand_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    europe: "https://images.unsplash.com/photo-1499856831947-94275f75e5f3?w=800&auto=format&fit=crop",
    europe_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    dubai: "https://images.unsplash.com/photo-1512453979798-5ea904ac22ac?w=800&auto=format&fit=crop",
    dubai_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    singapore: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&auto=format&fit=crop",
    singapore_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    china: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    china_alt: "https://images.unsplash.com/photo-1528164344705-475426879f93?w=800&auto=format&fit=crop",
    malaysia: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop",
    malaysia_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    indonesia: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    indonesia_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    cambodia: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop",
    cambodia_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    india: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop",
    india_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop"
};

// ============================================================
// 2. DANH SÁCH ĐỊA ĐIỂM MẪU (Để nhân bản lên 130 tour)
// ============================================================
const TOUR_TEMPLATES = [
    { 
        name: "Hà Giang - Mùa Hoa Tam Giác Mạch", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Hà Giang (Tỉnh Hà Giang)", "Đồng Văn (Huyện Đồng Văn)", "Mèo Vạc (Huyện Mèo Vạc)", "Yên Minh (Huyện Yên Minh)"],
        imgs: [IMAGES.hagiang, IMAGES.hagiang_alt], 
        price: 2500000,
        days: "3N2Đ",
        startDate: "2026-04-15",
        endDate: "2026-04-17",
        highlights: ["Chiêm ngưỡng cánh đồng hoa tam giác mạch", "Tham quan các bản làng dân tộc", "Cảnh quan hùng vĩ nhất Việt Nam"],
        activities: ["Tham quan bản làng dân tộc", "Chụp ảnh hoa tam giác mạch", "Trải nghiệm văn hóa dân tộc", "Thưởng thức rượu ngô", "Múa khèn dân tộc"],
        schedule: ["Ngày 1: Hà Nội - Hà Giang", "Ngày 2: Thăm các bản làng", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Hà Giang", description: "Sáng sớm xe đón quý khách tại điểm hẹn, khởi hành đi Hà Giang. Trên đường đi, quý khách sẽ được chiêm ngưỡng cảnh quan núi rừng hùng vĩ. Buổi chiều đến Hà Giang, nhận phòng khách sạn nghỉ ngơi. Tối tham quan chợ đêm Đồng Văn, thưởng thức đặc sản địa phương." },
            { day: 2, title: "Ngày 2: Tham quan các bản làng dân tộc", description: "Sáng sớm khởi hành đi tham quan các bản làng dân tộc như bản Sủng Là, Lô Lô Chai. Quý khách sẽ được trải nghiệm văn hóa các dân tộc thiểu số, thưởng thức rượu ngô, múa khèn. Buổi chiều về khách sạn nghỉ ngơi, tự do khám phá thị trấn Đồng Văn." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng tại khách sạn, xe đưa quý khách về Hà Nội. Trên đường về, dừng chân tham quan các điểm nổi tiếng. Chiều đến Hà Nội, kết thúc tour với những kỷ niệm đẹp." }
        ],
        includes: ["Vé máy bay/xe", "Khách sạn 3-4 sao", "Ăn 6 bữa", "Hướng dẫn viên"],
        excludes: ["Chi phí cá nhân", "Bảo hiểm du lịch"]
    },
    { 
        name: "Sapa - Chinh Phục Fansipan", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Sapa (Thị xã Sa Pa, Lào Cai)", "Fansipan (Đỉnh Phan Xi Păng)", "Bản Cát Cát (Bản Cát Cát)", "Thị trấn Sa Pa (Thị trấn Sa Pa)"],
        imgs: [IMAGES.sapa, IMAGES.sapa_alt], 
        price: 3200000,
        days: "3N2Đ",
        startDate: "2026-04-20",
        endDate: "2026-04-22",
        highlights: ["Tháp Fansipan - Nóc nhà Đông Dương", "Thị trấn Sapa lãng mạn", "Các dân tộc Tây Bắc"],
        activities: ["Chinh phục Fansipan bằng cáp treo", "Tham quan bản Cát Cát", "Trải nghiệm văn hóa người H'Mông", "Chụp ảnh ruộng bậc thang", "Mua sắm chợ phiên"],
        schedule: ["Ngày 1: Hà Nội - Sapa", "Ngày 2: Chinh phục Fansipan", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Sapa", description: "Xe giường nằm đón quý khách tại Hà Nội, khởi hành đi Sapa. Trên đường đi, quý khách sẽ được thưởng ngoạn cảnh quan núi rừng Tây Bắc. Buổi chiều đến Sapa, nhận phòng khách sạn nghỉ ngơi. Tối tự do dạo phố, thưởng thức đặc sản vùng cao." },
            { day: 2, title: "Ngày 2: Chinh phục Fansipan", description: "Sáng sớm khởi hành đi chinh phục Fansipan bằng cáp treo. Từ độ cao 3.143m, quý khách sẽ được chiêm ngưỡng toàn cảnh dãy núi Hoàng Liên Sơn. Buổi chiều thăm bản Cát Cát, trải nghiệm văn hóa người H'Mông. Tối nghỉ ngơi tại Sapa." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách về Hà Nội. Dừng chân mua sắm đặc sản. Chiều đến Hà Nội, kết thúc tour với những ấn tượng khó quên về Sapa." }
        ],
        includes: ["Vé xe", "Khách sạn 4-5 sao", "Ăn 6 bữa", "Cáp treo"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Hạ Long - Du Thuyền 5 Sao", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Hạ Long (Thành phố Hạ Long, Quảng Ninh)", "Vịnh Hạ Long (Vịnh Hạ Long)", "Động Thiên Cung (Động Thiên Cung)", "Bãi biển Ti Tốp (Bãi Ti Tốp)"],
        imgs: [IMAGES.halong, IMAGES.halong_alt], 
        price: 4500000,
        days: "3N2Đ",
        startDate: "2026-04-25",
        endDate: "2026-04-27",
        highlights: ["Du thuyền sang trọng 5 sao", "Thăm Động Thiên Cung", "Bãi biển Titop"],
        activities: ["Du thuyền vịnh Hạ Long", "Tham quan Động Thiên Cung", "Tắm biển Titop", "Kayak khám phá hang động", "Múa rối nước"],
        schedule: ["Ngày 1: Hà Nội - Hạ Long", "Ngày 2: Tham quan Vịnh Hạ Long", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Hạ Long", description: "Xe đón quý khách tại Hà Nội, khởi hành đi Hạ Long. Trên đường đi, hướng dẫn viên giới thiệu về vịnh Hạ Long. Buổi chiều lên du thuyền 5 sao, nhận phòng nghỉ ngơi. Tối thưởng thức bữa tối trên du thuyền, tham gia chương trình văn nghệ." },
            { day: 2, title: "Ngày 2: Tham quan Vịnh Hạ Long", description: "Sáng tham quan Động Thiên Cung, Hang Sửng Sốt. Buổi chiều tắm biển tại bãi Titop, kayak khám phá hang động. Tối nghỉ ngơi trên du thuyền, thưởng thức hải sản tươi sống. Tham gia chương trình múa rối nước trên vịnh." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng trên du thuyền, xuống bờ. Xe đưa quý khách về Hà Nội. Trên đường về, dừng chân mua sắm đặc sản. Chiều đến Hà Nội, kết thúc tour với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Du thuyền", "Ăn 7 bữa", "Khách sạn trên du thuyền 5 sao"],
        excludes: ["Vé máy bay", "Bảo hiểm"]
    },
    { 
        name: "Ninh Bình - Tràng An Bái Đính", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Ninh Bình (Thành phố Ninh Bình)", "Tràng An (Quần thể danh thắng Tràng An)", "Chùa Bái Đính (Chùa Bái Đính, Gia Viễn)", "Hang Múa (Hang Múa)"],
        imgs: [IMAGES.ninhbinh, IMAGES.ninhbinh_alt], 
        price: 1800000,
        days: "3N2Đ",
        highlights: ["Thuyền qua Tràng An", "Hang Múa hùng vĩ", "Chùa Bái Đính cổ kính"],
        schedule: ["Ngày 1: Hà Nội - Ninh Bình", "Ngày 2: Tràng An + Bái Đính", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Ninh Bình", description: "Xe đón quý khách tại Hà Nội, khởi hành đi Ninh Bình. Trên đường đi, hướng dẫn viên giới thiệu về vùng đất cố đô Hoa Lư. Buổi chiều đến Ninh Bình, nhận phòng khách sạn nghỉ ngơi. Tối tự do dạo phố, thưởng thức đặc sản." },
            { day: 2, title: "Ngày 2: Tham quan Tràng An + Bái Đính", description: "Sáng đi thuyền qua Tràng An, chiêm ngưỡng hang Múa, hang Sơn Đoòng thu nhỏ. Buổi chiều thăm chùa Bái Đính, nơi có tượng Phật Thích Ca cao nhất Đông Nam Á. Tối nghỉ ngơi tại khách sạn." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách về Hà Nội. Dừng chân tham quan các điểm nổi tiếng trên đường. Chiều đến Hà Nội, kết thúc tour với những ấn tượng sâu sắc về Ninh Bình." }
        ],
        includes: ["Vé xe", "Khách sạn 3-4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí vui chơi thêm"]
    },
    { 
        name: "Đà Nẵng - Bà Nà Hills - Cầu Vàng", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Đà Nẵng (Thành phố Đà Nẵng)", "Bà Nà Hills (Bà Nà, Đà Nẵng)", "Cầu Vàng (Cầu Vàng, Bà Nà)", "Bãi biển Mỹ Khê (Bãi Mỹ Khê)"],
        imgs: [IMAGES.danang, IMAGES.danang_alt], 
        price: 3990000,
        days: "3N2Đ",
        highlights: ["Cầu Vàng nổi tiếng thế giới", "Bà Nà Hills phong cảnh đẹp", "Bãi biển Mỹ Khê"],
        schedule: ["Ngày 1: Hà Nội - Đà Nẵng", "Ngày 2: Bà Nà Hills + Cầu Vàng", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Đà Nẵng", description: "Máy bay đưa quý khách từ Hà Nội đến Đà Nẵng. Xe đón sân bay, khởi hành đi Bà Nà Hills. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối tự do khám phá thành phố Đà Nẵng về đêm." },
            { day: 2, title: "Ngày 2: Tham quan Bà Nà Hills + Cầu Vàng", description: "Sáng đi cáp treo lên Bà Nà Hills, thăm Cầu Vàng nổi tiếng. Buổi chiều thăm Làng Pháp, Hầm Rượu Debay. Tối nghỉ ngơi tại Đà Nẵng, tự do tắm biển Mỹ Khê." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách ra sân bay Đà Nẵng. Máy bay về Hà Nội. Chiều đến Hà Nội, kết thúc tour với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4-5 sao", "Ăn 6 bữa", "Cáp treo"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Hội An - Ký Ức Thời Gian", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Hội An (Thành phố Hội An, Quảng Nam)", "Phố cổ Hội An (Phố cổ Hội An)", "Chùa Cầu (Chùa Cầu)", "Biển An Bàng (Biển An Bàng)"],
        imgs: [IMAGES.hoian, IMAGES.hoian_alt], 
        price: 3500000,
        days: "3N2Đ",
        highlights: ["Phố cổ Hội An UNESCO", "Chùa Cầu nổi tiếng", "Đèn lồng Hội An"],
        schedule: ["Ngày 1: Hà Nội - Đà Nẵng - Hội An", "Ngày 2: Khám phá phố cổ", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Hội An", description: "Máy bay từ Hà Nội đến Đà Nẵng. Xe đón đi Hội An. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố cổ Hội An, thưởng thức đèn lồng lung linh." },
            { day: 2, title: "Ngày 2: Khám phá phố cổ Hội An", description: "Sáng thăm phố cổ Hội An, chùa Cầu, hội quán Phúc Kiến. Buổi chiều tự do mua sắm, trải nghiệm may áo bà ba. Tối tham gia chương trình đèn lồng trên sông Hoài." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách ra sân bay Đà Nẵng. Máy bay về Hà Nội. Chiều đến Hà Nội, kết thúc tour với những kỷ niệm lãng mạn về Hội An." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Huế - Mộng Mơ Cố Đô", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Huế (Thành phố Huế, Thừa Thiên Huế)", "Đại Nội Huế (Đại Nội)", "Chùa Thiên Mụ (Chùa Thiên Mụ)", "Sông Hương (Sông Hương)"],
        imgs: [IMAGES.hue, IMAGES.hue_alt], 
        price: 2900000,
        days: "3N2Đ",
        highlights: ["Đại nội Huế cổ kính", "Sông Hương lãng mạn", "Lăng các vua triều Nguyễn"],
        schedule: ["Ngày 1: Hà Nội - Huế", "Ngày 2: Tham quan đại nội", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Huế", description: "Máy bay từ Hà Nội đến Huế. Xe đón đi tham quan chùa Thiên Mụ. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Huế, thưởng thức đặc sản cố đô." },
            { day: 2, title: "Ngày 2: Tham quan Đại Nội Huế", description: "Sáng thăm Đại Nội Huế, Ngọ Môn, Điện Thái Hòa. Buổi chiều đi thuyền trên sông Hương, thăm lăng Minh Mạng. Tối nghỉ ngơi tại Huế." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách ra sân bay Huế. Máy bay về Hà Nội. Chiều đến Hà Nội, kết thúc tour với những ấn tượng sâu sắc về cố đô Huế." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Nha Trang - Thiên Đường Biển Đảo", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Nha Trang (Thành phố Nha Trang, Khánh Hòa)", "Đảo Hòn Mun (Hòn Mun)", "Tháp Bà Ponagar (Tháp Bà)", "Biển Nha Trang (Biển Nha Trang)"],
        imgs: [IMAGES.nhatrang, IMAGES.nhatrang_alt], 
        price: 4200000,
        days: "3N2Đ",
        highlights: ["Biển Nha Trang đẹp nhất", "Đảo Hòn Mun san hô phong phú", "Tháp Bà Ponagar"],
        schedule: ["Ngày 1: Hà Nội - Nha Trang", "Ngày 2: Tour đảo", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Nha Trang", description: "Máy bay từ Hà Nội đến Nha Trang. Xe đón đi tham quan Tháp Bà Ponagar. Buổi chiều nhận phòng resort nghỉ ngơi. Tối tự do dạo biển Nha Trang." },
            { day: 2, title: "Ngày 2: Tour đảo Hòn Mun", description: "Sáng đi tàu cao tốc ra đảo Hòn Mun. Lặn ngắm san hô, tắm biển. Buổi chiều về Nha Trang, tự do nghỉ ngơi hoặc mua sắm. Tối thưởng thức hải sản tươi sống." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách ra sân bay Nha Trang. Máy bay về Hà Nội. Chiều đến Hà Nội, kết thúc tour với những kỷ niệm tuyệt vời về biển đảo Nha Trang." }
        ],
        includes: ["Vé máy bay", "Resort 4-5 sao", "Ăn 7 bữa", "Tour biển"],
        excludes: ["Chi phí vui chơi thêm"]
    },
    { 
        name: "Đà Lạt - Săn Mây Cầu Đất", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Đà Lạt (Thành phố Đà Lạt, Lâm Đồng)", "Dinh Bảo Đại (Dinh III)", "Cáp treo Đà Lạt (Cáp treo)", "Thung lũng Tình Yêu (Thung lũng Tình Yêu)"],
        imgs: [IMAGES.dalat, IMAGES.dalat_alt], 
        price: 2800000,
        days: "3N2Đ",
        highlights: ["Thành phố ngàn hoa", "Cáp treo Đà Lạt", "Dạo phố cũ lãng mạn"],
        schedule: ["Ngày 1: Hà Nội - Đà Lạt", "Ngày 2: Tham quan các điểm du lịch", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Đà Lạt", description: "Xe giường nằm đón quý khách tại Hà Nội, khởi hành đi Đà Lạt. Trên đường đi, dừng chân nghỉ ngơi, thưởng ngoạn cảnh quan. Buổi chiều đến Đà Lạt, nhận phòng khách sạn nghỉ ngơi. Tối dạo phố đi bộ, thưởng thức đặc sản." },
            { day: 2, title: "Ngày 2: Tham quan Đà Lạt", description: "Sáng thăm Dinh Bảo Đại, Nhà thờ Con Gà. Buổi chiều đi cáp treo lên đồi Robin, thăm Thung lũng Tình Yêu. Tối nghỉ ngơi tại Đà Lạt, tự do khám phá chợ đêm." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách về Hà Nội. Dừng chân mua sắm đặc sản Đà Lạt. Chiều đến Hà Nội, kết thúc tour với những kỷ niệm lãng mạn về thành phố ngàn hoa." }
        ],
        includes: ["Vé xe", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Phú Quốc - Grand World", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        destinations: ["Phú Quốc (Đảo Phú Quốc, Kiên Giang)", "Grand World Phú Quốc (Grand World)", "Bãi Sao (Bãi Sao)", "Vinpearl Safari (Vinpearl)"],
        imgs: [IMAGES.phuquoc, IMAGES.phuquoc_alt], 
        price: 5500000,
        days: "3N2Đ",
        highlights: ["Grand World Phú Quốc", "Biển Sao trắng mịn", "Vinpearl Safari"],
        schedule: ["Ngày 1: Hà Nội - Phú Quốc", "Ngày 2: Grand World + Biển", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Phú Quốc", description: "Máy bay từ Hà Nội đến Phú Quốc. Xe đón đi Grand World. Buổi chiều nhận phòng resort nghỉ ngơi. Tối tham quan Grand World về đêm." },
            { day: 2, title: "Ngày 2: Grand World + Biển Sao", description: "Sáng khám phá Grand World, công viên chủ đề. Buổi chiều tắm biển Sao, thưởng thức hải sản. Tối nghỉ ngơi tại resort, tự do vui chơi." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng ăn sáng, xe đưa quý khách ra sân bay Phú Quốc. Máy bay về Hà Nội. Chiều đến Hà Nội, kết thúc tour với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Resort 5 sao", "Ăn 7 bữa", "Vé giải trí"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Nhật Bản - Mùa Hoa Anh Đào", 
        cat: "Ngoài nước", 
        country: "Nhật Bản", 
        destinations: ["Tokyo (Thủ đô Tokyo)", "Kyoto (Thành phố Kyoto, Kyoto)", "Osaka (Thành phố Osaka, Osaka)", "Hiroshima (Thành phố Hiroshima, Hiroshima)"],
        imgs: [IMAGES.japan, IMAGES.japan_alt], 
        price: 25900000,
        days: "5N4Đ",
        startDate: "2026-05-01",
        endDate: "2026-05-05",
        highlights: ["Hoa anh đào Kyoto", "Tokyo metopolis", "Tàu cao tốc Shinkansen"],
        activities: ["Tham quan đền Sensoji Tokyo", "Ngắm hoa anh đào Kyoto", "Đi tàu Shinkansen siêu tốc", "Thưởng thức sushi tươi sống", "Mua sắm tại Akihabara"],
        schedule: ["Ngày 1-2: Hà Nội - Tokyo", "Ngày 3-4: Kyoto", "Ngày 5: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Tokyo", description: "Máy bay từ Hà Nội đến Tokyo. Xe đón đi tham quan đền Sensoji. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Akihabara." },
            { day: 2, title: "Ngày 2: Tham quan Tokyo", description: "Sáng thăm Cung điện Hoàng gia, Tháp Tokyo. Buổi chiều mua sắm tại Ginza. Tối thưởng thức sushi tại Tsukiji." },
            { day: 3, title: "Ngày 3: Kyoto", description: "Sáng đi tàu Shinkansen đến Kyoto. Thăm đền Fushimi Inari. Buổi chiều dạo phố Gion, thưởng thức ẩm thực Kyoto." },
            { day: 4, title: "Ngày 4: Kyoto - Osaka", description: "Sáng thăm chùa Kiyomizu-dera. Buổi chiều đi Osaka, thăm Lâu đài Osaka. Tối nghỉ ngơi." },
            { day: 5, title: "Ngày 5: Về Hà Nội", description: "Sáng xe đưa ra sân bay Osaka. Máy bay về Hà Nội. Kết thúc tour Nhật Bản với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Khách sạn 5 sao", "Ăn 10 bữa", "Hướng dẫn viên Tiếng Việt"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Mỹ - New York - Las Vegas - Los Angeles", 
        cat: "Ngoài nước", 
        country: "Mỹ", 
        destinations: ["New York (Thành phố New York, New York)", "Washington D.C. (Thủ đô Mỹ, Washington D.C.)", "Las Vegas (Thành phố Las Vegas, Nevada)", "Los Angeles (Thành phố Los Angeles, California)"],
        imgs: [IMAGES.europe, IMAGES.europe_alt], 
        price: 35900000,
        days: "10N9Đ",
        startDate: "2026-06-01",
        endDate: "2026-06-10",
        highlights: ["Tượng Nữ Thần Tự Do tại New York", "Las Vegas sòng bạc nổi tiếng", "Hollywood Los Angeles", "Nhà Trắng Washington D.C."],
        activities: ["Thăm Tượng Nữ Thần Tự Do", "Dạo phố Times Square", "Xem Đài phun nước Bellagio Las Vegas", "Tham quan Hollywood Walk of Fame", "Thăm Nhà Trắng và tượng đài Lincoln"],
        schedule: ["Ngày 1-3: New York", "Ngày 4: Washington D.C.", "Ngày 5-6: Las Vegas", "Ngày 7-8: Los Angeles", "Ngày 9-10: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành Hà Nội - New York", description: "Máy bay từ Hà Nội đến New York. Xe đón đi khách sạn. Buổi chiều dạo phố Times Square, thưởng thức ẩm thực New York." },
            { day: 2, title: "Ngày 2: New York - Tượng Nữ Thần Tự Do", description: "Sáng thăm Tượng Nữ Thần Tự Do ở Đảo Liberty. Buổi chiều thăm Trung tâm Thương mại thế giới, nhà hát Broadway. Tối nhìn ngắm thành phố from Empire State Building." },
            { day: 3, title: "Ngày 3: New York - Central Park & Bảo tàng", description: "Sáng dạo Central Park. Buổi chiều thăm Bảo tàng Lịch sử Tự nhiên hoặc Bảo tàng Nghệ thuật Hiện đại. Tối ăn tối lãng mạn tại Times Square." },
            { day: 4, title: "Ngày 4: New York - Washington D.C.", description: "Sáng lên chuyên cơ đến Washington D.C. Thăm Tòa nhà Quốc hội, Nhà Trắng từ ngoài. Buổi chiều thăm tượng đài Lincoln, Tưởng niệm chiến tranh Thế giới thứ II. Tối dạo phố Georgetown." },
            { day: 5, title: "Ngày 5: Washington - Las Vegas", description: "Sáng lên chuyên cơ tới Las Vegas. Thăm Đài phun nước Bellagio, casino Venetian. Tối xem chương trình xiếc Cirque du Soleil hoặc múa nước lửa." },
            { day: 6, title: "Ngày 6: Las Vegas - Hẻm Vĩ Đại", description: "Sáng đi tham quan Hẻm Vĩ Đại (Grand Canyon). Buổi chiều về Las Vegas, tự do khám phá các casino khác hoặc mua sắm. Tối tham dự show bài ăn tại Vegas." },
            { day: 7, title: "Ngày 7: Las Vegas - Los Angeles", description: "Sáng lên chuyên cơ tới Los Angeles. Thăm Hollywood Walk of Fame, Đài quan sát Griffith. Buổi chiều tham quan Santa Monica Pier. Tối ăn tối tại Venice Beach." },
            { day: 8, title: "Ngày 8: Los Angeles - Disneyland & Getty Center", description: "Sáng vào Công viên giải trí Disneyland. Buổi chiều thăm Getty Center - bảo tàng nghệ thuật nổi tiếng. Tối dạo phố Sunset Boulevard." },
            { day: 9, title: "Ngày 9: Los Angeles - Về Hà Nội", description: "Sáng tự do mua sắm tại Beverly Hills hoặc The Grove. Buổi chiều lên máy bay về Hà Nội." },
            { day: 10, title: "Ngày 10: Về Hà Nội", description: "Máy bay đến Hà Nội sáng. Kết thúc tour Mỹ với những kỷ niệm tuyệt vời từ các thành phố nổi tiếng." }
        ],
        includes: ["Vé máy bay 9 chuyến", "Khách sạn 5 sao", "Ăn 20 bữa", "Hướng dẫn viên Tiếng Việt", "Vé Grand Canyon"],
        excludes: ["Visa Mỹ", "Chi phí cá nhân"]
    },
    { 
        name: "Hàn Quốc - Seoul - Nami", 
        cat: "Ngoài nước", 
        country: "Hàn Quốc", 
        destinations: ["Seoul (Thủ đô Seoul)", "Đảo Nami (Đảo Nami, Chuncheon)", "Lâu đài Gyeongbokgung (Lâu đài Gyeongbokgung)", "Làng dân gian Bukchon (Bukchon Hanok Village)"],
        imgs: [IMAGES.korea, IMAGES.korea_alt], 
        price: 18900000,
        days: "4N3Đ",
        highlights: ["Seoul thương mại hiện đại", "Đảo Nami thơ mộng", "Lâu đài Gyeongbokgung"],
        schedule: ["Ngày 1-2: Hà Nội - Seoul", "Ngày 3: Đảo Nami", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Seoul", description: "Máy bay từ Hà Nội đến Seoul. Xe đón đi tham quan Lâu đài Gyeongbokgung. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Myeongdong." },
            { day: 2, title: "Ngày 2: Tham quan Seoul", description: "Sáng thăm làng dân gian Bukchon. Buổi chiều mua sắm tại Hongdae. Tối thưởng thức BBQ Hàn Quốc." },
            { day: 3, title: "Ngày 3: Đảo Nami", description: "Sáng đi tàu đến đảo Nami. Tham quan cầu gỗ, vườn hoa. Buổi chiều về Seoul, nghỉ ngơi. Tối tự do khám phá." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe đưa ra sân bay Incheon. Máy bay về Hà Nội. Kết thúc tour Hàn Quốc với những ấn tượng sâu sắc." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4-5 sao", "Ăn 8 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Thái Lan - Bangkok - Pattaya", 
        cat: "Ngoài nước", 
        country: "Thái Lan", 
        destinations: ["Bangkok (Thủ đô Bangkok)", "Pattaya (Thành phố Pattaya, Chonburi)", "Vườn Nong Nooch (Vườn Nong Nooch)", "Chùa Vàng (Wat Traimit)"],
        imgs: [IMAGES.thailand, IMAGES.thailand_alt], 
        price: 7900000,
        days: "4N3Đ",
        highlights: ["Bangkok hiện đại", "Pattaya biển đẹp", "Chùa Vàng nổi tiếng"],
        schedule: ["Ngày 1-2: Hà Nội - Bangkok", "Ngày 2-3: Pattaya", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Bangkok", description: "Máy bay từ Hà Nội đến Bangkok. Xe đón đi tham quan chùa Vàng Wat Traimit. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Chatuchak." },
            { day: 2, title: "Ngày 2: Tham quan Bangkok", description: "Sáng thăm Cung điện Hoàng gia. Buổi chiều mua sắm tại Siam Paragon. Tối thưởng thức ẩm thực Thái." },
            { day: 3, title: "Ngày 3: Pattaya", description: "Sáng xe đi Pattaya. Tham quan Vườn Nong Nooch. Buổi chiều tắm biển Pattaya. Tối nghỉ ngơi tại Pattaya." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe về Bangkok. Máy bay về Hà Nội. Kết thúc tour Thái Lan với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Pháp - Thụy Sĩ - Ý", 
        cat: "Ngoài nước", 
        country: "Châu Âu (Pháp, Thụy Sĩ, Ý)", 
        destinations: ["Paris (Thủ đô Paris, Pháp)", "Zurich (Thủ đô Zurich, Thụy Sĩ)", "Venice (Thành phố Venice, Ý)", "Rome (Thủ đô Rome, Ý)"],
        imgs: [IMAGES.europe, IMAGES.europe_alt], 
        price: 55900000,
        days: "7N6Đ",
        highlights: ["Tháp Eiffel Paris", "Dãy Alps Thụy Sĩ", "Venice lãng mạn"],
        schedule: ["Ngày 1-2: Paris", "Ngày 3-4: Thụy Sĩ", "Ngày 5-6: Ý", "Ngày 7: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Paris", description: "Máy bay từ Hà Nội đến Paris. Xe đón đi tham quan Tháp Eiffel. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo bờ sông Seine." },
            { day: 2, title: "Ngày 2: Tham quan Paris", description: "Sáng thăm Louvre, Notre Dame. Buổi chiều mua sắm Champs-Élysées. Tối thưởng thức ẩm thực Pháp." },
            { day: 3, title: "Ngày 3: Thụy Sĩ", description: "Sáng tàu đến Thụy Sĩ. Thăm hồ Geneva. Buổi chiều đi Jungfraujoch. Tối nghỉ ngơi tại Interlaken." },
            { day: 4, title: "Ngày 4: Thụy Sĩ", description: "Sáng thăm dãy Alps. Buổi chiều về Zurich. Tối nghỉ ngơi." },
            { day: 5, title: "Ngày 5: Ý", description: "Sáng tàu đến Venice. Thuyền gondola. Buổi chiều thăm Quảng trường St. Mark." },
            { day: 6, title: "Ngày 6: Ý", description: "Sáng đến Rome. Thăm Colosseum. Buổi chiều Vatican. Tối nghỉ ngơi." },
            { day: 7, title: "Ngày 7: Về Hà Nội", description: "Sáng xe ra sân bay Rome. Máy bay về Hà Nội. Kết thúc tour Châu Âu với những kỷ niệm khó quên." }
        ],
        includes: ["Vé máy bay hạng thương gia", "Khách sạn 5 sao", "Ăn 15 bữa", "Xe tư nhân"],
        excludes: ["Visa Schengen", "Chi phí cá nhân"]
    },
    { 
        name: "Dubai - Sa Mạc Safari", 
        cat: "Ngoài nước", 
        country: "Dubai (UAE)", 
        destinations: ["Dubai (Thành phố Dubai)", "Burj Khalifa (Burj Khalifa)", "Sa mạc Dubai (Sa mạc Dubai)", "Playa Jumeirah (Playa Jumeirah)"],
        imgs: [IMAGES.dubai, IMAGES.dubai_alt], 
        price: 32900000,
        days: "4N3Đ",
        highlights: ["Burj Khalifa cao nhất thế giới", "Safari sa mạc hóa lạc", "Playa Jumeirah"],
        schedule: ["Ngày 1-2: Dubai", "Ngày 3: Safari", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Dubai", description: "Máy bay từ Hà Nội đến Dubai. Xe đón đi tham quan Burj Khalifa. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo Dubai Mall." },
            { day: 2, title: "Ngày 2: Tham quan Dubai", description: "Sáng thăm Cung điện Zabeel. Buổi chiều mua sắm tại Dubai Mall. Tối thưởng thức ẩm thực Ả Rập." },
            { day: 3, title: "Ngày 3: Safari Sa Mạc", description: "Sáng đi safari sa mạc, cưỡi lạc đà. Buổi chiều về Dubai, nghỉ ngơi. Tối tự do khám phá." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe ra sân bay Dubai. Máy bay về Hà Nội. Kết thúc tour Dubai với những ấn tượng sâu sắc." }
        ],
        includes: ["Vé máy bay", "Resort 5 sao", "Ăn 8 bữa", "Tour safari"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Singapore - Đảo Sentosa", 
        cat: "Ngoài nước", 
        country: "Singapore", 
        destinations: ["Singapore (Thành phố Singapore)", "Đảo Sentosa (Đảo Sentosa)", "Gardens by the Bay (Gardens by the Bay)", "Marina Bay Sands (Marina Bay Sands)"],
        imgs: [IMAGES.singapore, IMAGES.singapore_alt], 
        price: 12900000,
        days: "4N3Đ",
        highlights: ["Gardens by the Bay", "Sentosa Island vui chơi", "Marina Bay Sands"],
        schedule: ["Ngày 1-2: Singapore", "Ngày 2-3: Sentosa", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Singapore", description: "Máy bay từ Hà Nội đến Singapore. Xe đón đi tham quan Gardens by the Bay. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo Marina Bay." },
            { day: 2, title: "Ngày 2: Tham quan Singapore", description: "Sáng thăm Merlion Park. Buổi chiều mua sắm Orchard Road. Tối thưởng thức ẩm thực Singapore." },
            { day: 3, title: "Ngày 3: Sentosa Island", description: "Sáng đi Sentosa. Tham quan Universal Studios. Buổi chiều tắm biển Siloso. Tối nghỉ ngơi." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe ra sân bay Singapore. Máy bay về Hà Nội. Kết thúc tour Singapore với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4-5 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Trung Quốc - Bắc Kinh - Vạn Lý Trường Thành", 
        cat: "Ngoài nước", 
        country: "Trung Quốc", 
        destinations: ["Bắc Kinh (Thủ đô Bắc Kinh)", "Vạn Lý Trường Thành (Badaling)", "Tử Cấm Thành (Tử Cấm Thành)", "Quảng trường Thiên An Môn (Quảng trường Thiên An Môn)"],
        imgs: [IMAGES.china, IMAGES.china_alt], 
        price: 15900000,
        days: "4N3Đ",
        highlights: ["Vạn Lý Trường Thành hùng vĩ", "Thành phố Cấm cổ kính", "Tử Cấm Thành"],
        schedule: ["Ngày 1-2: Bắc Kinh", "Ngày 3: Trường Thành", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Bắc Kinh", description: "Máy bay từ Hà Nội đến Bắc Kinh. Xe đón đi tham quan Quảng trường Thiên An Môn. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Wangfujing." },
            { day: 2, title: "Ngày 2: Tham quan Bắc Kinh", description: "Sáng thăm Tử Cấm Thành. Buổi chiều Công viên Jingshan. Tối thưởng thức vịt quay Bắc Kinh." },
            { day: 3, title: "Ngày 3: Vạn Lý Trường Thành", description: "Sáng đi Badaling. Tham quan Trường Thành. Buổi chiều về Bắc Kinh, nghỉ ngơi. Tối tự do." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe ra sân bay Bắc Kinh. Máy bay về Hà Nội. Kết thúc tour Trung Quốc với những ấn tượng sâu sắc." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Malaysia - Kuala Lumpur - Genting", 
        cat: "Ngoài nước", 
        country: "Malaysia", 
        destinations: ["Kuala Lumpur (Thủ đô Kuala Lumpur)", "Genting Highlands (Genting Highlands, Pahang)", "Twin Towers (Petronas Towers)", "Batu Caves (Batu Caves)"],
        imgs: [IMAGES.malaysia, IMAGES.malaysia_alt], 
        price: 8900000,
        days: "4N3Đ",
        highlights: ["Twin Towers hiện đại", "Genting Highlands", "Batu Caves"],
        schedule: ["Ngày 1-2: Kuala Lumpur", "Ngày 2-3: Genting", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Kuala Lumpur", description: "Máy bay từ Hà Nội đến Kuala Lumpur. Xe đón đi tham quan Twin Towers. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Bukit Bintang." },
            { day: 2, title: "Ngày 2: Tham quan Kuala Lumpur", description: "Sáng thăm Batu Caves. Buổi chiều mua sắm tại Suria KLCC. Tối thưởng thức ẩm thực Malaysia." },
            { day: 3, title: "Ngày 3: Genting Highlands", description: "Sáng đi Genting. Tham quan công viên giải trí. Buổi chiều về Kuala Lumpur. Tối nghỉ ngơi." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe ra sân bay Kuala Lumpur. Máy bay về Hà Nội. Kết thúc tour Malaysia với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Indonesia - Bali - Ubud", 
        cat: "Ngoài nước", 
        country: "Indonesia", 
        destinations: ["Bali (Đảo Bali)", "Ubud (Thành phố Ubud, Bali)", "Chùa Tanah Lot (Chùa Tanah Lot)", "Đền Uluwatu (Đền Uluwatu)"],
        imgs: [IMAGES.indonesia, IMAGES.indonesia_alt], 
        price: 12900000,
        days: "4N3Đ",
        highlights: ["Đảo Bali thiên đường", "Ubud rừng nhiệt đới", "Chùa Tanah Lot"],
        schedule: ["Ngày 1-2: Bali", "Ngày 2-3: Ubud", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Bali", description: "Máy bay từ Hà Nội đến Bali. Xe đón đi tham quan chùa Tanah Lot. Buổi chiều nhận phòng resort nghỉ ngơi. Tối dạo phố Kuta." },
            { day: 2, title: "Ngày 2: Tham quan Bali", description: "Sáng thăm đền Uluwatu. Buổi chiều mua sắm tại Kuta. Tối thưởng thức ẩm thực Indonesia." },
            { day: 3, title: "Ngày 3: Ubud", description: "Sáng đi Ubud. Tham quan Monkey Forest. Buổi chiều về Bali, nghỉ ngơi. Tối tự do." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe ra sân bay Bali. Máy bay về Hà Nội. Kết thúc tour Indonesia với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Resort 4-5 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Campuchia - Angkor Wat - Siem Reap", 
        cat: "Ngoài nước", 
        country: "Campuchia", 
        destinations: ["Siem Reap (Thành phố Siem Reap)", "Angkor Wat (Angkor Wat)", "Angkor Thom (Angkor Thom)", "Ta Prohm (Ta Prohm)"],
        imgs: [IMAGES.cambodia, IMAGES.cambodia_alt], 
        price: 5900000,
        days: "3N2Đ",
        highlights: ["Angkor Wat kỳ quan kiến trúc", "Tonlé Sap hồ lớn", "Thị trấn Siem Reap"],
        schedule: ["Ngày 1: Hà Nội - Siem Reap", "Ngày 2: Angkor Wat", "Ngày 3: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Siem Reap", description: "Máy bay từ Hà Nội đến Siem Reap. Xe đón đi tham quan Angkor Wat. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Siem Reap." },
            { day: 2, title: "Ngày 2: Tham quan Angkor Wat", description: "Sáng thăm Angkor Thom, Ta Prohm. Buổi chiều Angkor Wat hoàng hôn. Tối thưởng thức Apsara dance show." },
            { day: 3, title: "Ngày 3: Về Hà Nội", description: "Sáng xe ra sân bay Siem Reap. Máy bay về Hà Nội. Kết thúc tour Campuchia với những ấn tượng sâu sắc." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Ấn Độ - Delhi - Taj Mahal", 
        cat: "Ngoài nước", 
        country: "Ấn Độ", 
        destinations: ["Delhi (Thủ đô Delhi)", "Agra (Thành phố Agra, Uttar Pradesh)", "Taj Mahal (Taj Mahal)", "Lăng mộ Humayun (Lăng mộ Humayun)"],
        imgs: [IMAGES.india, IMAGES.india_alt], 
        price: 19900000,
        days: "4N3Đ",
        highlights: ["Taj Mahal kỳ tích", "Delhi cổ kính", "Thắp nến sông Hằng"],
        schedule: ["Ngày 1-2: Delhi", "Ngày 2-3: Agra - Taj Mahal", "Ngày 4: Về Hà Nội"],
        itinerary: [
            { day: 1, title: "Ngày 1: Khởi hành từ Hà Nội - Delhi", description: "Máy bay từ Hà Nội đến Delhi. Xe đón đi tham quan Lăng mộ Humayun. Buổi chiều nhận phòng khách sạn nghỉ ngơi. Tối dạo phố Connaught Place." },
            { day: 2, title: "Ngày 2: Tham quan Delhi", description: "Sáng thăm Lăng mộ Humayun. Buổi chiều mua sắm tại Chandni Chowk. Tối thưởng thức ẩm thực Ấn Độ." },
            { day: 3, title: "Ngày 3: Agra - Taj Mahal", description: "Sáng tàu đến Agra. Thăm Taj Mahal. Buổi chiều về Delhi, nghỉ ngơi. Tối tự do." },
            { day: 4, title: "Ngày 4: Về Hà Nội", description: "Sáng xe ra sân bay Delhi. Máy bay về Hà Nội. Kết thúc tour Ấn Độ với những kỷ niệm tuyệt vời." }
        ],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    }
];

// ============================================================
// 3. HÀM TẠO 130 DATA TỰ ĐỘNG
// ============================================================
const createNewData = () => {
    console.log("🔄 Đang tạo mới 130 tour với ảnh chuẩn...");
    let tours = [];
    let idCounter = 100;

    // Chúng ta cần 130 tour. Lặp vòng tròn qua danh sách mẫu
    for (let i = 0; i < 130; i++) {
        // Lấy mẫu tour theo thứ tự (quay vòng)
        const template = TOUR_TEMPLATES[i % TOUR_TEMPLATES.length];
        
        // Chọn ảnh ngẫu nhiên từ danh sách ảnh
        const selectedImg = template.imgs[Math.floor(Math.random() * template.imgs.length)];
        
        // Tạo biến thể cho tên tour đỡ nhàm chán
        let variantName = template.name;
        let variantDays = "3N2Đ";
        
        if (i >= 16) { // Các tour sau sẽ có tên khác đi chút
            const types = ["Cao Cấp", "Giá Rẻ", "Trọn Gói", "Mùa Hè", "Mùa Thu", "Tết 2025", "VIP", "Tiết Kiệm"];
            const randomType = types[Math.floor(Math.random() * types.length)];
            variantName = `${template.name} (${randomType})`;
            variantDays = (3 + Math.floor(Math.random() * 3)) + "N" + (2 + Math.floor(Math.random() * 3)) + "Đ";
        }

        // Tạo giá ngẫu nhiên chênh lệch chút xíu
        const randomPrice = template.price + (Math.floor(Math.random() * 20) - 10) * 50000;

        tours.push({
            id: idCounter++,
            name: variantName,
            cat: template.cat,
            country: template.country,
            destinations: template.destinations,
            startDate: template.startDate,
            endDate: template.endDate,
            activities: template.activities,
            price: randomPrice,
            oldPrice: randomPrice * 1.3, // Giá cũ cao hơn 30%
            days: variantDays,
            start: template.cat === "Trong nước" ? (["Hà Nội", "TP.HCM", "Đà Nẵng"][Math.floor(Math.random() * 3)]) : (["Hà Nội", "TP.HCM"][Math.floor(Math.random() * 2)]),
            img: selectedImg, // Ảnh ngẫu nhiên từ template
            desc: `Trải nghiệm hành trình ${variantName} đẳng cấp. Dịch vụ tiêu chuẩn 4-5 sao, hướng dẫn viên nhiệt tình.`,
            highlights: template.highlights,
            schedule: template.schedule,
            itinerary: template.itinerary,
            includes: template.includes,
            excludes: template.excludes,
            rating: (Math.random() * 2 + 3.5).toFixed(1), // Rating 3.5-5.5
            reviews: Math.floor(Math.random() * 200) + 10
        });
    }

    // Đánh dấu 8 tour đầu tiên là HOT
    for(let i=0; i<8; i++) {
        tours[i].isFeatured = true;
    }

    const news = [
        { id: 1, title: "Khai trương tour đoàn tập Đà Lạt 4 ngày", date: "24/03/2026", content: "Giảm 15% cho 50 khách đăng ký đầu tiên. Trải nghiệm săn mây, cà phê, chợ đêm lãng mạn.", img: IMAGES.dalat },
        { id: 2, title: "Mở tuyến mới Hà Giang - Lễ hội Tam Giác Mạch", date: "22/03/2026", content: "Lịch xe 2 chiều từ Hà Nội, ưu đãi combo vé xe + homestay chỉ 2.299.000đ.", img: IMAGES.hagiang },
        { id: 3, title: "Tour Hạ Long 3 ngày trọn gói", date: "20/03/2026", content: "Du thuyền 5 sao, ăn uống 3 bữa, vé vui chơi VinWonders + safari Vinpearl.", img: IMAGES.halong },
        { id: 4, title: "Đà Nẵng - Hội An mùa hè 2026", date: "18/03/2026", content: "Khuyến mãi gia đình, trẻ em miễn phí, tặng vé Flycam chụp ảnh kỷ niệm.", img: IMAGES.hoian },
        { id: 5, title: "Tour quốc tế Thái Lan siêu hấp dẫn", date: "15/03/2026", content: "Bay thẳng Vietnam Airlines, khách sạn 4 sao, ăn 7 bữa, free Visa du lịch.", img: IMAGES.thailand }
    ];

    const reviews = [
        { id: 1, tourId: 101, user: "Lan", rating: 5, comment: "Tour quá tuyệt, hướng dẫn viên dễ thương, dịch vụ chuyên nghiệp." },
        { id: 2, tourId: 104, user: "Hùng", rating: 4, comment: "Tự do khám phá thoải mái, mọi thứ ổn, sẽ giới thiệu bạn bè." }
    ];

    return {
        users: [
            { id: 1, username: 'admin', password: '123', role: 'admin', fullname: 'Admin Quản Trị' },
            { id: 2, username: 'vukhang', password: '123456', role: 'user', fullname: 'Vũ Khánh' , email: 'vukhang@gmail.com'},
            { id: 3, username: 'tranganh', password: '123456', role: 'user', fullname: 'Trần Ngọc Anh', email: 'tranganh@gmail.com' },
            { id: 4, username: 'duonganh', password: '123456', role: 'user', fullname: 'Dương Anh', email: 'duonganh@gmail.com' },
            { id: 5, username: 'tuananh', password: '123456', role: 'user', fullname: 'Nguyễn Tuấn Anh', email: 'tuananh@gmail.com' }
        ],
        tours: tours,
        news: news,
        reviews: reviews,
        bookings: []
    };
};

// ============================================================
// 4. DATABASE HANDLING
// ============================================================

const initDB = () => {
    const data = createNewData();
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
        console.log("✅ Database đã được tạo mới thành công!");
    } catch (err) {
        console.error("Lỗi tạo DB:", err);
    }
    return data;
};

const enrichTourWithTemplate = (tour) => {
    if (!tour || !tour.name) return tour;
    const template = TOUR_TEMPLATES.find(tpl => tour.name.includes(tpl.name) || tpl.name === tour.name || tour.name.includes(tpl.name));
    if (!template) return tour;
    return {
        ...template,
        ...tour,
        destinations: tour.destinations || template.destinations,
        startDate: tour.startDate || template.startDate,
        endDate: tour.endDate || template.endDate,
        activities: tour.activities || template.activities,
        highlights: tour.highlights || template.highlights,
        schedule: tour.schedule || template.schedule,
        itinerary: tour.itinerary || template.itinerary,
        includes: tour.includes || template.includes,
        excludes: tour.excludes || template.excludes,
    };
};

const getDB = () => {
    try {
        if (!fs.existsSync(DB_FILE)) return initDB();
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
        if (!data.tours || data.tours.length === 0) return initDB();

        let updated = false;
        data.tours = data.tours.map(tour => {
            const enriched = enrichTourWithTemplate(tour);
            if (JSON.stringify(enriched) !== JSON.stringify(tour)) {
                updated = true;
            }
            return enriched;
        });

        if (updated) saveDB(data);
        return data;
    } catch (e) {
        return initDB();
    }
};

const saveDB = (data) => {
    try { fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)); } catch(e){}
};

// ============================================================
// 5. API ROUTES
// ============================================================

// Lấy danh sách tour
app.get('/api/tours', (req, res) => {
    const { q } = req.query;
    let tours = getDB().tours;
    if (q) tours = tours.filter(t => t.name.toLowerCase().includes(q.toLowerCase()));
    res.json(tours);
});

// Lấy chi tiết 1 tour
app.get('/api/tours/:id', (req, res) => {
    const tour = getDB().tours.find(t => t.id == req.params.id);
    if (tour) res.json(tour);
    else res.status(404).json({ message: "Không tìm thấy tour" });
});

// Lấy toàn bộ dữ liệu (tours/news/reviews)
app.get('/api/data', (req, res) => {
    const db = getDB();
    res.json({
        tours: db.tours || [],
        news: db.news || [],
        reviews: db.reviews || []
    });
});

// Lấy review
app.get('/api/reviews', (req, res) => {
    const db = getDB();
    res.json(db.reviews || []);
});

// Thêm review
app.post('/api/reviews', (req, res) => {
    const db = getDB();
    const payload = req.body;
    if (!payload.tourId || !payload.user || !payload.comment) {
        return res.status(400).json({ success: false, msg: 'Dữ liệu review không hợp lệ' });
    }
    const review = {
        id: Date.now(),
        tourId: payload.tourId,
        user: payload.user,
        rating: payload.rating || 5,
        comment: payload.comment,
        date: new Date().toLocaleDateString('vi-VN')
    };
    db.reviews = db.reviews || [];
    db.reviews.unshift(review);
    saveDB(db);
    res.json({ success: true, review });
});

// Đặt tour
app.post('/api/bookings', (req, res) => {
    const db = getDB();
    const payload = req.body;

    if (!payload.userId || !payload.tourName || !payload.price || !payload.phone) {
        return res.status(400).json({ success: false, msg: 'Dữ liệu đặt tour không hợp lệ' });
    }

    const newBooking = {
        id: Date.now(),
        date: new Date().toLocaleDateString('vi-VN'),
        status: 'Chờ xác nhận',
        deposit: payload.deposit || 0,
        ...payload
    };

    db.bookings.unshift(newBooking);
    saveDB(db);
    res.json({ success: true, msg: "Đặt tour thành công!", booking: newBooking });
});

// Lấy lịch sử booking (có thể filter userId)
app.get('/api/bookings', (req, res) => {
    const { userId } = req.query;
    const bookings = getDB().bookings || [];
    if (userId) {
        return res.json(bookings.filter(b => b.userId == userId));
    }
    res.json(bookings);
});

// Admin: Login
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = getDB().users.find(u => u.username === username && u.password === password);
    res.json(user ? { success: true, user } : { success: false });
});

// Đăng ký tài khoản
app.post('/api/auth/register', (req, res) => {
    const { username, password, fullname, email } = req.body;
    const db = getDB();
    
    // Kiểm tra username đã tồn tại chưa
    if (db.users.find(u => u.username === username)) {
        return res.json({ success: false, msg: "Tên đăng nhập đã tồn tại!" });
    }
    
    // Tạo user mới
    const newUser = {
        id: Date.now(),
        username,
        password,
        fullname,
        email,
        role: 'user'
    };
    
    db.users.push(newUser);
    saveDB(db);
    res.json({ success: true, user: newUser });
});

// Admin: Update booking status
app.put('/api/admin/bookings/:id', (req, res) => {
    const { status } = req.body;
    const db = getDB();
    const booking = db.bookings.find(b => b.id == req.params.id);
    if (booking) {
        booking.status = status;
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: "Không tìm thấy booking" });
    }
});

// Admin: patch booking status (hỗ trợ frontend update dùng patch)
app.patch('/api/admin/bookings/:id', (req, res) => {
    const { status } = req.body;
    const db = getDB();
    const booking = db.bookings.find(b => b.id == req.params.id);
    if (booking) {
        booking.status = status;
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: "Không tìm thấy booking" });
    }
});

// Admin: Xóa booking
app.delete('/api/admin/bookings/:id', (req, res) => {
    const db = getDB();
    const idx = db.bookings.findIndex(b => b.id == req.params.id);
    if (idx !== -1) {
        db.bookings.splice(idx, 1);
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: 'Không tìm thấy booking' });
    }
});

// Admin: thêm tour mới
app.post('/api/admin/tours', (req, res) => {
    const db = getDB();
    const newTour = { id: Date.now(), ...req.body };
    db.tours.unshift(newTour);
    saveDB(db);
    res.json({ success: true, tour: newTour });
});

// Admin: xóa tour
app.delete('/api/admin/tours/:id', (req, res) => {
    const db = getDB();
    const idx = db.tours.findIndex(t => t.id == req.params.id);
    if (idx !== -1) {
        db.tours.splice(idx, 1);
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: 'Không tìm thấy tour' });
    }
});

// Admin: Get dashboard data
app.get('/api/admin/dashboard', (req, res) => {
    const db = getDB();
    const confirmedBookings = db.bookings.filter(b => b.status === 'Đã xác nhận' || b.status === 'Hoàn thành');
    const pendingBookings = db.bookings.filter(b => b.status === 'Chờ xác nhận');

    const revenueConfirmed = confirmedBookings.reduce((sum, b) => sum + (parseInt(b.price)||0), 0);
    const revenuePending = pendingBookings.reduce((sum, b) => sum + (parseInt(b.price)||0), 0);

    res.json({
        tours: db.tours,
        bookings: db.bookings,
        users: db.users,
        stats: {
            revenue: revenueConfirmed,
            revenueConfirmed,
            revenuePending,
            totalBookings: db.bookings.length,
            confirmedBookings: confirmedBookings.length,
            pendingBookings: pendingBookings.length,
            cancelledBookings: db.bookings.filter(b => b.status === 'Đã hủy').length,
            totalTours: db.tours.length
        }
    });
});

app.get('/api/admin/stats', (req, res) => {
    const db = getDB();
    // Chỉ tính doanh thu từ bookings đã xác nhận hoặc hoàn thành
    const confirmedBookings = db.bookings.filter(b => b.status === 'Đã xác nhận' || b.status === 'Hoàn thành');
    res.json({
        revenue: confirmedBookings.reduce((sum, b) => sum + (parseInt(b.price)||0), 0),
        totalBookings: db.bookings.length,
        confirmedBookings: confirmedBookings.length,
        pendingBookings: db.bookings.filter(b => b.status === 'Chờ xác nhận').length,
        cancelledBookings: db.bookings.filter(b => b.status === 'Đã hủy').length,
        totalTours: db.tours.length
    });
});

// Nạp cơ sở dữ liệu ngay khi server khởi động để đồng bộ schema tour mới
getDB();

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});