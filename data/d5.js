// Domain 5 – Protection of Information Assets (26%). Nội dung tự biên soạn. Định dạng: xem d1.js.
window.CISA = window.CISA || { domains: [] };
CISA.domains.push({
  n: 5, w: 26, t: "Protection of Information Assets", vi: "Bảo vệ tài sản thông tin",
  about: "Ai được vào, dữ liệu được bảo vệ ra sao, tấn công được phát hiện và xử lý thế nào.",
  parts: { A: "Information Asset Security and Control – An ninh và kiểm soát", B: "Security Event Management – Quản lý sự kiện an ninh" },
  topics: [
  { id: "5A1", t: "Information Asset Security Frameworks, Standards, and Guidelines", vi: "Khung và chuẩn an ninh thông tin",
    sum: "Ba mục tiêu gốc là bí mật, toàn vẹn, sẵn sàng. Khung an ninh giúp chọn kiểm soát có hệ thống dựa trên rủi ro.",
    pts: [
      "**CIA**: confidentiality (chỉ người được phép xem), integrity (không bị sửa trái phép), availability (dùng được khi cần). Thêm **nonrepudiation** (chống chối bỏ) và accountability.",
      "**ISO/IEC 27001** nêu yêu cầu cho hệ thống quản lý an ninh thông tin (ISMS) và có thể chứng nhận. **ISO/IEC 27002** là hướng dẫn về các kiểm soát.",
      "**NIST CSF 2.0** có sáu chức năng: Govern, Identify, Protect, Detect, Respond, Recover.",
      "**Defense in depth**: nhiều lớp kiểm soát. **Zero trust**: không tin mặc định theo vị trí mạng, luôn xác minh. **Least privilege** và **need to know**.",
      "**Baseline** an ninh là mức tối thiểu cho mọi hệ thống, hệ thống rủi ro cao thì thêm kiểm soát.",
      "Ban lãnh đạo chịu trách nhiệm; CISO xây dựng và điều hành chương trình; mọi nhân viên tuân thủ."
    ],
    look: ["Phạm vi ISMS có bao gồm hệ thống trọng yếu không.", "Kiểm soát được chọn có truy được về đánh giá rủi ro không.", "Khoảng cách so với khung có kế hoạch xử lý và người chịu trách nhiệm không."],
    trap: "Có chứng nhận ISO 27001 không có nghĩa toàn công ty an toàn. Phải đọc phạm vi chứng nhận và bản tuyên bố áp dụng (statement of applicability).",
    terms: [["Defense in depth", "Phòng thủ nhiều lớp, một lớp hỏng vẫn còn lớp khác."], ["Zero trust", "Không mặc định tin ai theo vị trí mạng; xác minh mọi yêu cầu truy cập."], ["Nonrepudiation", "Chống chối bỏ: người gửi không thể phủ nhận hành động của mình."], ["Least privilege", "Đặc quyền tối thiểu: chỉ cấp quyền tối thiểu cần cho công việc."]],
    qs: [
      ["A service provider shows an ISO/IEC 27001 certificate. What should the IS auditor verify FIRST?", ["Whether the certified scope covers the services being used", "Whether the provider also holds an ISO 9001 certificate", "Whether the certificate was issued within the last year", "Whether the certification body is located in the same country"], "Chứng nhận chỉ có giá trị trong phạm vi ghi trên đó. Nếu phạm vi chỉ là văn phòng chính mà dịch vụ mình dùng nằm ở nơi khác thì chứng nhận không giúp gì."],
      ["Which concept is based on the assumption that no user or device should be trusted because of its network location?", ["Zero trust", "Defense in depth", "Job rotation", "Security baseline"], "Zero trust yêu cầu xác minh mọi yêu cầu, kể cả từ mạng nội bộ. Defense in depth nói về nhiều lớp kiểm soát, không nói về việc tin theo vị trí."],
      ["The selection of information security controls should PRIMARILY be based on:", ["the results of a risk assessment", "the controls used by competitors", "the lowest available cost", "the preferences of the IT department"], "Kiểm soát phải tương xứng với rủi ro của tổ chức. Sao chép đối thủ hoặc chọn rẻ nhất có thể bảo vệ sai chỗ."]
    ],
    x: ["An attacker modified salary figures in a file without reading or removing any other data. Which security objective was PRIMARILY affected?", ["Integrity", "Availability", "Nonrepudiation", "Scalability"], "Dữ liệu bị sửa trái phép là mất tính toàn vẹn. Dịch vụ vẫn dùng được nên không phải sẵn sàng; scalability không phải mục tiêu an ninh."] },

  { id: "5A2", t: "Physical and Environmental Controls", vi: "Kiểm soát vật lý và môi trường",
    sum: "Bảo vệ con người, thiết bị và phòng máy khỏi xâm nhập, cháy, nước, nhiệt và mất điện.",
    pts: [
      "Truy cập vật lý: khóa, thẻ, sinh trắc, bảo vệ, camera, sổ khách. **Deadman door/mantrap** (hai cửa) chống **tailgating/piggybacking** (đi theo người khác).",
      "Chữa cháy: **wet pipe** luôn có nước, dễ rò; **dry pipe** chỉ có nước khi báo cháy, an toàn hơn cho thiết bị; **khí FM-200, Argonite** không hại thiết bị; **CO2 nguy hiểm cho người**, Halon bị hạn chế vì hại tầng ozone.",
      "Điện: **UPS** cho gián đoạn ngắn và làm sạch nguồn, **máy phát** cho mất điện dài, thiết bị chống sét và chống xung (surge).",
      "Các sự cố điện: blackout (mất hẳn), brownout (giảm áp kéo dài), sag, spike, surge, nhiễu điện từ (EMI).",
      "Đầu báo khói đặt trên trần và dưới sàn nâng, đầu báo nước dưới sàn nâng. Nhiệt độ và độ ẩm được giám sát.",
      "Không quảng bá vị trí phòng máy bằng biển chỉ dẫn."
    ],
    tb: { h: ["Hệ thống", "Ưu điểm", "Nhược điểm"], r: [["Wet pipe", "Tin cậy, phun ngay", "Rò rỉ làm hỏng thiết bị"], ["Dry pipe", "Không có nước đọng trong ống", "Phun chậm hơn một chút"], ["FM-200/khí trơ", "Không hại thiết bị", "Chi phí cao"], ["CO2", "Hiệu quả", "Gây ngạt, không dùng nơi có người"]] },
    look: ["Danh sách người có quyền vào phòng máy có được rà soát không.", "Biên bản bảo trì UPS, máy phát, bình chữa cháy.", "Đi thực tế: cửa thoát hiểm có bị chèn mở không."],
    trap: "Câu về chữa cháy trong phòng có người: loại CO2 trước. An toàn con người luôn đứng trước thiết bị.",
    terms: [["Deadman door (mantrap)", "Hai cửa liên tiếp, chỉ một người qua mỗi lần, chống đi theo."], ["Piggybacking", "Đi theo người có quyền để vào khu vực hạn chế."], ["Uninterruptible power supply (UPS)", "Bộ lưu điện cho gián đoạn ngắn và ổn định nguồn."]],
    qs: [
      ["Which control is MOST effective in preventing an unauthorized person from following an employee into the data center?", ["Deadman doors", "Security cameras", "Visitor log", "Warning signs"], "Hai cửa với chỉ một người mỗi lần ngăn được việc đi theo. Camera và sổ khách chỉ phát hiện hoặc ghi nhận; biển cảnh báo chỉ răn đe."],
      ["Which fire suppression agent poses the GREATEST danger to people in an enclosed room?", ["Carbon dioxide", "FM-200", "Water from a dry pipe system", "Argonite"], "CO2 đẩy oxy ra và gây ngạt. FM-200 và Argonite ở nồng độ thiết kế được dùng ở nơi có người; nước không gây ngạt."],
      ["A data center needs protection from a power outage lasting several days. Which control is MOST appropriate?", ["An on-site generator with fuel arrangements", "An uninterruptible power supply by itself", "A surge protector on each server rack", "A voltage regulator for the building"], "UPS chỉ giữ được vài phút tới vài giờ, đủ để tắt máy an toàn hoặc chờ máy phát. Mất điện nhiều ngày cần máy phát và nguồn nhiên liệu."]
    ],
    x: ["During a site visit, an IS auditor sees the data center door propped open to cool the room. What should be the auditor's PRIMARY concern?", ["Unauthorized physical access to critical equipment", "Higher electricity costs for cooling the building", "Noise and heat affecting people in nearby offices", "Faster wear of the door and its locking mechanism"], "Cửa mở làm mất tác dụng của mọi kiểm soát vào ra. Nó cũng cho thấy hệ thống làm mát không đủ, nhưng rủi ro chính trước mắt là truy cập trái phép."] },

  { id: "5A3", t: "Identity and Access Management", vi: "Quản lý định danh và truy cập",
    sum: "Định danh, xác thực, phân quyền, ghi nhận. Cấp đúng quyền, rà soát định kỳ và thu hồi kịp thời.",
    pts: [
      "Bốn bước: **identification** (bạn là ai) → **authentication** (chứng minh) → **authorization** (được làm gì) → **accountability** (ghi nhận).",
      "**MFA** cần ít nhất hai **loại** yếu tố khác nhau: biết (mật khẩu), có (token), là (sinh trắc). Mật khẩu cộng câu hỏi bí mật vẫn chỉ là một loại.",
      "**SSO** tiện và giảm mật khẩu, nhưng là điểm hỏng đơn lẻ và một lần lộ là lộ nhiều hệ thống. **Kerberos, SAML, OAuth/OIDC** là các giao thức thường gặp.",
      "**DAC**: chủ sở hữu quyết định. **MAC**: theo nhãn phân loại, hệ thống áp đặt. **RBAC**: theo vai trò. **ABAC**: theo thuộc tính và ngữ cảnh.",
      "Sinh trắc: **FRR** từ chối nhầm người đúng (Type I), **FAR** chấp nhận nhầm người sai (Type II, nguy hiểm hơn), **EER/CER** là điểm hai tỷ lệ bằng nhau, càng thấp càng tốt.",
      "Tài khoản đặc quyền: dùng PAM, cấp theo thời điểm, ghi phiên. Tránh tài khoản dùng chung vì mất khả năng quy trách nhiệm."
    ],
    tb: { h: ["Mô hình", "Ai quyết định quyền"], r: [["DAC", "Chủ sở hữu tài nguyên"], ["MAC", "Hệ thống, theo nhãn bảo mật"], ["RBAC", "Vai trò công việc"], ["ABAC", "Thuộc tính người dùng, dữ liệu, ngữ cảnh"]] },
    look: ["Quyền tích tụ khi nhân viên chuyển bộ phận (privilege creep).", "Rà soát quyền do quản lý nghiệp vụ làm, không chỉ IT.", "Tài khoản dịch vụ và tài khoản khẩn cấp có chủ sở hữu không."],
    trap: "FAR là chỉ số quan trọng nhất khi cần an ninh cao, vì nó cho người lạ vào. EER dùng để so sánh độ chính xác chung giữa các thiết bị.",
    terms: [["Multifactor authentication (MFA)", "Xác thực đa yếu tố: dùng ít nhất hai loại yếu tố khác nhau."], ["False acceptance rate (FAR)", "Tỷ lệ chấp nhận nhầm người không được phép."], ["Equal error rate (EER)", "Điểm FAR bằng FRR, dùng so sánh thiết bị sinh trắc."], ["Role-based access control (RBAC)", "Cấp quyền theo vai trò công việc."]],
    qs: [
      ["Which of the following is an example of multifactor authentication?", ["A smart card and a PIN", "A password and a security question", "A fingerprint and a retina scan", "Two different passwords"], "Thẻ là thứ bạn có, PIN là thứ bạn biết: hai loại yếu tố khác nhau. Các lựa chọn khác dùng hai yếu tố cùng một loại."],
      ["Which biometric measure is MOST important for protecting a highly sensitive facility?", ["False acceptance rate", "False rejection rate", "Enrollment time", "Throughput rate"], "Nơi an ninh cao phải tránh cho người lạ vào, nên FAR quan trọng nhất. FRR cao chỉ gây bất tiện cho người hợp lệ."],
      ["An IS auditor finds that employees who transferred departments keep their previous access rights. The BEST corrective control is to:", ["trigger an access review whenever a transfer is recorded by HR", "require transferred employees to choose stronger new passwords", "increase the frequency of security training for all departments", "monitor the network traffic of employees who were transferred"], "Gắn rà soát quyền với sự kiện chuyển bộ phận xử lý đúng nguyên nhân là quyền tích tụ. Mật khẩu mạnh không làm giảm quyền thừa."]
    ],
    x: ["A support team shares one administrator account to manage servers. What is the GREATEST concern?", ["Actions cannot be attributed to an individual", "The password may be changed without telling the whole team", "The license may not allow several people to use one account", "The account may be locked after several failed attempts"], "Tài khoản dùng chung làm mất khả năng quy trách nhiệm, nên không thể điều tra hay răn đe. Giải pháp là tài khoản cá nhân hoặc công cụ PAM có ghi phiên."] },

  { id: "5A4", t: "Network and End-Point Security", vi: "An ninh mạng và thiết bị đầu cuối",
    sum: "Tường lửa chặn, IDS phát hiện, IPS phát hiện và chặn, phân đoạn mạng giới hạn thiệt hại.",
    pts: [
      "Tường lửa: **packet filtering** (xem tiêu đề gói, đơn giản nhất) → **stateful inspection** (theo dõi kết nối) → **application/proxy** (xem nội dung, kiểm soát chi tiết nhất) → **next-generation** (kết hợp IPS, nhận diện ứng dụng).",
      "**DMZ** (screened subnet): vùng đệm cho máy chủ công khai, tách khỏi mạng nội bộ.",
      "**IDS** phát hiện và cảnh báo; **IPS** đặt trên đường truyền và chặn. **Signature-based** chỉ bắt được tấn công đã biết; **anomaly-based** bắt được kiểu mới nhưng nhiều báo động giả.",
      "**Phân đoạn mạng (segmentation)** hạn chế di chuyển ngang của kẻ tấn công.",
      "Đầu cuối: antimalware, **EDR**, mã hóa ổ đĩa, vá lỗi, danh sách ứng dụng cho phép.",
      "Nguyên tắc tường lửa: **mặc định từ chối** (deny all), chỉ mở cái cần; rà soát luật định kỳ."
    ],
    tb: { h: ["Công cụ", "Phát hiện", "Chặn"], r: [["IDS", "Có", "Không"], ["IPS", "Có", "Có"], ["Firewall", "Hạn chế", "Có, theo luật"], ["EDR", "Có, trên thiết bị", "Có, cô lập máy"]] },
    look: ["Luật tường lửa “any-any” hoặc luật tạm đã hết hạn.", "IPS đặt ở đúng vị trí, có được cập nhật mẫu không.", "Đường vào từ xa có đi qua VPN và MFA không."],
    trap: "IDS không chặn tấn công. Câu hỏi về “prevent” thì IDS không phải đáp án. IPS cấu hình sai có thể chặn nhầm lưu lượng hợp lệ.",
    terms: [["Demilitarized zone (DMZ)", "Vùng mạng đệm cho máy chủ công khai, tách khỏi mạng nội bộ."], ["Intrusion prevention system (IPS)", "Hệ thống phát hiện và chặn xâm nhập, đặt trên đường truyền."], ["Network segmentation", "Chia mạng thành vùng để giới hạn truy cập và thiệt hại."], ["Endpoint detection and response (EDR)", "Giám sát, phát hiện và phản ứng trên thiết bị đầu cuối."]],
    qs: [
      ["Where should a public web server be placed?", ["In a demilitarized zone", "On the internal user network", "On the same segment as the database server", "Directly on the Internet without a firewall"], "DMZ cho phép truy cập từ ngoài nhưng ngăn kẻ tấn công đi thẳng vào mạng nội bộ nếu máy chủ bị chiếm."],
      ["Which type of intrusion detection is MOST likely to identify a previously unknown attack?", ["Anomaly-based", "Signature-based", "Rule-matching against known patterns", "Antivirus definition scanning"], "Dựa trên bất thường so hoạt động với mức bình thường, nên thấy được kiểu mới, đổi lại là nhiều báo động giả. Dựa trên mẫu chỉ biết tấn công đã có mẫu."],
      ["An IS auditor reviewing firewall rules should be MOST concerned to find:", ["a rule that permits any source to any destination", "a final rule that denies all other traffic", "rules documented with business justification", "logging enabled for denied connections"], "Luật any-any vô hiệu hóa tường lửa. Ba lựa chọn còn lại đều là thực hành tốt."]
    ],
    x: ["Malware on one workstation spread to production servers within minutes. Which control would have BEST limited the spread?", ["Network segmentation", "Longer log retention", "A clean desk policy", "Larger disk capacity on the servers"], "Phân đoạn mạng ngăn máy trạm nối trực tiếp tới máy chủ sản xuất. Giữ log lâu giúp điều tra nhưng không hạn chế lây lan."] },

  { id: "5A5", t: "Data Loss Prevention", vi: "Ngăn thất thoát dữ liệu",
    sum: "DLP nhận diện dữ liệu nhạy cảm và ngăn nó ra ngoài. Muốn hiệu quả, phải phân loại dữ liệu trước.",
    pts: [
      "Ba trạng thái dữ liệu: **at rest** (lưu trữ), **in motion** (truyền đi), **in use** (đang dùng trên thiết bị).",
      "DLP mạng theo dõi email, web; DLP đầu cuối theo dõi USB, in ấn, sao chép; DLP lưu trữ quét kho dữ liệu; DLP cloud theo dõi dịch vụ SaaS.",
      "Cách nhận diện: từ khóa, biểu thức mẫu (số thẻ, số định danh), dấu vân tay tài liệu, nhãn phân loại.",
      "Triển khai: phân loại dữ liệu → chính sách → chạy **chế độ giám sát trước** để tinh chỉnh → chuyển sang chặn.",
      "Giới hạn: DLP mạng **không đọc được nội dung đã mã hóa** nếu không giải mã; người dùng có thể chụp màn hình.",
      "DLP cần phù hợp luật về quyền riêng tư của nhân viên."
    ],
    look: ["Luật DLP có bao phủ đúng loại dữ liệu nhạy cảm của công ty không.", "Cảnh báo DLP có người xử lý và có kết luận không.", "Kênh chưa được bao phủ: email cá nhân, ứng dụng nhắn tin, in ấn."],
    trap: "Điều kiện tiên quyết của DLP là phân loại dữ liệu. Mua công cụ khi chưa biết dữ liệu nào nhạy cảm sẽ tạo ra vô số cảnh báo giả.",
    terms: [["Data loss prevention (DLP)", "Ngăn thất thoát dữ liệu: công cụ và quy trình phát hiện, ngăn dữ liệu nhạy cảm bị đưa ra ngoài."], ["Data at rest / in motion / in use", "Ba trạng thái của dữ liệu cần bảo vệ."]],
    qs: [
      ["What should be completed BEFORE implementing a data loss prevention solution?", ["Classification of sensitive data", "Replacement of the email server", "Disabling of all USB ports", "Encryption of public web pages"], "Phải biết dữ liệu nào nhạy cảm thì công cụ mới nhận diện đúng. Khóa USB là một kiểm soát cụ thể, không phải điều kiện tiên quyết."],
      ["A network-based DLP tool fails to detect customer data sent by an employee. What is the MOST likely reason?", ["The file was encrypted before it was sent", "The email was sent during working hours", "The recipient was outside the country", "The message had a subject line"], "DLP mạng kiểm tra nội dung, nếu file đã mã hóa thì không đọc được. Giờ gửi, nơi nhận và tiêu đề không cản việc kiểm tra."],
      ["Why should a new DLP rule run in monitoring mode before blocking is enabled?", ["To tune the rule and avoid disrupting legitimate work", "To give employees time to move their personal files", "To reduce the license cost during the first months", "To collect evidence for disciplinary action"], "Chế độ giám sát cho thấy bao nhiêu cảnh báo là giả để chỉnh trước khi chặn. Chặn ngay với luật chưa chuẩn có thể làm dừng hoạt động."]
    ],
    x: ["Which control BEST prevents employees from copying confidential files to personal USB drives?", ["Endpoint DLP that restricts removable media", "Network DLP on the Internet gateway", "Encryption of the file server disks", "An annual confidentiality statement"], "USB nằm trên thiết bị đầu cuối, nên cần DLP đầu cuối. DLP mạng không thấy việc sao chép cục bộ; mã hóa ổ máy chủ không ngăn người có quyền mở rồi chép file."] },

  { id: "5A6", t: "Data Encryption", vi: "Mã hóa dữ liệu",
    sum: "Mã hóa đối xứng nhanh cho dữ liệu lớn, bất đối xứng giải quyết trao đổi khóa và chữ ký số, băm chứng minh toàn vẹn.",
    pts: [
      "**Symmetric** (AES): một khóa chung, nhanh, khó phân phối khóa. n người cần **n(n−1)/2** khóa. **Asymmetric** (RSA, ECC): cặp khóa công khai và bí mật, chậm hơn.",
      "**Bí mật**: mã hóa bằng **khóa công khai của người nhận**; chỉ người nhận giải được bằng khóa bí mật của họ.",
      "**Chữ ký số**: băm thông điệp rồi mã hóa giá trị băm bằng **khóa bí mật của người gửi**. Cho xác thực, toàn vẹn và chống chối bỏ; **không cho bí mật**.",
      "**Hash** (SHA-256) một chiều, độ dài cố định, dùng kiểm tra toàn vẹn. MD5 và SHA-1 không còn an toàn.",
      "Thực tế kết hợp: dùng khóa bất đối xứng để trao đổi **khóa phiên đối xứng** (TLS, digital envelope).",
      "**Quản lý khóa** là điểm yếu thường gặp nhất: tạo, phân phối, lưu (HSM), xoay vòng, thu hồi, hủy."
    ],
    tb: { h: ["Muốn đạt", "Dùng khóa nào"], r: [["Bí mật", "Mã hóa bằng khóa công khai của người nhận"], ["Xác thực, chống chối bỏ", "Ký bằng khóa bí mật của người gửi"], ["Kiểm chữ ký", "Khóa công khai của người gửi"], ["Toàn vẹn", "So sánh giá trị băm"]] },
    look: ["Khóa có được lưu chung nơi với dữ liệu mã hóa không.", "Thuật toán cũ còn dùng ở đâu.", "Ai có quyền truy cập khóa và có phân tách nhiệm vụ không."],
    trap: "Nhớ: muốn giữ bí mật thì dùng khóa của người nhận. Muốn chứng minh mình là người gửi thì dùng khóa bí mật của mình.",
    terms: [["Digital signature", "Chữ ký số: giá trị băm được mã hóa bằng khóa bí mật của người gửi, cho xác thực và toàn vẹn."], ["Symmetric encryption", "Mã hóa đối xứng: dùng một khóa chung cho cả mã hóa và giải mã."], ["Hardware security module (HSM)", "Thiết bị chuyên dụng bảo vệ khóa mã hóa."], ["Hash function", "Hàm băm một chiều, tạo giá trị độ dài cố định để kiểm tra toàn vẹn."]],
    qs: [
      ["Alice wants to send Bob a message that only Bob can read. Which key should she use to encrypt it?", ["Bob's public key", "Bob's private key", "Alice's public key", "Alice's private key"], "Mã hóa bằng khóa công khai của Bob thì chỉ khóa bí mật của Bob giải được. Dùng khóa bí mật của Alice thì ai có khóa công khai của cô cũng đọc được."],
      ["A digital signature by itself does NOT provide:", ["confidentiality", "integrity", "authentication of the sender", "nonrepudiation"], "Chữ ký số không mã hóa nội dung thông điệp, nên không giữ bí mật. Nó cho toàn vẹn, xác thực người gửi và chống chối bỏ."],
      ["Ten users need to communicate in pairs using symmetric encryption. How many unique keys are required?", ["45", "10", "20", "90"], "n(n−1)/2 = 10 × 9 / 2 = 45 khóa. Nếu dùng bất đối xứng thì cần 10 cặp, tức 20 khóa. Số 90 là quên chia hai."]
    ],
    x: ["An encrypted database and its decryption key are stored on the same server. What is the MOST significant weakness?", ["An attacker who compromises the server can decrypt the data", "Encryption and decryption will slow down database queries", "The key will have to be renewed more often than planned", "Backups of the database can no longer be restored elsewhere"], "Khóa để cạnh dữ liệu thì mã hóa gần như vô nghĩa khi máy chủ bị chiếm. Khóa nên lưu trong HSM hoặc dịch vụ quản lý khóa riêng."] },

  { id: "5A7", t: "Public Key Infrastructure", vi: "Hạ tầng khóa công khai",
    sum: "PKI gắn một khóa công khai với một danh tính đã kiểm tra, qua chứng thư số do tổ chức tin cậy ký.",
    pts: [
      "**Certificate authority (CA)** cấp, ký, thu hồi chứng thư. **Registration authority (RA)** kiểm tra danh tính người xin. RA không ký chứng thư.",
      "**Chứng thư số** chứa khóa công khai, danh tính chủ thể, thời hạn, chữ ký của CA. Nó **không chứa khóa bí mật**.",
      "**CRL** là danh sách chứng thư bị thu hồi, cập nhật định kỳ nên có độ trễ. **OCSP** kiểm tra trạng thái gần thời gian thực.",
      "**Certification practice statement (CPS)** mô tả cách CA vận hành và kiểm soát.",
      "**Root CA** nên để offline; CA cấp dưới cấp chứng thư hằng ngày. Khóa bí mật của CA lộ thì mọi chứng thư do nó cấp đều mất tin cậy.",
      "Phải thu hồi ngay khi khóa bí mật lộ hoặc người dùng nghỉ việc. Theo dõi ngày hết hạn để tránh gián đoạn dịch vụ."
    ],
    look: ["Danh mục chứng thư và cảnh báo hết hạn.", "Thời gian từ khi yêu cầu thu hồi tới khi CRL được cập nhật.", "Kiểm soát vật lý và kép với khóa root CA."],
    trap: "Ai kiểm tra danh tính? RA. Ai ký chứng thư? CA. Đề hay hoán đổi hai vai trò này.",
    terms: [["Certificate authority (CA)", "Tổ chức cấp, ký và thu hồi chứng thư số."], ["Registration authority (RA)", "Đơn vị kiểm tra danh tính người xin chứng thư."], ["Certificate revocation list (CRL)", "Danh sách chứng thư đã bị thu hồi trước hạn."], ["OCSP", "Giao thức kiểm tra trạng thái chứng thư trực tuyến."]],
    qs: [
      ["In a public key infrastructure, which entity verifies the identity of a certificate applicant?", ["Registration authority", "Certificate revocation list", "Root certificate", "Key escrow agent"], "RA kiểm tra danh tính rồi chuyển cho CA cấp chứng thư. CRL là danh sách thu hồi, không phải đơn vị; key escrow giữ khóa dự phòng."],
      ["An employee's laptop containing a private key is stolen. What should be done FIRST regarding the certificate?", ["Revoke it", "Renew it for another year", "Publish the private key", "Wait for it to expire"], "Khóa bí mật có thể đã lộ, phải thu hồi chứng thư ngay để người khác không tin chữ ký từ khóa đó nữa."],
      ["What is the MAIN advantage of OCSP over a certificate revocation list?", ["More current revocation status", "Stronger encryption of messages", "Elimination of the certificate authority", "Longer certificate validity"], "OCSP trả lời trạng thái từng chứng thư gần như tức thời, còn CRL chỉ cập nhật theo kỳ. Nó không thay thế CA hay thay đổi độ mạnh mã hóa."]
    ],
    x: ["Which event would have the MOST severe impact on a public key infrastructure?", ["Compromise of the root certificate authority's private key", "Expiration of the certificate of a public-facing web server", "Disclosure of a senior manager's public key to outsiders", "A delay of several days in processing certificate requests"], "Khóa của root CA lộ thì kẻ tấn công ký được chứng thư giả mà mọi người đều tin. Khóa công khai vốn được công bố, nên không phải sự cố."] },

  { id: "5A8", t: "Cloud and Virtualized Environments", vi: "Cloud và ảo hóa",
    sum: "Trách nhiệm được chia theo mô hình dịch vụ, nhưng dữ liệu và quyền truy cập luôn là việc của khách hàng.",
    pts: [
      "**IaaS**: khách hàng lo từ hệ điều hành trở lên. **PaaS**: lo ứng dụng và dữ liệu. **SaaS**: lo dữ liệu, người dùng và cấu hình. **Trách nhiệm về dữ liệu và phân quyền luôn ở khách hàng.**",
      "Mô hình triển khai: public, private, community, hybrid; multicloud là dùng nhiều nhà cung cấp.",
      "Rủi ro lớn: **cấu hình sai** (kho lưu trữ công khai), quyền quá rộng, nhiều khách chung hạ tầng (multitenancy), phụ thuộc nhà cung cấp (lock-in), vị trí dữ liệu.",
      "Ảo hóa: **hypervisor type 1** chạy trực tiếp trên phần cứng, an toàn hơn **type 2** chạy trên hệ điều hành. Chiếm được hypervisor là chiếm mọi máy ảo.",
      "**VM sprawl**: máy ảo tạo ra không kiểm soát, không vá. **VM escape**: thoát từ máy ảo ra hypervisor. Snapshot có thể chứa dữ liệu nhạy cảm.",
      "**Container** dùng chung nhân hệ điều hành; cần quét ảnh (image) và kiểm soát registry."
    ],
    tb: { h: ["Lớp", "IaaS", "PaaS", "SaaS"], r: [["Dữ liệu, người dùng", "Khách hàng", "Khách hàng", "Khách hàng"], ["Ứng dụng", "Khách hàng", "Khách hàng", "Nhà cung cấp"], ["Hệ điều hành", "Khách hàng", "Nhà cung cấp", "Nhà cung cấp"], ["Phần cứng", "Nhà cung cấp", "Nhà cung cấp", "Nhà cung cấp"]] },
    look: ["Ma trận trách nhiệm chung đã được ghi và giao người chưa.", "Công cụ quét cấu hình cloud (CSPM) và kết quả xử lý.", "Truy cập vào giao diện quản trị hypervisor có tách mạng và MFA không."],
    trap: "“Nhà cung cấp cloud lo bảo mật rồi” là sai trong mọi mô hình. Với IaaS, vá hệ điều hành máy ảo là việc của khách hàng.",
    terms: [["Shared responsibility model", "Mô hình phân chia trách nhiệm bảo mật giữa nhà cung cấp cloud và khách hàng."], ["Hypervisor", "Phần mềm tạo và quản lý máy ảo."], ["Vendor lock-in", "Phụ thuộc nhà cung cấp, khó chuyển đi."], ["Multitenancy", "Nhiều khách hàng dùng chung hạ tầng."]],
    qs: [
      ["In an infrastructure as a service model, who is responsible for patching the guest operating system?", ["The customer", "The cloud provider", "The hypervisor vendor", "The Internet service provider"], "Với IaaS, nhà cung cấp lo tới lớp ảo hóa; từ hệ điều hành trở lên là việc của khách hàng. Với PaaS và SaaS thì nhà cung cấp vá."],
      ["A cloud storage container with customer records was found open to the public. The MOST likely root cause is:", ["misconfiguration by the customer", "failure of the provider's physical security", "weakness in the encryption algorithm", "insufficient bandwidth"], "Phần lớn sự cố lộ dữ liệu trên cloud do khách hàng cấu hình quyền sai. An ninh vật lý của nhà cung cấp không liên quan tới quyền công khai."],
      ["Why is the hypervisor a critical component to secure?", ["Its compromise can expose all hosted virtual machines", "It stores the source code of every hosted application", "It is the component that customers configure most often", "It determines how much each customer is charged"], "Hypervisor điều khiển mọi máy ảo chạy trên nó, nên chiếm được là kiểm soát tất cả."]
    ],
    x: ["An organization is concerned about being unable to leave its cloud provider. Which contract element BEST addresses this?", ["Data return in a usable format and transition assistance", "A discount in return for a multiyear commitment", "A guarantee of technical support at any hour", "The provider's right to engage subcontractors"], "Trả dữ liệu ở định dạng dùng được và hỗ trợ chuyển đổi giúp giảm lock-in. Giảm giá nhiều năm còn làm ràng buộc chặt hơn."] },

  { id: "5A9", t: "Mobile, Wireless, and Internet-of-Things Devices", vi: "Thiết bị di động, không dây và IoT",
    sum: "Thiết bị ở ngoài tầm kiểm soát vật lý nên cần quản lý từ xa, mã hóa và tách mạng.",
    pts: [
      "**MDM/UEM**: áp chính sách, bắt buộc mã khóa, cài bản vá, **xóa từ xa (remote wipe)**. **Containerization** tách dữ liệu công ty và cá nhân trên thiết bị BYOD.",
      "**BYOD** cần chính sách: quyền của công ty với thiết bị, quyền riêng tư, hỗ trợ, nghỉ việc.",
      "Wi-Fi: **WPA3** mạnh nhất, WPA2 dùng AES chấp nhận được, **WEP và WPA đã lỗi thời**. Doanh nghiệp nên dùng 802.1X/RADIUS thay vì mật khẩu chung.",
      "Rủi ro: **rogue access point** (điểm truy cập trái phép), **evil twin** (giả mạo), war driving. Ẩn SSID hay lọc MAC không phải bảo vệ thực sự.",
      "**IoT**: mật khẩu mặc định, ít được vá, tài nguyên yếu. Kiểm soát: danh mục, đổi mật khẩu, **phân đoạn mạng**, vòng đời hỗ trợ.",
      "Mạng khách phải tách khỏi mạng nội bộ."
    ],
    look: ["Quét tìm điểm truy cập trái phép.", "Thiết bị mất có được báo và xóa từ xa trong thời hạn không.", "Danh sách IoT, kể cả camera, máy in, thiết bị nhà máy."],
    trap: "Thiết bị di động bị mất: mã hóa bảo vệ dữ liệu tốt hơn remote wipe, vì xóa từ xa cần thiết bị có kết nối mạng.",
    terms: [["Mobile device management (MDM)", "Quản lý tập trung thiết bị di động: chính sách, ứng dụng, xóa từ xa."], ["Rogue access point", "Điểm truy cập không dây gắn vào mạng mà không được phép."], ["Evil twin", "Điểm truy cập giả mạo tên mạng hợp lệ để đánh cắp dữ liệu."], ["BYOD", "Nhân viên dùng thiết bị cá nhân cho công việc."]],
    qs: [
      ["A company laptop with customer data is lost at an airport. Which control BEST protects the data?", ["Full-disk encryption", "An asset tag with a phone number", "A remote wipe command sent the next day", "A screen privacy filter"], "Mã hóa toàn bộ ổ đĩa bảo vệ ngay cả khi máy không nối mạng. Xóa từ xa chỉ chạy khi máy có kết nối và có thể đã quá muộn."],
      ["Which wireless configuration should be of GREATEST concern to an IS auditor?", ["WEP encryption on the corporate network", "WPA3 on the executive network", "A guest network separated from internal systems", "802.1X authentication for employees"], "WEP bị phá trong vài phút nên coi như không bảo vệ. Ba lựa chọn còn lại là thực hành tốt."],
      ["Internet-connected cameras have been installed on the production network with default passwords. What is the BEST recommendation?", ["Change the credentials and move the cameras to a separate segment", "Place the cameras on the guest network and keep the credentials", "Hide the wireless network name that is used by the cameras", "Replace the cameras with a newer model from the same vendor"], "Đổi mật khẩu mặc định loại bỏ lỗ hổng dễ khai thác nhất; tách mạng giới hạn thiệt hại nếu camera bị chiếm. Chuyển mạng mà giữ mật khẩu mặc định, ẩn tên mạng hay mua đời mới đều để nguyên lỗ hổng chính."]
    ],
    x: ["Employees use personal phones for company email. Which approach BEST balances data protection and employee privacy?", ["A managed container that isolates company data", "Full remote wipe of the personal phone on any policy violation", "Continuous recording of the phone's screen", "Allowing access with no controls after training"], "Vùng chứa riêng cho phép công ty kiểm soát và xóa dữ liệu công ty mà không động tới dữ liệu cá nhân. Xóa cả máy hoặc ghi màn hình xâm phạm quyền riêng tư."] },

  { id: "5B1", t: "Security Awareness Training and Programs", vi: "Đào tạo nhận thức an ninh",
    sum: "Con người là mục tiêu tấn công dễ nhất. Chương trình tốt thay đổi hành vi, và đo được sự thay đổi đó.",
    pts: [
      "**Awareness** (nhận thức, cho tất cả), **training** (kỹ năng, theo vai trò), **education** (chuyên sâu, cho người làm an ninh).",
      "Đào tạo khi mới vào, định kỳ hằng năm và khi có mối đe dọa mới. Nội dung theo vai trò: kế toán học về lừa chuyển tiền, lập trình viên học về mã an toàn.",
      "Bao gồm cả nhà thầu và nhân viên tạm thời.",
      "Đo hiệu quả: **tỷ lệ bấm vào email lừa đảo mô phỏng, tỷ lệ báo cáo sự cố**, xu hướng theo thời gian. Số người dự lớp chỉ đo mức tham gia.",
      "Văn hóa không đổ lỗi giúp nhân viên báo sự cố sớm.",
      "Sự ủng hộ của lãnh đạo quyết định thành công."
    ],
    look: ["Nhóm rủi ro cao có được đào tạo riêng không.", "Người bấm nhiều lần trong bài mô phỏng được xử lý thế nào.", "Nhà thầu có nằm trong chương trình không."],
    trap: "Tăng số sự cố được báo cáo sau đào tạo thường là dấu hiệu tốt: người dùng nhận ra và báo nhiều hơn.",
    terms: [["Phishing simulation", "Gửi email lừa đảo giả để đo và rèn phản xạ của nhân viên."], ["Role-based training", "Đào tạo theo vai trò và rủi ro của từng nhóm."]],
    qs: [
      ["Which metric BEST demonstrates the effectiveness of a security awareness program?", ["A declining click rate in simulated phishing tests", "The number of employees who attended training", "The cost of the training material", "The number of posters displayed"], "Tỷ lệ bấm giảm cho thấy hành vi đã thay đổi. Số người dự, chi phí và số áp phích chỉ đo hoạt động."],
      ["After an awareness campaign, the number of suspicious emails reported by staff doubles. This MOST likely indicates that:", ["employees are better at recognizing and reporting threats", "the email filter is no longer blocking malicious messages", "the campaign has confused employees about normal emails", "employees are trying to avoid responsibility for mistakes"], "Báo cáo nhiều hơn là kết quả mong muốn của đào tạo. Muốn kết luận bộ lọc hỏng hay nhân viên bị rối thì cần thêm bằng chứng khác."],
      ["Who should receive security awareness training?", ["All personnel including contractors", "IT staff only", "New employees only", "Managers with system access only"], "Kẻ tấn công nhắm vào bất kỳ ai có quyền truy cập, kể cả nhà thầu. Chỉ đào tạo một nhóm để lại lỗ hổng."]
    ],
    x: ["Finance staff were tricked into paying a fraudulent invoice after an email that appeared to come from the CEO. Which recommendation BEST reduces recurrence?", ["Role-specific training combined with out-of-band verification of payment changes", "A stronger password policy with more frequent changes for all finance staff", "Blocking of all external email messages that are sent to the finance department", "A general reminder about email security in the next company newsletter"], "Lừa đảo qua email giả lãnh đạo khai thác con người và quy trình, nên cần đào tạo đúng vai trò cộng với xác minh qua kênh khác. Mật khẩu mạnh không ngăn được vì không có tài khoản nào bị chiếm."] },

  { id: "5B2", t: "Information System Attack Methods and Techniques", vi: "Phương thức và kỹ thuật tấn công",
    sum: "Nhận ra kiểu tấn công qua mô tả, rồi chọn kiểm soát xử lý đúng nguyên nhân.",
    pts: [
      "**Kỹ thuật xã hội**: phishing (diện rộng), spear phishing (nhắm mục tiêu), whaling (lãnh đạo), vishing (điện thoại), smishing (tin nhắn), pretexting.",
      "**Mã độc**: virus (cần file chủ), worm (tự lan), Trojan (giả phần mềm hữu ích), ransomware (mã hóa đòi tiền), rootkit (ẩn sâu), logic bomb (chờ điều kiện).",
      "**Ứng dụng web**: SQL injection (chèn lệnh SQL, chống bằng **truy vấn tham số hóa** và kiểm tra đầu vào), XSS (chèn script vào trang), CSRF, buffer overflow.",
      "**Mạng**: DoS/DDoS, man-in-the-middle, sniffing, replay, spoofing, DNS poisoning.",
      "**Mật khẩu**: brute force, dictionary, rainbow table (chống bằng salt), password spraying, credential stuffing.",
      "**APT**: tấn công kéo dài, có tổ chức, ẩn lâu. **Zero-day**: khai thác lỗ hổng chưa có bản vá."
    ],
    tb: { h: ["Tấn công", "Kiểm soát chính"], r: [["SQL injection", "Truy vấn tham số hóa, kiểm tra đầu vào"], ["XSS", "Mã hóa đầu ra, kiểm tra đầu vào"], ["Man-in-the-middle", "TLS, xác thực chứng thư"], ["Replay", "Dấu thời gian, nonce"], ["Rainbow table", "Salt khi băm mật khẩu"], ["Credential stuffing", "MFA"]] },
    look: ["Kết quả quét lỗ hổng ứng dụng và thời gian xử lý.", "Mật khẩu được lưu dạng nào, có salt không.", "Kế hoạch ứng phó DDoS với nhà mạng."],
    trap: "Đừng chọn kiểm soát chung chung. SQL injection thì tường lửa mạng không giúp được, vì tấn công đi qua cổng web hợp lệ.",
    terms: [["SQL injection", "Chèn lệnh SQL qua ô nhập để đọc hoặc sửa cơ sở dữ liệu."], ["Spear phishing", "Lừa đảo nhắm vào cá nhân hoặc nhóm cụ thể."], ["Advanced persistent threat (APT)", "Tấn công có chủ đích, kéo dài và khó phát hiện."], ["Zero-day", "Lỗ hổng bị khai thác khi chưa có bản vá."]],
    qs: [
      ["Which control is MOST effective against SQL injection?", ["Parameterized queries", "Network firewall port filtering", "Longer user passwords", "Disk encryption"], "Truy vấn tham số hóa tách dữ liệu khỏi lệnh nên đầu vào không thể trở thành lệnh SQL. Tường lửa cho qua vì lưu lượng web là hợp lệ."],
      ["Malware that spreads across a network without any user action or host file is called a:", ["worm", "virus", "Trojan horse", "logic bomb"], "Worm tự nhân bản và tự lan. Virus cần file chủ; Trojan cần người dùng cài; logic bomb chờ điều kiện để kích hoạt."],
      ["Attackers use passwords leaked from another website to log in to a company's portal. Which control BEST mitigates this attack?", ["Multifactor authentication", "Salting of stored passwords", "Input validation", "Network segmentation"], "Đây là credential stuffing: mật khẩu đúng nhưng bị dùng bởi kẻ khác. MFA chặn được vì kẻ tấn công thiếu yếu tố thứ hai. Salt chỉ bảo vệ kho mật khẩu của chính mình."]
    ],
    x: ["An attacker captures a valid payment message and sends it again to trigger a second payment. Which control BEST prevents this?", ["Unique transaction numbers with time stamps", "Strong encryption of the message content", "A longer key for the digital certificate", "A daily backup of the payment database"], "Đây là tấn công replay. Số giao dịch duy nhất và dấu thời gian giúp từ chối thông điệp trùng. Mã hóa không cản được vì kẻ tấn công chỉ gửi lại nguyên bản mã hóa."] },

  { id: "5B3", t: "Security Testing Tools and Techniques", vi: "Công cụ và kỹ thuật kiểm tra an ninh",
    sum: "Quét lỗ hổng tìm điểm yếu, kiểm thử xâm nhập chứng minh có khai thác được. Luôn phải có phép bằng văn bản.",
    pts: [
      "**Vulnerability scan**: tự động, rộng, nhận diện lỗ hổng đã biết; có báo động giả. **Penetration test**: khai thác thật trong phạm vi cho phép, sâu hơn.",
      "Trước khi thử: **phê duyệt bằng văn bản của ban quản lý**, phạm vi, thời gian, quy tắc, liên hệ khẩn cấp.",
      "Mức thông tin: **black box** (không biết gì), **gray box** (biết một phần), **white box** (biết đầy đủ). **Double blind**: đội an ninh nội bộ cũng không được báo, để thử khả năng phát hiện.",
      "Các giai đoạn: lập kế hoạch → thu thập thông tin → tấn công → báo cáo, dọn dẹp.",
      "Kiểm tra mã: **SAST** xem mã nguồn, **DAST** thử ứng dụng đang chạy, SCA tìm thư viện có lỗ hổng.",
      "**Red team** tấn công, **blue team** phòng thủ, **purple team** phối hợp."
    ],
    tb: { h: ["", "Vulnerability scan", "Penetration test"], r: [["Mục đích", "Liệt kê điểm yếu", "Chứng minh khai thác được"], ["Cách làm", "Chủ yếu tự động", "Người thực hiện, có công cụ"], ["Rủi ro gián đoạn", "Thấp", "Cao hơn"], ["Tần suất", "Thường xuyên", "Định kỳ, sau thay đổi lớn"]] },
    look: ["Thư cho phép kiểm thử và phạm vi.", "Lỗ hổng nghiêm trọng từ lần trước đã được sửa và thử lại chưa.", "Công cụ, tài khoản thử nghiệm có được gỡ sau khi xong không."],
    trap: "Câu hỏi điều quan trọng nhất trước khi kiểm thử xâm nhập: được phép bằng văn bản. Thiếu nó, người thử có thể bị coi là tấn công trái phép.",
    terms: [["Penetration test", "Kiểm thử xâm nhập: mô phỏng tấn công thật trong phạm vi được phép."], ["Vulnerability assessment", "Đánh giá lỗ hổng: nhận diện và xếp hạng điểm yếu."], ["Double-blind test", "Đội phòng thủ không được báo trước về cuộc thử."]],
    qs: [
      ["What is the MOST important requirement before starting an external penetration test?", ["Written authorization from management", "The latest version of the testing tools", "Notice to all customers", "A completed vulnerability scan"], "Không có phép bằng văn bản thì hoạt động này có thể là phạm pháp. Công cụ mới và kết quả quét hữu ích nhưng không phải điều kiện bắt buộc."],
      ["Management wants to know how well its security team detects and responds to a real attack. Which test is MOST suitable?", ["Double-blind penetration test", "White box code review", "Authenticated vulnerability scan", "Review of the security policy"], "Đội an ninh không được báo trước nên phản ứng giống thật. Các lựa chọn khác tìm lỗ hổng, không đo khả năng phát hiện và phản ứng."],
      ["What is the MAIN difference between a vulnerability scan and a penetration test?", ["A penetration test attempts to exploit weaknesses", "A vulnerability scan requires source code", "A penetration test can only be done by employees", "A vulnerability scan always disrupts operations"], "Kiểm thử xâm nhập cố khai thác để chứng minh ảnh hưởng; quét chỉ liệt kê. Quét không cần mã nguồn và hiếm khi làm gián đoạn."]
    ],
    x: ["A penetration test report lists several critical weaknesses. Which follow-up provides the BEST assurance that they were corrected?", ["Retesting of the affected systems", "An email from the system owner confirming the fixes", "An updated network diagram", "A signed purchase order for a new firewall"], "Thử lại là bằng chứng trực tiếp lỗ hổng không còn khai thác được. Lời xác nhận của chủ hệ thống là bằng chứng yếu hơn."] },

  { id: "5B4", t: "Security Monitoring Tools and Techniques", vi: "Công cụ giám sát an ninh",
    sum: "Giám sát hiệu quả khi biết thế nào là bình thường, gom dữ liệu về một chỗ và có người xử lý cảnh báo.",
    pts: [
      "**SIEM** gom và tương quan log; **SOAR** tự động hóa phản ứng theo kịch bản; **UEBA** phát hiện hành vi bất thường; **XDR** kết hợp nhiều nguồn.",
      "**SOC** (security operations center) vận hành giám sát, thường 24/7, có thể thuê ngoài (MSSP).",
      "**False positive**: báo động nhưng không có tấn công. **False negative**: có tấn công nhưng không báo, **nguy hiểm hơn**.",
      "**Honeypot/honeynet**: hệ thống mồi để nghiên cứu và phát hiện kẻ tấn công.",
      "**Threat intelligence**: thông tin về mối đe dọa và dấu hiệu xâm nhập (IoC).",
      "Đo lường: **MTTD** (thời gian phát hiện) và **MTTR** (thời gian phản ứng)."
    ],
    look: ["Hệ thống trọng yếu nào chưa gửi log về SIEM.", "Mẫu cảnh báo mức cao: có được điều tra và đóng đúng không.", "Luật tương quan có được cập nhật theo mối đe dọa mới không."],
    trap: "False negative nghĩa là tấn công lọt qua mà không ai biết. Khi hỏi điều đáng lo nhất của IDS, đó thường là đáp án.",
    terms: [["False negative", "Có tấn công nhưng công cụ không cảnh báo."], ["Honeypot", "Hệ thống mồi để thu hút và quan sát kẻ tấn công."], ["Security operations center (SOC)", "Trung tâm giám sát và phản ứng an ninh."], ["Indicator of compromise (IoC)", "Dấu hiệu cho thấy hệ thống có thể đã bị xâm nhập."]],
    qs: [
      ["Which condition in an intrusion detection system should concern an IS auditor MOST?", ["A high rate of false negatives", "A high rate of false positives", "A large number of rules", "Daily signature updates"], "False negative là tấn công thật không được phát hiện. False positive gây tốn công nhưng ít nhất vẫn có cảnh báo để xem."],
      ["What is the PRIMARY purpose of a honeypot?", ["To attract attackers and learn about their methods", "To keep additional copies of sensitive information", "To balance load between public web servers", "To encrypt traffic between two company sites"], "Honeypot là hệ thống mồi để quan sát kỹ thuật tấn công và phát hiện sớm. Không bao giờ đặt dữ liệu thật vào đó."],
      ["An IS auditor finds that the payment system does not send logs to the SIEM. What is the MAIN risk?", ["Attacks on the payment system may not be detected", "The SIEM will use its licensed capacity too early", "Payments will be processed more slowly at peak", "The SIEM will create duplicate alerts each day"], "Hệ thống trọng yếu nằm ngoài giám sát là điểm mù. Giấy phép và tốc độ thanh toán không liên quan."]
    ],
    x: ["An organization outsources security monitoring to a managed provider. Which item is MOST important to define in the agreement?", ["Responsibilities and time limits for alert notification and escalation", "The operating systems and monitoring tools used by the provider’s analysts", "The number of other customers monitored from the same operations center", "The number of years the provider has offered security monitoring services"], "Cảnh báo không được chuyển đúng người đúng lúc thì giám sát vô ích. Trách nhiệm và thời hạn thông báo phải rõ trong thỏa thuận."] },

  { id: "5B5", t: "Security Incident Response Management", vi: "Ứng phó sự cố an ninh",
    sum: "Chuẩn bị trước, phát hiện, cô lập, loại bỏ, khôi phục, rút kinh nghiệm. Cô lập trước rồi mới loại bỏ.",
    pts: [
      "Các giai đoạn: **preparation → detection and analysis → containment → eradication → recovery → lessons learned**.",
      "Khi nhận tin báo: việc đầu tiên là **xác nhận có đúng là sự cố** và đánh giá mức độ.",
      "Khi đã xác nhận: ưu tiên **cô lập để hạn chế thiệt hại**, đồng thời giữ bằng chứng.",
      "**CSIRT/CIRT** gồm an ninh, IT, pháp lý, truyền thông, nhân sự, lãnh đạo nghiệp vụ.",
      "Thông báo cho cơ quan quản lý và người bị ảnh hưởng theo **thời hạn luật định**; một người phát ngôn duy nhất.",
      "Kế hoạch phải được diễn tập. Sau sự cố, họp rút kinh nghiệm và sửa nguyên nhân gốc."
    ],
    look: ["Tiêu chí phân loại mức độ và người có quyền quyết định.", "Biên bản diễn tập và sự cố thật gần nhất.", "Hành động sau rút kinh nghiệm đã hoàn thành chưa."],
    trap: "“FIRST” khi nghi ngờ có sự cố là xác nhận. “FIRST” khi đã xác nhận là cô lập. Tắt nguồn máy ngay thường sai vì mất bằng chứng trong bộ nhớ.",
    terms: [["Containment", "Cô lập sự cố để ngăn sự cố lan rộng."], ["Eradication", "Loại bỏ nguyên nhân: mã độc, tài khoản bị chiếm, lỗ hổng."], ["CSIRT", "Đội ứng phó sự cố an ninh máy tính."]],
    qs: [
      ["A security analyst confirms that ransomware is active on a file server. What should be done FIRST?", ["Isolate the server from the network", "Restore data from backup", "Prepare a press release", "Conduct a lessons learned meeting"], "Đã xác nhận thì phải cô lập ngay để không lan. Khôi phục trước khi loại bỏ mã độc sẽ khiến dữ liệu khôi phục lại bị mã hóa."],
      ["A user reports unusual pop-ups on a workstation. What is the incident response team's FIRST step?", ["Determine whether an incident has occurred", "Reformat the workstation", "Notify the regulator", "Disconnect the whole office from the Internet"], "Cần xác nhận và đánh giá mức độ trước. Cài lại máy làm mất bằng chứng; báo cơ quan quản lý hoặc ngắt cả văn phòng là quá mức khi chưa xác nhận."],
      ["What is the PRIMARY purpose of a post-incident review?", ["To improve controls and response procedures", "To decide which employees were responsible", "To calculate the overtime paid to the team", "To close the incident record more quickly"], "Mục tiêu là học từ sự cố để ngăn lặp lại và phản ứng tốt hơn. Biến buổi họp thành nơi đổ lỗi khiến người ta giấu thông tin."]
    ],
    x: ["Which finding about an incident response plan should concern an IS auditor MOST?", ["The plan has never been tested", "The plan is stored in both paper and electronic form", "The plan names a single spokesperson", "The plan includes legal and public relations staff"], "Kế hoạch chưa thử thì không biết có chạy được khi cần không. Ba lựa chọn còn lại là thực hành tốt."] },

  { id: "5B6", t: "Evidence Collection and Forensics", vi: "Thu thập bằng chứng và điều tra số",
    sum: "Bằng chứng số chỉ có giá trị khi chứng minh được nó chưa bị thay đổi và ai đã giữ nó trong suốt quá trình.",
    pts: [
      "**Chain of custody**: ghi ai thu, khi nào, ở đâu, chuyển cho ai, cất thế nào. Đứt chuỗi có thể làm bằng chứng không được tòa chấp nhận.",
      "Thứ tự biến mất (**order of volatility**): thanh ghi và bộ nhớ đệm → RAM → kết nối mạng, tiến trình → ổ đĩa → bản sao lưu. Thu cái dễ mất trước.",
      "Làm việc trên **bản sao từng bit (bit-stream image)**, không đụng bản gốc; dùng **write blocker**; so **giá trị băm** để chứng minh giống bản gốc.",
      "Bốn bước: **identify → preserve → analyze → present**.",
      "Chỉ người có kỹ năng mới thu thập; kiểm toán viên không đủ chuyên môn thì gọi chuyên gia.",
      "Tham vấn pháp lý sớm, nhất là khi có thể kiện tụng hoặc liên quan dữ liệu cá nhân."
    ],
    tb: { h: ["Thứ tự thu", "Nguồn", "Vì sao"], r: [["1", "RAM, tiến trình, kết nối", "Mất khi tắt máy"], ["2", "File tạm, log trên máy", "Dễ bị ghi đè"], ["3", "Ổ đĩa", "Ổn định hơn"], ["4", "Bản sao lưu, log tập trung", "Ít thay đổi nhất"]] },
    look: ["Biểu mẫu chuỗi bảo quản có đầy đủ chữ ký và thời gian không.", "Giá trị băm được ghi ngay lúc thu thập không.", "Nơi cất bằng chứng có kiểm soát truy cập không."],
    trap: "Mở file trên máy nghi vấn để “xem thử” đã làm thay đổi dấu thời gian. Đáp án đúng là tạo bản sao rồi phân tích trên bản sao.",
    terms: [["Chain of custody", "Chuỗi bảo quản bằng chứng: hồ sơ ai giữ bằng chứng, từ lúc thu tới lúc trình."], ["Write blocker", "Thiết bị ngăn ghi vào ổ đĩa gốc khi sao chép."], ["Order of volatility", "Thứ tự dễ mất của dữ liệu, quyết định thu cái gì trước."], ["Bit-stream image", "Bản sao từng bit của phương tiện lưu trữ, gồm cả vùng đã xóa."]],
    qs: [
      ["Which is MOST important for digital evidence to be admissible in court?", ["A documented chain of custody", "A printed copy of every file", "Analysis completed within 24 hours", "Approval by the suspect"], "Chuỗi bảo quản chứng minh bằng chứng không bị can thiệp từ lúc thu tới lúc trình. In ra hay làm nhanh không chứng minh được tính nguyên vẹn."],
      ["An investigator arrives at a running computer suspected of being used in an attack. Which data should be captured FIRST?", ["Contents of memory", "Files on the hard disk", "Archived backup tapes", "Printed user manuals"], "RAM mất ngay khi tắt máy nên phải thu trước theo thứ tự dễ mất. Ổ đĩa và bản sao lưu ổn định hơn."],
      ["How can an investigator demonstrate that a forensic copy is identical to the original disk?", ["Compare hash values of both", "Compare the total number of folders", "Open several files from each", "Have two people watch the copying"], "Giá trị băm giống nhau chứng minh nội dung trùng từng bit. Đếm thư mục không đủ; mở file trên bản gốc còn làm thay đổi bằng chứng."]
    ],
    x: ["An internal auditor suspects that files on an employee's computer show evidence of fraud. What is the BEST action to preserve the evidence?", ["Have a qualified specialist create a forensic image of the disk", "Copy the files to a USB drive using the employee's account", "Open each file and record its content", "Ask the employee to email the files"], "Chuyên gia tạo ảnh đĩa bằng write blocker giữ nguyên bản gốc và cả dữ liệu đã xóa. Sao chép thường hoặc mở file làm đổi dấu thời gian; báo cho nhân viên thì bằng chứng có thể bị hủy."] }
  ]
});
