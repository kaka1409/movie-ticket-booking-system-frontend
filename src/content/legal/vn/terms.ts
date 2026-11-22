import type { LegalDocument } from "../types";

/** Điều khoản sử dụng tiếng Việt — bản nháp, các trường pháp nhân là placeholder. */
export const TERMS_OF_SERVICE_VN: LegalDocument = {
  title: "Điều khoản sử dụng",
  intro:
    "Điều khoản sử dụng này điều chỉnh việc bạn sử dụng nền tảng đặt vé xem phim PrimeSeat. Khi tạo tài khoản hoặc hoàn tất đặt vé, bạn đồng ý với các điều khoản này. Nếu không đồng ý, vui lòng không sử dụng dịch vụ.",
  effectiveDate: "21 tháng 1, 2026",
  updatedDate: "21 tháng 11, 2026",
  version: "1.0-draft",
  sections: [
    {
      id: "acceptance",
      title: "1. Chấp nhận điều khoản",
      paragraphs: [
        'Các điều khoản này tạo thành thỏa thuận ràng buộc giữa bạn và [CẦN BỔ SUNG: tên pháp nhân] ("PrimeSeat", "chúng tôi"). Nếu bạn sử dụng dịch vụ thay mặt cho một tổ chức, bạn xác nhận mình có thẩm quyền ràng buộc tổ chức đó.',
      ],
    },
    {
      id: "eligibility",
      title: "2. Đối tượng và đăng ký tài khoản",
      paragraphs: [
        "Bạn phải cung cấp thông tin đăng ký chính xác (họ tên, email hợp lệ và số điện thoại định dạng Việt Nam) và cập nhật khi có thay đổi. Bạn chịu trách nhiệm cho mọi hoạt động dưới tài khoản của mình.",
        "Mỗi người chỉ được giữ một tài khoản. Tài khoản bị phát hiện dùng chung, tự động hóa hoặc lạm dụng có thể bị đình chỉ.",
      ],
    },
    {
      id: "account-security",
      title: "3. Bảo mật tài khoản",
      paragraphs: [
        "Giữ mật khẩu bảo mật và không chia sẻ phiên đăng nhập. Thông báo ngay cho chúng tôi tại [CẦN BỔ SUNG: email hỗ trợ] nếu nghi ngờ truy cập trái phép.",
      ],
    },
    {
      id: "movie-information",
      title: "4. Thông tin phim và suất chiếu",
      paragraphs: [
        "Thông tin phim, áp phích, xếp hạng, suất chiếu và sơ đồ ghế được cung cấp để tham khảo và có thể thay đổi mà không báo trước. Suất chiếu, giá vé và tình trạng còn chỗ được rạp xác nhận tại thời điểm đặt vé; chúng tôi không chịu trách nhiệm về thay đổi lịch chiếu gần giờ của rạp.",
      ],
    },
    {
      id: "booking-tickets",
      title: "5. Đặt vé và phát hành vé",
      paragraphs: [
        "Một booking giữ ghế và đồ ăn đã chọn trong 10 phút trong khi bạn hoàn tất thanh toán. Khi thanh toán được xác nhận, vé điện tử kèm mã QR được phát hành vào tài khoản của bạn.",
        "Bạn phải xuất trình mã QR vé hợp lệ để check-in. Hệ thống xử lý ảnh chụp màn hình hoặc chuyển nhượng QR. Vé trong My Tickets luôn là phiên bản hợp lệ hiện tại.",
      ],
    },
    {
      id: "pricing-payment",
      title: "6. Giá vé và thanh toán",
      paragraphs: [
        "Mọi giá hiển thị bằng đơn vị tiền tệ tại trang thanh toán và đã bao gồm thuế áp dụng khi có ghi chú. Các phương thức thanh toán được cung cấp cho bạn được liệt kê khi thanh toán và phụ thuộc vào các nhà cung cấp được tích hợp tại thời điểm đó.",
        "Vé chỉ có giá trị sau khi thanh toán được xác nhận. Thanh toán thất bại hoặc hết hạn mà không có giao dịch xác nhận sẽ không tạo vé. Nếu nhà cung cấp thanh toán vẫn ghi nhận khoản thanh toán sau khi booking hết hạn, PrimeSeat ghi nhận nghĩa vụ hoàn tiền thay vì phát hành vé. Xem Chính sách hoàn vé.",
      ],
    },
    {
      id: "cancellation-refunds",
      title: "7. Hủy vé và hoàn tiền",
      paragraphs: [
        "Bạn có thể hủy booking miễn phí cho đến 2 giờ trước giờ chiếu. Việc hủy áp dụng cho toàn bộ booking (không thể hủy riêng từng ghế) và hoàn 100% số tiền đã thanh toán.",
        "Không thể tự hủy trong vòng 2 giờ trước giờ chiếu hoặc sau khi suất chiếu bắt đầu. Khi áp dụng hoàn tiền, PrimeSeat ghi nhận yêu cầu hoàn tiền trên giao dịch của bạn. Khi chức năng xử lý hoàn tiền tương ứng khả dụng, các khoản hoàn đủ điều kiện sẽ được gửi đến nhà cung cấp thanh toán để quyết toán. Việc hoàn tất sẽ tuân theo quy trình và thời gian của nhà cung cấp. Xem Chính sách hoàn vé để biết quy trình đầy đủ.",
      ],
    },
    {
      id: "modification",
      title: "8. Thay đổi vé",
      paragraphs: [
        "Mỗi vé chỉ được thay đổi một lần: bạn có thể đổi suất chiếu và ghế trong cùng phim, cùng rạp, miễn là ghế mới có cùng mức giá. Thay đổi làm chênh giá không được hỗ trợ. Hãy hủy và đặt lại.",
      ],
    },
    {
      id: "transfer",
      title: "9. Chuyển nhượng vé",
      paragraphs: [
        "Bạn có thể chuyển nhượng vé đã thanh toán cho người dùng PrimeSeat khác. Người nhận thanh toán toàn bộ số tiền vé (không có phí chuyển nhượng) trong vòng 15 phút sau khi chấp nhận. Sau khi hoàn tất, người nhận sở hữu vé và mọi quyền hoàn tiền gắn với vé đó.",
        "Lệnh chuyển nhượng đang chờ có thể rút lại bất cứ lúc nào trước khi người nhận thanh toán.",
      ],
    },
    {
      id: "check-in",
      title: "10. Sử dụng vé và check-in",
      paragraphs: [
        "Vé được check-in bằng quét QR tại cổng rạp. Sau khi check-in, vé không thể hủy hay hoàn tiền. Hãy đến sớm. Rạp có thể đóng cửa ngay sau giờ chiếu.",
      ],
    },
    {
      id: "prohibited",
      title: "11. Hành vi bị cấm",
      paragraphs: [
        "Bạn không được: sử dụng dịch vụ cho mục đích trái pháp luật; cố vượt qua thanh toán, giữ ghế hoặc check-in; cào dữ liệu hoặc gây quá tải nền tảng; tạo nhiều tài khoản để lách giới hạn; hoặc bán lại vé ngoài tính năng chuyển nhượng.",
      ],
    },
    {
      id: "availability",
      title: "12. Tính khả dụng của dịch vụ",
      paragraphs: [
        "Chúng tôi hướng tới khả năng hoạt động cao nhưng không đảm bảo dịch vụ liên tục. Bảo trì, sự cố nhà cung cấp hoặc bất khả kháng có thể ảnh hưởng đến đặt vé và thanh toán.",
      ],
    },
    {
      id: "liability",
      title: "13. Giới hạn trách nhiệm",
      paragraphs: [
        "Trong phạm vi pháp luật cho phép, trách nhiệm của chúng tôi cho mọi khiếu nại liên quan đến dịch vụ giới hạn ở số tiền bạn đã trả cho booking bị ảnh hưởng. Chúng tôi không chịu trách nhiệm về thiệt hại gián tiếp, sự cố phía rạp, hoặc nội dung do bên thứ ba cung cấp như siêu dữ liệu phim.",
      ],
    },
    {
      id: "disputes",
      title: "14. Giải quyết tranh chấp",
      paragraphs: [
        "Vui lòng liên hệ chúng tôi trước tại [CẦN BỔ SUNG: email hỗ trợ] để giải quyết trực tiếp. Tranh chấp không giải quyết được chịu sự điều chỉnh của pháp luật [CẦN BỔ SUNG: thẩm quyền] và tòa án có thẩm quyền tại [CẦN BỔ SUNG: thẩm quyền].",
      ],
    },
    {
      id: "amendments",
      title: "15. Thay đổi điều khoản",
      paragraphs: [
        "Chúng tôi có thể cập nhật điều khoản này theo thời gian. Phiên bản hiện tại, ngày hiệu lực và mã phiên bản hiển thị ở đầu trang này, và các thay đổi quan trọng được thông báo tại đó trước khi có hiệu lực. Khi pháp luật áp dụng hoặc bản chất của thay đổi yêu cầu, chúng tôi sẽ thông báo riêng hoặc yêu cầu bạn xác nhận; trong trường hợp khác, điều khoản đã cập nhật áp dụng từ ngày hiệu lực của chúng.",
      ],
    },
    {
      id: "contact",
      title: "16. Thông tin liên hệ",
      paragraphs: [
        "Câu hỏi về điều khoản này: [CẦN BỔ SUNG: tên pháp nhân], [CẦN BỔ SUNG: địa chỉ đăng ký], [CẦN BỔ SUNG: email hỗ trợ].",
      ],
    },
  ],
};
