// Domain 2 – Governance and Management of IT (18%). Nội dung tự biên soạn. Định dạng: xem d1.js.
window.CISA = window.CISA || { domains: [] };
CISA.domains.push({
  n: 2, w: 18, t: "Governance and Management of IT", vi: "Quản trị và quản lý IT",
  about: "IT có phục vụ chiến lược kinh doanh không, ai quyết định, ai chịu trách nhiệm, và rủi ro được quản lý thế nào.",
  parts: { A: "IT Governance – Quản trị IT", B: "IT Management – Quản lý IT" },
  topics: [
  { id: "2A1", t: "Laws, Regulations, and Industry Standards", vi: "Luật, quy định và chuẩn ngành",
    sum: "Tổ chức phải biết luật nào áp dụng cho mình, chuyển thành chính sách và kiểm soát, rồi chứng minh được việc tuân thủ.",
    pts: [
      "Trình tự: **xác định yêu cầu áp dụng** → lập ma trận yêu cầu với kiểm soát → thực hiện → giám sát → báo cáo.",
      "**Luật và quy định** là bắt buộc (bảo vệ dữ liệu cá nhân, an ninh mạng, kế toán). **Chuẩn ngành** có thể bắt buộc qua hợp đồng, ví dụ PCI DSS với đơn vị chấp nhận thẻ. **Khung tự nguyện** như COBIT, ISO/IEC 27001 giúp tổ chức kiểm soát.",
      "Hoạt động ở nhiều nước thì phải xét luật của từng nơi, nhất là quy định về **chuyển dữ liệu xuyên biên giới** và nơi lưu dữ liệu.",
      "Ban quản lý chịu trách nhiệm tuân thủ. Kiểm toán viên đánh giá tổ chức có quy trình nhận biết và đáp ứng yêu cầu hay không, và cần tư vấn pháp lý khi phải diễn giải luật.",
      "Khi luật và chính sách nội bộ mâu thuẫn, luật được ưu tiên."
    ],
    look: ["Có người chịu trách nhiệm theo dõi thay đổi pháp luật không.", "Ma trận yêu cầu pháp lý và kiểm soát có đủ và cập nhật không.", "Thời hạn lưu dữ liệu có theo luật nghiêm ngặt nhất đang áp dụng không."],
    trap: "Bước đầu tiên khi kiểm toán tuân thủ là xác định luật nào áp dụng. Kiểm tra việc tuân thủ là bước sau.",
    terms: [["PCI DSS", "Chuẩn bảo mật dữ liệu của ngành thẻ thanh toán, bắt buộc theo hợp đồng."], ["Transborder data flow", "Luồng dữ liệu chuyển qua biên giới, chịu luật của nhiều nước."], ["Data sovereignty", "Dữ liệu chịu luật của nơi nó được lưu hoặc xử lý."]],
    qs: [
      ["An organization plans to move customer data to a cloud region in another country. What should be the IS auditor's GREATEST concern?", ["Legal requirements on cross-border transfer of personal data", "Network latency for users who remain in the home country", "Exchange rate changes that affect the cost of the contract", "Limited overlap between the provider’s and local working hours"], "Chuyển dữ liệu cá nhân ra nước ngoài có thể vi phạm luật, dẫn tới phạt và buộc dừng xử lý. Độ trễ, tỷ giá, giờ làm việc là vấn đề vận hành, rủi ro thấp hơn."],
      ["What should an IS auditor do FIRST when auditing regulatory compliance?", ["Identify the laws and regulations that apply to the organization", "Test a sample of transactions for possible regulatory violations", "Review penalties recently imposed on companies in the same sector", "Draft a new compliance policy for management to approve"], "Chưa biết yêu cầu nào áp dụng thì không có tiêu chí để kiểm tra. Soạn chính sách là việc của ban quản lý, không phải của kiểm toán viên."],
      ["Who is ultimately responsible for an organization's compliance with applicable laws?", ["Senior management and the board", "The internal IS audit function", "The external auditor and regulator", "The vendor of the regulated system"], "Trách nhiệm tuân thủ thuộc về ban lãnh đạo và hội đồng quản trị. Kiểm toán đưa ra đảm bảo; nhà cung cấp chỉ chịu nghĩa vụ theo hợp đồng."]
    ],
    x: ["Local law requires keeping transaction records for ten years, while corporate policy requires seven. The IS auditor should recommend that the organization:", ["retain the records for ten years in that jurisdiction", "follow the corporate policy for consistency", "average the two periods", "delete records after seven years and document the reason"], "Luật được ưu tiên so với chính sách nội bộ, nên phải lưu đủ mười năm ở nơi áp dụng. Ghi lý do không hợp pháp hóa được việc xóa sớm."] },

  { id: "2A2", t: "Organizational Structure, IT Governance, and IT Strategy", vi: "Cơ cấu tổ chức, quản trị IT và chiến lược IT",
    sum: "Quản trị là định hướng và giám sát, thuộc về hội đồng quản trị. Quản lý là lập kế hoạch và thực hiện. Điểm cốt lõi là IT gắn với mục tiêu kinh doanh.",
    pts: [
      "**Governance**: đánh giá, định hướng, giám sát (evaluate, direct, monitor), do hội đồng quản trị chịu trách nhiệm. **Management**: lập kế hoạch, xây dựng, vận hành, giám sát (plan, build, run, monitor).",
      "Mục tiêu quản trị IT: **gắn kết chiến lược**, tạo giá trị, quản lý rủi ro, quản lý nguồn lực, đo lường kết quả.",
      "**IT strategy committee** tư vấn cho hội đồng quản trị về hướng đi. **IT steering committee** gồm lãnh đạo nghiệp vụ và IT, xếp ưu tiên dự án và theo dõi thực hiện.",
      "Dấu hiệu gắn kết tốt: kế hoạch chiến lược IT được xây từ chiến lược kinh doanh và có lãnh đạo nghiệp vụ tham gia.",
      "Phân tách nhiệm vụ trong IT: người phát triển không tự đưa mã vào môi trường chạy thật; quản trị cơ sở dữ liệu không là người dùng cuối; quản trị bảo mật tách khỏi vận hành."
    ],
    tb: { h: ["", "Strategy committee", "Steering committee"], r: [["Cấp", "Hội đồng quản trị", "Điều hành"], ["Vai trò", "Tư vấn về chiến lược và giá trị", "Ưu tiên, nguồn lực, tiến độ dự án"], ["Thành phần", "Thành viên hội đồng, chuyên gia", "Lãnh đạo nghiệp vụ, CIO, tài chính"]] },
    look: ["Biên bản họp ban chỉ đạo có quyết định cụ thể và đại diện nghiệp vụ không.", "Danh mục dự án có truy được về mục tiêu kinh doanh không.", "Sơ đồ tổ chức và quyền thực tế có xung đột nhiệm vụ không."],
    trap: "Thấy “GREATEST concern” về chiến lược IT, hãy chọn phương án IT không gắn với mục tiêu kinh doanh, kể cả khi các phương án khác nghe rất kỹ thuật.",
    terms: [["IT steering committee", "Ban chỉ đạo IT: xếp ưu tiên và giám sát dự án, có đại diện nghiệp vụ."], ["Strategic alignment", "Sự gắn kết giữa IT và mục tiêu kinh doanh."], ["COBIT", "Khung quản trị và quản lý thông tin, công nghệ của ISACA."]],
    qs: [
      ["Which of the following BEST indicates that IT strategy is aligned with the business?", ["IT investments are traceable to approved business objectives", "The IT budget has increased in line with company revenue", "All critical servers run operating systems supported by vendors", "The CIO has approved a detailed three-year technology plan"], "Đầu tư IT truy được về mục tiêu kinh doanh là bằng chứng trực tiếp của sự gắn kết. Ngân sách tăng, hệ điều hành được hỗ trợ hay kế hoạch công nghệ do một mình CIO duyệt không chứng minh IT phục vụ chiến lược."],
      ["Which is the MOST appropriate responsibility for an IT steering committee?", ["Prioritizing IT projects according to business needs", "Approving individual user access requests", "Performing code reviews before release", "Setting the financial statement materiality level"], "Ban chỉ đạo IT xếp ưu tiên dự án và nguồn lực theo nhu cầu kinh doanh. Duyệt quyền truy cập và soát mã là công việc vận hành hằng ngày."],
      ["An IS auditor finds that a programmer can also move code into production. The MAIN risk is that:", ["unauthorized changes could be introduced without detection", "the programmer will need additional production training", "project costs will exceed the budget approved for the release", "system documentation will be completed after the release"], "Thiếu phân tách nhiệm vụ cho phép một người vừa viết vừa triển khai, nên thay đổi trái phép có thể lọt qua mà không ai biết. Các rủi ro còn lại không phải hệ quả trực tiếp."]
    ],
    x: ["Accountability for the governance of enterprise IT rests PRIMARILY with the:", ["board of directors", "chief information officer", "IT steering committee", "internal audit department"], "Quản trị IT là một phần của quản trị doanh nghiệp, thuộc trách nhiệm của hội đồng quản trị. CIO quản lý IT, ban chỉ đạo hỗ trợ điều hành, kiểm toán nội bộ đưa ra đảm bảo."] },

  { id: "2A3", t: "IT Policies, Standards, Procedures and Practices", vi: "Chính sách, tiêu chuẩn, thủ tục",
    sum: "Chính sách nêu ý định của lãnh đạo, tiêu chuẩn nêu yêu cầu cụ thể, thủ tục nêu từng bước làm, hướng dẫn là khuyến nghị.",
    pts: [
      "**Policy**: cấp cao, ngắn, do lãnh đạo phê duyệt, bắt buộc. **Standard**: yêu cầu đo được, bắt buộc. **Procedure**: từng bước thực hiện. **Guideline**: khuyến nghị, không bắt buộc.",
      "**Top-down**: chính sách cấp dưới xây từ chính sách cấp công ty, đảm bảo nhất quán. **Bottom-up**: xây từ rủi ro vận hành, sát thực tế nhưng dễ thiếu nhất quán.",
      "Chính sách an ninh thông tin cần được lãnh đạo phê duyệt, truyền đạt cho mọi người dùng, có xác nhận đã đọc và được rà soát định kỳ hoặc khi có thay đổi lớn.",
      "**Acceptable use policy** nêu cách dùng tài sản IT được phép.",
      "Ngoại lệ phải có quy trình: lý do, người duyệt, thời hạn và kiểm soát bù đắp."
    ],
    tb: { h: ["Tài liệu", "Ví dụ"], r: [["Policy", "Dữ liệu mật phải được bảo vệ"], ["Standard", "Dùng AES-256 cho dữ liệu mật lưu trữ"], ["Procedure", "Các bước bật mã hóa trên máy chủ"], ["Guideline", "Nên đổi khóa trước khi dự án kết thúc"]] },
    look: ["Chính sách có ngày phê duyệt, chủ sở hữu và ngày rà soát không.", "Thực tế có khớp với thủ tục đã viết không.", "Ngoại lệ có hết hạn mà vẫn tồn tại không."],
    trap: "Thực tế làm tốt nhưng không có văn bản: kiến nghị là lập thành văn bản. Văn bản có nhưng không ai làm theo: đó là vấn đề tuân thủ. Đọc kỹ đề đang nói trường hợp nào.",
    terms: [["Policy", "Tuyên bố cấp cao của lãnh đạo về ý định và yêu cầu."], ["Standard", "Yêu cầu cụ thể, bắt buộc, đo được để thực hiện chính sách."], ["Acceptable use policy (AUP)", "Chính sách về cách sử dụng tài sản IT được chấp nhận."]],
    qs: [
      ["Which document should state that 'all laptops must use full-disk encryption with a 256-bit key'?", ["Standard", "Policy", "Guideline", "Charter"], "Đây là yêu cầu kỹ thuật cụ thể, bắt buộc và đo được, tức là tiêu chuẩn. Chính sách chỉ nêu dữ liệu phải được bảo vệ; hướng dẫn không bắt buộc."],
      ["The MOST important factor for the success of an information security policy is:", ["visible support from senior management", "detailed technical configuration steps", "approval by the software vendor", "a length that covers every possible case"], "Thiếu sự ủng hộ của lãnh đạo thì chính sách không có thẩm quyền và nguồn lực để thực hiện. Bước cấu hình chi tiết thuộc về thủ tục, không nằm trong chính sách."],
      ["An IS auditor notes that staff follow sound backup practices that are not documented. The BEST recommendation is to:", ["document and approve the current practices", "discontinue the practices until a policy exists", "replace the staff who perform backups", "take no action because the practices work"], "Thực hành tốt nhưng không có văn bản thì phụ thuộc vào cá nhân và khó duy trì. Nên lập thành văn bản và phê duyệt. Dừng sao lưu để chờ chính sách sẽ tạo rủi ro lớn hơn."]
    ],
    x: ["An advantage of a top-down approach to policy development is that it:", ["keeps policies consistent across the organization", "reflects the results of operational risk assessments first", "removes the need for procedures", "allows each department to define its own rules"], "Tiếp cận từ trên xuống bảo đảm các chính sách nhất quán với định hướng chung. Xuất phát từ rủi ro vận hành là đặc điểm của cách từ dưới lên."] },

  { id: "2A4", t: "Enterprise Architecture and Considerations", vi: "Kiến trúc doanh nghiệp",
    sum: "Kiến trúc doanh nghiệp (EA) là bản đồ hiện trạng và tương lai của nghiệp vụ, dữ liệu, ứng dụng và công nghệ, để đầu tư IT có hướng.",
    pts: [
      "EA thường có bốn lớp: **business, data, application, technology**.",
      "Ba phần của EA: **current state** (hiện trạng), **target state** (tương lai) và **roadmap** (lộ trình đi từ hiện trạng tới tương lai).",
      "Lợi ích: giảm trùng lặp, tăng khả năng tương tác, tránh mua hệ thống rời rạc, hỗ trợ ra quyết định đầu tư.",
      "Các khung hay gặp: **TOGAF** (phương pháp ADM) và **Zachman** (ma trận góc nhìn).",
      "Mỗi dự án mới nên được rà soát sự phù hợp với kiến trúc; ngoại lệ phải được duyệt và theo dõi như nợ kỹ thuật.",
      "Tuổi đời công nghệ cũng thuộc EA: hệ thống hết hỗ trợ là rủi ro an ninh và vận hành."
    ],
    look: ["EA có được cập nhật và có chủ sở hữu không.", "Dự án có qua bước rà soát kiến trúc trước khi được duyệt không.", "Danh sách hệ thống hết hỗ trợ và kế hoạch thay thế."],
    trap: "EA phải xuất phát từ nhu cầu kinh doanh. Phương án chọn công nghệ mới nhất hay chuẩn hóa vì một nhà cung cấp thường là bẫy.",
    terms: [["Enterprise architecture (EA)", "Mô tả có cấu trúc về nghiệp vụ, dữ liệu, ứng dụng, công nghệ và lộ trình thay đổi."], ["TOGAF", "Khung kiến trúc doanh nghiệp của The Open Group."], ["Technical debt", "Nợ kỹ thuật: chi phí tương lai do chọn giải pháp tạm."]],
    qs: [
      ["The PRIMARY purpose of enterprise architecture is to:", ["guide IT investment so that it supports business goals", "document the physical layout of the data center", "define user access rights for each application", "set performance targets for IT staff"], "EA giúp đầu tư IT có hướng và phục vụ mục tiêu kinh doanh. Sơ đồ phòng máy, quyền truy cập và chỉ tiêu nhân viên là các tài liệu khác."],
      ["Business units have bought several overlapping customer systems. Which would have BEST prevented this?", ["Reviewing proposed purchases against the enterprise architecture", "Increasing the capacity of the servers that host customer systems", "Conducting penetration tests before each system is purchased", "Requiring longer warranties and support periods from vendors"], "Rà soát theo kiến trúc doanh nghiệp sẽ chỉ ra chức năng đã có. Năng lực máy chủ, kiểm thử xâm nhập hay bảo hành không phát hiện sự trùng lặp."],
      ["What does an enterprise architecture need in order to be useful for planning change?", ["A target state and a roadmap in addition to the current state", "The source code and test results of every application in use", "The detailed configuration settings of each production server", "The performance targets of each member of the IT department"], "Chỉ có hiện trạng thì không biết đi đâu. Cần trạng thái mục tiêu và lộ trình. Mã nguồn, cấu hình máy chủ và chỉ tiêu nhân viên quá chi tiết, không thuộc kiến trúc doanh nghiệp."]
    ],
    x: ["An IS auditor finds that a critical application runs on an operating system no longer supported by the vendor. The GREATEST risk is that:", ["newly discovered vulnerabilities will not be patched", "users will ask for an application with a newer interface", "the vendor will charge more for the remaining licenses", "new staff will need training on an older system"], "Hết hỗ trợ nghĩa là không còn bản vá bảo mật, hệ thống trọng yếu bị phơi trước lỗ hổng mới. Giao diện, giá và đào tạo là vấn đề nhỏ hơn."] },

  { id: "2A5", t: "Enterprise Risk Management", vi: "Quản lý rủi ro doanh nghiệp",
    sum: "Nhận diện tài sản, mối đe dọa, điểm yếu; đánh giá khả năng và tác động; rồi chọn cách ứng phó trong khẩu vị rủi ro.",
    pts: [
      "**Risk appetite** là mức rủi ro tổ chức sẵn sàng chấp nhận để đạt mục tiêu. **Risk tolerance** là độ lệch cho phép quanh mức đó.",
      "Các bước: xác định tài sản → mối đe dọa và điểm yếu → khả năng và tác động → đánh giá → ứng phó → giám sát.",
      "Bốn cách ứng phó: **avoid** (tránh, ngừng hoạt động), **mitigate** (giảm bằng kiểm soát), **transfer/share** (chuyển giao, bảo hiểm, thuê ngoài), **accept** (chấp nhận, có phê duyệt).",
      "Định tính dùng thang cao, vừa, thấp. Định lượng: **SLE = giá trị tài sản × exposure factor**; **ALE = SLE × ARO**.",
      "**Risk owner** là người quản lý nghiệp vụ có quyền quyết định về rủi ro, không phải bộ phận IT hay kiểm toán.",
      "Chuyển giao rủi ro không chuyển giao trách nhiệm giải trình."
    ],
    tb: { h: ["Đại lượng", "Ví dụ"], r: [["Asset value", "200 triệu đồng"], ["Exposure factor", "25%"], ["SLE", "200 × 25% = 50 triệu"], ["ARO", "2 lần mỗi năm"], ["ALE", "50 × 2 = 100 triệu mỗi năm"]] },
    look: ["Sổ rủi ro có chủ sở hữu, biện pháp và thời hạn không.", "Rủi ro được chấp nhận có người đủ thẩm quyền ký không.", "Chi phí kiểm soát có hợp lý so với tổn thất kỳ vọng không."],
    trap: "Mua bảo hiểm hoặc thuê ngoài là transfer. Cài thêm kiểm soát là mitigate. Ngừng dịch vụ là avoid. Đề hay mô tả hành động rồi hỏi tên gọi.",
    terms: [["Risk appetite", "Khẩu vị rủi ro: mức rủi ro tổ chức sẵn sàng chấp nhận."], ["Annualized loss expectancy (ALE)", "Tổn thất kỳ vọng hằng năm = SLE × ARO."], ["Risk owner", "Người có quyền và trách nhiệm quyết định cách xử lý rủi ro."], ["Key risk indicator (KRI)", "Chỉ số cảnh báo sớm rủi ro đang tăng."]],
    qs: [
      ["An organization stops offering an online service because its security risk cannot be reduced at a reasonable cost. This is an example of risk:", ["avoidance", "transfer", "mitigation", "acceptance"], "Ngừng hoạt động gây ra rủi ro là tránh rủi ro. Chuyển giao là bảo hiểm hoặc thuê ngoài; giảm thiểu là thêm kiểm soát; chấp nhận là vẫn tiếp tục dịch vụ."],
      ["A server is valued at US $40,000. A flood would destroy half of its value and is expected once every ten years. What is the annualized loss expectancy?", ["US $2,000", "US $20,000", "US $4,000", "US $200,000"], "SLE = 40.000 × 50% = 20.000. ARO = 1/10 = 0,1. ALE = 20.000 × 0,1 = 2.000 đô la. Đáp án 20.000 là SLE; 4.000 là quên nhân exposure factor."],
      ["Who should decide whether to accept the residual risk of a business application?", ["The business owner of the application", "The IS auditor who identified the risk", "The database administrator", "The vendor that developed the application"], "Chủ nghiệp vụ chịu hậu quả và có thẩm quyền nên quyết định chấp nhận rủi ro. Kiểm toán viên mà quyết định thì mất độc lập; quản trị viên và nhà cung cấp không sở hữu rủi ro."]
    ],
    x: ["Which action should come FIRST when an organization establishes an IT risk management program?", ["Identify the information assets that need protection", "Purchase cyber insurance to cover the largest losses", "Select controls from a recognized industry framework", "Calculate the expected return on security investment"], "Phải biết cần bảo vệ tài sản nào mới xác định được mối đe dọa, điểm yếu và kiểm soát. Bảo hiểm, chọn kiểm soát và tính hiệu quả đầu tư đều là bước sau."] },

  { id: "2A6", t: "Privacy Program and Principles", vi: "Chương trình và nguyên tắc quyền riêng tư",
    sum: "Quyền riêng tư là quyền của cá nhân đối với dữ liệu của họ. Bảo mật là điều kiện cần, nhưng chưa đủ để có quyền riêng tư.",
    pts: [
      "Nguyên tắc cốt lõi: hợp pháp và minh bạch, **giới hạn mục đích**, **tối thiểu hóa dữ liệu**, chính xác, giới hạn thời gian lưu, bảo mật, trách nhiệm giải trình.",
      "**Data controller** quyết định mục đích và cách xử lý. **Data processor** xử lý theo chỉ thị của controller. **Data subject** là người mà dữ liệu nói về.",
      "**Privacy impact assessment (PIA/DPIA)** nên làm **sớm, trước khi** triển khai hệ thống hoặc quy trình mới có dữ liệu cá nhân.",
      "**Privacy by design**: đưa quyền riêng tư vào từ khâu thiết kế, mặc định ở mức bảo vệ cao.",
      "Kỹ thuật: ẩn danh (anonymization, không truy ngược được), giả danh (pseudonymization, truy được nếu có khóa), che dữ liệu (masking).",
      "Dữ liệu thật dùng trong môi trường thử nghiệm phải được khử nhận dạng."
    ],
    look: ["Có bản đồ dữ liệu cá nhân: thu ở đâu, lưu ở đâu, chia sẻ cho ai.", "Dữ liệu thu thập có vượt mục đích đã thông báo không.", "Hợp đồng với bên xử lý có điều khoản bảo vệ dữ liệu và thông báo vi phạm không."],
    trap: "Thuê nhà cung cấp xử lý dữ liệu không làm controller hết trách nhiệm. Controller vẫn chịu trách nhiệm trước chủ thể dữ liệu.",
    terms: [["Data minimization", "Chỉ thu thập và giữ lượng dữ liệu cần cho mục đích đã nêu."], ["Privacy impact assessment (PIA)", "Đánh giá tác động tới quyền riêng tư trước khi triển khai."], ["Pseudonymization", "Thay định danh bằng mã, vẫn truy ngược được nếu có khóa."]],
    qs: [
      ["When is the BEST time to perform a privacy impact assessment for a new customer system?", ["During the early design phase", "After the first privacy complaint", "Immediately after go-live", "During the annual audit"], "Làm sớm thì còn sửa được thiết kế với chi phí thấp. Sau khi vận hành mới làm thì dữ liệu có thể đã bị xử lý sai."],
      ["A mobile app for ordering food asks for access to the user's contact list, although no feature uses it. Which privacy principle is violated?", ["Data minimization", "Data accuracy", "Availability", "Nonrepudiation"], "Thu thập dữ liệu không cần cho mục đích là vi phạm tối thiểu hóa dữ liệu. Tính chính xác nói về dữ liệu đúng; hai lựa chọn còn lại là khái niệm bảo mật, không phải nguyên tắc riêng tư."],
      ["Developers use a copy of production customer data for testing. The BEST recommendation is to:", ["de-identify the data before it is used for testing", "have developers sign a confidentiality agreement and continue", "perform testing only at night", "store the test data on developers' laptops"], "Khử nhận dạng loại bỏ rủi ro ngay tại nguồn. Cam kết bảo mật không ngăn được rò rỉ; đưa dữ liệu về máy cá nhân còn làm rủi ro tăng."]
    ],
    x: ["A retailer engages a marketing firm to process customer data under the retailer's instructions. If the data is mishandled, responsibility to the customers rests PRIMARILY with the:", ["retailer as data controller", "marketing firm as data processor", "customers who provided consent", "cloud provider hosting the marketing firm's website"], "Nhà bán lẻ quyết định mục đích xử lý nên là controller và chịu trách nhiệm chính trước khách hàng. Bên xử lý có nghĩa vụ riêng, nhưng không thay thế trách nhiệm đó."] },

  { id: "2A7", t: "Data Governance and Classification", vi: "Quản trị và phân loại dữ liệu",
    sum: "Mỗi tập dữ liệu cần có chủ sở hữu, mức phân loại và quy tắc bảo vệ xuyên suốt vòng đời.",
    pts: [
      "**Data owner** (quản lý nghiệp vụ) quyết định mức phân loại và ai được truy cập. **Data custodian** (thường là IT) thực hiện biện pháp bảo vệ như sao lưu, phân quyền. **Data user** tuân thủ quy định. **Data steward** lo chất lượng và định nghĩa dữ liệu.",
      "Phân loại dựa trên **độ nhạy cảm và tác động tới kinh doanh** nếu lộ, sai hoặc mất.",
      "Trình tự: lập danh mục tài sản thông tin → chỉ định chủ sở hữu → phân loại → gắn nhãn → áp dụng kiểm soát theo mức.",
      "Lợi ích: dùng kiểm soát **tương xứng với giá trị**, tránh bảo vệ quá mức hoặc thiếu mức.",
      "Vòng đời dữ liệu: tạo, lưu, dùng, chia sẻ, lưu trữ lâu dài, hủy. Hủy phải theo thời hạn lưu và phù hợp mức phân loại."
    ],
    tb: { h: ["Vai trò", "Việc làm"], r: [["Owner", "Phân loại, phê duyệt truy cập"], ["Custodian", "Lưu trữ, sao lưu, thực hiện phân quyền"], ["Steward", "Chất lượng và định nghĩa dữ liệu"], ["User", "Sử dụng đúng quy định"]] },
    look: ["Dữ liệu quan trọng có chủ sở hữu nghiệp vụ được chỉ định không.", "Mức bảo vệ thực tế có khớp nhãn phân loại không.", "Dữ liệu hết hạn lưu có được hủy và ghi nhận không."],
    trap: "Ai phê duyệt quyền truy cập dữ liệu? Data owner. Ai cài đặt quyền đó? Custodian hoặc quản trị bảo mật. Đề rất hay hoán đổi hai vai trò này.",
    terms: [["Data owner", "Người quản lý nghiệp vụ chịu trách nhiệm phân loại và phê duyệt truy cập dữ liệu."], ["Data custodian", "Người giữ và bảo vệ dữ liệu theo yêu cầu của chủ sở hữu."], ["Data classification", "Xếp dữ liệu theo độ nhạy cảm và tác động để áp dụng kiểm soát phù hợp."]],
    qs: [
      ["Who should approve access to the human resources database?", ["The HR manager designated as data owner", "The database administrator of the system", "The network administrator on duty", "The IS auditor assigned to HR systems"], "Chủ sở hữu dữ liệu phía nghiệp vụ phê duyệt truy cập vì họ hiểu độ nhạy cảm và nhu cầu. Quản trị cơ sở dữ liệu chỉ thực hiện theo phê duyệt."],
      ["What is the PRIMARY reason for classifying information assets?", ["To apply protection appropriate to their value and sensitivity", "To reduce the number of databases that must be maintained", "To simplify the calculation of software license fees", "To comply with naming conventions for files and folders"], "Phân loại để dành kiểm soát mạnh cho tài sản quan trọng và không lãng phí cho phần còn lại. Các lựa chọn khác không phải mục đích của phân loại."],
      ["What is the FIRST step in implementing a data classification scheme?", ["Create an inventory of information assets", "Encrypt all databases that hold customer data", "Label printed documents and removable media", "Train users on the secure disposal of records"], "Chưa biết có những tài sản nào thì không thể chỉ định chủ sở hữu và phân loại. Gắn nhãn, mã hóa, đào tạo đều dựa trên danh mục này."]
    ],
    x: ["An IS auditor finds that critical customer data has no designated owner. The MOST significant consequence is that:", ["no one is accountable for classification and access decisions", "the database team cannot schedule regular backups of the data", "query performance will deteriorate as data volume increases", "the data model cannot be normalized by the development team"], "Không có chủ sở hữu thì không ai quyết định mức bảo vệ và quyền truy cập, nên kiểm soát thiếu căn cứ. Sao lưu, hiệu năng và chuẩn hóa vẫn làm được về kỹ thuật."] },

  { id: "2B1", t: "IT Resource Management", vi: "Quản lý nguồn lực IT",
    sum: "Con người, ngân sách, năng lực và danh mục đầu tư IT phải được phân bổ theo ưu tiên kinh doanh.",
    pts: [
      "**Nhân sự**: kiểm tra lý lịch trước khi tuyển, cam kết bảo mật, mô tả công việc, đào tạo chéo, nghỉ phép bắt buộc, luân chuyển công việc.",
      "**Mandatory vacation** và **job rotation** giúp phát hiện gian lận vì người khác tạm làm thay. **Cross-training** giảm phụ thuộc một người, nhưng phải xem rủi ro một người biết hết quy trình.",
      "Khi nghỉ việc: **thu hồi quyền truy cập ngay**, thu tài sản, phỏng vấn nghỉ việc. Trường hợp sa thải thì khóa quyền trước hoặc đúng lúc thông báo.",
      "**Portfolio management** xem toàn bộ dự án và đầu tư như một danh mục, cân bằng giá trị, rủi ro và chi phí.",
      "**Chargeback** phân bổ chi phí IT cho đơn vị sử dụng, giúp người dùng ý thức về chi phí.",
      "Theo dõi lợi ích thực tế so với đề án kinh doanh sau khi đầu tư."
    ],
    look: ["Danh sách người nghỉ việc so với tài khoản còn hoạt động.", "Vị trí trọng yếu có người thay thế không.", "Chi IT thực tế so với ngân sách và giải trình chênh lệch."],
    trap: "Với người vừa nghỉ việc, rủi ro lớn nhất là quyền truy cập còn hiệu lực. Thu laptop hay phỏng vấn nghỉ việc quan trọng nhưng xếp sau.",
    terms: [["Mandatory vacation", "Nghỉ phép bắt buộc liên tục để người khác làm thay, giúp lộ gian lận."], ["IT portfolio management", "Quản lý toàn bộ đầu tư IT như một danh mục cân bằng giá trị và rủi ro."], ["Chargeback", "Tính chi phí dịch vụ IT về đơn vị sử dụng."]],
    qs: [
      ["Which control is MOST likely to reveal an ongoing fraud by an employee with a sensitive role?", ["Mandatory vacation with duties performed by someone else", "An annual performance appraisal by the direct manager", "A detailed job description approved by human resources", "A code of conduct that is signed again every year"], "Khi người khác làm thay trong thời gian nghỉ bắt buộc, các dàn xếp che giấu thường lộ ra. Đánh giá năm, mô tả công việc và cam kết không trực tiếp phát hiện được gian lận."],
      ["When an IT administrator is dismissed, which action is MOST urgent?", ["Revoke all logical access", "Conduct an exit interview", "Update the organization chart", "Recover the employee's parking card"], "Quản trị viên có quyền cao có thể gây hại ngay, nên phải thu hồi quyền truy cập trước tiên. Các việc khác làm sau."],
      ["The PRIMARY benefit of managing IT investments as a portfolio is the ability to:", ["balance value, risk and cost across all initiatives", "approve projects without preparing business cases", "standardize the hardware and software used in projects", "allow each project sponsor to set its own priority"], "Quản lý danh mục cho cái nhìn tổng thể để cân bằng giá trị, rủi ro và chi phí. Đề án kinh doanh vẫn là đầu vào bắt buộc."]
    ],
    x: ["Only one employee knows how to operate a critical legacy system. Which recommendation BEST addresses this risk?", ["Document the operation and cross-train another employee", "Increase the employee's salary to encourage retention", "Require a longer notice period in the employment contract", "Limit the employee's vacation to periods of low activity"], "Lập tài liệu và đào tạo chéo loại bỏ phụ thuộc vào một người. Tăng lương hoặc kéo dài thời gian báo trước chỉ giảm khả năng nghỉ việc; hạn chế nghỉ phép còn làm mất một kiểm soát chống gian lận."] },

  { id: "2B2", t: "IT Vendor Management", vi: "Quản lý nhà cung cấp IT",
    sum: "Thuê ngoài chuyển công việc, không chuyển trách nhiệm. Kiểm soát nằm ở thẩm định, hợp đồng, SLA và giám sát liên tục.",
    pts: [
      "Vòng đời: xác định nhu cầu → RFP → **due diligence** (thẩm định tài chính, năng lực, an ninh) → hợp đồng → giám sát → kết thúc.",
      "Điều khoản quan trọng: **right to audit**, SLA và phạt, sở hữu dữ liệu và sở hữu trí tuệ, bảo mật, thông báo sự cố, nhà thầu phụ, liên tục kinh doanh, điều khoản chấm dứt và hoàn trả dữ liệu.",
      "**Software escrow**: bên thứ ba giữ mã nguồn, giao cho khách hàng nếu nhà cung cấp phá sản hoặc ngừng hỗ trợ.",
      "Thuê ở nước ngoài (offshoring) thêm rủi ro pháp lý, văn hóa, ngôn ngữ và dữ liệu xuyên biên giới.",
      "Giám sát nhà cung cấp: báo cáo SLA, báo cáo SOC, họp định kỳ, kiểm toán theo quyền trong hợp đồng.",
      "**Rủi ro chuỗi cung ứng**: nhà thầu phụ và thành phần phần mềm của nhà cung cấp cũng là rủi ro của mình."
    ],
    look: ["Hợp đồng có điều khoản quyền kiểm toán hoặc nhận báo cáo đảm bảo độc lập không.", "SLA có đo được và có người theo dõi không.", "Có kế hoạch rút lui và lấy lại dữ liệu không."],
    trap: "Hỏi điều lo ngại nhất khi thuê ngoài: hợp đồng thiếu điều khoản quyền kiểm toán hoặc bảo vệ dữ liệu thường nặng hơn chuyện giá hay thời gian đáp ứng.",
    terms: [["Right-to-audit clause", "Điều khoản cho phép khách hàng kiểm toán nhà cung cấp."], ["Software escrow", "Gửi mã nguồn cho bên thứ ba giữ, phòng khi nhà cung cấp ngừng hoạt động."], ["Due diligence", "Thẩm định nhà cung cấp trước khi ký hợp đồng."]],
    qs: [
      ["A company depends on custom software from a small vendor. Which arrangement BEST protects the company if the vendor goes out of business?", ["A source code escrow agreement", "A longer software warranty", "A discount for early payment", "An additional user license"], "Escrow bảo đảm công ty lấy được mã nguồn để tự duy trì khi nhà cung cấp phá sản. Bảo hành vô nghĩa khi nhà cung cấp không còn tồn tại."],
      ["Which omission from an outsourcing contract should be of MOST concern to an IS auditor?", ["The right to audit the provider or receive independent assurance reports", "A complete list of the employees who will work on the account at the provider", "A commitment to use the same hardware brands as the customer", "A description of how the provider markets its services to other customers"], "Không có quyền kiểm toán hay báo cáo đảm bảo độc lập, tổ chức không thể kiểm chứng kiểm soát của nhà cung cấp. Các điểm khác không phải rủi ro kiểm soát."],
      ["After outsourcing data center operations, accountability for protecting the organization's data belongs to:", ["the organization", "the service provider", "the provider's insurer", "the regulator"], "Trách nhiệm giải trình về dữ liệu ở lại tổ chức. Nhà cung cấp chịu trách nhiệm thực hiện theo hợp đồng."]
    ],
    x: ["An organization is selecting a vendor to host a critical application. Which activity should be completed BEFORE the contract is signed?", ["Assess the vendor's financial condition and security controls", "Migrate a full copy of production data to the vendor for testing", "Decommission the existing environment to avoid double costs", "Sign off the final acceptance test results with the business users"], "Thẩm định tài chính và an ninh phải làm trước khi ký để còn lựa chọn khác. Chuyển dữ liệu thật hay tháo dỡ môi trường cũ trước khi có hợp đồng là rủi ro lớn."] },

  { id: "2B3", t: "IT Performance Monitoring and Reporting", vi: "Giám sát và báo cáo hiệu quả IT",
    sum: "Đo để biết IT có đạt mục tiêu không. KGI cho biết đã đạt chưa, KPI cho biết đang đi đúng không, KRI cảnh báo rủi ro.",
    pts: [
      "**KPI** (key performance indicator) đo mức độ thực hiện của quy trình. **KGI** (key goal indicator) đo kết quả đã đạt. **KRI** (key risk indicator) cảnh báo rủi ro tăng.",
      "Chỉ số tốt: gắn mục tiêu kinh doanh, đo được, có ngưỡng và có người chịu trách nhiệm hành động.",
      "**IT balanced scorecard**: bốn góc nhìn là đóng góp cho kinh doanh, định hướng người dùng, vận hành xuất sắc và định hướng tương lai.",
      "**Benchmarking** so sánh với đơn vị khác. **Maturity model** (CMMI) xếp mức trưởng thành quy trình.",
      "Vòng cải tiến liên tục: **PDCA** (plan, do, check, act).",
      "Muốn đo cải thiện phải có **baseline** trước."
    ],
    tb: { h: ["Chỉ số", "Ví dụ"], r: [["KGI", "Doanh thu kênh số đạt 20% tổng doanh thu"], ["KPI", "95% sự cố được xử lý trong SLA"], ["KRI", "Số máy chủ chưa vá quá 30 ngày đang tăng"]] },
    look: ["Chỉ số có ngưỡng và hành động khi vượt ngưỡng không.", "Dữ liệu tính chỉ số có đáng tin không.", "Báo cáo có tới người có quyền quyết định không."],
    trap: "Chỉ số kỹ thuật đẹp không đồng nghĩa với giá trị kinh doanh. Nếu đề hỏi cách tốt nhất để cho lãnh đạo thấy đóng góp của IT, chọn balanced scorecard hoặc chỉ số gắn mục tiêu kinh doanh.",
    terms: [["IT balanced scorecard", "Thẻ điểm cân bằng IT, đo IT theo nhiều góc nhìn ngoài tài chính."], ["Baseline", "Mức cơ sở dùng để so sánh sự thay đổi."], ["Benchmarking", "So sánh kết quả với đơn vị khác hoặc chuẩn ngành."]],
    qs: [
      ["Which of the following BEST communicates IT's contribution to business goals to the board?", ["An IT balanced scorecard", "A list of patched servers", "The help desk call log", "A network topology diagram"], "Thẻ điểm cân bằng nối kết quả IT với mục tiêu kinh doanh theo nhiều góc nhìn. Ba lựa chọn còn lại là chi tiết kỹ thuật, không cho thấy giá trị."],
      ["Before launching a program to improve incident resolution time, what does management need FIRST?", ["A baseline of current performance", "A new tool for logging incidents", "A target copied from a competitor", "Approval to hire support staff"], "Không có mức cơ sở thì không biết đã cải thiện bao nhiêu. Công cụ và nhân sự là giải pháp, chỉ nên chọn sau khi hiểu hiện trạng."],
      ["An increase in the number of privileged accounts without an owner is BEST described as a:", ["key risk indicator", "key goal indicator", "service level agreement", "critical success factor"], "Chỉ số này cảnh báo rủi ro truy cập trái phép đang tăng, nên là KRI. KGI đo kết quả đã đạt; SLA là thỏa thuận dịch vụ."]
    ],
    x: ["An IS auditor reviews IT performance reports and finds that every metric has been green for two years while business units complain about service. What should the auditor do FIRST?", ["Evaluate whether the metrics and thresholds reflect business needs", "Conclude that the complaints are not supported by the evidence", "Recommend that the service function be outsourced to a specialist", "Recommend that more technical metrics be added to the report"], "Chỉ số luôn xanh trong khi người dùng phàn nàn cho thấy có thể đang đo sai thứ hoặc đặt ngưỡng quá dễ. Thêm chỉ số khi chưa hiểu vấn đề chỉ làm báo cáo dài hơn."] },

  { id: "2B4", t: "Quality Assurance and Quality Management of IT", vi: "Đảm bảo và quản lý chất lượng IT",
    sum: "QA tập trung vào quy trình để ngăn lỗi, QC tập trung vào sản phẩm để tìm lỗi. QA phải độc lập với nhóm phát triển.",
    pts: [
      "**Quality assurance (QA)**: hoạt động có kế hoạch để tin rằng quy trình tạo ra sản phẩm đạt yêu cầu; mang tính phòng ngừa.",
      "**Quality control (QC)**: kiểm tra, thử nghiệm sản phẩm cụ thể để tìm lỗi; mang tính phát hiện.",
      "Nhóm QA cần **độc lập** với nhóm phát triển. Người viết mã không tự xác nhận chất lượng mã của mình.",
      "**ISO 9001** là chuẩn về hệ thống quản lý chất lượng. **ISO/IEC 20000** là chuẩn về quản lý dịch vụ IT.",
      "**CMMI** có các mức trưởng thành: initial, managed, defined, quantitatively managed, optimizing.",
      "Phân tích nguyên nhân gốc và cải tiến liên tục giúp lỗi không lặp lại."
    ],
    tb: { h: ["", "QA", "QC"], r: [["Đối tượng", "Quy trình", "Sản phẩm"], ["Tính chất", "Phòng ngừa", "Phát hiện"], ["Ví dụ", "Rà soát việc tuân thủ phương pháp", "Kiểm thử chức năng trước khi phát hành"]] },
    look: ["Tuyến báo cáo của QA có tách khỏi trưởng dự án không.", "Lỗi sau khi phát hành có được phân tích và đưa ngược vào quy trình không.", "Chứng nhận chất lượng có đúng phạm vi đang dùng không."],
    trap: "Chứng nhận ISO cho thấy có hệ thống quản lý, không bảo đảm sản phẩm không lỗi. Luôn xem phạm vi chứng nhận.",
    terms: [["Quality assurance (QA)", "Đảm bảo chất lượng qua quy trình, mang tính phòng ngừa."], ["Quality control (QC)", "Kiểm soát chất lượng sản phẩm qua kiểm tra, mang tính phát hiện."], ["CMMI", "Mô hình trưởng thành năng lực quy trình."]],
    qs: [
      ["Which activity is an example of quality assurance rather than quality control?", ["Reviewing whether projects follow the approved development method", "Testing a completed module against its functional specification", "Inspecting a finished report for errors in the calculations", "Checking delivered servers for defects before installation"], "Xem dự án có theo đúng phương pháp là đánh giá quy trình, tức QA. Ba lựa chọn còn lại kiểm tra sản phẩm cụ thể, tức QC."],
      ["The quality assurance team reports to the development project manager. The IS auditor's PRIMARY concern is the:", ["lack of independence of the quality assurance team", "additional documentation required from the project", "cost of the tools used by the quality assurance team", "time that developers spend in quality reviews"], "Trưởng dự án chịu áp lực tiến độ có thể khiến QA bỏ qua vấn đề. Độc lập là điều kiện để QA có giá trị."],
      ["At which capability maturity level does an organization manage its processes using quantitative measures?", ["Quantitatively managed", "Initial", "Defined", "Managed"], "Mức 4 của CMMI dùng đo lường định lượng để kiểm soát quy trình. Mức 1 tùy hứng, mức 2 quản lý ở cấp dự án, mức 3 có quy trình chuẩn toàn tổ chức."]
    ],
    x: ["The same type of defect keeps appearing in successive software releases although each one is fixed after testing. The BEST recommendation is to:", ["perform root cause analysis and correct the development process", "add more testers so that defects are found before each release", "extend the support period offered to users after each release", "reduce the number of releases planned for each calendar year"], "Lỗi lặp lại cho thấy quy trình có vấn đề, cần tìm nguyên nhân gốc. Thêm người kiểm thử chỉ giúp bắt lỗi, không ngăn lỗi phát sinh."] }
  ]
});
