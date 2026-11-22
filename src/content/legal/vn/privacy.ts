import type { LegalDocument } from "../types";

/** Chính sách bảo mật tiếng Việt — bản nháp, các trường pháp nhân là placeholder. */
export const PRIVACY_POLICY_VN: LegalDocument = {
  title: "Chính sách bảo mật",
  intro:
    "Chính sách bảo mật này giải thích cách PrimeSeat thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân của bạn khi sử dụng dịch vụ đặt vé xem phim. Vui lòng đọc kỹ trước khi tạo tài khoản hoặc đặt vé.",
  effectiveDate: "21 tháng 1, 2026",
  updatedDate: "21 tháng 11, 2026",
  version: "1.0-draft",
  sections: [
    {
      id: "introduction",
      title: "1. Giới thiệu và Bên kiểm soát dữ liệu",
      paragraphs: [
        'PrimeSeat ("chúng tôi") vận hành nền tảng đặt vé xem phim. Bên kiểm soát dữ liệu chịu trách nhiệm về dữ liệu cá nhân của bạn là [CẦN BỔ SUNG: tên pháp nhân], có địa chỉ tại [CẦN BỔ SUNG: địa chỉ đăng ký]. Bạn có thể liên hệ bộ phận dữ liệu của chúng tôi tại [CẦN BỔ SUNG: email liên hệ bảo mật].',
        "Chính sách này áp dụng cho website và ứng dụng PrimeSeat, bất kể bạn truy cập bằng cách nào.",
      ],
    },
    {
      id: "data-we-collect",
      title: "2. Dữ liệu cá nhân chúng tôi thu thập",
      paragraphs: [],
      items: [
        "Dữ liệu tài khoản: họ tên, địa chỉ email, số điện thoại (bắt buộc khi đăng ký), ảnh đại diện và ngày sinh (tùy chọn, thêm sau trong hồ sơ).",
        "Dữ liệu đặt vé: họ tên, email và số điện thoại liên hệ bạn cung cấp cho mỗi booking, cùng ghế đã chọn, đồ ăn, suất chiếu và mã tham chiếu thanh toán.",
        "Dữ liệu vé và giao dịch: định danh vé, thông tin xác thực QR, lịch sử booking và thanh toán, hồ sơ chuyển nhượng, hủy vé và yêu cầu hoàn tiền.",
        "Nội dung bạn tạo: đánh giá, xếp hạng và bình chọn hữu ích, cùng danh sách yêu thích.",
        "Dữ liệu kỹ thuật: token phiên (access token chỉ nằm trong bộ nhớ và refresh token trong cookie HttpOnly bảo mật), tùy chọn ngôn ngữ và nhật ký request cần thiết để vận hành dịch vụ.",
      ],
    },
    {
      id: "how-we-use",
      title: "3. Cách chúng tôi sử dụng dữ liệu cá nhân",
      paragraphs: [
        "Chúng tôi dùng dữ liệu để tạo và quản lý tài khoản, xử lý đặt vé và thanh toán, phát hành và xác thực vé, hỗ trợ chuyển nhượng và thay đổi vé, chăm sóc khách hàng, phòng chống gian lận và lạm dụng, đồng thời tuân thủ nghĩa vụ pháp lý.",
        "Chúng tôi không bán dữ liệu cá nhân của bạn. Khi các kênh truyền thông marketing được triển khai trong tương lai, chúng sẽ yêu cầu bạn đồng ý riêng và có thể rút lại bất cứ lúc nào; các thông báo giao dịch về booking của bạn không phải là marketing.",
      ],
    },
    {
      id: "legal-grounds",
      title: "4. Cơ sở pháp lý xử lý",
      paragraphs: [
        "Chúng tôi xử lý dữ liệu cá nhân trên cơ sở thực hiện hợp đồng với bạn (dịch vụ tài khoản và đặt vé), tuân thủ nghĩa vụ pháp luật và lợi ích hợp pháp trong vận hành, bảo mật nền tảng, được cân bằng với quyền của bạn.",
      ],
    },
    {
      id: "data-sharing",
      title: "5. Chia sẻ dữ liệu và bên thứ ba",
      paragraphs: [
        "Chúng tôi chỉ chia sẻ dữ liệu với các nhà cung cấp cần thiết để vận hành nền tảng: các nhà cung cấp thanh toán được cung cấp khi thanh toán, nhà cung cấp hosting và cơ sở dữ liệu đám mây, và dịch vụ lưu trữ ảnh áp phích phim. Mỗi bên chỉ nhận dữ liệu cần cho chức năng của mình. Danh sách nhà cung cấp có thể thay đổi khi tích hợp được thêm hoặc gỡ bỏ.",
        "Chúng tôi có thể tiết lộ dữ liệu khi pháp luật yêu cầu hoặc để bảo vệ quyền và an toàn của người dùng cũng như nền tảng.",
      ],
    },
    {
      id: "international-transfers",
      title: "6. Chuyển dữ liệu ra nước ngoài",
      paragraphs: [
        "Một số nhà cung cấp dịch vụ có thể xử lý dữ liệu ngoài Việt Nam. Khi điều này xảy ra, chúng tôi dựa trên các biện pháp bảo vệ phù hợp do nhà cung cấp cung cấp và quy định pháp luật hiện hành.",
      ],
    },
    {
      id: "data-retention",
      title: "7. Thời gian lưu giữ dữ liệu",
      paragraphs: [
        "Chúng tôi giữ dữ liệu tài khoản trong suốt thời gian tài khoản hoạt động. Hồ sơ booking, vé, thanh toán và hoàn tiền được lưu giữ trong thời gian cần thiết cho kế toán, thuế và giải quyết tranh chấp, sau đó được xóa hoặc ẩn danh.",
      ],
    },
    {
      id: "data-security",
      title: "8. Bảo mật dữ liệu",
      paragraphs: [
        "Mật khẩu chỉ được lưu dưới dạng hash có salt. Thông tin xác thực phiên dùng access token ngắn hạn và refresh token trong cookie HttpOnly. Chúng tôi áp dụng mã hóa truyền tải và kiểm soát truy cập phù hợp với mức độ nhạy cảm của dữ liệu.",
      ],
    },
    {
      id: "cookies",
      title: "9. Cookie và theo dõi",
      paragraphs: [
        "Chúng tôi sử dụng một số lượng nhỏ cookie và bộ nhớ trình duyệt: cookie HttpOnly cho refresh token xác thực, cookie tùy chọn ngôn ngữ, và localStorage cho bản nháp wishlist của khách. Chúng tôi không sử dụng công cụ theo dõi quảng cáo.",
      ],
    },
    {
      id: "your-rights",
      title: "10. Quyền của bạn đối với dữ liệu",
      paragraphs: [
        "Tùy theo pháp luật áp dụng (bao gồm khung bảo vệ dữ liệu cá nhân của Việt Nam), bạn có thể có quyền truy cập, chỉnh sửa, xóa hoặc hạn chế xử lý dữ liệu cá nhân, và phản đối một số hoạt động xử lý. Để thực hiện các quyền này, liên hệ [CẦN BỔ SUNG: email liên hệ bảo mật] hoặc qua [Trang Liên hệ](/contact).",
      ],
    },
    {
      id: "childrens-privacy",
      title: "11. Quyền riêng tư của trẻ em",
      paragraphs: [
        "Dịch vụ của chúng tôi không hướng đến trẻ em và chúng tôi không cố ý thu thập dữ liệu cá nhân của trẻ em. Nếu bạn cho rằng một trẻ em đã cung cấp dữ liệu cho chúng tôi, hãy liên hệ để chúng tôi xóa.",
      ],
    },
    {
      id: "policy-updates",
      title: "12. Cập nhật chính sách",
      paragraphs: [
        "Chúng tôi có thể cập nhật chính sách này theo thời gian. Phiên bản hiện tại, ngày hiệu lực và mã phiên bản hiển thị ở đầu trang này, và các thay đổi quan trọng được thông báo tại đó trước khi có hiệu lực. Khi pháp luật áp dụng hoặc bản chất của thay đổi yêu cầu, chúng tôi sẽ thông báo riêng hoặc yêu cầu bạn xác nhận; trong trường hợp khác, chính sách đã cập nhật áp dụng từ ngày hiệu lực của nó.",
      ],
    },
    {
      id: "contact",
      title: "13. Liên hệ và yêu cầu dữ liệu",
      paragraphs: [
        "Với câu hỏi về bảo mật hoặc yêu cầu dữ liệu, liên hệ [CẦN BỔ SUNG: email liên hệ bảo mật]. Chúng tôi sẽ phản hồi trong thời hạn pháp luật yêu cầu.",
      ],
    },
  ],
};
