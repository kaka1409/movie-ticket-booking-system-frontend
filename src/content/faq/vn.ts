import type { FaqCategory } from "./types";

/** Vietnamese FAQ corpus — mirrors `en.ts` item-for-item (same ids/order). */
export const FAQ_CATEGORIES_VN: FaqCategory[] = [
  {
    id: "booking",
    title: "Đặt vé",
    items: [
      {
        id: "how_to_book",
        popular: true,
        q: "Làm sao để đặt vé?",
        a: "Mở trang phim, chọn suất chiếu, chọn ghế và đồ ăn, nhập thông tin liên hệ rồi thanh toán. Vé điện tử xuất hiện trong My Tickets ngay khi thanh toán được xác nhận.",
      },
      {
        id: "seat_hold",
        q: "Ghế được giữ bao lâu trong quá trình thanh toán?",
        a: "Ghế được giữ 10 phút kể từ khi bạn xác nhận chọn ghế, bao gồm phần còn lại của đặt vé và thanh toán. Nếu hết hạn giữ, ghế tự động trả lại. Chỉ cần bắt đầu lại để chọn ghế mới.",
      },
      {
        id: "seats_per_booking",
        q: "Một lần đặt được bao nhiêu ghế?",
        a: "Một booking gồm tối đa 8 ghế, tất cả thuộc một vé. Với nhóm đông hơn, vui lòng liên hệ trực tiếp rạp.",
      },
      {
        id: "book_for_someone",
        q: "Có đặt vé giúp người khác được không?",
        a: "Được. Sau khi thanh toán bạn có thể chuyển nhượng vé cho người dùng PrimeSeat khác. Họ thanh toán đúng số tiền bạn đã trả (không có phí chuyển nhượng) trong vòng 15 phút sau khi chấp nhận.",
      },
    ],
  },
  {
    id: "payments",
    title: "Thanh toán",
    items: [
      {
        id: "payment_methods",
        popular: true,
        q: "PrimeSeat hỗ trợ phương thức thanh toán nào?",
        a: "Các phương thức thanh toán được cung cấp khi thanh toán phụ thuộc vào các nhà cung cấp được tích hợp tại thời điểm đó, và danh sách có thể thay đổi mà không cần báo trước.",
      },
      {
        id: "payment_pending",
        q: "Thanh toán thành công nhưng vé chưa sẵn sàng",
        a: "Thanh toán được xác nhận bất đồng bộ. Hãy ở lại trang trạng thái. Trang tự cập nhật khi nhà cung cấp xác nhận. Bạn cũng có thể kiểm tra My Tickets sau ít phút.",
      },
      {
        id: "payment_expired",
        q: "Nếu thanh toán hết hạn hoặc thất bại thì sao?",
        a: "Nếu thanh toán thất bại hoặc hết hạn trước khi xác nhận, vé không được tạo. Thanh toán thất bại thực sự sẽ không bị trừ tiền. Nếu nhà cung cấp vẫn ghi nhận khoản thanh toán sau khi booking hết hạn, PrimeSeat ghi nhận nghĩa vụ hoàn tiền cho số tiền đã thu. Xem Chính sách hoàn vé. Nếu tiền đã bị trừ nhưng chưa có vé, hãy liên hệ qua trang Liên hệ.",
      },
      {
        id: "payment_receipt",
        q: "Biên lai thanh toán của tôi ở đâu?",
        a: "Lịch sử booking và thanh toán có trong mục Profile. Mã giao dịch hiển thị khi thanh toán có thể dùng để tra cứu với bộ phận hỗ trợ khi cần.",
      },
    ],
  },
  {
    id: "tickets",
    title: "Vé & Check-in",
    items: [
      {
        id: "qr_checkin",
        popular: true,
        q: "Check-in bằng QR hoạt động thế nào?",
        a: "Xuất trình mã QR trên vé tại cổng rạp. Nhân viên quét để check-in, nên hãy đến sớm vì cửa thường đóng ngay sau giờ chiếu.",
      },
      {
        id: "download_ticket",
        q: "Làm sao để tải hoặc in vé?",
        a: "Mở vé và chọn Download Ticket để lưu ảnh, hoặc Print để in. Mã QR hoạt động với cả hai.",
      },
      {
        id: "lost_ticket",
        q: "Tôi làm mất vé thì phải làm sao?",
        a: "Vé luôn có trong My Tickets khi bạn đăng nhập, nên chỉ cần đăng nhập lại trên bất kỳ thiết bị nào.",
      },
      {
        id: "showtime_reminder",
        q: "Tôi có được nhắc trước giờ chiếu không?",
        a: "PrimeSeat gửi thông báo trong ứng dụng trước giờ chiếu của bạn. Hãy bật thông báo để không bỏ lỡ.",
      },
    ],
  },
  {
    id: "refunds",
    title: "Hủy vé & Hoàn tiền",
    items: [
      {
        id: "cancel_deadline",
        popular: true,
        q: "Đến khi nào tôi có thể hủy vé?",
        a: "Bạn có thể hủy miễn phí cho đến 2 giờ trước giờ chiếu. Sau mốc đó không thể tự hủy nữa.",
      },
      {
        id: "cancel_scope",
        q: "Có hủy được một phần ghế trong booking không?",
        a: "Không. Mỗi booking là một vé gồm toàn bộ ghế, nên việc hủy luôn áp dụng cho cả booking, không có hủy một phần.",
      },
      {
        id: "refund_amount",
        q: "Tôi sẽ được hoàn bao nhiêu tiền?",
        a: "Hủy thành công sẽ hoàn 100% số tiền bạn đã thanh toán cho booking, bao gồm ghế và đồ ăn. Không có phí hủy.",
      },
      {
        id: "refund_timing",
        q: "Khi nào tiền hoàn về?",
        a: "Việc hủy ghi nhận yêu cầu hoàn tiền trên giao dịch của bạn ngay lập tức. Khi xử lý hoàn tiền khả dụng, khoản hoàn đủ điều kiện sẽ được gửi tới nhà cung cấp thanh toán để quyết toán theo quy trình của nhà cung cấp. Xem Chính sách hoàn vé để biết quy trình đầy đủ.",
      },
      {
        id: "cancel_after_showtime",
        q: "Tôi lỡ mất thời hạn hủy thì phải làm sao?",
        a: "Booking không thể hủy trong vòng 2 giờ trước giờ chiếu hoặc sau khi suất chiếu đã bắt đầu. Vui lòng liên hệ rạp hoặc đội ngũ hỗ trợ để trình bày tình huống.",
      },
    ],
  },
  {
    id: "modify-transfer",
    title: "Thay đổi & Chuyển nhượng",
    items: [
      {
        id: "modify_rules",
        q: "Thay đổi vé hoạt động thế nào?",
        a: "Mở vé trong My Tickets và chọn Modify Ticket. Mỗi vé chỉ được thay đổi một lần, chỉ trong cùng phim và cùng rạp, và chỉ sang ghế có cùng mức giá. Đổi làm chênh giá không được hỗ trợ, hãy hủy và đặt lại.",
      },
      {
        id: "transfer_how",
        q: "Làm sao để chuyển nhượng vé cho người khác?",
        a: "Mở vé, chọn Transfer và nhập email tài khoản người nhận. Họ chấp nhận lệnh chuyển và thanh toán toàn bộ số tiền vé trong vòng 15 phút. Sau đó vé là của họ.",
      },
      {
        id: "transfer_fee",
        q: "Chuyển nhượng vé có mất phí không?",
        a: "Không. Người nhận thanh toán đúng số tiền bạn đã trả, không có phụ phí chuyển nhượng.",
      },
      {
        id: "transfer_refund",
        q: "Nếu vé đã chuyển nhượng bị hủy thì ai được hoàn tiền?",
        a: "Người đã thanh toán vé. Khi chuyển nhượng hoàn tất, khoản thanh toán ban đầu của người gửi được đưa vào quy trình hoàn tiền và người nhận trở thành người trả tiền, nên nếu sau đó hủy, tiền hoàn về người nhận.",
      },
      {
        id: "withdraw_transfer",
        q: "Có hủy được lệnh chuyển nhượng không?",
        a: "Được. Khi lệnh còn chờ bạn có thể rút lại bất cứ lúc nào từ trang vé. Sau khi người nhận chấp nhận và thanh toán, việc chuyển nhượng không thể hoàn tác.",
      },
    ],
  },
  {
    id: "account",
    title: "Tài khoản & Bảo mật",
    items: [
      {
        id: "login_issues",
        q: "Tại sao không đăng nhập được?",
        a: "Kiểm tra lại email và mật khẩu. Nếu tài khoản bị khóa do vi phạm điều khoản, đăng nhập sẽ bị chặn. Liên hệ hỗ trợ nếu bạn cho rằng đây là nhầm lẫn.",
      },
      {
        id: "update_profile",
        q: "Đổi thông tin hồ sơ hoặc mật khẩu ở đâu?",
        a: "Vào Profile → Edit để đổi thông tin, hoặc Profile → Password để đặt mật khẩu mới.",
      },
      {
        id: "payment_data",
        q: "Thông tin thanh toán của tôi có được lưu không?",
        a: "Chúng tôi không bao giờ lưu số thẻ hay thông tin ví điện tử. Thanh toán do nhà cung cấp xử lý và chúng tôi chỉ giữ mã giao dịch.",
      },
      {
        id: "session_security",
        q: "Phiên đăng nhập của tôi được bảo vệ thế nào?",
        a: "Access token chỉ nằm trong bộ nhớ và refresh token được giữ trong cookie HttpOnly bảo mật. Đăng xuất sẽ thu hồi phiên phía máy chủ.",
      },
    ],
  },
];
