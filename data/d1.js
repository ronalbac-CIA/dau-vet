// Domain 1 – Information Systems Auditing Process (18%). Nội dung tự biên soạn, không chép từ tài liệu ISACA.
// Mỗi bài: id (mã đề cương), t (tên tiếng Anh), vi, sum, pts, tb (bảng), look (kiểm toán viên kiểm gì), trap, terms, qs (3 câu luyện), x (1 câu để dành thi thử).
// Câu hỏi: [đề, [đáp án ĐÚNG, sai, sai, sai], giải thích]. Trang tự xáo thứ tự khi hiển thị.
window.CISA = window.CISA || { domains: [] };
CISA.domains.push({
  n: 1, w: 18, t: "Information Systems Auditing Process", vi: "Quy trình kiểm toán hệ thống thông tin",
  about: "Cách lập kế hoạch, thực hiện và báo cáo một cuộc kiểm toán IT dựa trên rủi ro. Đây là nền cho mọi câu hỏi “kiểm toán viên nên làm gì trước”.",
  parts: { A: "Planning – Lập kế hoạch", B: "Execution – Thực hiện" },
  topics: [
  { id: "1A1", t: "IS Audit Standards, Guidelines, and Codes of Ethics", vi: "Chuẩn mực, hướng dẫn và quy tắc đạo đức",
    sum: "Chuẩn mực là bắt buộc, hướng dẫn giúp áp dụng chuẩn mực, công cụ và kỹ thuật là ví dụ. Điều lệ kiểm toán cho bộ phận kiểm toán quyền để làm việc.",
    pts: [
      "**ITAF** (Information Technology Assurance Framework) là khung chuẩn mực của ISACA, gồm ba nhóm: chuẩn mực chung (1000), chuẩn mực thực hiện (1200) và chuẩn mực báo cáo (1400).",
      "**Standards** là yêu cầu bắt buộc. **Guidelines** giải thích cách đáp ứng chuẩn mực; nếu làm khác thì phải giải trình được. **Tools and techniques** chỉ là thông tin tham khảo.",
      "**Audit charter** (điều lệ kiểm toán) nêu mục đích, thẩm quyền, trách nhiệm và trách nhiệm giải trình của bộ phận kiểm toán, do cấp quản trị cao nhất và ủy ban kiểm toán phê duyệt. **Engagement letter** chỉ áp dụng cho một cuộc kiểm toán cụ thể.",
      "**Independence** (độc lập) là vị trí tổ chức: kiểm toán báo cáo về chuyên môn cho ủy ban kiểm toán. **Objectivity** (khách quan) là thái độ của từng người khi xét đoán.",
      "Quy tắc đạo đức của ISACA yêu cầu: hỗ trợ tuân thủ chuẩn mực, làm việc khách quan và thận trọng, giữ bí mật thông tin, duy trì năng lực, báo cáo đầy đủ các sự thật trọng yếu."
    ],
    tb: { h: ["", "Audit charter", "Engagement letter"], r: [["Phạm vi", "Toàn bộ chức năng kiểm toán", "Một cuộc kiểm toán"], ["Nội dung", "Mục đích, thẩm quyền, trách nhiệm", "Mục tiêu, phạm vi, thời gian, sản phẩm"], ["Thay đổi", "Hiếm, chỉ khi có lý do thỏa đáng", "Theo từng cuộc"]] },
    look: ["Điều lệ có cho quyền tiếp cận không hạn chế tới hồ sơ, con người và hệ thống không.", "Tuyến báo cáo chuyên môn có tách khỏi bộ phận IT được kiểm toán không.", "Có ai kiểm toán lại hệ thống mà chính họ từng thiết kế hoặc vận hành không."],
    trap: "Kiểm toán viên được tư vấn về kiểm soát khi dự án đang xây dựng. Nhưng nếu đã thiết kế hoặc triển khai kiểm soát thì không được kiểm toán chính kiểm soát đó; phải công bố và để người khác làm.",
    terms: [["Audit charter", "Điều lệ kiểm toán: văn bản được phê duyệt, nêu mục đích, thẩm quyền và trách nhiệm của bộ phận kiểm toán."], ["ITAF", "Khung chuẩn mực kiểm toán và đảm bảo IT của ISACA."], ["Due professional care", "Sự thận trọng nghề nghiệp mà một người làm nghề có năng lực sẽ áp dụng trong hoàn cảnh tương tự."]],
    qs: [
      ["Which document gives the IS audit function its authority to access records, personnel and systems across the organization?", ["The approved audit charter", "The annual audit plan", "The engagement letter for each audit", "The corporate information security policy"], "Điều lệ kiểm toán, do cấp quản trị phê duyệt, trao thẩm quyền cho cả chức năng kiểm toán. Kế hoạch năm chỉ nói làm gì và khi nào; thư kiểm toán chỉ dùng cho một cuộc; chính sách an ninh thông tin không trao quyền cho kiểm toán."],
      ["An IS auditor is assigned to audit an application whose access controls the auditor designed ten months ago in a previous role. What should the auditor do FIRST?", ["Disclose the conflict to audit management", "Perform the audit and rely on peer review of the workpapers", "Exclude access controls from the audit scope", "Ask the application owner whether there is any objection"], "Tự đánh giá việc mình từng làm là ảnh hưởng tới tính khách quan. Việc đầu tiên là báo cho quản lý kiểm toán để họ quyết định phân công lại. Tự ý bỏ kiểm soát truy cập khỏi phạm vi sẽ làm cuộc kiểm toán thiếu phần quan trọng; chủ ứng dụng không có thẩm quyền quyết định việc này."],
      ["An IS auditor decides not to follow an ISACA guideline because another approach suits the engagement better. Which of the following is the MOST appropriate action?", ["Document the justification for the departure", "Stop the audit until an exemption is granted by ISACA", "Follow the guideline because it is mandatory", "Report the departure as an audit finding"], "Hướng dẫn không bắt buộc như chuẩn mực. Kiểm toán viên được dùng xét đoán nghề nghiệp để làm khác, miễn là giải trình và ghi lại lý do. Không có cơ chế xin ISACA miễn trừ."]
    ],
    x: ["To BEST preserve the organizational independence of the IS audit function, the function should report functionally to:", ["the audit committee of the board", "the chief information officer", "the chief information security officer", "the IT steering committee"], "Báo cáo chuyên môn cho ủy ban kiểm toán giúp kiểm toán tách khỏi các đơn vị được kiểm toán. CIO, CISO và ban chỉ đạo IT đều là đối tượng có thể bị kiểm toán."] },

  { id: "1A2", t: "Types of Audits, Assessments, and Reviews", vi: "Các loại kiểm toán, đánh giá và soát xét",
    sum: "Chọn đúng loại công việc theo mục tiêu: tuân thủ, hoạt động, tài chính, tích hợp, điều tra hay đánh giá bên thứ ba.",
    pts: [
      "**Compliance audit** kiểm tra việc tuân thủ luật, quy định, chính sách. **Operational audit** đánh giá hiệu lực và hiệu quả của quy trình. **Financial audit** đánh giá báo cáo tài chính.",
      "**Integrated audit** kết hợp kiểm toán tài chính, hoạt động và IT để đánh giá rủi ro của cả một quy trình kinh doanh.",
      "**Control self-assessment (CSA)** do chính quản lý và nhân viên của đơn vị thực hiện. Kiểm toán viên đóng vai trò người hỗ trợ (facilitator). Lợi ích: phát hiện rủi ro sớm và tăng trách nhiệm của chủ quy trình.",
      "**SOC 1** nói về kiểm soát liên quan đến báo cáo tài chính. **SOC 2** nói về bảo mật, sẵn sàng, toàn vẹn xử lý, bảo mật thông tin và quyền riêng tư, dành cho người đọc hạn chế. **SOC 3** là bản công khai, ít chi tiết.",
      "**Type 1** đánh giá thiết kế tại một thời điểm. **Type 2** đánh giá cả thiết kế và hiệu lực vận hành trong một khoảng thời gian.",
      "**Forensic audit** nhằm thu thập bằng chứng dùng được trong tố tụng, nên chuỗi bảo quản bằng chứng rất quan trọng."
    ],
    look: ["Báo cáo SOC có bao trùm đúng dịch vụ, đúng kỳ và đúng địa điểm mình dùng không.", "Các kiểm soát bổ sung phía người dùng (complementary user entity controls) đã được công ty mình thực hiện chưa.", "Ý kiến kiểm toán trong báo cáo có ngoại trừ không."],
    trap: "CSA bổ sung cho kiểm toán, không thay thế kiểm toán. Đáp án nói CSA giúp cắt bỏ kiểm toán nội bộ là sai.",
    terms: [["Integrated audit", "Kiểm toán tích hợp: kết hợp góc nhìn tài chính, hoạt động và IT."], ["Control self-assessment (CSA)", "Đơn vị tự đánh giá kiểm soát của mình, kiểm toán viên hỗ trợ."], ["SOC 2 Type 2", "Báo cáo đảm bảo về kiểm soát của nhà cung cấp dịch vụ, gồm hiệu lực vận hành trong một khoảng thời gian."]],
    qs: [
      ["An organization wants assurance that a payroll service provider's controls over financial reporting operated effectively throughout the year. Which report is MOST appropriate?", ["SOC 1 Type 2", "SOC 1 Type 1", "SOC 2 Type 1", "SOC 3"], "Liên quan đến báo cáo tài chính nên là SOC 1. Cần hiệu lực trong cả năm nên là Type 2. Type 1 chỉ đánh giá thiết kế tại một thời điểm; SOC 2 và SOC 3 theo tiêu chí dịch vụ tin cậy, không nhắm vào báo cáo tài chính."],
      ["What is the PRIMARY benefit of a control self-assessment program?", ["Process owners take greater responsibility for controls", "Internal audit can stop testing the assessed areas", "External auditors no longer need to test controls", "Control documentation becomes unnecessary"], "CSA đưa trách nhiệm về kiểm soát trở lại cho chủ quy trình và giúp phát hiện rủi ro sớm. Nó không thay thế việc kiểm toán độc lập hay hồ sơ về kiểm soát."],
      ["During a control self-assessment workshop, the role of the IS auditor is BEST described as:", ["facilitator", "control owner", "decision maker", "implementer"], "Trong CSA, kiểm toán viên dẫn dắt và hỗ trợ; chủ quy trình mới là người đánh giá và chịu trách nhiệm. Làm chủ kiểm soát hoặc người triển khai sẽ làm mất tính độc lập."]
    ],
    x: ["An IS auditor reviews a SOC 2 Type 2 report from a cloud provider. Which finding should be of GREATEST concern?", ["User entity controls listed in the report have not been implemented by the organization", "The report was issued by an accounting firm the auditor has not worked with before", "The report is restricted to existing customers and their auditors", "The report contains a description of the provider's system written by its management"], "Kết luận của báo cáo SOC giả định khách hàng đã làm phần kiểm soát của mình. Nếu chưa, mục tiêu kiểm soát có thể không đạt. Giới hạn người đọc và phần mô tả do ban quản lý viết là đặc điểm bình thường của SOC 2."] },

  { id: "1A3", t: "Risk-Based Audit Planning", vi: "Lập kế hoạch kiểm toán dựa trên rủi ro",
    sum: "Nguồn lực kiểm toán có hạn, nên dồn vào nơi rủi ro cao. Muốn đánh giá rủi ro thì trước hết phải hiểu hoạt động kinh doanh.",
    pts: [
      "Trình tự: **hiểu tổ chức và môi trường kinh doanh** → xác định phạm vi có thể kiểm toán (audit universe) → đánh giá rủi ro → xếp ưu tiên → phân bổ nguồn lực.",
      "**Inherent risk**: rủi ro khi chưa xét kiểm soát. **Control risk**: rủi ro kiểm soát không ngăn hoặc phát hiện được sai sót. **Detection risk**: rủi ro thủ tục kiểm toán không phát hiện được sai sót.",
      "**Audit risk = inherent × control × detection**. Kiểm toán viên chỉ tác động trực tiếp được detection risk, qua việc thay đổi nội dung, thời gian và quy mô thử nghiệm.",
      "Rủi ro kiểm soát càng cao thì detection risk chấp nhận được càng thấp, nên phải làm nhiều thử nghiệm cơ bản hơn.",
      "**Materiality** (trọng yếu) là mức mà sai sót hay yếu kém có thể ảnh hưởng tới mục tiêu của tổ chức. Nhiều yếu kém nhỏ gộp lại có thể thành trọng yếu.",
      "Kế hoạch năm phải được rà lại khi rủi ro, công nghệ hoặc quy định thay đổi."
    ],
    tb: { h: ["Loại rủi ro", "Ai kiểm soát được", "Ví dụ"], r: [["Inherent", "Không ai loại bỏ được, do bản chất hoạt động", "Giao dịch tiền mặt"], ["Control", "Ban quản lý", "Không có soát xét log"], ["Detection", "Kiểm toán viên", "Mẫu quá nhỏ"]] },
    look: ["Audit universe có đủ hệ thống, dự án và nhà cung cấp trọng yếu không.", "Điểm rủi ro có căn cứ và được cập nhật không.", "Khu vực rủi ro cao có được kiểm toán thường xuyên hơn không."],
    trap: "Câu hỏi “bước đầu tiên khi lập kế hoạch” thường có đáp án là hiểu hoạt động kinh doanh. Đừng chọn ngay “xác định phạm vi thử nghiệm” hay “lập chương trình kiểm toán”.",
    terms: [["Audit universe", "Danh mục tất cả đối tượng có thể kiểm toán."], ["Detection risk", "Rủi ro thủ tục của kiểm toán viên không phát hiện được sai sót trọng yếu."], ["Residual risk", "Rủi ro còn lại sau khi đã áp dụng kiểm soát."], ["Materiality", "Mức trọng yếu: ngưỡng mà sai sót có thể ảnh hưởng tới mục tiêu hoặc quyết định."]],
    qs: [
      ["What should an IS auditor do FIRST when developing a risk-based audit plan?", ["Gain an understanding of the business and its objectives", "Determine the sample sizes for substantive testing", "Review findings with process owners", "Assign staff to high-risk areas"], "Không thể đánh giá rủi ro khi chưa biết tổ chức làm gì và mục tiêu là gì. Cỡ mẫu và phân công nhân sự là các bước sau khi đã đánh giá rủi ro."],
      ["Control risk for a system has been assessed as high. How should the IS auditor respond to keep overall audit risk at an acceptable level?", ["Increase the extent of substantive testing", "Reduce the extent of substantive testing", "Accept a higher detection risk", "Lower the assessed inherent risk"], "Rủi ro kiểm soát cao thì phải giảm detection risk bằng cách tăng thử nghiệm cơ bản. Không thể hạ inherent risk cho tiện vì nó do bản chất hoạt động quyết định."],
      ["The PRIMARY reason for using a risk-based approach to audit planning is to:", ["focus audit resources on the areas of greatest concern", "ensure that every system is audited at least once each year", "shorten the time needed for fieldwork and reporting", "give business managers a say in which areas are audited"], "Mục tiêu là dùng nguồn lực có hạn cho nơi rủi ro cao nhất. Kiểm toán mọi hệ thống hằng năm chính là cách làm ngược lại với tiếp cận dựa trên rủi ro."]
    ],
    x: ["Midway through the year, the organization acquires a company that runs a legacy online payment platform. What should the IS audit manager do NEXT?", ["Update the risk assessment and adjust the audit plan", "Complete the approved plan and consider the platform next year", "Start a full audit of the platform immediately", "Ask the acquired company to perform a self-assessment in place of an audit"], "Kế hoạch dựa trên rủi ro phải được điều chỉnh khi có thay đổi lớn. Cần đánh giá rủi ro trước khi quyết định có kiểm toán ngay hay không, nên nhảy thẳng vào kiểm toán toàn diện là quá sớm."] },

  { id: "1A4", t: "Types of Controls and Considerations", vi: "Các loại kiểm soát",
    sum: "Phân loại kiểm soát theo thời điểm tác động (phòng ngừa, phát hiện, khắc phục) và theo cách thực hiện (quản lý, kỹ thuật, vật lý).",
    pts: [
      "**Preventive** ngăn sự cố trước khi xảy ra: phân tách nhiệm vụ, kiểm soát truy cập, kiểm tra dữ liệu nhập. **Detective** phát hiện khi đã xảy ra: đối chiếu, soát xét log, hash total, IDS. **Corrective** khắc phục hậu quả: khôi phục từ bản sao lưu, kế hoạch ứng phó.",
      "**Deterrent** làm nản lòng kẻ vi phạm (biển cảnh báo). **Compensating** bù cho kiểm soát còn thiếu hoặc yếu, ví dụ công ty nhỏ không tách được nhiệm vụ thì quản lý soát xét nhật ký độc lập.",
      "**General controls (ITGC)** áp dụng cho cả môi trường IT: truy cập, thay đổi, vận hành, phát triển. **Application controls** nằm trong từng ứng dụng: kiểm soát đầu vào, xử lý, đầu ra.",
      "Nếu ITGC yếu thì không thể tin cậy vào kiểm soát ứng dụng tự động, vì ai đó có thể sửa chương trình mà không bị phát hiện.",
      "**Control objective** là kết quả cần đạt. **Control activity** là việc làm để đạt kết quả đó. Chi phí kiểm soát không nên vượt lợi ích giảm rủi ro."
    ],
    tb: { h: ["Loại", "Ví dụ thường gặp trong đề"], r: [["Preventive", "Mã hóa, phân quyền, edit check, đào tạo"], ["Detective", "Audit trail được soát xét, hash total, camera, đối chiếu"], ["Corrective", "Khôi phục backup, BCP/DRP, vá lỗi sau sự cố"], ["Compensating", "Soát xét độc lập khi thiếu phân tách nhiệm vụ"]] },
    look: ["Mỗi rủi ro trọng yếu có kiểm soát tương ứng không.", "Khi một kiểm soát yếu, đã tìm kiểm soát bù đắp trước khi kết luận chưa.", "Kiểm soát có được thiết kế đúng trước khi đi kiểm tra vận hành không."],
    trap: "Thấy một kiểm soát thiếu, đừng kết luận ngay là phát hiện. Bước hợp lý là tìm kiểm soát bù đắp (compensating control) trước.",
    terms: [["Compensating control", "Kiểm soát bù đắp cho một kiểm soát thiếu hoặc yếu."], ["IT general controls (ITGC)", "Kiểm soát chung của môi trường IT, là nền cho kiểm soát ứng dụng."], ["Segregation of duties (SoD)", "Phân tách nhiệm vụ để một người không tự làm và tự che giấu sai phạm."]],
    qs: [
      ["In a small IT department, one administrator both creates user accounts and approves access. Which is the BEST compensating control?", ["Independent periodic review of access changes", "A longer password for the administrator", "A background check on the administrator", "A written job description for the administrator"], "Khi không tách được nhiệm vụ, người độc lập soát xét các thay đổi quyền sẽ giúp phát hiện lạm dụng. Mật khẩu dài, kiểm tra lý lịch hay mô tả công việc không phát hiện được việc người này tự cấp quyền."],
      ["Which of the following is a detective control?", ["Daily reconciliation of batch totals", "Input validation on a data entry screen", "Encryption of data in transit", "Restoring a database from backup"], "Đối chiếu tìm ra sai lệch sau khi đã xảy ra nên là kiểm soát phát hiện. Kiểm tra đầu vào và mã hóa là phòng ngừa; khôi phục từ bản sao lưu là khắc phục."],
      ["An IS auditor finds that program change controls are weak. What is the MOST significant implication for the audit?", ["Automated application controls may not be reliable", "Physical access controls must be tested again", "Manual controls can no longer be performed", "The inherent risk of the business has decreased"], "Kiểm soát thay đổi là kiểm soát chung. Nếu yếu, chương trình có thể bị sửa trái phép nên kết quả kiểm tra kiểm soát tự động trong ứng dụng không còn đáng tin. Các lựa chọn khác không phải hệ quả trực tiếp."]
    ],
    x: ["During testing, an IS auditor finds that a key access control does not exist. Before reporting a deficiency, the auditor should:", ["determine whether compensating controls reduce the risk", "recommend immediate purchase of an access management tool", "expand the audit to all systems in the organization", "inform the external auditor of a control failure"], "Phải xem có kiểm soát bù đắp hay không mới đánh giá được mức rủi ro thực. Đề xuất công cụ, mở rộng phạm vi hay báo ra ngoài đều quá sớm khi chưa biết ảnh hưởng."] },

  { id: "1B1", t: "Audit Project Management", vi: "Quản lý cuộc kiểm toán",
    sum: "Một cuộc kiểm toán cũng là một dự án: có mục tiêu, phạm vi, nguồn lực, chương trình kiểm toán, giám sát và hồ sơ.",
    pts: [
      "Ba giai đoạn: **planning** (mục tiêu, phạm vi, đánh giá rủi ro, chương trình) → **fieldwork** (thu thập bằng chứng, thử nghiệm) → **reporting và follow-up**.",
      "**Audit objective** trả lời “cần kết luận điều gì”. **Audit scope** nêu hệ thống, đơn vị, kỳ và địa điểm được xem xét. **Audit program** là các bước thử nghiệm cụ thể.",
      "**Walk-through** theo một giao dịch từ đầu đến cuối để xác nhận hiểu đúng quy trình và thiết kế kiểm soát.",
      "Hồ sơ kiểm toán (**workpapers**) phải đủ để một kiểm toán viên khác có kinh nghiệm đi tới cùng kết luận. Hồ sơ thuộc về bộ phận kiểm toán và phải được bảo mật.",
      "Nếu bị hạn chế phạm vi, kiểm toán viên trao đổi với ban quản lý, rồi báo lên ủy ban kiểm toán và nêu trong báo cáo nếu hạn chế vẫn còn.",
      "Khi phát hiện dấu hiệu gian lận: thu thập đủ thông tin để đánh giá và báo cho cấp phù hợp trong tổ chức, không tự điều tra vượt thẩm quyền."
    ],
    look: ["Chương trình kiểm toán có gắn từng bước với mục tiêu và rủi ro không.", "Hồ sơ có dấu vết soát xét của người giám sát không.", "Thay đổi phạm vi có được phê duyệt và ghi lại không."],
    trap: "Khi nghi ngờ có gian lận, đáp án đúng thường là đánh giá thêm hoặc báo cấp phù hợp trong nội bộ. Báo thẳng cơ quan bên ngoài thường là sai, trừ khi luật yêu cầu.",
    terms: [["Audit program", "Danh sách từng bước thủ tục để đạt mục tiêu kiểm toán."], ["Walk-through", "Theo một giao dịch từ đầu đến cuối để hiểu quy trình và thiết kế kiểm soát."], ["Workpapers", "Hồ sơ kiểm toán ghi lại công việc, bằng chứng và kết luận."]],
    qs: [
      ["The PRIMARY purpose of performing a walk-through of a process is to:", ["confirm the auditor's understanding of the process and control design", "obtain sufficient evidence that the controls operated effectively all year", "identify employees who do not follow the documented procedures", "replace detailed testing for the process in the audit program"], "Walk-through theo một giao dịch nên chỉ xác nhận hiểu biết và thiết kế. Nó không đủ để kết luận về hiệu lực vận hành cả năm và không thay thế được thử nghiệm chi tiết."],
      ["Management refuses to give the IS auditor access to logs that are essential to the audit objective. After discussion fails to resolve the issue, the auditor should:", ["escalate the scope limitation to the audit committee", "complete the audit without mentioning the logs", "obtain the logs from a friendly administrator", "withdraw from all future audits of the department"], "Hạn chế phạm vi trọng yếu phải được báo lên cấp có thẩm quyền và nêu trong báo cáo. Lờ đi là che giấu; lấy log qua đường không chính thức là vi phạm đạo đức và thẩm quyền."],
      ["Which of the following BEST indicates that audit workpapers are adequate?", ["An experienced auditor with no prior involvement could reach the same conclusion", "They include a copy of every document that was obtained during the audit", "The auditee has reviewed and signed each page of the workpapers", "They are stored in an encrypted repository with restricted access"], "Tiêu chí là người có kinh nghiệm, không tham gia, đọc hồ sơ vẫn hiểu được công việc và đi tới cùng kết luận. Nhiều tài liệu không đồng nghĩa với đủ; mã hóa là yêu cầu bảo mật, không phải tính đầy đủ."]
    ],
    x: ["While testing vendor payments, an IS auditor notices several invoices with sequential numbers from the same vendor approved by one person. What is the BEST next step?", ["Evaluate the indicators further and inform audit management", "Ask the approver privately to explain the sequence of invoices", "Report the case to law enforcement before evidence is lost", "Record it in the final report as a confirmed case of fraud"], "Đây mới là dấu hiệu, chưa phải kết luận. Cần đánh giá thêm và báo quản lý kiểm toán. Đối chất có thể khiến bằng chứng bị hủy; báo cơ quan bên ngoài hoặc khẳng định gian lận là vượt quá bằng chứng hiện có."] },

  { id: "1B2", t: "Audit Testing and Sampling Methodology", vi: "Thử nghiệm và chọn mẫu",
    sum: "Thử nghiệm tuân thủ hỏi “kiểm soát có chạy không”, thử nghiệm cơ bản hỏi “số liệu có đúng không”. Attribute sampling đi với loại đầu, variable sampling đi với loại sau.",
    pts: [
      "**Compliance testing** xem kiểm soát có được áp dụng đúng không. **Substantive testing** kiểm tra tính toàn vẹn của giao dịch, số dư và dữ liệu.",
      "Kiểm soát mạnh thì giảm thử nghiệm cơ bản; kiểm soát yếu thì tăng.",
      "**Attribute sampling** ước tính tỷ lệ sai lệch, trả lời có hoặc không. **Variable sampling** ước tính giá trị như số tiền.",
      "**Stop-or-go sampling** cho phép dừng sớm khi sai lệch rất ít. **Discovery sampling** dùng khi tỷ lệ xảy ra dự kiến cực thấp, ví dụ tìm gian lận: chỉ cần thấy một trường hợp.",
      "**Statistical sampling** lượng hóa được rủi ro chọn mẫu. **Judgmental sampling** dựa vào xét đoán, không được suy rộng bằng thống kê ra tổng thể.",
      "Mẫu lớn hơn khi: độ tin cậy yêu cầu cao hơn, sai sót dự kiến cao hơn, hoặc sai sót chấp nhận được thấp hơn."
    ],
    tb: { h: ["Yếu tố tăng", "Cỡ mẫu"], r: [["Confidence level", "Tăng"], ["Expected error rate", "Tăng"], ["Tolerable error rate", "Giảm"], ["Population standard deviation (variable)", "Tăng"]] },
    look: ["Tổng thể có đầy đủ không trước khi chọn mẫu.", "Phương pháp chọn mẫu có khớp mục tiêu thử nghiệm không.", "Ngoại lệ có được phân tích nguyên nhân trước khi mở rộng mẫu không."],
    trap: "Đối chiếu danh sách thay đổi trong hệ thống với phiếu yêu cầu tìm được thay đổi không phép. Làm ngược lại (từ phiếu sang hệ thống) thì chỉ thấy phiếu chưa thực hiện. Hướng kiểm tra quyết định rủi ro nào được phát hiện.",
    terms: [["Attribute sampling", "Chọn mẫu thuộc tính: ước tính tỷ lệ kiểm soát không được thực hiện."], ["Variable sampling", "Chọn mẫu biến số: ước tính giá trị, số tiền."], ["Discovery sampling", "Chọn mẫu phát hiện: dùng khi chỉ cần tìm thấy ít nhất một trường hợp hiếm."], ["Substantive testing", "Thử nghiệm cơ bản về tính đúng đắn của giao dịch và số dư."]],
    qs: [
      ["An IS auditor wants to estimate the rate at which change requests lack approval. Which sampling method is MOST appropriate?", ["Attribute sampling", "Variable sampling", "Difference estimation", "Stratified mean per unit"], "Có phê duyệt hay không là thuộc tính có/không, cần ước tính tỷ lệ, nên dùng attribute sampling. Ba phương pháp còn lại thuộc nhóm variable sampling, dùng để ước tính giá trị."],
      ["An IS auditor wants to detect unauthorized program changes in production. Which is the BEST approach?", ["Trace a sample of changes from production back to approved requests", "Trace a sample of approved requests forward to the production system", "Interview developers about how the change process works in practice", "Review the change management policy for completeness and approval"], "Xuất phát từ những gì đã thay đổi trong môi trường chạy thật rồi tìm phiếu duyệt mới lộ ra thay đổi không phép. Đi từ phiếu đã duyệt thì mọi mẫu đều có phiếu, không bao giờ thấy thay đổi trái phép."],
      ["Which change would allow an IS auditor to reduce the sample size?", ["A higher tolerable error rate", "A higher required confidence level", "A higher expected error rate", "A lower tolerable error rate"], "Chấp nhận sai sót nhiều hơn thì cần mẫu nhỏ hơn. Độ tin cậy cao hơn, sai sót dự kiến cao hơn hoặc ngưỡng chấp nhận thấp hơn đều làm mẫu lớn lên."]
    ],
    x: ["Based on prior results, controls over a billing application are considered strong. Compliance testing confirms this. The IS auditor should MOST likely:", ["reduce the extent of substantive testing", "eliminate substantive testing altogether", "switch to discovery sampling for all tests", "double the substantive sample to confirm the result"], "Kiểm soát mạnh và được xác nhận qua thử nghiệm cho phép giảm thử nghiệm cơ bản, nhưng không được bỏ hẳn với khu vực trọng yếu. Discovery sampling chỉ hợp khi đi tìm sự kiện rất hiếm."] },

  { id: "1B3", t: "Audit Evidence Collection Techniques", vi: "Kỹ thuật thu thập bằng chứng",
    sum: "Bằng chứng phải đủ (sufficient), đáng tin (reliable), thích hợp (relevant) và hữu ích. Nguồn càng độc lập, kiểm toán viên càng tự lấy trực tiếp thì càng đáng tin.",
    pts: [
      "Độ tin cậy phụ thuộc: **tính độc lập của nguồn**, trình độ của người cung cấp, tính khách quan của bằng chứng và thời điểm.",
      "Xếp từ mạnh tới yếu: kiểm toán viên **tự thực hiện lại** hoặc tự trích xuất → xác nhận từ bên thứ ba → tài liệu nội bộ → lời nói của đơn vị được kiểm toán.",
      "**Inquiry** (phỏng vấn) một mình không đủ. Cần kết hợp **observation** (quan sát), **inspection** (kiểm tra tài liệu), **reperformance** (thực hiện lại).",
      "Quan sát chỉ chứng minh ở thời điểm đó, và người bị quan sát có thể làm đúng hơn thường lệ.",
      "Dữ liệu do hệ thống tạo ra cần được kiểm tra tính đầy đủ và chính xác trước khi dùng làm bằng chứng.",
      "Có thể dùng công việc của chuyên gia hoặc kiểm toán viên khác, nhưng phải đánh giá năng lực, tính độc lập và phạm vi công việc của họ. Trách nhiệm về kết luận vẫn thuộc về mình."
    ],
    look: ["Báo cáo lấy từ hệ thống do ai trích xuất, tham số gì, có bị lọc không.", "Câu trả lời phỏng vấn đã được kiểm chứng bằng nguồn khác chưa.", "Bằng chứng điện tử có thời hạn lưu không; log có bị ghi đè trước khi kiểm tra không."],
    trap: "Khi hai nguồn bằng chứng mâu thuẫn, bước tiếp theo là thu thập thêm bằng chứng. Đừng chọn báo cáo ngay hoặc tin vào nguồn thuận tiện hơn.",
    terms: [["Reperformance", "Kiểm toán viên tự thực hiện lại kiểm soát hoặc phép tính."], ["Corroboration", "Kiểm chứng một thông tin bằng nguồn khác."], ["Sufficient and appropriate evidence", "Bằng chứng đủ về lượng và thích hợp, đáng tin về chất."]],
    qs: [
      ["Which of the following provides the MOST reliable evidence that terminated employees' accounts are disabled?", ["A comparison performed by the auditor between HR termination data and system account status", "A written statement from the system administrator that all such accounts were disabled", "The approved account termination procedure signed by IT and HR management", "An interview with the HR manager about how terminations are communicated to IT"], "Kiểm toán viên tự đối chiếu dữ liệu từ hai nguồn độc lập là bằng chứng trực tiếp và khách quan nhất. Văn bản xác nhận và phỏng vấn là lời của đơn vị; quy trình chỉ nói điều nên làm."],
      ["An IS auditor receives a system-generated report from the IT department that will be used to select a sample. What should the auditor do FIRST?", ["Verify the completeness and accuracy of the report", "Select the sample with a random number generator", "Ask IT management to sign the report", "Compare the report with the one used last year"], "Nếu báo cáo thiếu bản ghi thì mẫu nào chọn ra cũng không đại diện. Phải kiểm tra tính đầy đủ và chính xác trước. Chữ ký của IT không làm dữ liệu đúng hơn."],
      ["Interview responses and system configuration settings lead to conflicting conclusions about password rules. The IS auditor should:", ["gather additional evidence to resolve the conflict", "rely on the interviews because staff know the system", "report both conclusions and let management decide", "remove password controls from the scope"], "Bằng chứng mâu thuẫn thì phải thu thập thêm cho tới khi có thể kết luận. Đưa cả hai kết luận cho ban quản lý là chưa làm xong việc của kiểm toán viên."]
    ],
    x: ["An IS auditor intends to rely on a penetration test performed by an external firm. Which factor is MOST important to evaluate?", ["The independence and competence of the firm and the scope of its work", "The price of the engagement compared with similar tests in the market", "Whether the firm uses the same testing tools as the internal audit team", "The length of the test report and the number of weaknesses it lists"], "Khi dùng công việc của chuyên gia khác, phải đánh giá năng lực, tính độc lập và phạm vi có phục vụ mục tiêu kiểm toán không. Giá, công cụ giống nhau hay độ dài báo cáo không nói lên độ tin cậy."] },

  { id: "1B4", t: "Audit Data Analytics", vi: "Phân tích dữ liệu trong kiểm toán",
    sum: "Phân tích dữ liệu cho phép kiểm tra toàn bộ tổng thể thay vì chọn mẫu, và là nền cho kiểm toán liên tục.",
    pts: [
      "**CAATs** (computer-assisted audit techniques) gồm phần mềm kiểm toán tổng quát (GAS), dữ liệu thử, công cụ truy vấn, và mã nhúng trong ứng dụng.",
      "Các bước: xác định mục tiêu → xin quyền và lấy dữ liệu → **kiểm tra tính đầy đủ và toàn vẹn** → phân tích → điều tra ngoại lệ → ghi hồ sơ.",
      "**Continuous auditing** do kiểm toán thực hiện, đưa ra đảm bảo gần như tức thời. **Continuous monitoring** là trách nhiệm của ban quản lý.",
      "**Integrated test facility (ITF)**: tạo đơn vị giả trong hệ thống thật và xử lý giao dịch thử cùng dữ liệu thật; phải loại dữ liệu thử khỏi báo cáo. **SCARF/EAM**: mô-đun kiểm toán nhúng ghi lại giao dịch thỏa điều kiện. **Snapshot**: chụp giao dịch tại các điểm xử lý.",
      "**Parallel simulation**: kiểm toán viên viết chương trình mô phỏng rồi so kết quả với hệ thống thật.",
      "AI và học máy giúp tìm bất thường, nhưng kiểm toán viên phải hiểu dữ liệu đầu vào, sai lệch (bias) và giải thích được kết quả."
    ],
    look: ["Tổng số bản ghi và tổng kiểm soát có khớp với hệ thống nguồn không.", "Dữ liệu cá nhân trong file trích xuất có được bảo vệ và xóa đúng hạn không.", "Ngoại lệ là sai phạm thật hay do dữ liệu bẩn."],
    trap: "Ưu thế lớn nhất của phân tích dữ liệu là kiểm tra 100% tổng thể. Nhưng trước khi phân tích phải xác nhận dữ liệu đầy đủ; đây là đáp án hay gặp cho câu hỏi “FIRST”.",
    terms: [["CAATs", "Kỹ thuật kiểm toán có máy tính hỗ trợ."], ["Continuous auditing", "Kiểm toán liên tục: kiểm toán viên thu bằng chứng và đưa đảm bảo gần thời gian thực."], ["Integrated test facility (ITF)", "Dùng thực thể giả trong hệ thống thật để kiểm tra xử lý."], ["Parallel simulation", "Mô phỏng song song: dựng lại logic xử lý và so sánh kết quả."]],
    qs: [
      ["What is the GREATEST advantage of using data analytics over traditional sampling?", ["The entire population can be examined", "Auditors no longer need professional judgment", "Source data does not need to be validated", "Audit reports can be issued without management responses"], "Phân tích dữ liệu cho phép xét toàn bộ tổng thể, nên loại bỏ rủi ro chọn mẫu. Xét đoán nghề nghiệp và kiểm tra dữ liệu nguồn vẫn cần."],
      ["When using an integrated test facility, which concern is MOST important?", ["Test transactions must be removed from production totals", "Testing must take place outside normal business hours", "The source code must be rewritten to support the test", "The test entity must be approved by major customers"], "ITF xử lý giao dịch thử trong hệ thống thật, nên nếu không tách hoặc loại bỏ thì số liệu báo cáo bị sai. Không cần viết lại mã nguồn hay chỉ chạy ngoài giờ."],
      ["An IS auditor extracts a file of all payments to test for duplicates. Which step should be performed BEFORE running the test?", ["Reconcile record counts and control totals to the source system", "Discuss the likely duplicates with the payments manager", "Sort the file by vendor name", "Draft the finding on duplicate payments"], "Đối chiếu số bản ghi và tổng kiểm soát để biết file trích xuất là đầy đủ. Nếu file thiếu dữ liệu, mọi kết luận sau đó đều không đáng tin."]
    ],
    x: ["Which technique is BEST suited to capturing selected transactions automatically as they are processed in a high-volume online system?", ["Embedded audit module", "Annual test of a judgmental sample", "Control self-assessment questionnaire", "Review of system documentation"], "Mô-đun kiểm toán nhúng (EAM/SCARF) ghi lại giao dịch thỏa điều kiện ngay khi xử lý, hợp với hệ thống khối lượng lớn và ít dấu vết giấy. Các cách khác đều là kiểm tra sau và không liên tục."] },

  { id: "1B5", t: "Reporting and Communication Techniques", vi: "Báo cáo và trao đổi kết quả",
    sum: "Trao đổi phát hiện với đơn vị trước khi phát hành, báo cáo cho người có thể hành động, rồi theo dõi việc khắc phục.",
    pts: [
      "Một phát hiện đầy đủ gồm: **condition** (hiện trạng), **criteria** (tiêu chuẩn), **cause** (nguyên nhân), **effect** (hậu quả) và **recommendation** (kiến nghị).",
      "**Exit interview** (họp kết thúc) dùng để xác nhận sự kiện là đúng, kiến nghị là khả thi và thống nhất thời hạn.",
      "Nếu đơn vị không đồng ý, kiểm toán viên xem xét bằng chứng của họ. Nếu vẫn giữ kết luận thì nêu cả ý kiến của đơn vị trong báo cáo, không tự bỏ phát hiện.",
      "Nếu đơn vị đã sửa lỗi trong khi kiểm toán, **phát hiện vẫn được nêu** trong báo cáo, kèm ghi nhận hành động khắc phục.",
      "Vấn đề nghiêm trọng phải được báo ngay, không chờ báo cáo cuối.",
      "**Follow-up** kiểm tra hành động khắc phục đã thực hiện và có hiệu lực chưa. Ban quản lý có quyền chấp nhận rủi ro; nếu kiểm toán viên thấy mức chấp nhận quá cao thì báo lên cấp cao hơn."
    ],
    tb: { h: ["Thành phần", "Câu hỏi cần trả lời"], r: [["Condition", "Đang có chuyện gì?"], ["Criteria", "Lẽ ra phải thế nào?"], ["Cause", "Vì sao lệch?"], ["Effect", "Hậu quả là gì, lớn đến đâu?"], ["Recommendation", "Sửa nguyên nhân bằng cách nào?"]] },
    look: ["Kiến nghị có xử lý nguyên nhân gốc hay chỉ sửa triệu chứng.", "Mỗi phát hiện có người chịu trách nhiệm và thời hạn không.", "Phát hiện quá hạn có được báo lên cấp trên không."],
    trap: "Kiểm toán viên kiến nghị, ban quản lý quyết định và thực hiện. Đáp án cho kiểm toán viên tự triển khai cách khắc phục là sai.",
    terms: [["Exit interview", "Họp kết thúc để xác nhận sự kiện và trao đổi kiến nghị trước khi phát hành báo cáo."], ["Root cause", "Nguyên nhân gốc của vấn đề."], ["Follow-up", "Theo dõi và kiểm chứng việc khắc phục sau kiểm toán."]],
    qs: [
      ["During the audit, the auditee corrects a deficiency the IS auditor identified. How should this be handled in the final report?", ["Include the finding and state the corrective action taken", "Omit the finding because it has been resolved", "Include the finding without mentioning the correction", "Replace it with a general comment about cooperation"], "Phát hiện đã tồn tại trong kỳ kiểm toán nên phải báo cáo, đồng thời công bằng ghi nhận việc đã sửa. Bỏ đi là thiếu sót; không nhắc tới việc sửa là thiếu khách quan."],
      ["The PRIMARY objective of an exit interview is to:", ["confirm that findings are factually correct and recommendations are feasible", "obtain the auditee's formal permission to issue the final audit report", "negotiate which high-risk findings should be removed from the report", "assign disciplinary responsibility for the findings to specific employees"], "Họp kết thúc để xác nhận sự kiện và tính khả thi của kiến nghị. Việc phát hành báo cáo không cần đơn vị cho phép, và cũng không phải buổi mặc cả phát hiện."],
      ["An auditee disagrees with a finding but presents no new evidence. The IS auditor should:", ["keep the finding and include the auditee's response in the report", "remove the finding to preserve the working relationship with the auditee", "lower the risk rating to a level that the auditee is willing to accept", "hold the report until the auditee agrees with the wording of the finding"], "Kết luận dựa trên bằng chứng thì giữ nguyên, và báo cáo nêu ý kiến của đơn vị để người đọc tự đánh giá. Bỏ, hạ mức hoặc trì hoãn vô thời hạn đều làm mất tính khách quan."]
    ],
    x: ["During a follow-up, an IS auditor learns that management chose a different corrective action from the one recommended. What should the auditor do?", ["Evaluate whether the action taken adequately addresses the risk", "Report that the recommendation was rejected", "Require management to implement the original recommendation", "Close the finding because action was taken"], "Điều quan trọng là rủi ro được xử lý, không phải đúng y kiến nghị. Kiểm toán viên phải đánh giá hiệu quả của cách làm thay thế trước khi đóng hay giữ phát hiện."] },

  { id: "1B6", t: "Quality Assurance and Improvement of Audit Process", vi: "Đảm bảo chất lượng và cải tiến kiểm toán",
    sum: "Bộ phận kiểm toán cũng phải được đánh giá: giám sát liên tục, tự đánh giá định kỳ và đánh giá độc lập từ bên ngoài.",
    pts: [
      "Chương trình đảm bảo chất lượng (QA) gồm giám sát từng cuộc kiểm toán, đánh giá nội bộ định kỳ và **đánh giá độc lập bên ngoài**.",
      "Mục tiêu: xác nhận tuân thủ chuẩn mực, điều lệ và phương pháp, đồng thời tìm điểm cải tiến.",
      "Chỉ số hay dùng: tỷ lệ hoàn thành kế hoạch, thời gian phát hành báo cáo, tỷ lệ kiến nghị được thực hiện đúng hạn, mức hài lòng của đơn vị được kiểm toán.",
      "Đào tạo liên tục và kế hoạch năng lực là một phần của chất lượng. Thiếu chuyên môn thì thuê ngoài hoặc mời chuyên gia.",
      "Khi thuê ngoài kiểm toán, **trách nhiệm giải trình vẫn ở lại tổ chức**."
    ],
    look: ["Hồ sơ có được soát xét trước khi phát hành báo cáo không.", "Kết quả đánh giá chất lượng có kế hoạch hành động và được báo cho ủy ban kiểm toán không.", "Ma trận kỹ năng của nhóm có khớp với rủi ro công nghệ trong kế hoạch không."],
    trap: "Số lượng phát hiện không đo được chất lượng kiểm toán. Chỉ số tốt gắn với giá trị tạo ra, ví dụ kiến nghị được thực hiện và rủi ro giảm.",
    terms: [["Quality assurance and improvement program (QAIP)", "Chương trình đảm bảo và cải tiến chất lượng của chức năng kiểm toán."], ["External quality assessment", "Đánh giá chất lượng do bên độc lập ngoài tổ chức thực hiện."]],
    qs: [
      ["Which of the following provides the MOST objective view of whether an internal IS audit function conforms with professional standards?", ["An assessment by a qualified independent external party", "A structured self-assessment performed by the audit team", "A satisfaction survey completed by the audited departments", "A comparison of the number of findings issued each year"], "Bên ngoài có năng lực và độc lập cho cái nhìn khách quan nhất về việc tuân thủ chuẩn mực. Khảo sát đo sự hài lòng; số phát hiện không nói lên chất lượng."],
      ["An audit plan includes a review of container security, but no one on the team has the skills. What is the BEST course of action?", ["Obtain competent external assistance and oversee the work", "Perform the audit with existing staff and disclose the gap", "Remove the audit from the plan", "Ask the container administrators to test their own controls"], "Chuẩn mực yêu cầu năng lực phù hợp. Dùng chuyên gia bên ngoài và giám sát họ giúp vẫn kiểm toán được rủi ro này. Làm khi không đủ năng lực là vi phạm, còn bỏ đi là bỏ qua rủi ro."],
      ["Which metric BEST reflects the value delivered by the IS audit function?", ["Percentage of agreed recommendations implemented on time", "Percentage of planned audit hours spent on fieldwork", "Average number of pages in the audit reports issued", "Average number of findings reported in each audit"], "Kiến nghị được thực hiện đúng hạn cho thấy kiểm toán thực sự làm giảm rủi ro. Giờ công, số trang và số phát hiện chỉ đo hoạt động, không đo kết quả."]
    ],
    x: ["An organization outsources its entire IS audit function to a service firm. Accountability for the audit function remains with:", ["the organization's governing body", "the engagement partner of the service firm", "the IT department that was audited", "the external financial statement auditor"], "Có thể thuê ngoài việc thực hiện nhưng không thể thuê ngoài trách nhiệm giải trình. Hội đồng quản trị và ủy ban kiểm toán vẫn chịu trách nhiệm."] }
  ]
});
