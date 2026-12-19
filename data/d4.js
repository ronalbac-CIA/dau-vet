// Domain 4 – IS Operations and Business Resilience (26%). Nội dung tự biên soạn. Định dạng: xem d1.js.
window.CISA = window.CISA || { domains: [] };
CISA.domains.push({
  n: 4, w: 26, t: "Information Systems Operations and Business Resilience", vi: "Vận hành hệ thống và khả năng phục hồi",
  about: "Hệ thống chạy hằng ngày có ổn định và được kiểm soát không, và khi có sự cố lớn thì doanh nghiệp tiếp tục hoạt động thế nào.",
  parts: { A: "Information Systems Operations – Vận hành", B: "Business Resilience – Phục hồi kinh doanh" },
  topics: [
  { id: "4A1", t: "IT Components", vi: "Các thành phần hạ tầng IT",
    sum: "Nắm đủ về máy chủ, hệ điều hành, mạng và lưu trữ để biết rủi ro và kiểm soát nằm ở đâu.",
    pts: [
      "**Mô hình OSI** 7 lớp: physical, data link, network, transport, session, presentation, application. Switch làm việc ở lớp 2, router ở lớp 3.",
      "**Topology**: star dễ quản lý nhưng thiết bị trung tâm là điểm hỏng; mesh dự phòng tốt nhất, tốn kém nhất.",
      "**LAN, WAN, VPN, SD-WAN**: VPN tạo đường hầm mã hóa qua mạng công cộng.",
      "**Cáp quang** khó nghe lén, ít nhiễu, đi xa. Cáp đồng dễ bị nhiễu và nghe lén hơn.",
      "**Hệ điều hành**: tham số cấu hình và tiện ích đặc quyền có thể bỏ qua kiểm soát ứng dụng, nên phải hạn chế và ghi log.",
      "**RFID, USB, thiết bị ngoại vi**: rủi ro đọc trộm, mất dữ liệu, mã độc."
    ],
    tb: { h: ["Thiết bị", "Lớp OSI", "Chức năng"], r: [["Hub/repeater", "1", "Phát lại tín hiệu tới mọi cổng"], ["Switch", "2", "Chuyển khung tin theo địa chỉ MAC"], ["Router", "3", "Chuyển gói tin giữa các mạng theo IP"], ["Gateway", "Tới 7", "Chuyển đổi giữa giao thức khác nhau"]] },
    look: ["Điểm hỏng đơn lẻ (single point of failure) trên sơ đồ mạng.", "Ai được dùng tiện ích hệ thống đặc quyền.", "Phần cứng có được bảo trì đúng lịch nhà sản xuất không."],
    trap: "Hub gửi dữ liệu tới mọi cổng nên dễ bị nghe lén; switch chỉ gửi tới cổng đích. Đề có thể hỏi cách giảm rủi ro nghe lén trong mạng nội bộ.",
    terms: [["Single point of failure", "Điểm hỏng đơn lẻ làm ngừng cả hệ thống."], ["OSI model", "Mô hình 7 lớp mô tả truyền thông mạng."], ["Virtual private network (VPN)", "Mạng riêng ảo, mã hóa kết nối qua mạng công cộng."]],
    qs: [
      ["Which network topology provides the GREATEST redundancy?", ["Full mesh", "Star", "Bus", "Ring"], "Mesh đầy đủ nối mọi nút với nhau nên hỏng một đường vẫn còn đường khác. Star phụ thuộc thiết bị trung tâm; bus và ring dễ bị ảnh hưởng khi đứt một đoạn."],
      ["Why should access to privileged system utilities be strictly limited?", ["They can bypass application-level controls", "They use a large amount of disk space", "They are usually open source", "They require frequent user training"], "Tiện ích đặc quyền sửa được dữ liệu và chương trình mà không qua kiểm soát của ứng dụng. Dung lượng hay giấy phép không phải rủi ro kiểm soát."],
      ["Which device forwards packets between different networks based on IP addresses?", ["Router", "Switch", "Hub", "Repeater"], "Router làm việc ở lớp mạng và định tuyến theo địa chỉ IP. Switch dùng địa chỉ MAC ở lớp 2; hub và repeater chỉ phát lại tín hiệu."]
    ],
    x: ["All branch offices connect to headquarters through one network device with no spare. The IS auditor should be MOST concerned about:", ["a single point of failure", "excessive network segmentation", "duplicate IP addresses", "unused bandwidth"], "Thiết bị duy nhất hỏng là mọi chi nhánh mất kết nối. Đây là điểm hỏng đơn lẻ, cần thiết bị hoặc đường truyền dự phòng."] },

  { id: "4A2", t: "IT Asset Management", vi: "Quản lý tài sản IT",
    sum: "Không bảo vệ được thứ mình không biết mình có. Danh mục tài sản là nền của an ninh, giấy phép và vận hành.",
    pts: [
      "Mỗi tài sản cần: mã nhận diện, vị trí, **chủ sở hữu**, mức quan trọng, phân loại, tình trạng.",
      "Vòng đời: mua → nhập kho và gắn thẻ → triển khai → bảo trì → **thu hồi, xóa dữ liệu, thanh lý**.",
      "**Quản lý giấy phép phần mềm**: so số đã cài với số được cấp phép; công cụ quét tự động là cách hiệu quả nhất. Rủi ro gồm phạt bản quyền và mã độc từ phần mềm lậu.",
      "Đối chiếu danh mục với thực tế bằng cả hai hướng: từ sổ ra hiện vật (tồn tại) và từ hiện vật vào sổ (đầy đủ).",
      "Tài sản trên cloud thay đổi liên tục, nên cần gắn thẻ và kiểm kê tự động."
    ],
    look: ["Chọn mẫu hiện vật và tìm trong danh mục để kiểm tính đầy đủ.", "Biên bản xóa dữ liệu trước khi thanh lý thiết bị.", "Phần mềm được cài mà không có trong danh sách cho phép."],
    trap: "Kiểm từ sổ ra hiện vật chỉ chứng minh tài sản trong sổ có tồn tại. Muốn tìm tài sản chưa ghi sổ phải đi từ hiện vật vào sổ.",
    terms: [["Asset inventory", "Danh mục tài sản, nền cho quản lý an ninh và giấy phép."], ["Software license compliance", "Tuân thủ giấy phép: số cài đặt không vượt số được cấp."]],
    qs: [
      ["What is the MOST effective way to detect unlicensed software on employee computers?", ["Automated scanning compared with license records", "An annual reminder about the software policy", "A license clause in each employment contract", "A review of software purchase invoices"], "Quét tự động rồi so với hồ sơ giấy phép cho thấy chính xác cái gì đang được cài. Nhắc nhở và điều khoản hợp đồng chỉ mang tính phòng ngừa; hóa đơn không cho biết máy nào cài gì."],
      ["An IS auditor selects laptops found on employees' desks and traces them to the asset register. This test is designed to verify:", ["completeness of the register", "existence of the recorded assets", "valuation of the assets", "depreciation rates"], "Đi từ hiện vật vào sổ để xem có tài sản nào chưa được ghi, tức là tính đầy đủ. Đi từ sổ ra hiện vật mới kiểm tra sự tồn tại."],
      ["Which asset attribute is MOST important for assigning accountability for protection?", ["Designated owner", "Serial number", "Purchase date", "Supplier name"], "Chủ sở hữu là người chịu trách nhiệm về bảo vệ tài sản. Số sê-ri, ngày mua và nhà cung cấp chỉ để nhận diện và theo dõi."]
    ],
    x: ["An organization donates old computers to a school. Which control is MOST important before the donation?", ["Verified sanitization of storage media", "Removal of asset tags", "Approval from the original supplier", "Installation of the latest operating system"], "Ổ đĩa có thể còn dữ liệu nhạy cảm, nên phải xóa an toàn và có biên bản xác nhận. Gỡ thẻ tài sản hay cài hệ điều hành mới không loại bỏ được dữ liệu."] },

  { id: "4A3", t: "Job Scheduling and Production Process Automation", vi: "Lịch chạy tác vụ và tự động hóa",
    sum: "Tác vụ tự động cần lịch được duyệt, thứ tự phụ thuộc đúng, cảnh báo khi lỗi và kiểm soát người thay đổi lịch.",
    pts: [
      "Phần mềm lập lịch giúp giảm lỗi thao tác tay, thiết lập phụ thuộc giữa các tác vụ và lưu nhật ký chạy.",
      "Kiểm soát: chỉ người được phép mới thêm hoặc sửa lịch; thay đổi lịch đi qua quản lý thay đổi.",
      "Tác vụ lỗi phải có **cảnh báo, người xử lý, và ghi nhận việc chạy lại**. Chạy lại có thể gây trùng giao dịch nếu không kiểm soát.",
      "Ưu tiên tác vụ quan trọng và cửa sổ xử lý ban đêm (batch window).",
      "**RPA và bot** dùng tài khoản riêng, quyền tối thiểu, có chủ sở hữu và được quản lý như người dùng đặc quyền."
    ],
    look: ["Nhật ký tác vụ lỗi và bằng chứng xử lý.", "Danh sách người có quyền sửa lịch.", "Tài khoản bot có dùng chung mật khẩu với người thật không."],
    trap: "Khi kiểm tra xem tác vụ có được xử lý lỗi đúng không, bằng chứng tốt nhất là nhật ký chạy và phiếu xử lý, không phải quy trình viết sẵn.",
    terms: [["Job scheduling", "Lập lịch chạy tác vụ theo thời gian và điều kiện phụ thuộc."], ["Robotic process automation (RPA)", "Tự động hóa thao tác lặp lại bằng phần mềm robot."]],
    qs: [
      ["A nightly interface job failed three times last month and no one noticed. Which control would be MOST effective?", ["Automatic failure alerts assigned to a responsible operator", "A monthly report on processor usage during the batch window", "A procedure that requires operators to run the job manually", "A longer batch window that leaves time for delayed jobs"], "Cảnh báo tự động tới người có trách nhiệm giúp phát hiện và xử lý ngay. Chạy tay dễ sai hơn; kéo dài cửa sổ xử lý không giúp phát hiện lỗi."],
      ["Which is the GREATEST risk when a failed batch payment job is rerun without proper controls?", ["Transactions may be processed twice", "The job log will become longer", "The operator will need more training", "The batch window will start earlier"], "Nếu lần chạy đầu đã xử lý một phần, chạy lại có thể thanh toán trùng. Cần điểm khởi động lại (restart point) và đối chiếu."],
      ["How should access be granted to a software robot that posts invoices?", ["A unique account with only the permissions it needs", "The credentials of the accounts payable manager", "A shared administrator account", "Any account that is currently unused"], "Tài khoản riêng với quyền tối thiểu giúp truy trách nhiệm và giới hạn thiệt hại. Dùng tài khoản của quản lý hay tài khoản chung làm mất khả năng truy vết."]
    ],
    x: ["An IS auditor wants evidence that production jobs run only as authorized. Which is the BEST source?", ["Comparison of actual job logs with the approved schedule", "The job scheduling policy approved by IT management", "An interview with the manager of computer operations", "The vendor documentation for the scheduling software"], "So nhật ký chạy thực tế với lịch đã duyệt cho thấy tác vụ lạ hoặc bị bỏ sót. Chính sách, phỏng vấn và tài liệu công cụ chỉ nói điều nên xảy ra."] },

  { id: "4A4", t: "System Interfaces", vi: "Giao diện giữa các hệ thống",
    sum: "Dữ liệu đi qua giao diện phải đầy đủ, chính xác, được bảo vệ và chỉ đến từ nguồn được phép.",
    pts: [
      "Ba kiểu: **system-to-system**, **partner-to-partner**, **person-to-person** (gửi file qua email, kiểu khó kiểm soát nhất).",
      "Rủi ro chính: mất hoặc trùng dữ liệu, sai khi chuyển đổi, bị sửa hoặc đọc trộm trên đường truyền.",
      "Kiểm soát: đối chiếu **số bản ghi và tổng kiểm soát** giữa hệ thống gửi và nhận, mã hóa, xác thực hai bên, xử lý ngoại lệ, nhật ký.",
      "**EDI** trao đổi chứng từ theo chuẩn; cần xác thực đối tác và xác nhận đã nhận (functional acknowledgment).",
      "**API** cần xác thực, phân quyền, giới hạn tần suất, quản lý phiên bản và danh mục.",
      "**Managed file transfer (MFT)** tập trung hóa việc truyền file, thay cho các script rời rạc."
    ],
    look: ["Có danh mục giao diện với chủ sở hữu và mức quan trọng không.", "Đối chiếu có chạy hằng ngày và chênh lệch có được xử lý không.", "Tài khoản kết nối có quyền quá rộng không."],
    trap: "Mã hóa bảo vệ tính bí mật trên đường truyền, không chứng minh dữ liệu đã đến đầy đủ. Câu hỏi về tính đầy đủ thì chọn đối chiếu tổng kiểm soát.",
    terms: [["Electronic data interchange (EDI)", "Trao đổi chứng từ điện tử theo chuẩn giữa các đối tác."], ["Functional acknowledgment", "Thông điệp xác nhận đã nhận chứng từ EDI."], ["Application programming interface (API)", "Giao diện để các hệ thống gọi chức năng của nhau."]],
    qs: [
      ["Which control BEST ensures that all sales records are transferred from the store system to the general ledger?", ["Reconciliation of record counts and amounts between both systems", "Encryption of the files during transmission between the systems", "Use of a dedicated communication line between the two systems", "Restriction of update access to the general ledger application"], "Đối chiếu số bản ghi và số tiền chứng minh tính đầy đủ và chính xác. Mã hóa và đường truyền riêng bảo vệ bí mật; hạn chế truy cập không cho biết dữ liệu có bị thiếu."],
      ["In an EDI environment, what is the PRIMARY purpose of a functional acknowledgment?", ["To confirm that the message was received by the trading partner", "To authorize payment of the invoice included in the message", "To confirm that the trading partner accepts the order terms", "To encrypt the purchase order before it leaves the network"], "Xác nhận chức năng cho người gửi biết thông điệp đã tới và đọc được về cú pháp. Nó không có nghĩa đối tác chấp nhận nội dung hay đồng ý thanh toán."],
      ["An IS auditor learns that customer data is sent to a partner as an email attachment. What is the BEST recommendation?", ["Move the exchange to a secured and monitored file transfer solution", "Compress the attachment and protect it with a short password", "Send the file outside working hours when traffic is low", "Ask the partner to delete the emails after each file is processed"], "Giải pháp truyền file được quản lý cho phép mã hóa, xác thực, ghi nhật ký và theo dõi lỗi. Mật khẩu ngắn dễ bị dò ra; đổi giờ gửi hay xóa email sau khi nhận không bảo vệ dữ liệu trên đường truyền."]
    ],
    x: ["A public API that returns order details lets any authenticated customer view other customers' orders by changing the order number. Which control is missing?", ["Authorization check for each requested record", "Encryption of traffic to and from the API", "A stronger password policy for customers", "A limit on the number of calls per minute"], "Người dùng đã xác thực nhưng hệ thống không kiểm tra họ có quyền với bản ghi đó hay không. Đây là thiếu phân quyền mức đối tượng. Mã hóa và mật khẩu mạnh không sửa được; giới hạn tần suất chỉ làm chậm việc dò số đơn hàng."] },

  { id: "4A5", t: "Shadow IT and End-User Computing", vi: "Shadow IT và tính toán của người dùng cuối",
    sum: "Bảng tính và ứng dụng do người dùng tự làm hoặc tự mua thường nằm ngoài kiểm soát của IT, nhưng lại có thể ảnh hưởng tới quyết định lớn.",
    pts: [
      "**End-user computing (EUC)**: người dùng tự xây công cụ, ví dụ bảng tính, Access, báo cáo BI, low-code. **Shadow IT**: phần mềm, dịch vụ cloud dùng mà IT không biết hoặc không duyệt.",
      "Rủi ro EUC: công thức sai, không quản lý phiên bản, không thử nghiệm, không sao lưu, phụ thuộc một người, quyền truy cập lỏng.",
      "Cách làm đúng: **lập danh mục → xếp mức quan trọng → áp dụng kiểm soát tương xứng** cho công cụ trọng yếu.",
      "Kiểm soát cho bảng tính trọng yếu: khóa công thức, quản lý phiên bản, người khác soát xét, lưu ở thư mục được sao lưu và phân quyền.",
      "Phát hiện shadow IT: phân tích lưu lượng mạng, **CASB**, soát chi phí thẻ công ty.",
      "Cấm hoàn toàn thường không hiệu quả; cần hiểu nhu cầu và có lựa chọn được duyệt."
    ],
    look: ["Bảng tính nào nuôi số liệu vào báo cáo tài chính.", "Dịch vụ cloud nào xuất hiện trong lưu lượng mạng nhưng không có trong danh mục.", "Người tạo công cụ nghỉ việc thì ai duy trì."],
    trap: "Kiến nghị đầu tiên với EUC thường là lập danh mục và đánh giá rủi ro, không phải cấm bảng tính.",
    terms: [["End-user computing (EUC)", "Công cụ do người dùng nghiệp vụ tự phát triển."], ["Shadow IT", "Công nghệ được sử dụng mà bộ phận IT không biết hoặc không phê duyệt."], ["Cloud access security broker (CASB)", "Điểm kiểm soát giữa người dùng và dịch vụ cloud."]],
    qs: [
      ["A complex spreadsheet built by one analyst is used to calculate loan loss provisions. The GREATEST concern is:", ["undetected formula errors affecting financial reporting", "slow calculation because of the size of the file", "the analyst using a different office software version", "duplicate copies taking up space on the file server"], "Công thức sai mà không ai soát có thể làm sai báo cáo tài chính. Tốc độ, phiên bản phần mềm và dung lượng lưu trữ là vấn đề nhỏ hơn nhiều."],
      ["What should management do FIRST to address the risk of user-developed applications?", ["Create an inventory and rank applications by criticality", "Prohibit the use of spreadsheets for business reporting", "Transfer all user applications to the IT department", "Purchase additional storage for backups of user files"], "Cần biết có những gì và cái nào quan trọng thì mới áp dụng kiểm soát tương xứng. Cấm hoàn toàn không thực tế và người dùng sẽ lách."],
      ["Which method is MOST effective for identifying unapproved cloud services in use?", ["Analysis of outbound network traffic", "Review of the approved software list", "Inspection of the data center", "A survey of the IT department"], "Lưu lượng ra ngoài cho thấy dịch vụ thực sự đang được dùng. Danh sách đã duyệt và bộ phận IT theo định nghĩa không biết về shadow IT."]
    ],
    x: ["A department uses an unapproved online tool to share contracts with clients because the approved tool is too slow. The BEST long-term response is to:", ["assess the business need and provide an approved solution that meets it", "block the tool immediately and remind employees of the existing policy", "allow the tool because the department has accepted the risk informally", "begin disciplinary action against the employees who shared the contracts"], "Chặn mà không giải quyết nhu cầu thì người dùng tìm cách khác. Cho phép không điều kiện thì bỏ qua rủi ro. Giải pháp bền vững là đáp ứng nhu cầu bằng công cụ được kiểm soát."] },

  { id: "4A6", t: "Systems Availability and Capacity Management", vi: "Tính sẵn sàng và quản lý năng lực",
    sum: "Theo dõi mức sử dụng để mở rộng đúng lúc, và dùng dự phòng để một hỏng hóc không làm dừng dịch vụ.",
    pts: [
      "**Capacity management** dự báo nhu cầu từ kế hoạch kinh doanh và xu hướng sử dụng, tránh cả thiếu lẫn thừa.",
      "**Availability** = thời gian hoạt động / tổng thời gian cam kết. **MTBF** là thời gian trung bình giữa hai lần hỏng (càng lớn càng tốt). **MTTR** là thời gian trung bình để sửa (càng nhỏ càng tốt).",
      "Dự phòng: **clustering**, **load balancing**, nguồn điện kép, đường truyền kép.",
      "**RAID**: 0 chia dữ liệu, nhanh, không dự phòng; 1 nhân đôi; 5 chịu được một ổ hỏng; 6 chịu được hai ổ hỏng; 10 kết hợp nhân đôi và chia.",
      "RAID bảo vệ khỏi hỏng ổ đĩa, **không thay thế sao lưu**: dữ liệu bị xóa hoặc mã hóa thì các ổ đều mất như nhau.",
      "Bảo trì phòng ngừa theo khuyến nghị của nhà sản xuất."
    ],
    tb: { h: ["RAID", "Chịu hỏng", "Ghi chú"], r: [["0", "Không", "Chỉ tăng tốc"], ["1", "1 ổ trong mỗi cặp", "Mất một nửa dung lượng"], ["5", "1 ổ", "Cần ít nhất 3 ổ"], ["6", "2 ổ", "Cần ít nhất 4 ổ"]] },
    look: ["Dự báo năng lực có lấy kế hoạch kinh doanh làm đầu vào không.", "Ngưỡng cảnh báo và hành động khi vượt ngưỡng.", "Thời gian ngừng thực tế so với SLA."],
    trap: "RAID 0 có chữ “redundant” trong tên nhưng không có dự phòng. Hỏng một ổ là mất hết.",
    terms: [["Mean time between failures (MTBF)", "Thời gian trung bình giữa hai lần hỏng."], ["Mean time to repair (MTTR)", "Thời gian trung bình để sửa chữa."], ["Load balancing", "Phân chia tải cho nhiều máy chủ để tăng hiệu năng và tính sẵn sàng."]],
    qs: [
      ["Which RAID level provides NO fault tolerance?", ["RAID 0", "RAID 1", "RAID 5", "RAID 6"], "RAID 0 chỉ chia dữ liệu ra nhiều ổ để tăng tốc. RAID 1 nhân đôi; RAID 5 chịu hỏng một ổ; RAID 6 chịu hỏng hai ổ."],
      ["Which is the MOST important input for IT capacity planning?", ["Forecast business growth and workload", "Average age of the current servers", "Number of incidents closed last year", "Discounts offered by server vendors"], "Năng lực phải đáp ứng nhu cầu tương lai của doanh nghiệp. Nếu chỉ nhìn hiện tại thì hệ thống dễ thiếu khi kinh doanh mở rộng."],
      ["An administrator states that backups are unnecessary because the database uses RAID 10. The IS auditor should respond that:", ["RAID does not protect against deletion, corruption or ransomware", "RAID 10 does not protect against the failure of a single disk", "RAID 5 should be used together with RAID 10 to replace backups", "RAID is suitable only for systems that do not store business data"], "RAID chỉ chịu được hỏng ổ đĩa. Dữ liệu bị xóa, hỏng hoặc bị mã hóa sẽ được ghi lên mọi ổ ngay lập tức, nên vẫn cần bản sao lưu riêng."]
    ],
    x: ["Service A has an MTBF of 1,000 hours and an MTTR of 10 hours. Service B has an MTBF of 500 hours and an MTTR of 1 hour. Which statement is correct?", ["Service B has higher availability", "Service A has higher availability", "Both services have equal availability", "Availability cannot be estimated from these figures"], "Sẵn sàng = MTBF / (MTBF + MTTR). A = 1000/1010 ≈ 99,0%. B = 500/501 ≈ 99,8%. B hỏng thường hơn nhưng sửa rất nhanh nên sẵn sàng cao hơn."] },

  { id: "4A7", t: "Problem and Incident Management", vi: "Quản lý sự cố và vấn đề",
    sum: "Quản lý sự cố khôi phục dịch vụ nhanh nhất. Quản lý vấn đề tìm nguyên nhân gốc để không lặp lại.",
    pts: [
      "**Incident**: gián đoạn hoặc giảm chất lượng dịch vụ. Mục tiêu là **khôi phục nhanh**, có thể bằng cách tạm thời (workaround).",
      "**Problem**: nguyên nhân gốc của một hoặc nhiều sự cố. Mục tiêu là **ngăn tái diễn**. **Known error** là vấn đề đã biết nguyên nhân nhưng chưa sửa dứt điểm.",
      "Phân loại theo **tác động và mức khẩn** để ra độ ưu tiên; có quy trình leo thang (escalation) khi quá thời gian.",
      "Bộ phận hỗ trợ (help desk) ghi nhận mọi sự cố; phân tích xu hướng giúp phát hiện vấn đề.",
      "Ưu tiên phải do tác động tới kinh doanh quyết định, không phải ai gọi to hơn."
    ],
    tb: { h: ["", "Incident management", "Problem management"], r: [["Mục tiêu", "Khôi phục dịch vụ", "Loại bỏ nguyên nhân gốc"], ["Tính chất", "Phản ứng", "Phân tích, chủ động"], ["Kết quả", "Dịch vụ chạy lại", "Thay đổi để không lặp lại"]] },
    look: ["Sự cố quá hạn chưa được leo thang.", "Sự cố giống nhau lặp lại mà không mở hồ sơ vấn đề.", "Sự cố có được đóng với xác nhận của người dùng không."],
    trap: "Khởi động lại máy chủ làm dịch vụ chạy lại là incident management. Tìm vì sao máy chủ treo hằng tuần là problem management.",
    terms: [["Incident", "Sự kiện làm gián đoạn hoặc giảm chất lượng dịch vụ."], ["Problem", "Nguyên nhân gốc chưa biết của sự cố."], ["Escalation", "Chuyển lên cấp cao hơn khi không xử lý được đúng hạn."]],
    qs: [
      ["The PRIMARY objective of incident management is to:", ["restore normal service as quickly as possible", "identify the root cause of recurring failures", "update the configuration management database", "measure the performance of support staff"], "Quản lý sự cố ưu tiên khôi phục dịch vụ. Tìm nguyên nhân gốc là mục tiêu của quản lý vấn đề."],
      ["The same application outage has been resolved by restarting the server every Monday for two months. What should the IS auditor recommend?", ["Open a problem record and perform root cause analysis", "Automate the restart so that it runs before users log in", "Exclude the planned restart from availability reports", "Assign an additional operator to the Monday morning shift"], "Sự cố lặp lại cần chuyển sang quản lý vấn đề để tìm nguyên nhân gốc. Tự động khởi động lại chỉ che triệu chứng."],
      ["What should PRIMARILY determine the priority of an incident?", ["Business impact and urgency", "The order in which it was reported", "The seniority of the caller", "The technician's area of interest"], "Ưu tiên dựa trên tác động tới kinh doanh và mức khẩn. Theo thứ tự gọi hay chức vụ người gọi có thể khiến sự cố nghiêm trọng bị xử lý sau."]
    ],
    x: ["An IS auditor reviewing help desk records notices that many high-priority incidents exceeded their target resolution time without further action. Which control weakness does this indicate?", ["Inadequate escalation procedures", "Excessive network capacity", "Insufficient data classification", "Lack of software escrow"], "Quá hạn mà không có hành động tiếp cho thấy quy trình leo thang thiếu hoặc không được thực hiện. Ba lựa chọn khác không liên quan tới xử lý sự cố."] },

  { id: "4A8", t: "IT Change, Configuration, and Patch Management", vi: "Quản lý thay đổi, cấu hình và bản vá",
    sum: "Mọi thay đổi phải được yêu cầu, đánh giá, duyệt, thử, triển khai và ghi lại. Thay đổi khẩn cấp vẫn phải duyệt, chỉ là duyệt sau.",
    pts: [
      "Quy trình: yêu cầu → đánh giá ảnh hưởng → **phê duyệt** (chủ hệ thống, CAB) → phát triển và thử → người dùng chấp nhận → triển khai bởi người độc lập → cập nhật tài liệu.",
      "**Emergency change**: được làm ngay bằng tài khoản khẩn cấp có ghi log, sau đó **phải soát xét và phê duyệt bổ sung** trong thời hạn ngắn.",
      "**Configuration management database (CMDB)** ghi thành phần và quan hệ, giúp đánh giá ảnh hưởng.",
      "**Patch management**: nhận thông báo → đánh giá rủi ro → **thử nghiệm** → triển khai theo ưu tiên → xác nhận đã cài.",
      "Không vá được ngay thì dùng kiểm soát bù: cô lập mạng, tắt dịch vụ, tăng giám sát.",
      "Kiểm tra thay đổi trái phép bằng cách so phiên bản chạy thật với bản được duyệt."
    ],
    look: ["Chọn mẫu từ thay đổi thực tế trong hệ thống, rồi tìm phê duyệt.", "Tỷ lệ thay đổi khẩn cấp cao bất thường.", "Danh sách máy chưa vá và lý do."],
    trap: "Thay đổi khẩn cấp không cần duyệt trước là chấp nhận được. Không có duyệt và soát xét sau mới là phát hiện.",
    terms: [["Change advisory board (CAB)", "Hội đồng tư vấn đánh giá và ưu tiên thay đổi."], ["Emergency change", "Thay đổi khẩn cấp, làm trước và duyệt bổ sung sau."], ["CMDB", "Cơ sở dữ liệu cấu hình, ghi thành phần và quan hệ giữa chúng."]],
    qs: [
      ["A programmer applied an emergency fix to production at night. Which control is MOST important afterward?", ["Prompt review and approval of the change with documentation", "Removal of the fix until the next scheduled release window", "Disciplinary action against the programmer for bypassing control", "A full regression test of all systems in the data center"], "Thay đổi khẩn cấp được làm trước nhưng phải được soát xét, duyệt và ghi lại ngay sau đó. Gỡ bản sửa sẽ làm sự cố trở lại."],
      ["A critical security patch has been released for a production database. What should be done BEFORE deploying it?", ["Test the patch in a non-production environment", "Wait for feedback from other customers for six months", "Disable all user accounts until the patch is installed", "Upgrade the database server to the latest hardware"], "Bản vá có thể gây lỗi ứng dụng nên phải thử trước. Chờ quá lâu khiến lỗ hổng trọng yếu bị khai thác; hai lựa chọn còn lại không cần thiết."],
      ["An IS auditor notes that 60 percent of changes last quarter were classified as emergency. The MOST likely implication is that:", ["the emergency process is being used to bypass normal controls", "the change process is efficient and responds quickly to users", "users are satisfied with the time taken to deliver changes", "the testing environment has more capacity than it needs"], "Tỷ lệ khẩn cấp quá cao cho thấy người ta dùng đường tắt để tránh duyệt và thử nghiệm, hoặc hệ thống rất kém ổn định. Cả hai đều cần tìm hiểu thêm."]
    ],
    x: ["A vendor no longer allows patching of a medical device that runs on the hospital network. Which is the BEST compensating control?", ["Isolate the device on a restricted network segment and monitor it", "Accept the risk informally because the device cannot be changed", "Install the patch anyway and inform the vendor after testing", "Allow access only to users who have signed a security policy"], "Không vá được thì giảm khả năng bị tấn công bằng cô lập mạng và giám sát. Tự vá có thể làm hỏng thiết bị y tế; chấp nhận rủi ro mà không ghi lại và phê duyệt là sai quy trình."] },

  { id: "4A9", t: "Operational Log Management", vi: "Quản lý nhật ký vận hành",
    sum: "Nhật ký chỉ có giá trị khi được ghi đủ, đồng bộ thời gian, bảo vệ khỏi sửa đổi và có người xem.",
    pts: [
      "Nên ghi: đăng nhập thành công và thất bại, thay đổi quyền, hành động đặc quyền, thay đổi cấu hình, truy cập dữ liệu nhạy cảm.",
      "Gửi log về **máy chủ tập trung** mà quản trị viên hệ thống nguồn không sửa được; dùng lưu trữ ghi một lần (WORM).",
      "**Đồng bộ thời gian (NTP)** để ghép sự kiện giữa nhiều hệ thống.",
      "Thời hạn lưu theo luật, nhu cầu điều tra và chi phí.",
      "**SIEM** gom, tương quan và cảnh báo. Ngưỡng phải được tinh chỉnh để giảm cảnh báo giả.",
      "Log chứa dữ liệu nhạy cảm thì cũng phải được bảo vệ; không ghi mật khẩu."
    ],
    look: ["Quản trị viên có tắt hoặc xóa được log của chính mình không.", "Bằng chứng soát xét log: ai, khi nào, xử lý gì.", "Đồng hồ các hệ thống có lệch nhau không."],
    trap: "Bật log mà không ai xem thì gần như không có kiểm soát phát hiện. Đề hay cho tình huống log đầy đủ nhưng không được soát xét.",
    terms: [["Audit trail", "Dấu vết kiểm toán: chuỗi ghi nhận cho phép dựng lại sự kiện."], ["SIEM", "Hệ thống gom và phân tích tương quan nhật ký bảo mật."], ["Network Time Protocol (NTP)", "Giao thức đồng bộ thời gian giữa các hệ thống."]],
    qs: [
      ["Which is the BEST way to protect system logs from alteration by administrators?", ["Send logs in real time to a separate server the administrators cannot modify", "Store the logs in a hidden and compressed folder on the same production server", "Require administrators to sign a statement that they will not change the logs", "Print a summary of the logs every quarter and keep it in a locked cabinet"], "Tách log sang máy chủ khác ngoài quyền của họ ngăn được việc xóa dấu vết. Thư mục ẩn không cản được quản trị viên; cam kết không phải kiểm soát kỹ thuật; in theo quý thì đã quá muộn."],
      ["During an investigation, events from several systems cannot be placed in order. Which control was MOST likely missing?", ["Clock synchronization", "Log compression", "Data classification", "Disk mirroring"], "Đồng hồ không đồng bộ thì không thể ghép thứ tự sự kiện. Nén log và nhân đôi ổ đĩa không liên quan tới thời gian."],
      ["An organization logs all privileged activity but nobody reviews the logs. What is the MAIN consequence?", ["Unauthorized activity may go undetected", "Log files will gradually become inaccurate", "Privileged users will lose their access", "System clocks will no longer be aligned"], "Log không được soát xét thì không có tác dụng phát hiện kịp thời. Dữ liệu log vẫn đúng và quyền vẫn còn, chỉ là không ai biết điều bất thường."]
    ],
    x: ["A newly installed SIEM produces thousands of alerts a day, and analysts have begun to ignore them. What is the BEST recommendation?", ["Tune the correlation rules and thresholds based on risk", "Turn off alerts for the systems that generate the most", "Reduce the log retention period to limit the volume", "Assign the alerts to operators on the night shift"], "Quá nhiều cảnh báo giả khiến cảnh báo thật bị bỏ qua. Tinh chỉnh quy tắc theo rủi ro giúp tập trung vào sự kiện quan trọng. Hệ thống sinh nhiều cảnh báo nhất có thể là hệ thống trọng yếu, tắt đi là bỏ mất kiểm soát."] },

  { id: "4A10", t: "IT Service Level Management", vi: "Quản lý mức dịch vụ",
    sum: "SLA ghi rõ dịch vụ, mức cam kết, cách đo và hậu quả khi không đạt. OLA là cam kết nội bộ để giữ được SLA.",
    pts: [
      "**SLA** (service level agreement): thỏa thuận giữa nhà cung cấp và khách hàng về mức dịch vụ. **OLA** (operational level agreement): thỏa thuận giữa các nhóm nội bộ. **Underpinning contract**: hợp đồng với bên ngoài hỗ trợ SLA.",
      "SLA tốt: viết bằng **ngôn ngữ của người dùng**, chỉ số đo được, cách đo, báo cáo, phạt, quy trình xem xét lại.",
      "Yêu cầu dịch vụ phải xuất phát từ nhu cầu kinh doanh.",
      "Công cụ giám sát: báo cáo sẵn sàng, báo cáo ngoại lệ, nhật ký vận hành, báo cáo của help desk.",
      "Xem xét SLA định kỳ khi nhu cầu hoặc công nghệ thay đổi."
    ],
    look: ["Số liệu SLA do ai đo: nhà cung cấp tự báo hay được kiểm chứng độc lập.", "Vi phạm SLA có dẫn tới phạt hoặc kế hoạch cải thiện không.", "OLA nội bộ có đủ chặt để giữ SLA không."],
    trap: "Nhà cung cấp đạt 99% sẵn sàng vẫn có thể là vấn đề nếu thời gian ngừng rơi đúng giờ cao điểm. Hãy xem SLA có phản ánh nhu cầu kinh doanh không.",
    terms: [["Service level agreement (SLA)", "Thỏa thuận về mức dịch vụ giữa nhà cung cấp và khách hàng."], ["Operational level agreement (OLA)", "Thỏa thuận giữa các nhóm nội bộ để hỗ trợ SLA."]],
    qs: [
      ["Which characteristic is MOST important for an effective service level agreement?", ["Measurable targets based on business requirements", "Detailed description of the provider's technology", "Agreement for the longest possible period", "Use of technical terms throughout"], "Mục tiêu đo được và gắn nhu cầu kinh doanh giúp đánh giá dịch vụ. Chi tiết công nghệ và thuật ngữ kỹ thuật làm người dùng khó hiểu."],
      ["An agreement between the network team and the application support team that supports a customer commitment is called:", ["an operational level agreement", "a service level agreement", "a nondisclosure agreement", "an escrow agreement"], "Thỏa thuận giữa các nhóm nội bộ để giữ cam kết với khách hàng là OLA. SLA là thỏa thuận với khách hàng."],
      ["An outsourced provider reports its own SLA performance. What should the IS auditor recommend FIRST?", ["Independent validation of the reported data", "Immediate termination of the service contract", "Removal of the penalty clauses from the SLA", "More frequent reports from the same provider"], "Nhà cung cấp có động cơ báo cáo đẹp, nên cần kiểm chứng độc lập. Chấm dứt hợp đồng khi chưa có bằng chứng sai phạm là quá mức; báo cáo dày hơn từ cùng một nguồn không đáng tin hơn."]
    ],
    x: ["Users are dissatisfied although the provider consistently meets all agreed service levels. The BEST course of action is to:", ["review whether the service levels reflect current business needs", "increase the penalties that apply when service targets are missed", "replace the provider with one that offers higher service levels", "ask users to submit complaints only through the service desk"], "Đạt SLA mà người dùng không hài lòng nghĩa là SLA đang đo sai hoặc đã lỗi thời. Tăng phạt vô ích vì nhà cung cấp không vi phạm."] },

  { id: "4A11", t: "Database Management", vi: "Quản lý cơ sở dữ liệu",
    sum: "Cơ sở dữ liệu phải giữ được tính toàn vẹn, kiểm soát truy cập đồng thời và giám sát người quản trị có quyền rất cao.",
    pts: [
      "**Normalization** giảm dư thừa dữ liệu. **Denormalization** chủ động thêm dư thừa để truy vấn nhanh, nhưng tăng rủi ro không nhất quán.",
      "**Referential integrity**: khóa ngoại phải trỏ tới bản ghi có thật. **Entity integrity**: khóa chính duy nhất và không rỗng.",
      "**ACID**: atomicity (làm hết hoặc không làm), consistency, isolation, durability.",
      "**Concurrency control** (khóa bản ghi) ngăn hai người cùng sửa làm mất cập nhật.",
      "**Commit/rollback** và nhật ký giao dịch (before-image, after-image) giúp khôi phục.",
      "**DBA** có quyền rất cao: cần phân tách khỏi người dùng nghiệp vụ, ghi log và soát xét độc lập. **View** giúp giới hạn cột, dòng mà người dùng thấy."
    ],
    tb: { h: ["Tính chất", "Ý nghĩa"], r: [["Atomicity", "Giao dịch hoàn tất toàn bộ hoặc quay lại toàn bộ"], ["Consistency", "Luôn đi từ trạng thái hợp lệ sang trạng thái hợp lệ"], ["Isolation", "Giao dịch đồng thời không ảnh hưởng nhau"], ["Durability", "Đã commit thì không mất"]] },
    look: ["Thay đổi dữ liệu trực tiếp vào cơ sở dữ liệu, không qua ứng dụng.", "Hoạt động của DBA có được ghi ở nơi DBA không sửa được không.", "Các ràng buộc toàn vẹn có bị tắt để chạy nhanh hơn không."],
    trap: "Đơn hàng trỏ tới khách hàng không tồn tại là lỗi referential integrity. Đừng nhầm với normalization.",
    terms: [["Referential integrity", "Toàn vẹn tham chiếu: khóa ngoại phải trỏ tới bản ghi tồn tại."], ["Normalization", "Chuẩn hóa: tổ chức bảng để giảm dư thừa dữ liệu."], ["ACID", "Bốn tính chất bảo đảm giao dịch tin cậy."]],
    qs: [
      ["An order table contains orders for customers that do not exist in the customer table. Which control has failed?", ["Referential integrity", "Normalization", "Concurrency control", "Data compression"], "Khóa ngoại trỏ tới bản ghi không tồn tại là vi phạm toàn vẹn tham chiếu. Kiểm soát đồng thời liên quan tới hai người cùng cập nhật."],
      ["A funds transfer debits one account but the system fails before crediting the other. Which database property should ensure the debit is reversed?", ["Atomicity", "Durability", "Isolation", "Normalization"], "Tính nguyên tử bảo đảm giao dịch xong toàn bộ hoặc quay lại toàn bộ. Durability chỉ áp dụng sau khi đã commit; normalization không phải tính chất giao dịch."],
      ["Which control is MOST effective in detecting misuse of database administrator privileges?", ["Independent review of administrator activity logs stored outside their control", "A requirement that administrators change their passwords at least every month", "A daily backup of the database that is kept at a separate secure location", "Normalization of all tables so that each data element is stored only once"], "DBA làm được gần như mọi việc, nên phải có log ngoài tầm sửa của họ và người độc lập xem. Đổi mật khẩu và sao lưu không phát hiện lạm dụng."]
    ],
    x: ["To improve response time, a database team wants to denormalize several tables. The IS auditor should PRIMARILY verify that:", ["controls exist to keep redundant data consistent", "all indexes on the affected tables are removed", "users have approved the new table structure", "the change reduces the storage space required"], "Phi chuẩn hóa lưu một dữ liệu ở nhiều nơi nên rủi ro chính là không nhất quán. Nó thường làm tăng dung lượng lưu trữ, không giảm."] },

  { id: "4B1", t: "Business Impact Analysis", vi: "Phân tích tác động kinh doanh",
    sum: "BIA xác định quy trình nào quan trọng, ngừng bao lâu thì chịu không nổi và mất bao nhiêu dữ liệu thì chấp nhận được.",
    pts: [
      "BIA là **bước nền** của kế hoạch liên tục kinh doanh. Đầu vào chính đến từ **chủ quy trình nghiệp vụ**, không phải IT.",
      "**RTO** (recovery time objective): thời gian tối đa để khôi phục. **RPO** (recovery point objective): lượng dữ liệu tối đa có thể mất, tính theo thời gian.",
      "**MTD/MTO** (maximum tolerable downtime/outage): thời gian ngừng tối đa trước khi doanh nghiệp bị tổn hại không chấp nhận được. RTO phải nhỏ hơn MTD.",
      "**SDO** (service delivery objective): mức dịch vụ tối thiểu phải đạt khi chạy ở chế độ thay thế.",
      "RTO và RPO càng nhỏ thì giải pháp càng đắt. Điểm tối ưu là nơi tổng chi phí ngừng hoạt động và chi phí khôi phục thấp nhất.",
      "Phải xác định phụ thuộc: hệ thống, nhà cung cấp, nhân sự và thứ tự khôi phục."
    ],
    tb: { h: ["Chỉ số", "Câu hỏi", "Quyết định điều gì"], r: [["RTO", "Bao lâu phải chạy lại?", "Loại địa điểm dự phòng"], ["RPO", "Được mất bao nhiêu dữ liệu?", "Tần suất sao lưu, sao chép"], ["MTD", "Chịu được tối đa bao lâu?", "Giới hạn trên của RTO"]] },
    look: ["BIA có được chủ quy trình xác nhận và cập nhật không.", "RTO, RPO có khớp với năng lực khôi phục thực tế không.", "Phụ thuộc vào nhà cung cấp có được xét không."],
    trap: "RPO quyết định tần suất sao lưu. RTO quyết định phương án khôi phục. RPO bằng 0 thì cần sao chép đồng bộ, không phải sao lưu thường hơn.",
    terms: [["Recovery time objective (RTO)", "Thời gian tối đa để khôi phục dịch vụ sau gián đoạn."], ["Recovery point objective (RPO)", "Lượng dữ liệu tối đa chấp nhận mất, tính theo thời gian trước sự cố."], ["Maximum tolerable downtime (MTD)", "Thời gian ngừng tối đa doanh nghiệp chịu được."]],
    qs: [
      ["A trading application has a recovery point objective close to zero. Which solution is MOST appropriate?", ["Synchronous data replication", "Full backup every night", "Weekly backup stored off site", "Contract for a cold site"], "RPO gần bằng 0 nghĩa là hầu như không được mất dữ liệu, cần sao chép đồng bộ. Sao lưu hằng đêm có thể mất tới một ngày dữ liệu; cold site liên quan tới RTO."],
      ["Who should provide the PRIMARY input on the criticality of business processes during a business impact analysis?", ["Business process owners", "Database administrators", "The backup software vendor", "External auditors"], "Chủ quy trình hiểu hậu quả khi quy trình dừng. IT cung cấp thông tin về phụ thuộc kỹ thuật nhưng không quyết định mức quan trọng."],
      ["What should be completed FIRST when developing a business continuity plan?", ["Business impact analysis", "Selection of an alternate site", "Plan testing", "Training of recovery teams"], "Phải biết quy trình nào quan trọng và RTO, RPO là bao nhiêu thì mới chọn được chiến lược, địa điểm và viết kế hoạch."]
    ],
    x: ["A process has a maximum tolerable downtime of 8 hours. IT reports that recovery tests take an average of 12 hours. The IS auditor should conclude that:", ["the recovery capability does not meet the business requirement", "the maximum tolerable downtime should be raised to 12 hours", "the recovery point objective has been exceeded", "the tests were unnecessary"], "Khôi phục 12 giờ vượt mức chịu đựng 8 giờ, nên năng lực chưa đạt yêu cầu. Nâng MTD cho vừa với IT là làm ngược: nhu cầu kinh doanh quyết định năng lực, không phải ngược lại."] },

  { id: "4B2", t: "System and Operational Resilience", vi: "Khả năng chịu lỗi của hệ thống",
    sum: "Thiết kế để dịch vụ tiếp tục chạy khi có hỏng hóc, thay vì chỉ lo khôi phục sau đó.",
    pts: [
      "**High availability**: active-active (hai bên cùng chạy) hoặc active-passive (một bên chờ).",
      "**Failover** là tự chuyển sang hệ thống dự phòng; **failback** là chuyển về.",
      "Viễn thông: **diverse routing** (đường cáp khác nhau), **alternative routing** (phương tiện khác, ví dụ cáp và vệ tinh), **last-mile protection** (dự phòng đoạn cuối tới tòa nhà), redundancy.",
      "Sao chép dữ liệu: **đồng bộ** không mất dữ liệu nhưng giới hạn khoảng cách; **bất đồng bộ** đi xa được nhưng có thể mất ít dữ liệu.",
      "Nguồn điện: UPS cho gián đoạn ngắn, máy phát cho gián đoạn dài.",
      "Dự phòng ở cùng một chỗ không giúp khi cả khu vực gặp thảm họa."
    ],
    look: ["Hai đường truyền có đi chung một tuyến cáp vật lý không.", "Failover có được thử thật không.", "Các thành phần dự phòng có chung nguồn điện hoặc phòng máy không."],
    trap: "Hai nhà mạng khác nhau chưa chắc là hai đường khác nhau; họ có thể dùng chung ống cáp. Phải kiểm tra tuyến vật lý.",
    terms: [["Failover", "Tự động chuyển sang hệ thống dự phòng khi hệ thống chính hỏng."], ["Diverse routing", "Dẫn lưu lượng qua các tuyến cáp vật lý khác nhau."], ["Synchronous replication", "Sao chép đồng bộ: ghi ở hai nơi rồi mới xác nhận giao dịch."]],
    qs: [
      ["A company uses two telecommunication providers, yet one cable cut stopped all traffic. What is the MOST likely reason?", ["Both providers used the same physical cable path", "The encryption keys on both lines had expired", "One provider had less bandwidth than the other", "The contracts had different service levels"], "Hai hợp đồng nhưng chung tuyến cáp thì vẫn là một điểm hỏng. Cần diverse routing, tức tuyến vật lý khác nhau."],
      ["Which arrangement allows both data centers to process live transactions at the same time?", ["Active-active", "Active-passive", "Cold standby", "Reciprocal agreement"], "Active-active cho cả hai nơi cùng xử lý, nên một nơi hỏng thì nơi kia tiếp tục ngay. Active-passive có một bên chỉ chờ."],
      ["Which is the MAIN limitation of synchronous replication?", ["Distance between sites affects transaction performance", "A small number of committed transactions may be lost", "It can be used only when the backup media is tape", "The secondary site cannot be used for recovery"], "Mỗi giao dịch phải chờ nơi thứ hai xác nhận, nên khoảng cách xa làm chậm hệ thống. Mất một ít dữ liệu là nhược điểm của sao chép bất đồng bộ."]
    ],
    x: ["A clustered system was installed two years ago to provide automatic failover, but failover has never been tested. The IS auditor's GREATEST concern is that:", ["the system may not fail over when needed", "the cluster costs more to operate than a single server", "the license may not cover both nodes of the cluster", "the administrators may prefer a manual procedure"], "Dự phòng chưa được thử thì không có bằng chứng là sẽ hoạt động. Thay đổi cấu hình trong hai năm có thể đã làm hỏng cơ chế chuyển đổi."] },

  { id: "4B3", t: "Data Backup, Storage, and Restoration", vi: "Sao lưu, lưu trữ và khôi phục",
    sum: "Bản sao lưu chỉ đáng tin khi đã khôi phục thử thành công, được cất ở nơi khác và bảo vệ như dữ liệu gốc.",
    pts: [
      "**Full**: sao toàn bộ, khôi phục nhanh nhất. **Incremental**: thay đổi từ lần sao lưu gần nhất bất kỳ, sao nhanh nhất, khôi phục lâu nhất. **Differential**: thay đổi từ lần full gần nhất, ở giữa.",
      "Khôi phục: full + **differential cuối cùng**; hoặc full + **tất cả incremental** theo thứ tự.",
      "Xoay vòng **grandfather-father-son**: bản ngày, bản tuần, bản tháng.",
      "Quy tắc **3-2-1**: ba bản, hai loại phương tiện, một bản ở nơi khác. Bản **offline hoặc bất biến (immutable)** chống ransomware.",
      "Lưu ngoài địa điểm: đủ xa để không cùng chịu một thảm họa, cùng mức bảo mật và môi trường như nơi chính.",
      "**Khôi phục thử định kỳ** là bằng chứng tốt nhất rằng sao lưu dùng được."
    ],
    tb: { h: ["Loại", "Thời gian sao lưu", "Khôi phục cần"], r: [["Full", "Lâu nhất", "1 bộ"], ["Differential", "Tăng dần theo ngày", "Full + 1 bộ differential"], ["Incremental", "Ngắn nhất", "Full + mọi bộ incremental"]] },
    look: ["Biên bản khôi phục thử gần nhất.", "Bản sao lưu có được mã hóa và khóa giải mã cất ở đâu.", "Tài khoản quản trị chính có xóa được bản sao lưu không."],
    trap: "Nhật ký báo sao lưu thành công không chứng minh khôi phục được. Câu hỏi “bằng chứng tốt nhất” luôn là khôi phục thử thành công.",
    terms: [["Incremental backup", "Sao lưu phần thay đổi từ lần sao lưu gần nhất, dù là loại nào."], ["Differential backup", "Sao lưu phần thay đổi từ lần sao lưu toàn bộ gần nhất."], ["Immutable backup", "Bản sao lưu không thể sửa hoặc xóa trong thời hạn định trước."]],
    qs: [
      ["A full backup runs on Sunday and incremental backups run Monday through Saturday. The server fails on Thursday morning. Which sets are required to restore the data?", ["Sunday, Monday, Tuesday and Wednesday", "Sunday and Wednesday only", "Wednesday only", "Monday, Tuesday and Wednesday only"], "Incremental chỉ chứa thay đổi từ lần sao lưu liền trước, nên cần full Chủ nhật và mọi bản từ thứ Hai tới thứ Tư. Nếu là differential thì chỉ cần Chủ nhật và thứ Tư."],
      ["Which provides the BEST evidence that backups can be relied on?", ["Results of periodic restoration tests", "Backup logs showing successful completion", "The backup policy approved by management", "An inventory of backup media"], "Chỉ khôi phục thử mới chứng minh dữ liệu đọc được và đầy đủ. Log báo thành công vẫn có thể che một bản sao lưu hỏng."],
      ["Which backup arrangement offers the BEST protection against ransomware?", ["An offline or immutable copy", "A copy on a mapped network drive", "Disk mirroring in the same server", "A copy in the same folder with another name"], "Ransomware mã hóa mọi thứ nó với tới được. Bản offline hoặc bất biến nằm ngoài tầm với. Ổ mạng và ổ nhân đôi đều bị ảnh hưởng cùng lúc."]
    ],
    x: ["Backup media are stored in a building across the street from the data center. The IS auditor should be MOST concerned that:", ["one regional event could destroy both locations", "the media must be carried across a public street each day", "the media are rotated more often than the policy requires", "the second building is leased from another company"], "Quá gần thì động đất, lũ hoặc cháy lớn có thể ảnh hưởng cả hai. Nơi lưu phải đủ xa để không chung một thảm họa."] },

  { id: "4B4", t: "Business Continuity Plan", vi: "Kế hoạch liên tục kinh doanh",
    sum: "BCP giúp toàn doanh nghiệp tiếp tục hoạt động khi gián đoạn. DRP là phần dành cho IT. Con người luôn là ưu tiên số một.",
    pts: [
      "Trình tự: chính sách và phạm vi → **BIA** → chiến lược → xây kế hoạch → đào tạo → **thử nghiệm** → bảo trì.",
      "**An toàn con người** là ưu tiên đầu tiên trong mọi tình huống khẩn cấp.",
      "Nội dung: tiêu chí kích hoạt, người có quyền tuyên bố thảm họa, đội phản ứng, danh sách liên lạc, quy trình thay thế, nhà cung cấp trọng yếu, truyền thông.",
      "Mức thử nghiệm tăng dần: **desk-based/tabletop** → walk-through/**simulation** → **parallel** (chạy song song ở nơi dự phòng) → **full interruption** (ngừng nơi chính, thực tế nhất và rủi ro nhất).",
      "Kế hoạch phải cập nhật khi tổ chức, hệ thống hoặc nhân sự thay đổi; bản sao cất ở nơi khác.",
      "Trách nhiệm cuối cùng thuộc **ban lãnh đạo**."
    ],
    tb: { h: ["Loại thử", "Mức gián đoạn", "Mức tin cậy"], r: [["Tabletop", "Không", "Thấp"], ["Simulation", "Ít", "Vừa"], ["Parallel", "Ít, nơi chính vẫn chạy", "Cao"], ["Full interruption", "Cao nhất", "Cao nhất"]] },
    look: ["Kết quả thử, bài học và việc đã khắc phục.", "Danh sách liên lạc còn đúng không.", "Nhân sự chủ chốt có bản kế hoạch khi không vào được văn phòng không."],
    trap: "Nếu có đáp án nói về an toàn con người trong tình huống thảm họa, đó gần như luôn là đáp án đúng cho câu hỏi “FIRST” hoặc “MOST important”.",
    terms: [["Business continuity plan (BCP)", "Kế hoạch để hoạt động kinh doanh trọng yếu tiếp tục khi có gián đoạn."], ["Tabletop exercise", "Diễn tập trên giấy: các bên cùng đi qua kịch bản."], ["Full interruption test", "Thử nghiệm ngừng hẳn nơi chính và chạy ở nơi dự phòng."]],
    qs: [
      ["During a fire at headquarters, what should be the FIRST priority?", ["Safety of personnel", "Recovery of backup media", "Notification of customers", "Activation of the hot site"], "An toàn con người luôn đứng trước dữ liệu, khách hàng và hệ thống."],
      ["Which type of continuity test gives the HIGHEST assurance but also carries the HIGHEST risk?", ["Full interruption test", "Tabletop exercise", "Checklist review", "Parallel test"], "Ngừng hẳn nơi chính là thử giống thật nhất, nhưng nếu thất bại thì hoạt động thật bị gián đoạn. Thử song song vẫn giữ nơi chính chạy nên an toàn hơn."],
      ["An IS auditor finds that a business continuity plan was last updated three years ago, before a major reorganization. The GREATEST risk is that:", ["the plan may not work because roles, systems and contacts have changed", "the plan may be shorter than plans used by similar organizations", "the plan may not follow the document template now in use", "the plan may have been read by employees who have since left"], "Kế hoạch lỗi thời khiến người cần gọi không còn đó và hệ thống đã khác. Hình thức tài liệu không phải rủi ro đáng kể."]
    ],
    x: ["A continuity test revealed that staff could not reach several key suppliers. What should happen NEXT?", ["Update the plan and assign corrective actions with deadlines", "Discard the test results because the scenario was unrealistic", "Repeat the same test the following day without changes", "Cancel contracts with the suppliers"], "Giá trị của thử nghiệm nằm ở việc sửa điểm yếu tìm được. Cập nhật kế hoạch, giao người và thời hạn, rồi thử lại sau khi đã khắc phục."] },

  { id: "4B5", t: "Disaster Recovery Plans", vi: "Kế hoạch khôi phục sau thảm họa",
    sum: "DRP khôi phục hệ thống IT theo thứ tự ưu tiên của BIA. Chọn địa điểm dự phòng theo RTO và chi phí.",
    pts: [
      "**Mirrored site**: giống hệt, dữ liệu đồng bộ, gần như tức thời. **Hot site**: đủ thiết bị, chỉ cần dữ liệu và nhân sự, vài giờ. **Warm site**: có một phần thiết bị, vài ngày. **Cold site**: chỉ có mặt bằng, điện, điều hòa, vài tuần.",
      "**Mobile site**: phương tiện di động. **Reciprocal agreement**: hai công ty cho nhau dùng nhờ; rẻ nhưng khó thực thi và khó tương thích.",
      "**DRaaS/cloud**: khôi phục trên cloud, trả theo nhu cầu; cần thử và xét băng thông, pháp lý.",
      "Thứ tự khôi phục theo mức quan trọng và phụ thuộc: hạ tầng mạng, xác thực, rồi mới tới ứng dụng.",
      "Kế hoạch gồm: đội khôi phục, quy trình kỹ thuật, liên hệ, tiêu chí tuyên bố thảm họa, cách trở về nơi chính.",
      "DRP phải nhất quán với BCP và được thử."
    ],
    tb: { h: ["Địa điểm", "Thời gian sẵn sàng", "Chi phí"], r: [["Mirrored", "Gần như ngay", "Cao nhất"], ["Hot", "Vài giờ", "Cao"], ["Warm", "Vài ngày", "Vừa"], ["Cold", "Vài tuần", "Thấp"]] },
    look: ["Loại địa điểm có đáp ứng RTO trong BIA không.", "Phiên bản phần mềm ở nơi dự phòng có khớp nơi chính không.", "Nhà cung cấp hot site có nhận quá nhiều khách hàng trong cùng khu vực không."],
    trap: "RTO dài và ngân sách thấp thì cold site là lựa chọn đúng. Đừng mặc định hot site luôn là tốt nhất.",
    terms: [["Hot site", "Địa điểm dự phòng đủ thiết bị, sẵn sàng trong vài giờ."], ["Cold site", "Địa điểm chỉ có hạ tầng cơ bản, chưa có thiết bị IT."], ["Reciprocal agreement", "Thỏa thuận hai tổ chức hỗ trợ hạ tầng cho nhau khi có thảm họa."]],
    qs: [
      ["A noncritical archive system can be unavailable for up to one month. Which recovery alternative is MOST cost-effective?", ["Cold site", "Hot site", "Mirrored site", "Active-active cluster"], "RTO một tháng cho phép dùng cold site, rẻ nhất mà vẫn đạt yêu cầu. Các phương án còn lại đắt hơn nhiều so với nhu cầu."],
      ["Which is the GREATEST weakness of a reciprocal agreement?", ["The other party may lack capacity or compatibility when needed", "Both parties must purchase duplicate equipment in advance", "Backup media cannot be used at the other party’s site", "The agreement must be approved by an industry regulator"], "Công ty kia có thể không đủ năng lực, cấu hình đã khác, hoặc cùng gặp thảm họa. Ưu điểm của cách này chính là không phải mua thiết bị trùng."],
      ["In which order should systems be recovered after a disaster?", ["According to criticality and dependencies identified in the BIA", "From the newest system to the oldest to reduce technical risk", "From the simplest to the most complex to show early progress", "From the most expensive system to the least expensive one"], "BIA xác định mức quan trọng và phụ thuộc. Ví dụ dịch vụ xác thực phải chạy trước các ứng dụng cần đăng nhập."]
    ],
    x: ["During a recovery test at a hot site, applications could not start because the operating system version was older than at the primary site. Which process MOST needs improvement?", ["Change management that includes the recovery site", "Data classification that covers the backup files", "User awareness training on recovery procedures", "Physical security reviews at the primary site"], "Khi nâng cấp nơi chính, thay đổi phải được áp dụng cho nơi dự phòng. Quy trình quản lý thay đổi đã bỏ sót điểm này."] }
  ]
});
