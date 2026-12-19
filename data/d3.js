// Domain 3 – IS Acquisition, Development and Implementation (12%). Nội dung tự biên soạn. Định dạng: xem d1.js.
window.CISA = window.CISA || { domains: [] };
CISA.domains.push({
  n: 3, w: 12, t: "Information Systems Acquisition, Development and Implementation", vi: "Mua, phát triển và triển khai hệ thống",
  about: "Hệ thống mới có đáng làm không, được xây và thử đúng cách không, và chuyển sang chạy thật có an toàn không.",
  parts: { A: "Acquisition and Development – Mua và phát triển", B: "Implementation – Triển khai" },
  topics: [
  { id: "3A1", t: "Project Governance and Management", vi: "Quản trị và quản lý dự án",
    sum: "Dự án cần người bảo trợ, ban chỉ đạo, phạm vi được kiểm soát và cách đo tiến độ thật.",
    pts: [
      "**Project sponsor** cấp vốn và sở hữu lợi ích. **Steering committee** định hướng và quyết định lớn. **Project manager** điều hành hằng ngày. **User management** chịu trách nhiệm yêu cầu và nghiệm thu.",
      "Ba ràng buộc: **phạm vi, thời gian, chi phí**; thay đổi một cái sẽ ảnh hưởng hai cái còn lại và chất lượng.",
      "**Critical path method (CPM)**: chuỗi công việc dài nhất, có slack bằng 0. Trễ một việc trên đường găng là trễ cả dự án. Muốn rút ngắn dự án thì rút công việc trên đường găng.",
      "**PERT**: thời gian kỳ vọng = (lạc quan + 4 × khả dĩ nhất + bi quan) / 6.",
      "**Earned value analysis (EVA)** so giá trị đã làm được với chi phí thực và kế hoạch. CPI = EV/AC, SPI = EV/PV; nhỏ hơn 1 là xấu.",
      "**Scope creep** được ngăn bằng quy trình quản lý thay đổi phạm vi có phê duyệt. **Function point analysis** ước tính quy mô phần mềm theo chức năng."
    ],
    tb: { h: ["Kỹ thuật", "Dùng để"], r: [["Gantt chart", "Xem lịch và tiến độ theo thời gian"], ["CPM", "Tìm chuỗi việc quyết định ngày kết thúc"], ["PERT", "Ước tính khi thời gian không chắc chắn"], ["EVA", "Đo tiến độ và chi phí cùng lúc"], ["Timebox", "Cố định thời gian, điều chỉnh phạm vi"]] },
    look: ["Có người bảo trợ nghiệp vụ tham gia thực sự không.", "Thay đổi phạm vi có đánh giá ảnh hưởng và phê duyệt không.", "Phần trăm hoàn thành có dựa trên sản phẩm đã nghiệm thu không."],
    trap: "Dự án tiêu 50% ngân sách không có nghĩa là xong 50%. Muốn biết tiến độ thật, dùng earned value.",
    terms: [["Critical path", "Đường găng: chuỗi công việc dài nhất, quyết định thời gian ngắn nhất của dự án."], ["Earned value analysis", "So sánh giá trị công việc đã xong với chi phí thực tế và kế hoạch."], ["Scope creep", "Phạm vi phình dần mà không qua kiểm soát thay đổi."]],
    qs: [
      ["A project task has an optimistic duration of 4 days, a most likely duration of 7 days and a pessimistic duration of 16 days. What is the PERT estimate?", ["8 days", "7 days", "9 days", "10 days"], "(4 + 4 × 7 + 16) / 6 = 48 / 6 = 8 ngày. Số 9 là trung bình cộng đơn giản của ba giá trị, không phải công thức PERT."],
      ["A project is behind schedule and management agrees to add resources. Where should the resources be applied FIRST?", ["Activities on the critical path", "Activities with the most slack time", "Activities with the lowest cost", "Activities already completed"], "Chỉ rút ngắn công việc trên đường găng mới rút ngắn được dự án. Việc còn slack có nhanh hơn cũng không đổi ngày kết thúc."],
      ["Users frequently ask developers directly for extra features, and the project is now over budget. Which control is MOST likely missing?", ["A formal scope change control process", "A kickoff meeting with all stakeholders", "A source code escrow agreement", "A retention schedule for project data"], "Đây là scope creep. Quy trình kiểm soát thay đổi buộc mọi yêu cầu phải được đánh giá ảnh hưởng và phê duyệt. Các lựa chọn khác không kiểm soát phạm vi."]
    ],
    x: ["At mid-project, the planned value is US $100,000, the earned value is US $80,000 and the actual cost is US $95,000. Which conclusion is correct?", ["The project is behind schedule and over budget", "The project is ahead of schedule and over budget", "The project is behind schedule and under budget", "The project is on schedule and on budget"], "SPI = 80/100 = 0,8 nhỏ hơn 1 nên chậm tiến độ. CPI = 80/95 ≈ 0,84 nhỏ hơn 1 nên vượt chi phí. Đừng kết luận tiết kiệm chỉ vì chi 95 thấp hơn kế hoạch 100."] },

  { id: "3A2", t: "Business Case and Feasibility Analysis", vi: "Đề án kinh doanh và phân tích khả thi",
    sum: "Đề án kinh doanh trả lời “vì sao nên làm”. Nghiên cứu khả thi trả lời “có làm được không và cách nào tốt nhất”.",
    pts: [
      "**Business case** nêu vấn đề, lợi ích, chi phí, rủi ro và phương án. Nó phải được **xem lại ở các mốc** của dự án; khi không còn hợp lý thì dừng.",
      "**Feasibility study** xét kỹ thuật, kinh tế, vận hành, pháp lý, thời gian; gồm cả lựa chọn mua hay tự xây.",
      "Đo tài chính: **ROI, NPV, payback period, TCO**. NPV dương nghĩa là tạo giá trị sau khi tính giá trị thời gian của tiền.",
      "**Benefits realization**: theo dõi lợi ích từ khi lập đề án tới sau triển khai, có người chịu trách nhiệm.",
      "Khi mua: lập **RFP** với yêu cầu rõ, tiêu chí chấm điểm thống nhất trước, kiểm tra khách hàng tham chiếu và khả năng tài chính của nhà cung cấp.",
      "Sai sót ở khâu **yêu cầu** rẻ nhất khi phát hiện sớm, đắt nhất khi đã chạy thật."
    ],
    look: ["Đề án có được người bảo trợ nghiệp vụ phê duyệt không.", "Giả định về lợi ích có căn cứ và có thể đo sau này không.", "Tiêu chí chọn nhà cung cấp có được chốt trước khi mở hồ sơ không."],
    trap: "Dự án đã chi nhiều tiền không phải lý do để tiếp tục (chi phí chìm). Khi điều kiện thay đổi, việc đầu tiên là xem lại đề án kinh doanh.",
    terms: [["Business case", "Đề án kinh doanh: căn cứ để đầu tư và tiếp tục đầu tư."], ["Request for proposal (RFP)", "Hồ sơ mời nhà cung cấp đề xuất giải pháp."], ["Total cost of ownership (TCO)", "Tổng chi phí sở hữu, gồm cả vận hành và bảo trì."]],
    qs: [
      ["Halfway through a project, a new regulation removes most of the expected benefits. What should be done FIRST?", ["Re-evaluate the business case", "Complete the project because half of the budget is spent", "Reduce testing to finish earlier", "Replace the project manager"], "Đề án kinh doanh là căn cứ để tiếp tục. Khi lợi ích mất đi phải xem lại trước khi chi thêm. Tiền đã chi là chi phí chìm."],
      ["During which activity is it MOST cost-effective to correct an error in requirements?", ["Requirements definition", "System testing", "User acceptance testing", "Post-implementation review"], "Sửa càng sớm càng rẻ. Khi đã thiết kế, lập trình và thử nghiệm theo yêu cầu sai thì phải làm lại nhiều bước."],
      ["Which factor should be established BEFORE vendor proposals are opened?", ["The evaluation criteria and their weighting", "The name of the preferred vendor", "The final contract price", "The date of the post-implementation review"], "Chốt tiêu chí và trọng số trước giúp việc lựa chọn khách quan. Chọn sẵn nhà cung cấp là thiên vị; giá cuối cùng chỉ có sau khi đàm phán."]
    ],
    x: ["Who should be accountable for realizing the benefits described in a system's business case?", ["The business sponsor", "The lead developer", "The project management office", "The IS auditor"], "Lợi ích đến từ việc nghiệp vụ sử dụng hệ thống, nên người bảo trợ nghiệp vụ chịu trách nhiệm. Nhóm phát triển giao sản phẩm; PMO hỗ trợ phương pháp; kiểm toán viên đánh giá."] },

  { id: "3A3", t: "System Development Methodologies", vi: "Phương pháp phát triển hệ thống",
    sum: "Chọn phương pháp theo mức ổn định của yêu cầu. Dù phương pháp nào, kiểm soát và bảo mật vẫn phải có trong từng bước.",
    pts: [
      "**Waterfall**: từng giai đoạn nối tiếp, hợp khi yêu cầu rõ và ổn định. **Agile/Scrum**: vòng lặp ngắn (sprint), hợp khi yêu cầu thay đổi; tài liệu gọn hơn.",
      "**Prototyping**: dựng mẫu để làm rõ yêu cầu; rủi ro là người dùng tưởng mẫu đã xong và thiếu kiểm soát. **RAD**: làm nhanh bằng nhóm nhỏ, công cụ và mẫu.",
      "**DevOps** nối phát triển và vận hành bằng tự động hóa CI/CD. **DevSecOps** đưa kiểm tra bảo mật vào đường ống.",
      "Trong CI/CD, phân tách nhiệm vụ được thay bằng **phê duyệt tự động, rà soát mã bởi người khác, nhật ký không sửa được**.",
      "**Reverse engineering**: suy ra thiết kế từ sản phẩm, có thể vi phạm giấy phép. **Reengineering**: làm lại hệ thống hoặc quy trình hiện có.",
      "Dùng thư viện mã nguồn mở cần quản lý giấy phép và lỗ hổng; **SBOM** liệt kê thành phần phần mềm."
    ],
    tb: { h: ["Phương pháp", "Hợp khi", "Rủi ro cần chú ý"], r: [["Waterfall", "Yêu cầu ổn định", "Phát hiện sai muộn"], ["Agile", "Yêu cầu thay đổi nhanh", "Thiếu tài liệu, kiểm soát bị bỏ qua"], ["Prototyping", "Yêu cầu chưa rõ", "Kiểm soát không có trong mẫu"], ["DevOps", "Phát hành thường xuyên", "Phân tách nhiệm vụ, quyền của đường ống"]] },
    look: ["Yêu cầu bảo mật có nằm trong backlog và tiêu chí hoàn thành không.", "Ai sửa được cấu hình đường ống CI/CD.", "Có rà soát mã trước khi hợp nhất không."],
    trap: "Agile ít tài liệu không có nghĩa là không cần kiểm soát. Kiểm toán viên không đòi tài liệu kiểu waterfall, mà tìm bằng chứng kiểm soát trong công cụ và quy trình của nhóm.",
    terms: [["DevSecOps", "Đưa bảo mật vào mọi bước của DevOps."], ["Sprint", "Vòng lặp ngắn, cố định thời gian, tạo ra sản phẩm dùng được."], ["Software bill of materials (SBOM)", "Danh sách thành phần và thư viện trong một phần mềm."]],
    qs: [
      ["Requirements for a new system are unclear and users need to see options before deciding. Which approach is MOST suitable?", ["Prototyping", "Waterfall", "Reverse engineering", "Parallel changeover"], "Mẫu thử giúp người dùng hình dung và làm rõ yêu cầu. Waterfall cần yêu cầu rõ từ đầu; hai lựa chọn còn lại không phải cách thu thập yêu cầu."],
      ["In an automated CI/CD pipeline, which control BEST addresses the risk of one developer releasing unauthorized code?", ["Mandatory peer review enforced by the pipeline before merge", "A weekly email to management that lists all completed releases", "A faster build server that shortens the time to deployment", "Read access for all developers to the production system logs"], "Đường ống buộc phải có người khác duyệt trước khi hợp nhất là kiểm soát phòng ngừa, thay cho phân tách nhiệm vụ truyền thống. Email hằng tuần chỉ phát hiện sau và dễ bị bỏ qua."],
      ["What is the GREATEST control risk associated with prototyping?", ["The prototype may go live without adequate controls", "Users may give feedback before the design is final", "The requirements may be documented in too much detail", "The project may need more workshops than planned"], "Mẫu tập trung vào giao diện và chức năng, thường thiếu kiểm soát, xử lý lỗi và bảo mật. Nếu đưa thẳng vào sử dụng sẽ rất rủi ro."]
    ],
    x: ["An IS auditor reviewing an agile project finds little formal documentation. What is the BEST course of action?", ["Determine whether controls are evidenced through the team's tools and practices", "Report a deficiency because every project must produce full written specifications", "Recommend that the project be restarted using a waterfall development method", "Exclude the project from the audit until complete documentation is available"], "Agile chấp nhận tài liệu gọn. Kiểm toán viên cần tìm bằng chứng trong backlog, tiêu chí hoàn thành, lịch sử rà soát mã và kết quả kiểm thử tự động trước khi kết luận."] },

  { id: "3A4", t: "Control Identification and Design", vi: "Xác định và thiết kế kiểm soát",
    sum: "Kiểm soát ứng dụng bảo đảm dữ liệu vào, xử lý và ra đều đầy đủ, chính xác, được phép. Thiết kế từ đầu rẻ hơn bổ sung về sau.",
    pts: [
      "**Input controls**: phê duyệt, tổng lô (batch totals), kiểm tra hợp lệ dữ liệu.",
      "Edit check hay gặp: **limit** (không quá giới hạn), **range** (trong khoảng), **validity** (thuộc danh sách), **completeness** (không bỏ trống), **check digit** (phát hiện gõ sai hoặc đảo số), **duplicate check**, **reasonableness**, **existence**.",
      "**Processing controls**: run-to-run totals, đối chiếu, kiểm tra giới hạn kết quả tính, xử lý ngoại lệ.",
      "**Output controls**: phân phối đúng người, bảo vệ báo cáo nhạy cảm, đối chiếu kết quả, lưu và hủy.",
      "**Hash total** cộng trường không có ý nghĩa tài chính (số tài khoản) để phát hiện mất hoặc sửa bản ghi.",
      "Yêu cầu kiểm soát nên được xác định ở **giai đoạn yêu cầu và thiết kế**. Kiểm toán viên tham gia với vai trò tư vấn, không ra quyết định thiết kế."
    ],
    look: ["Kiểm tra hợp lệ có thực hiện ở máy chủ, không chỉ trên trình duyệt.", "Ai được bỏ qua (override) kiểm soát và việc đó có ghi log không.", "Bản ghi bị từ chối có được theo dõi và xử lý lại không."],
    trap: "Check digit phát hiện lỗi đảo vị trí và gõ nhầm số. Nó không chứng minh số tài khoản đó tồn tại; muốn vậy phải dùng existence check.",
    terms: [["Check digit", "Số kiểm tra tính từ các chữ số khác để phát hiện gõ nhầm hoặc đảo số."], ["Hash total", "Tổng của trường không mang ý nghĩa giá trị, dùng phát hiện mất hoặc đổi bản ghi."], ["Run-to-run totals", "Tổng kiểm soát so giữa các bước xử lý."]],
    qs: [
      ["A clerk enters customer number 53817 as 53871. Which control is MOST likely to detect this error at entry?", ["Check digit", "Limit check", "Completeness check", "Batch header label"], "Đảo hai chữ số làm số kiểm tra không khớp. Kiểm tra giới hạn và tính đầy đủ đều cho qua vì số này vẫn đủ ký tự và có thể nằm trong giới hạn."],
      ["During an update run, some records are lost between two processing steps. Which control BEST detects this?", ["Run-to-run totals", "Password expiration", "Field-length validation", "Screen layout standards"], "So tổng kiểm soát giữa các bước xử lý sẽ lộ ra bản ghi bị mất. Kiểm tra độ dài trường chỉ xét từng trường khi nhập."],
      ["When should security and control requirements be identified for a new application?", ["During requirements definition", "During user acceptance testing", "After the first internal audit", "During data conversion"], "Xác định cùng lúc với yêu cầu nghiệp vụ để thiết kế đúng ngay từ đầu. Bổ sung ở giai đoạn sau tốn kém và dễ thiếu."]
    ],
    x: ["A web order form validates quantities in the customer's browser only. What is the GREATEST risk?", ["Validation can be bypassed by sending altered requests to the server", "The form will take longer to load on mobile devices and slow networks", "Customers with older browsers will see a different page layout", "The browser will keep order details in its history after the session"], "Kiểm tra phía trình duyệt bị bỏ qua dễ dàng bằng cách gửi yêu cầu đã sửa. Kiểm tra bắt buộc phải có ở máy chủ; kiểm tra ở trình duyệt chỉ để tiện cho người dùng."] },

  { id: "3B1", t: "System Readiness and Implementation Testing", vi: "Sẵn sàng hệ thống và kiểm thử",
    sum: "Từng mức kiểm thử trả lời một câu hỏi khác nhau. Người dùng nghiệp vụ là người quyết định nghiệm thu.",
    pts: [
      "Trình tự: **unit** (từng mô-đun) → **integration/interface** (kết nối giữa mô-đun) → **system** (toàn hệ thống: hiệu năng, bảo mật, phục hồi) → **user acceptance (UAT)**.",
      "**Regression testing** chạy lại bài thử cũ để chắc thay đổi không làm hỏng phần đang chạy tốt; phải dùng cùng dữ liệu thử như trước.",
      "**White box** xem logic bên trong. **Black box** xem đầu vào, đầu ra. **Parallel testing** so kết quả hệ thống mới và cũ. **Sociability testing** xem hệ thống mới có chạy chung được với môi trường hiện có.",
      "**Load testing** thử khối lượng dự kiến, **stress testing** thử quá giới hạn, **volume testing** thử dữ liệu lớn.",
      "**UAT** do người dùng thực hiện trong môi trường gần giống thật, tách khỏi môi trường phát triển và chạy thật.",
      "**Bottom-up** thử từ mô-đun thấp, cần driver. **Top-down** thử từ chức năng chính, cần stub, phát hiện sớm lỗi giao diện và chức năng chính."
    ],
    tb: { h: ["Kiểm thử", "Ai làm chính", "Câu hỏi"], r: [["Unit", "Lập trình viên", "Mô-đun chạy đúng không?"], ["Integration", "Nhóm phát triển", "Các phần nối với nhau đúng không?"], ["System", "Nhóm kiểm thử độc lập", "Cả hệ thống đạt yêu cầu không?"], ["UAT", "Người dùng", "Có dùng được cho công việc không?"]] },
    look: ["Kế hoạch thử có truy được về yêu cầu không.", "Lỗi nghiêm trọng còn mở có được người đủ thẩm quyền chấp nhận trước khi chạy thật không.", "Dữ liệu thử có chứa thông tin khách hàng thật không."],
    trap: "UAT được ký bởi người dùng nghiệp vụ, không phải bởi IT. Nếu UAT bị cắt ngắn để kịp tiến độ, đó là mối lo hàng đầu.",
    terms: [["User acceptance testing (UAT)", "Kiểm thử chấp nhận do người dùng thực hiện trước khi đưa vào sử dụng."], ["Regression testing", "Kiểm thử hồi quy: kiểm tra thay đổi không làm hỏng chức năng cũ."], ["Sociability testing", "Kiểm tra hệ thống mới chạy chung được với hệ thống hiện có."]],
    qs: [
      ["After fixing a defect in the tax module, the team reruns earlier test cases for the whole application. This is called:", ["regression testing", "sociability testing", "stress testing", "unit testing"], "Chạy lại bài thử cũ để xem sửa đổi có làm hỏng phần khác là kiểm thử hồi quy. Unit chỉ xét một mô-đun; stress xét giới hạn chịu tải."],
      ["Who should have final responsibility for approving user acceptance test results?", ["Business user management", "The lead programmer", "The IS auditor", "The infrastructure manager"], "Người dùng nghiệp vụ biết hệ thống có đáp ứng công việc hay không và là người chịu hậu quả. IT không thể tự nghiệm thu thay cho người dùng."],
      ["To meet the deadline, management proposes skipping part of user acceptance testing. The IS auditor should be MOST concerned that:", ["the system may not meet business requirements when it goes live", "developers will be reassigned before the documentation is complete", "the cost of the test environment will not be fully recovered", "user manuals will have to be updated after the system goes live"], "Bỏ bớt UAT khiến lỗi về nghiệp vụ chỉ lộ ra khi chạy thật, lúc đó chi phí và thiệt hại lớn nhất."]
    ],
    x: ["A new application works correctly on its own, but causes other programs on the same server to fail after installation. Which test was MOST likely omitted?", ["Sociability testing", "Unit testing", "White box testing", "Alpha testing"], "Sociability testing kiểm tra hệ thống mới có cùng tồn tại được với các hệ thống khác trong môi trường thật. Unit và white box chỉ xét bên trong ứng dụng."] },

  { id: "3B2", t: "Implementation Configuration and Release Management", vi: "Cấu hình triển khai và quản lý phát hành",
    sum: "Biết chính xác phiên bản nào đang chạy, ai đưa lên, đã được thử và duyệt chưa, và quay lại được nếu hỏng.",
    pts: [
      "**Configuration management** nhận diện, kiểm soát và ghi lại trạng thái của các thành phần (configuration items) trong suốt vòng đời; **baseline** là cấu hình đã được duyệt.",
      "**Release management** lập kế hoạch, đóng gói và đưa thay đổi lên môi trường chạy thật. Có major release, minor release và emergency release.",
      "Môi trường phát triển, thử nghiệm và chạy thật phải **tách biệt**. Việc chuyển mã do người hoặc công cụ độc lập thực hiện.",
      "Phải có **rollback plan** đã được thử.",
      "**Source code và executable phải khớp**: bản chạy thật được biên dịch từ đúng mã nguồn đã duyệt. So sánh ngày giờ, phiên bản hoặc mã băm để kiểm tra.",
      "Hardening: tắt dịch vụ không cần, đổi mật khẩu mặc định, so cấu hình với chuẩn."
    ],
    look: ["Phiên bản chạy thật có khớp phiên bản đã duyệt trong kho mã không.", "Lập trình viên có quyền ghi vào môi trường chạy thật không.", "Kế hoạch quay lại có được thử không."],
    trap: "Quyền ghi của lập trình viên vào môi trường chạy thật là phát hiện nặng hơn quyền đọc. Đọc kỹ đề nói quyền gì.",
    terms: [["Configuration item (CI)", "Thành phần được quản lý cấu hình: phần cứng, phần mềm, tài liệu."], ["Release management", "Quản lý việc đưa phiên bản mới vào môi trường chạy thật."], ["Rollback plan", "Kế hoạch quay về trạng thái trước nếu triển khai lỗi."]],
    qs: [
      ["How can an IS auditor BEST verify that the program in production was built from the approved source code?", ["Compare hash values of the production object with one built from the approved source", "Ask the programmer to confirm in writing which version was compiled and installed", "Review the release notes and the approval form attached to the latest release", "Check that the program starts without errors and shows the expected version number"], "So sánh mã băm giữa bản chạy thật và bản dựng từ mã đã duyệt là bằng chứng trực tiếp. Lời xác nhận, ghi chú phát hành và số phiên bản hiển thị không chứng minh được nội dung chương trình."],
      ["A release causes a major outage and the team cannot restore the previous version quickly. Which element was MOST likely missing?", ["A tested rollback plan", "A user training plan", "A project charter", "A software license inventory"], "Kế hoạch quay lại đã được thử cho phép khôi phục nhanh. Đào tạo, điều lệ dự án và danh mục giấy phép không giúp phục hồi dịch vụ."],
      ["Which is the BEST reason for keeping development, test and production environments separate?", ["To prevent untested changes from affecting live operations", "To reduce electricity consumption", "To allow each environment to use different data formats", "To shorten the development schedule"], "Tách môi trường để thay đổi chưa thử không ảnh hưởng tới hệ thống thật và để giữ phân tách nhiệm vụ. Tách môi trường thường tốn thêm chi phí và thời gian, không giảm."]
    ],
    x: ["An IS auditor finds new servers deployed with vendor default settings. Which control would have BEST prevented this?", ["A hardened configuration baseline applied before deployment", "An annual review of the hardware inventory by the IT team", "A maintenance contract with the vendor of the servers", "A capacity review before each server is purchased"], "Chuẩn cấu hình đã gia cố, áp dụng trước khi triển khai, ngăn được mật khẩu và dịch vụ mặc định. Kiểm kê hằng năm chỉ biết có máy chủ, không biết cấu hình."] },

  { id: "3B3", t: "System Migration, Infrastructure Deployment, and Data Conversion", vi: "Chuyển đổi hệ thống và dữ liệu",
    sum: "Chọn cách chuyển đổi theo mức rủi ro chấp nhận được, và chứng minh dữ liệu chuyển sang đầy đủ, chính xác.",
    pts: [
      "**Parallel changeover**: chạy song song hai hệ thống, an toàn nhất nhưng tốn kém nhất. **Phased**: chuyển từng phần. **Abrupt (direct cutover)**: chuyển một lần, rẻ nhưng rủi ro cao nhất. **Pilot**: làm trước ở một đơn vị.",
      "**Data conversion**: xác định dữ liệu cần chuyển → làm sạch → ánh xạ trường → chuyển thử → đối chiếu → chuyển thật → người dùng xác nhận.",
      "Kiểm tra sau chuyển đổi: số bản ghi, tổng kiểm soát, hash total, so mẫu chi tiết với dữ liệu gốc.",
      "**Chủ sở hữu dữ liệu** phải ký xác nhận kết quả chuyển đổi.",
      "Giữ bản sao dữ liệu gốc và dấu vết kiểm toán để quay lại hoặc tra cứu.",
      "Chọn thời điểm chuyển đổi ít ảnh hưởng tới hoạt động, ví dụ tránh kỳ khóa sổ."
    ],
    tb: { h: ["Cách chuyển", "Rủi ro", "Chi phí"], r: [["Parallel", "Thấp nhất", "Cao nhất"], ["Phased", "Vừa", "Vừa, kéo dài"], ["Pilot", "Vừa, giới hạn một nơi", "Vừa"], ["Abrupt", "Cao nhất", "Thấp nhất"]] },
    look: ["Đối chiếu tổng kiểm soát trước và sau có được lưu hồ sơ không.", "Bản ghi lỗi khi chuyển được xử lý thế nào.", "Tiêu chí quyết định “go/no-go” có rõ trước không."],
    trap: "Hỏi cách chuyển đổi rủi ro nhất: abrupt. Hỏi cách an toàn nhất cho hệ thống trọng yếu: parallel. Hỏi nhược điểm của parallel: tốn nguồn lực vì chạy hai hệ thống.",
    terms: [["Parallel changeover", "Chạy đồng thời hệ thống cũ và mới để so kết quả trước khi ngừng hệ thống cũ."], ["Abrupt changeover", "Ngừng hệ thống cũ và dùng hệ thống mới ngay tại một thời điểm."], ["Data conversion", "Chuyển đổi dữ liệu từ định dạng, hệ thống cũ sang mới."]],
    qs: [
      ["Which changeover method carries the HIGHEST risk for a critical system?", ["Abrupt changeover", "Parallel changeover", "Phased changeover", "Pilot changeover"], "Chuyển một lần thì không có hệ thống cũ để dựa vào nếu hệ thống mới hỏng. Chạy song song an toàn nhất; chuyển từng phần và thí điểm giới hạn phạm vi ảnh hưởng."],
      ["Which procedure provides the BEST assurance that data conversion was complete?", ["Comparing record counts and control totals between the old and new systems", "Observing the conversion team while the data is being transferred", "Reviewing the experience and references of the conversion vendor", "Confirming that users can log in and open records in the new system"], "Khớp số bản ghi và tổng kiểm soát trực tiếp chứng minh tính đầy đủ. Quan sát, hồ sơ năng lực và việc đăng nhập, mở được vài bản ghi không cho biết có bản ghi nào bị thiếu."],
      ["The MAIN disadvantage of parallel changeover is:", ["the cost of running two systems at the same time", "the absence of a fallback if the new system fails", "the inability to compare old and new results", "the need to convert all data in a single night"], "Chạy song song cần gấp đôi công sức nhập liệu, vận hành và đối chiếu. Phương án dự phòng và khả năng so sánh lại chính là ưu điểm của nó."]
    ],
    x: ["After data conversion, control totals match but several customer addresses appear in the wrong fields. The MOST likely cause is:", ["incorrect field mapping", "insufficient server memory", "an expired software license", "a failed network connection"], "Tổng khớp nên không mất bản ghi; dữ liệu nằm sai trường là do ánh xạ sai. Đây cũng là lý do phải so mẫu chi tiết chứ không chỉ đối chiếu tổng."] },

  { id: "3B4", t: "Post-implementation Review", vi: "Soát xét sau triển khai",
    sum: "Sau khi hệ thống chạy ổn định, kiểm tra xem có đạt yêu cầu và lợi ích đã hứa không, rồi rút bài học.",
    pts: [
      "Thực hiện khi hệ thống đã chạy đủ lâu để đo được lợi ích, thường vài tuần tới vài tháng sau khi vận hành.",
      "Nội dung: yêu cầu có được đáp ứng, **lợi ích thực tế so với đề án**, chi phí so với ngân sách, kiểm soát có hoạt động, yêu cầu thay đổi còn tồn, bài học.",
      "Nhóm dự án và người dùng cùng thực hiện. Nếu cần đảm bảo độc lập thì **kiểm toán viên không tham gia xây dựng** sẽ làm.",
      "Project closeout (đóng dự án) xảy ra ngay khi bàn giao; post-implementation review là bước sau đó.",
      "Nhiều yêu cầu sửa ngay sau khi chạy thật có thể cho thấy yêu cầu ban đầu hoặc kiểm thử chưa tốt."
    ],
    look: ["Chỉ tiêu lợi ích có được đặt trước để so sánh không.", "Nhật ký lỗi và yêu cầu thay đổi sau khi vận hành.", "Bài học có được đưa vào quy trình cho dự án sau không."],
    trap: "Mục đích chính là xem hệ thống có đạt mục tiêu và lợi ích hay không. Đáp án về “tìm người chịu trách nhiệm cho lỗi” hay “kiểm thử lại toàn bộ” là sai.",
    terms: [["Post-implementation review", "Soát xét sau triển khai để đánh giá kết quả và lợi ích."], ["Lessons learned", "Bài học rút ra để cải thiện dự án sau."]],
    qs: [
      ["The PRIMARY objective of a post-implementation review is to:", ["determine whether the system meets its objectives and expected benefits", "repeat the user acceptance tests in the production environment", "identify the team members responsible for defects found after go-live", "support a claim for compensation from the system vendor"], "Soát xét sau triển khai so kết quả thực với mục tiêu và đề án. Nó không phải kiểm thử lại hay tìm người để quy lỗi."],
      ["Why should a post-implementation review NOT take place immediately after go-live?", ["Benefits and stable performance cannot yet be measured", "The project team must first be dissolved", "Audit standards prohibit early reviews", "Users are not allowed to comment in the first month"], "Cần thời gian để hệ thống ổn định và lợi ích thể hiện ra. Không có chuẩn mực nào cấm làm sớm, và chờ nhóm dự án giải tán thì còn khó lấy thông tin hơn."],
      ["An IS auditor who helped design controls for a new system is asked to lead its post-implementation review. The MOST significant issue is:", ["impaired objectivity", "lack of technical knowledge", "excessive audit cost", "insufficient documentation"], "Người đã thiết kế kiểm soát sẽ đánh giá chính việc mình làm. Cần giao cho người khác hoặc công bố và giới hạn vai trò."]
    ],
    x: ["A post-implementation review finds that expected cost savings cannot be measured because no targets were recorded. The BEST recommendation for future projects is to:", ["define measurable benefits in the business case", "postpone reviews until savings are obvious", "let the project team estimate savings afterward", "stop performing post-implementation reviews"], "Lợi ích phải có chỉ tiêu đo được ngay từ đề án thì sau này mới so sánh được. Ước tính sau khi đã xong dễ bị tô hồng."] }
  ]
});
