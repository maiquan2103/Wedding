/* ===== THÔNG TIN THIỆP CƯỚI — chỉ cần sửa file này =====
   date: ngày giờ cưới dạng 'YYYY-MM-DDTHH:MM' (ví dụ '2027-01-10T11:00'). Để trống nếu chưa có.
   Ô nào để trống '' sẽ hiện "Đang cập nhật". */
window.WEDDING_CONFIG={
  date:'2026-12-28T11:00',
  events:[
    {title:'Tiệc cưới',time:'11:00',date:'2026-12-28',
     place:'CTM Palace',hall:'Trung tâm Tiệc cưới · Tầng 2',addr:'Số 131 Nguyễn Phong Sắc, phường Nghĩa Đô, Hà Nội',
     map:'https://www.google.com/maps/search/?api=1&query=CTM+Palace+131+Nguy%E1%BB%85n+Phong+S%E1%BA%AFc+H%C3%A0+N%E1%BB%99i'},
    {title:'Lễ thành hôn',time:'15:30',date:'2026-12-28',
     place:'Tư gia nhà trai',addr:'Xã Giao Phúc, tỉnh Ninh Bình',oldAddr:'Xã Giao Xuân, tỉnh Nam Định cũ',map:'https://maps.app.goo.gl/TTXDQPSJ5tL1Z5w29'}
  ],
  timeline:[
    // [giờ, tên, ghi chú nhỏ, biểu tượng: arch | rings | glasses]
    ['11:00','Đón khách','Tiệc cưới','arch'],
    ['11:15','Khai tiệc','Tiệc cưới','glasses'],
    ['15:30','Lễ thành hôn','Tư gia nhà trai','rings'],
    ['16:00','Khai tiệc','Tư gia nhà trai','glasses']
  ],
  banks:[
    {who:'Chú rể · Mai Quân',bank:'Techcombank',acc:'19070181218011',holder:'MAI VAN QUAN',qr:'img/qr-quan.png'},
    {who:'Cô dâu · Mai Ly',bank:'Vietcombank',acc:'0301000410125',holder:'VU MAI LY',qr:'img/qr-ly.png'}
  ],
  siteUrl:'https://maiquan-maily.pages.dev/', // địa chỉ thiệp trên mạng; trang quản lý tạo link mời theo địa chỉ này
  /* Link có ?family=1 (khách nhà trai) hoặc ?family=2 (khách nhà gái) thì form xác nhận chọn sẵn các ô dưới đây.
     side: chữ trong ô "Bạn là khách mời của"; event: tên buổi trong ô "Bạn sẽ dự buổi nào" (khớp phần đầu tên). */
  sides:{
    '1':{side:'Khách mời chú rể', event:'Lễ thành hôn'},
    '2':{side:'Khách mời cô dâu', event:'Tiệc cưới'}
  },
  rsvpSheet:'https://script.google.com/macros/s/AKfycbzxZCXpN3LANsbER17SQ5EjZ5-zLv8U5dTqhiVFPuiJLkpr4oFvuFcmF_FOh6xhm3Btzg/exec',// link ứng dụng web Apps Script (…/exec) để ghi xác nhận vào Google Sheet, xem apps-script.gs
  rsvpUrl:'',   // link Google Form nếu muốn nhận phản hồi tự động
  music:'Music.mp3',  // nhạc nền, tự phát khi khách chạm mở cửa; để '' nếu không muốn có nhạc

  /* Album ảnh: thêm / bớt / đổi thứ tự tại đây.
     Ảnh ngang ghi dạng {src:'img/ten-anh.jpg', wide:true} */
  gallery:[
    'img/album/NAM07014.jpg',
    'img/album/NAM07025.jpg',
    'img/album/NAM07078.jpg',
    'img/album/NAM07103.jpg',
    'img/album/NAM07124.jpg',
    'img/album/NAM07161.jpg',
    'img/album/NAM07165.jpg',
    'img/album/NAM07198.jpg',
    'img/album/NAM07258.jpg',
    'img/album/NAM07346.jpg',
    'img/album/NAM07365.jpg',
    'img/album/NAM07388.jpg',
    'img/album/NAM07406.jpg',
    'img/album/NAM07441.jpg',
    'img/album/NAM07465.jpg',
    'img/album/NAM07527.jpg',
    'img/album/NAM07545.jpg',
    'img/album/NAM07592.jpg',
    {src:'img/album/NAM07675.jpg',wide:true},
    'img/album/NAM07689.jpg',
    'img/album/NAM07694.jpg',
    'img/album/NAM07720.jpg',
    'img/album/NAM07766.jpg',
    {src:'img/album/NAM07798.jpg',wide:true},
    'img/album/NAM07853.jpg'
  ]
};
