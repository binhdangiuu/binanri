// 587 câu: Ngân hàng câu hỏi Cơ sở dữ liệu (CO2013), 7 chương – số hóa từ 7 file PDF scan, đáp án đối chiếu trực tiếp với bản scan
// Mỗi câu: bankCh (chương trong file gốc), no (số câu trong file gốc), chapter (chương trong Mock Exam), group (dòng ma trận đề), question, context?, table?, code?, image?, ask?, options[4], answer, explanation?
const dbMockBank = [
  {
    "id": "B1-1",
    "bankCh": 1,
    "no": 1,
    "chapter": "1",
    "group": "C1",
    "question": "Trong định nghĩa của môn học, Data được hiểu là gì?",
    "options": [
      "Mọi ký tự được nhập vào máy tính thông qua bàn phím",
      "Những sự kiện đã biết, có thể ghi lại được và mang một ý nghĩa ngầm định",
      "Kết quả cuối cùng sau khi đã phân tích và diễn giải",
      "Tập hợp các quy tắc nghiệp vụ của một tổ chức"
    ],
    "answer": "B"
  },
  {
    "id": "B1-2",
    "bankCh": 1,
    "no": 2,
    "chapter": "1",
    "group": "C1",
    "question": "Phát biểu nào mô tả đầy đủ nhất khái niệm Database?",
    "options": [
      "Một tập hợp các file dữ liệu được lưu trên cùng một ổ đĩa",
      "Một phần mềm cho phép người dùng tạo và truy vấn dữ liệu",
      "Tập hợp dùng chung các dữ liệu có liên quan logic với nhau, kèm theo phần mô tả về dữ liệu đó, được thiết kế để đáp ứng nhu cầu thông tin của một tổ chức",
      "Một bảng hai chiều gồm các dòng và cột lưu trữ thông tin"
    ],
    "answer": "C"
  },
  {
    "id": "B1-3",
    "bankCh": 1,
    "no": 3,
    "chapter": "1",
    "group": "C1",
    "question": "Một phòng khám tư nhân lưu trữ thông tin bằng các file rời rạc, mỗi ứng dụng của một bộ phận tự đọc và ghi trên file riêng của mình. Cách tổ chức này gặp bao nhiêu nhược điểm trong danh sách sau?\n• Dữ liệu dư thừa (Data Redundancy)\n• Dữ liệu không nhất quán (Data Inconsistency)\n• Cấu trúc dữ liệu cứng nhắc (Rigid Data Structure)\n• Phụ thuộc dữ liệu vật lý (Physical Data Dependency)\n• Không hỗ trợ điều khiển truy cập đồng thời (No Concurrency Control)",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "D"
  },
  {
    "id": "B1-4",
    "bankCh": 1,
    "no": 4,
    "chapter": "1",
    "group": "C1",
    "question": "Một trường đại học quản lý hồ sơ sinh viên bằng ba file tách rời do ba đơn vị tự bảo trì:\n• Phòng Đào tạo: sinhvien_daotao.dbf\n• Phòng Công tác sinh viên: sinhvien_ctsv.dbf\n• Thư viện: bandoc_thuvien.dbf\nKhi một sinh viên thay đổi số điện thoại và chỉ báo cho Phòng Đào tạo, hậu quả điển hình của File-based Approach là gì?",
    "options": [
      "Cả ba file tự động được cập nhật nhờ cơ chế đồng bộ của hệ điều hành",
      "Cùng một sinh viên tồn tại ở nhiều bản sao và các bản sao mâu thuẫn nhau",
      "Hệ thống khóa file lại để bảo đảm tính nhất quán",
      "Dữ liệu vẫn nhất quán vì mỗi đơn vị chỉ dùng file của riêng mình"
    ],
    "answer": "B"
  },
  {
    "id": "B1-5",
    "bankCh": 1,
    "no": 5,
    "chapter": "1",
    "group": "C1",
    "question": "Khi chuyển từ file riêng lẻ sang Shared File Approach, vấn đề nào được khắc phục?",
    "options": [
      "Dữ liệu dư thừa được giảm bớt và mâu thuẫn giữa các phiên bản của cùng một file được giải quyết",
      "Cấu trúc dữ liệu trở nên linh hoạt cho mọi ứng dụng",
      "Ứng dụng hoàn toàn độc lập với cách tổ chức vật lý của file",
      "Nhiều ứng dụng có thể xử lý đồng thời trên cùng một file"
    ],
    "answer": "A"
  },
  {
    "id": "B1-6",
    "bankCh": 1,
    "no": 6,
    "chapter": "1",
    "group": "C1",
    "question": "Sau khi áp dụng Shared File Approach, hệ thống vẫn còn tồn tại nhóm vấn đề nào?",
    "options": [
      "Dữ liệu dư thừa và dữ liệu không nhất quán",
      "Cấu trúc dữ liệu cứng nhắc, phụ thuộc dữ liệu vật lý và không hỗ trợ truy cập đồng thời",
      "Không thể chia sẻ dữ liệu giữa các ứng dụng",
      "Không thể lưu trữ dữ liệu trên nhiều file"
    ],
    "answer": "B"
  },
  {
    "id": "B1-7",
    "bankCh": 1,
    "no": 7,
    "chapter": "1",
    "group": "C1",
    "question": "Ứng dụng Kế toán cần file khách hàng có thêm trường mã số thuế và sắp xếp theo mã khách; trong khi ứng dụng Chăm sóc khách hàng lại muốn file sắp xếp theo ngày liên hệ gần nhất. Vì phải dùng chung một file nên không cấu trúc nào thỏa mãn cả hai. Đây là nhược điểm nào?",
    "options": [
      "Data Redundancy",
      "Rigid Data Structure",
      "Physical Data Dependency",
      "No Concurrency Control"
    ],
    "answer": "B"
  },
  {
    "id": "B1-8",
    "bankCh": 1,
    "no": 8,
    "chapter": "1",
    "group": "C1",
    "question": "Đội kỹ thuật cần mở rộng trường MaKhachHang từ 8 lên 12 ký tự trong file dùng chung. Kết quả là toàn bộ 7 chương trình ứng dụng đang đọc file này đều phải sửa lại mã nguồn và biên dịch lại. Hiện tượng này minh họa cho:",
    "options": [
      "Rigid Data Structure",
      "Physical Data Dependency",
      "Data Inconsistency",
      "Data Redundancy"
    ],
    "answer": "B"
  },
  {
    "id": "B1-9",
    "bankCh": 1,
    "no": 9,
    "chapter": "1",
    "group": "C1",
    "question": "Trong khi chương trình tính lương cuối tháng đang xử lý file NhanVien, bộ phận nhân sự không thể mở file này để tra cứu hay chạy truy vấn tức thời. Đây là hạn chế nào của File-based Approach?",
    "options": [
      "Physical Data Dependency",
      "Rigid Data Structure",
      "No Support of Concurrency Control",
      "Data Redundancy"
    ],
    "answer": "C"
  },
  {
    "id": "B1-10",
    "bankCh": 1,
    "no": 10,
    "chapter": "1",
    "group": "C1",
    "question": "Database Approach ra đời nhằm khắc phục những nguyên nhân cốt lõi nào của File-based Approach?\n• (1) Định nghĩa dữ liệu bị nhúng bên trong chương trình ứng dụng thay vì được lưu trữ tách rời và độc lập\n• (2) Không có cơ chế kiểm soát việc truy cập và thao tác dữ liệu ngoài những gì do chương trình ứng dụng áp đặt\n• (3) Cần tách dữ liệu ra khỏi chương trình và quản lý tập trung\n• (4) Cần hỗ trợ nhiều người dùng thao tác đồng thời một cách an toàn",
    "options": [
      "Chỉ (1)",
      "Chỉ (1) và (3)",
      "(2), (3) và (4)",
      "(1), (2), (3) và (4)"
    ],
    "answer": "D"
  },
  {
    "id": "B1-11",
    "bankCh": 1,
    "no": 11,
    "chapter": "1",
    "group": "C1",
    "question": "Thành phần nào của hệ CSDL lưu trữ phần mô tả về dữ liệu (kiểu, cấu trúc, ràng buộc...) và chính là cơ sở tạo nên tính độc lập giữa chương trình và dữ liệu?",
    "options": [
      "Transaction log",
      "System catalog (metadata)",
      "Query optimizer",
      "Buffer manager"
    ],
    "answer": "B"
  },
  {
    "id": "B1-12",
    "bankCh": 1,
    "no": 12,
    "chapter": "1",
    "group": "C1",
    "question": "Đặc trưng \"tự mô tả (self-describing nature)\" của một hệ CSDL nghĩa là gì?",
    "options": [
      "Hệ thống tự động sinh mã nguồn cho ứng dụng",
      "Hệ CSDL chứa cả dữ liệu lẫn phần định nghĩa/mô tả cấu trúc của dữ liệu đó",
      "Người dùng có thể tự đặt tên cho các bảng và cột",
      "Dữ liệu tự động được sao lưu định kỳ"
    ],
    "answer": "B"
  },
  {
    "id": "B1-13",
    "bankCh": 1,
    "no": 13,
    "chapter": "1",
    "group": "C1",
    "question": "DBMS được định nghĩa là phần mềm tổng quát hỗ trợ các tiến trình nào trên CSDL?",
    "options": [
      "Biên dịch, liên kết, thực thi và gỡ lỗi",
      "Nhập, xuất, in ấn và sao lưu",
      "Định nghĩa (defining), xây dựng (constructing), thao tác (manipulating) và chia sẻ (sharing)",
      "Mã hóa, nén, phân mảnh và nhân bản"
    ],
    "answer": "C"
  },
  {
    "id": "B1-14",
    "bankCh": 1,
    "no": 14,
    "chapter": "1",
    "group": "C1",
    "question": "Phát biểu nào sau đây là đúng?",
    "options": [
      "Database System chính là phần mềm DBMS",
      "Database System chính là tập dữ liệu được lưu trữ",
      "Database System = Database + phần mềm DBMS",
      "Database System = DBMS + hệ điều hành"
    ],
    "answer": "C"
  },
  {
    "id": "B1-15",
    "bankCh": 1,
    "no": 15,
    "chapter": "1",
    "group": "C1",
    "question": "Cơ chế \"kiểm soát truy cập\" mà một DBMS cung cấp không bao gồm thành phần nào dưới đây?",
    "options": [
      "Hệ thống bảo mật (security system)",
      "Hệ thống toàn vẹn (integrity system)",
      "Hệ thống điều khiển đồng thời và phục hồi",
      "Hệ thống biên dịch mã nguồn ứng dụng"
    ],
    "answer": "D"
  },
  {
    "id": "B1-16",
    "bankCh": 1,
    "no": 16,
    "chapter": "1",
    "group": "C1",
    "question": "Người chịu trách nhiệm cấp quyền truy cập CSDL, giám sát việc sử dụng, mua sắm tài nguyên phần cứng/phần mềm và xử lý các sự cố bảo mật hay thời gian phản hồi kém là ai?",
    "options": [
      "Database Administrator (DBA)",
      "Database Designer",
      "Application Programmer",
      "End User"
    ],
    "answer": "A"
  },
  {
    "id": "B1-17",
    "bankCh": 1,
    "no": 17,
    "chapter": "1",
    "group": "C1",
    "question": "Vai trò nào chịu trách nhiệm xác định dữ liệu cần lưu trữ và chọn cấu trúc phù hợp để biểu diễn, lưu trữ dữ liệu đó?",
    "options": [
      "Database Administrator",
      "Database Designer",
      "Application Programmer",
      "End User"
    ],
    "answer": "B"
  },
  {
    "id": "B1-18",
    "bankCh": 1,
    "no": 18,
    "chapter": "1",
    "group": "C1",
    "question": "Theo bài giảng, Data Abstraction được tạo thành từ hai yếu tố nào?",
    "options": [
      "Data redundancy + Data inconsistency",
      "Program-data independence + Program-operation independence",
      "Logical schema + Physical schema",
      "DDL + DML"
    ],
    "answer": "B"
  },
  {
    "id": "B1-19",
    "bankCh": 1,
    "no": 19,
    "chapter": "1",
    "group": "C1",
    "question": "Đặc trưng nào của Database Approach cho phép cùng một CSDL nhưng mỗi nhóm người dùng lại nhìn thấy một góc dữ liệu khác nhau phù hợp với nghiệp vụ của họ?",
    "options": [
      "Self-describing nature",
      "Support of multiple views of the data",
      "Program-data independence",
      "Multi-user transaction processing"
    ],
    "answer": "B"
  },
  {
    "id": "B1-20",
    "bankCh": 1,
    "no": 20,
    "chapter": "1",
    "group": "C1",
    "question": "Thứ tự đúng của các thế hệ hệ quản trị CSDL trong lịch sử là:",
    "options": [
      "Relational → Hierarchical/Network → Object-Relational",
      "Hierarchical & Network → Relational → Object-Relational & Object-Oriented",
      "Object-Oriented → Relational → Network",
      "Network → Object-Relational → Relational"
    ],
    "answer": "B"
  },
  {
    "id": "B1-21",
    "bankCh": 1,
    "no": 21,
    "chapter": "1",
    "group": "C1",
    "question": "Mục tiêu nào sau đây không phải là mục tiêu của kiến trúc ba mức (Three-Schema Architecture)?",
    "options": [
      "Mọi người dùng đều có thể truy cập cùng một nguồn dữ liệu",
      "Người dùng không cần biết chi tiết lưu trữ vật lý của CSDL",
      "DBA có thể thay đổi cấu trúc lưu trữ mà không ảnh hưởng đến view của người dùng",
      "Mọi người dùng đều phải nhìn thấy toàn bộ dữ liệu trong CSDL"
    ],
    "answer": "D"
  },
  {
    "id": "B1-22",
    "bankCh": 1,
    "no": 22,
    "chapter": "1",
    "group": "C1",
    "question": "Trong hệ thống bệnh viện, điều dưỡng chỉ truy xuất được hồ sơ bệnh nhân và lịch điều trị của khoa mình, không thấy được bảng chi phí điều trị hay dữ liệu nhân sự. Cách tổ chức này thuộc mức nào?",
    "options": [
      "External Level",
      "Conceptual Level",
      "Internal Level",
      "Không thuộc mức nào"
    ],
    "answer": "A"
  },
  {
    "id": "B1-23",
    "bankCh": 1,
    "no": 23,
    "chapter": "1",
    "group": "C1",
    "question": "Nhóm thiết kế mô tả toàn bộ CSDL của hệ thống thư viện gồm các thực thể Reader, Book, Loan cùng các mối quan hệ và ràng buộc giữa chúng; đây là bức tranh chung mà mọi người dùng đều dựa vào. Mô tả này nằm ở mức nào?",
    "options": [
      "External Level",
      "Conceptual Level",
      "Internal Level",
      "Không thuộc mức nào"
    ],
    "answer": "B"
  },
  {
    "id": "B1-24",
    "bankCh": 1,
    "no": 24,
    "chapter": "1",
    "group": "C1",
    "question": "DBA quyết định chuyển cách tổ chức lưu trữ bảng Book từ heap file sang tổ chức băm (hash file) và thêm chỉ mục để tăng tốc tra cứu; các ứng dụng và view không bị ảnh hưởng. Thay đổi này diễn ra ở mức nào?",
    "options": [
      "External Level",
      "Conceptual Level",
      "Internal Level",
      "Không thuộc mức nào"
    ],
    "answer": "C"
  },
  {
    "id": "B1-25",
    "bankCh": 1,
    "no": 25,
    "chapter": "1",
    "group": "C1",
    "question": "Sắp xếp ba mức của Three-Schema Architecture theo thứ tự từ mức trừu tượng thấp nhất đến cao nhất:",
    "options": [
      "External → Conceptual → Internal",
      "Conceptual → Internal → External",
      "Internal → Conceptual → External",
      "Internal → External → Conceptual"
    ],
    "answer": "C"
  },
  {
    "id": "B1-26",
    "bankCh": 1,
    "no": 26,
    "chapter": "1",
    "group": "C1",
    "question": "Data Independence được định nghĩa là:",
    "options": [
      "Khả năng lưu trữ dữ liệu trên nhiều máy chủ khác nhau",
      "Khả năng thay đổi schema ở một mức mà không phải thay đổi schema ở mức cao hơn kế tiếp",
      "Khả năng chạy nhiều DBMS khác nhau trên cùng một dữ liệu",
      "Khả năng tách biệt dữ liệu của các người dùng khác nhau"
    ],
    "answer": "B"
  },
  {
    "id": "B1-27",
    "bankCh": 1,
    "no": 27,
    "chapter": "1",
    "group": "C1",
    "question": "Một hệ thống thương mại điện tử chuyển toàn bộ dữ liệu từ ổ HDD sang ổ SSD và đổi tổ chức file của bảng Product sang chỉ mục B-Tree. Lược đồ khái niệm và các ứng dụng không cần sửa đổi. Đây là loại Data Independence nào?",
    "options": [
      "Logical Data Independence",
      "Physical Data Independence",
      "External Data Independence",
      "Không thuộc Data Independence"
    ],
    "answer": "B"
  },
  {
    "id": "B1-28",
    "bankCh": 1,
    "no": 28,
    "chapter": "1",
    "group": "C1",
    "question": "Trong lần nâng cấp hệ thống, cột loyalty_point được thêm vào bảng customer; các module cũ vốn không dùng cột này vẫn chạy bình thường và không phải biên dịch lại. Đoạn migration dưới đây minh họa cho loại Data Independence nào?",
    "options": [
      "Logical Data Independence",
      "Physical Data Independence",
      "External Data Independence",
      "Không thuộc Data Independence"
    ],
    "answer": "A",
    "code": "import { MigrationInterface, QueryRunner, TableColumn } from \"typeorm\";\n\nexport class AddLoyaltyPointToCustomer1712000000000\n  implements MigrationInterface\n{\n  public async up(queryRunner: QueryRunner): Promise<void> {\n    await queryRunner.addColumn(\n      \"customer\",\n      new TableColumn({\n        name: \"loyalty_point\",\n        type: \"int\",\n        isNullable: true,\n        default: 0,\n      }),\n    );\n  }\n\n  public async down(queryRunner: QueryRunner): Promise<void> {\n    await queryRunner.dropColumn(\"customer\", \"loyalty_point\");\n  }\n}"
  },
  {
    "id": "B1-29",
    "bankCh": 1,
    "no": 29,
    "chapter": "1",
    "group": "C1",
    "question": "Logical Data Independence thể hiện tính \"miễn nhiễm\" của lược đồ nào trước thay đổi của lược đồ nào?",
    "options": [
      "External schema miễn nhiễm trước thay đổi của conceptual schema",
      "Conceptual schema miễn nhiễm trước thay đổi của internal schema",
      "Internal schema miễn nhiễm trước thay đổi của conceptual schema",
      "Conceptual schema miễn nhiễm trước thay đổi của external schema"
    ],
    "answer": "A"
  },
  {
    "id": "B1-30",
    "bankCh": 1,
    "no": 30,
    "chapter": "1",
    "group": "C1",
    "question": "Ngôn ngữ nào cho phép DBA hoặc người dùng mô tả và đặt tên cho các thực thể, thuộc tính, mối quan hệ cùng các ràng buộc toàn vẹn và bảo mật đi kèm?",
    "options": [
      "DDL",
      "DML",
      "DCL",
      "4GL"
    ],
    "answer": "A"
  },
  {
    "id": "B1-31",
    "bankCh": 1,
    "no": 31,
    "chapter": "1",
    "group": "C1",
    "question": "Câu lệnh nào sau đây không thuộc nhóm DDL?",
    "options": [
      "`CREATE TABLE product (id INT PRIMARY KEY, title VARCHAR(100));`",
      "`ALTER TABLE product ADD COLUMN price DECIMAL(12,2);`",
      "`TRUNCATE TABLE product;`",
      "`DELETE FROM product WHERE id = 10;`"
    ],
    "answer": "D"
  },
  {
    "id": "B1-32",
    "bankCh": 1,
    "no": 32,
    "chapter": "1",
    "group": "C1",
    "question": "Câu lệnh nào sau đây thuộc nhóm DML?",
    "options": [
      "`CREATE VIEW v_active_customer AS SELECT * FROM customer;`",
      "`GRANT INSERT ON invoice TO accountant;`",
      "`INSERT INTO invoice (id, total) VALUES (101, 250000);`",
      "`ALTER TABLE invoice DROP COLUMN note;`"
    ],
    "answer": "C"
  },
  {
    "id": "B1-33",
    "bankCh": 1,
    "no": 33,
    "chapter": "1",
    "group": "C1",
    "question": "Câu lệnh nào sau đây thuộc nhóm DCL?",
    "options": [
      "`UPDATE account SET balance = balance - 100 WHERE id = 5;`",
      "`CREATE INDEX idx_account_owner ON account(owner_id);`",
      "`SELECT * FROM account WHERE balance > 0;`",
      "`GRANT SELECT, UPDATE ON account TO teller;`"
    ],
    "answer": "D"
  },
  {
    "id": "B1-34",
    "bankCh": 1,
    "no": 34,
    "chapter": "1",
    "group": "C1",
    "question": "Sự khác biệt giữa Procedural DML và Non-Procedural DML là gì?",
    "options": [
      "Procedural DML mô tả cách lấy dữ liệu, còn Non-Procedural DML chỉ mô tả dữ liệu nào cần lấy",
      "Procedural DML chỉ dùng cho CSDL quan hệ, Non-Procedural DML dùng cho CSDL mạng",
      "Procedural DML nhanh hơn Non-Procedural DML trong mọi trường hợp",
      "Non-Procedural DML không thể cập nhật dữ liệu"
    ],
    "answer": "A"
  },
  {
    "id": "B1-35",
    "bankCh": 1,
    "no": 35,
    "chapter": "1",
    "group": "C1",
    "question": "Cặp ngôn ngữ nào sau đây là ví dụ tiêu biểu của Non-Procedural DML / 4GL?",
    "options": [
      "C và Java",
      "Network DML và Hierarchical DML",
      "SQL và QBE",
      "Assembly và COBOL"
    ],
    "answer": "C"
  },
  {
    "id": "B1-36",
    "bankCh": 1,
    "no": 36,
    "chapter": "1",
    "group": "C1",
    "question": "Data Model được định nghĩa là gì?",
    "options": [
      "Bản sao dữ liệu tại một thời điểm nhất định",
      "Tập hợp tích hợp các khái niệm dùng để mô tả dữ liệu, mối quan hệ giữa dữ liệu và các ràng buộc trên dữ liệu trong một tổ chức",
      "Sơ đồ thể hiện cách sắp xếp file trên đĩa",
      "Ngôn ngữ dùng để truy vấn cơ sở dữ liệu"
    ],
    "answer": "B"
  },
  {
    "id": "B1-37",
    "bankCh": 1,
    "no": 37,
    "chapter": "1",
    "group": "C1",
    "question": "Nhóm phát triển một hệ thống đặt phòng khách sạn thực hiện lần lượt ba việc:\n• Vẽ sơ đồ ERD xác định các thực thể Guest, Room, Booking và quan hệ giữa chúng.\n• Cài đặt thành các quan hệ Guest(id, name, phone), Booking(id, checkin, guestId).\n• Tạo chỉ mục B-Tree trên cột phone và chọn cách nén trang dữ liệu để tối ưu lưu trữ.\nBa việc trên lần lượt tương ứng với các loại Data Model nào?",
    "options": [
      "Record-based, Object-based, Physical",
      "Object-based, Record-based, Physical",
      "Physical, Record-based, Object-based",
      "Object-based, Physical, Record-based"
    ],
    "answer": "B"
  },
  {
    "id": "B1-38",
    "bankCh": 1,
    "no": 38,
    "chapter": "1",
    "group": "C1",
    "question": "Nhóm mô hình Object-based và Record-based được dùng để mô tả dữ liệu ở những mức nào?",
    "options": [
      "Chỉ ở mức internal",
      "Ở mức conceptual và external",
      "Chỉ ở mức external",
      "Ở cả ba mức như nhau"
    ],
    "answer": "B"
  },
  {
    "id": "B1-39",
    "bankCh": 1,
    "no": 39,
    "chapter": "1",
    "group": "C1",
    "question": "Mô hình nào sau đây thuộc nhóm Record-based (Representational)?",
    "options": [
      "ERD",
      "Object-Oriented",
      "Relational, Network, Hierarchical",
      "Mô hình mô tả chỉ mục và tổ chức file"
    ],
    "answer": "C"
  },
  {
    "id": "B1-40",
    "bankCh": 1,
    "no": 40,
    "chapter": "1",
    "group": "C1",
    "question": "Nhóm phát triển hệ thống bán vé máy bay vẽ sơ đồ mô tả các bảng Passenger, Flight, Ticket cùng quan hệ giữa chúng. Phần mô tả này của CSDL được gọi là gì?",
    "options": [
      "Database State",
      "Database Schema",
      "Data Model",
      "Snapshot"
    ],
    "answer": "B"
  },
  {
    "id": "B1-41",
    "bankCh": 1,
    "no": 41,
    "chapter": "1",
    "group": "C1",
    "question": "Thuật ngữ Schema Diagram chỉ điều gì?",
    "options": [
      "Dữ liệu trong CSDL tại một thời điểm",
      "Một lược đồ được thể hiện/hiển thị dưới dạng hình vẽ",
      "Tập các ràng buộc toàn vẹn của CSDL",
      "Bản thiết kế vật lý của hệ thống lưu trữ"
    ],
    "answer": "B"
  },
  {
    "id": "B1-42",
    "bankCh": 1,
    "no": 42,
    "chapter": "1",
    "group": "C1",
    "question": "Bảng Ticket(id, flightId, passengerId, price) hiện có 8.500 bản ghi; sau một ngày bán vé, bảng có thêm 320 bản ghi mới nhưng cấu trúc bảng không đổi. Thành phần nào đã thay đổi?",
    "options": [
      "Database Schema",
      "Database State",
      "Data Model",
      "Metadata"
    ],
    "answer": "B"
  },
  {
    "id": "B1-43",
    "bankCh": 1,
    "no": 43,
    "chapter": "1",
    "group": "C1",
    "question": "Phát biểu nào sau đây là đúng về Schema và State?",
    "options": [
      "Schema thay đổi liên tục, State hầu như không đổi",
      "Schema được xác định lúc thiết kế và ít khi thay đổi, còn State thay đổi mỗi khi dữ liệu được cập nhật",
      "Schema và State là hai tên gọi của cùng một khái niệm",
      "State được lưu trong system catalog, còn Schema được lưu trong các bảng dữ liệu"
    ],
    "answer": "B"
  },
  {
    "id": "B1-44",
    "bankCh": 1,
    "no": 44,
    "chapter": "1",
    "group": "C1",
    "question": "Một chuỗi siêu thị triển khai hệ CSDL phân tán (Distributed Database System) đặt tại ba miền để dữ liệu bán hàng được đồng bộ giữa các kho. Hệ thống này thuộc lớp nào trong Data Management Systems Framework?",
    "options": [
      "Layer 1 – Database Technologies",
      "Layer 2 – Interoperability & Migration",
      "Layer 3 – Information Extraction & Sharing",
      "Supporting Layer"
    ],
    "answer": "A"
  },
  {
    "id": "B1-45",
    "bankCh": 1,
    "no": 45,
    "chapter": "1",
    "group": "C1",
    "question": "Một công ty logistics lưu dữ liệu tập trung trên máy chủ CSDL, còn nhân viên tại các kho chỉ cài phần mềm client để gửi truy vấn và nhận kết quả. Mô hình này tên là gì và thuộc lớp nào?",
    "options": [
      "Distributed DBs – Layer 1",
      "Client/Server DBs – Layer 2",
      "Data Warehousing – Layer 3",
      "Multimedia DBs – Layer 3"
    ],
    "answer": "B"
  },
  {
    "id": "B1-46",
    "bankCh": 1,
    "no": 46,
    "chapter": "1",
    "group": "C1",
    "question": "Sau khi sáp nhập, một tập đoàn phải cho hai hệ CSDL khác chủng loại (Oracle và SQL Server) làm việc được với nhau, đồng thời chuyển đổi dần hệ thống legacy cũ. Nhóm bài toán này thuộc lớp nào?",
    "options": [
      "Layer 1 – Database Technologies",
      "Layer 2 – Interoperability & Migration",
      "Layer 3 – Information Extraction & Sharing",
      "Application Layer"
    ],
    "answer": "B"
  },
  {
    "id": "B1-47",
    "bankCh": 1,
    "no": 47,
    "chapter": "1",
    "group": "C1",
    "question": "Một hãng hàng không gom dữ liệu đặt vé từ mọi kênh bán về một kho dữ liệu tập trung; các phòng marketing, tài chính, khai thác cùng khai thác kho này để phân tích và ra quyết định. Đây là ví dụ của lớp nào?",
    "options": [
      "Layer 1 – Database Technologies",
      "Layer 2 – Interoperability & Migration",
      "Layer 3 – Information Extraction & Sharing",
      "Supporting Layer"
    ],
    "answer": "C"
  },
  {
    "id": "B1-56",
    "bankCh": 1,
    "no": 56,
    "chapter": "1",
    "group": "C1",
    "question": "Mục đích chính của Data Warehousing là gì?",
    "options": [
      "Xử lý các giao dịch phát sinh hằng ngày theo thời gian thực",
      "Thay thế hoàn toàn DBMS tác nghiệp",
      "Tập hợp dữ liệu từ nhiều nguồn về một nơi để phục vụ phân tích và hỗ trợ ra quyết định",
      "Mã hóa và nén dữ liệu nhằm tiết kiệm chi phí lưu trữ"
    ],
    "answer": "C"
  },
  {
    "id": "B1-57",
    "bankCh": 1,
    "no": 57,
    "chapter": "1",
    "group": "C1",
    "question": "Mục đích chính của Data Mining là gì?",
    "options": [
      "Sao lưu và phục hồi dữ liệu lịch sử",
      "Khám phá tri thức, phát hiện các mẫu và luật tiềm ẩn trong khối dữ liệu lớn",
      "Điều phối các nút trong CSDL phân tán",
      "Viết lại câu truy vấn SQL cho tối ưu hơn"
    ],
    "answer": "B"
  },
  {
    "id": "B1-58",
    "bankCh": 1,
    "no": 58,
    "chapter": "1",
    "group": "C1",
    "question": "Mục đích chính của Hệ thống Thông tin Địa lý (GIS) là gì?",
    "options": [
      "Quản lý dữ liệu đa phương tiện như ảnh và video",
      "Lưu trữ toàn bộ dữ liệu lịch sử của doanh nghiệp",
      "Thu thập, quản lý, phân tích và hiển thị dữ liệu gắn với vị trí địa lý",
      "Điều khiển truy cập đồng thời trên CSDL phân tán"
    ],
    "answer": "C"
  },
  {
    "id": "B2-1",
    "bankCh": 2,
    "no": 1,
    "chapter": "2",
    "group": "ER",
    "question": "Quy trình phát triển một hệ CSDL gồm hai hoạt động chính nào?",
    "options": [
      "Thiết kế cơ sở dữ liệu (database design) và thiết kế ứng dụng (applications design)",
      "Thiết kế khái niệm và thiết kế vật lý",
      "Thu thập yêu cầu và kiểm thử hệ thống",
      "Chuẩn hóa dữ liệu và đánh chỉ mục"
    ],
    "answer": "A",
    "explanation": "Thiết kế ứng dụng tập trung vào chương trình và giao diện truy cập CSDL, thường được xem là một phần của công nghệ phần mềm."
  },
  {
    "id": "B2-2",
    "bankCh": 2,
    "no": 2,
    "chapter": "2",
    "group": "ER",
    "question": "Thứ tự các bước trong quy trình thiết kế cơ sở dữ liệu là:",
    "options": [
      "Thu thập và phân tích yêu cầu → Thiết kế khái niệm → Thiết kế logic → Thiết kế vật lý",
      "Thiết kế khái niệm → Thu thập và phân tích yêu cầu → Thiết kế vật lý → Thiết kế logic",
      "Thiết kế logic → Thiết kế khái niệm → Thu thập yêu cầu → Thiết kế vật lý",
      "Thu thập và phân tích yêu cầu → Thiết kế logic → Thiết kế khái niệm → Thiết kế vật lý"
    ],
    "answer": "A"
  },
  {
    "id": "B2-3",
    "bankCh": 2,
    "no": 3,
    "chapter": "2",
    "group": "ER",
    "question": "Kết quả của giai đoạn Thu thập và phân tích yêu cầu gồm những gì?",
    "options": [
      "Lược đồ ER và các ràng buộc",
      "Yêu cầu về dữ liệu (data requirements) và yêu cầu về chức năng (functional requirements)",
      "Các bảng quan hệ và khóa chính",
      "Cấu trúc lưu trữ và chỉ mục"
    ],
    "answer": "B",
    "explanation": "Ở giai đoạn này, người thiết kế phỏng vấn những người dùng tương lai để hiểu và ghi nhận yêu cầu."
  },
  {
    "id": "B2-4",
    "bankCh": 2,
    "no": 4,
    "chapter": "2",
    "group": "ER",
    "question": "Giai đoạn nào của quy trình thiết kế phụ thuộc vào hệ quản trị CSDL cụ thể?",
    "options": [
      "Thu thập và phân tích yêu cầu",
      "Thiết kế khái niệm",
      "Chỉ thiết kế vật lý",
      "Thiết kế logic và thiết kế vật lý"
    ],
    "answer": "D",
    "explanation": "Thiết kế logic (data model mapping) cho ra lược đồ theo mô hình cài đặt của DBMS; thiết kế vật lý đặc tả cấu trúc lưu trữ, tổ chức file, chỉ mục và đường truy cập – đều gắn với DBMS cụ thể."
  },
  {
    "id": "B2-5",
    "bankCh": 2,
    "no": 5,
    "chapter": "2",
    "group": "ER",
    "question": "Giai đoạn Thiết kế khái niệm có đặc điểm gì?",
    "options": [
      "Tạo lược đồ khái niệm mô tả chi tiết các kiểu thực thể, mối quan hệ và ràng buộc, độc lập với chi tiết lưu trữ và cài đặt",
      "Xác định cấu trúc lưu trữ nội tại và các chỉ mục",
      "Viết các câu lệnh SQL tạo bảng",
      "Phỏng vấn người dùng để ghi nhận yêu cầu"
    ],
    "answer": "A"
  },
  {
    "id": "B2-6",
    "bankCh": 2,
    "no": 6,
    "chapter": "2",
    "group": "ER",
    "question": "Ghép đúng hoạt động với giai đoạn tương ứng:\n(a) Phỏng vấn nhân viên bán hàng để biết cần lưu thông tin khách hàng, sản phẩm, hóa đơn\n(b) Vẽ sơ đồ ER mô tả các thực thể Customer, Order, Product và quan hệ giữa chúng\n(c) Chuyển sơ đồ ER thành các bảng CUSTOMER, ORDER, PRODUCT\n(d) Quyết định tạo chỉ mục trên cột CustomerID để tăng tốc tìm kiếm",
    "options": [
      "(a) Requirements Collection, (b) Conceptual Design, (c) Logical Design, (d) Physical Design",
      "(a) Conceptual Design, (b) Logical Design, (c) Physical Design, (d) Requirements Collection",
      "(a) Logical Design, (b) Requirements Collection, (c) Physical Design, (d) Conceptual Design",
      "(a) Physical Design, (b) Conceptual Design, (c) Requirements Collection, (d) Logical Design"
    ],
    "answer": "A"
  },
  {
    "id": "B2-7",
    "bankCh": 2,
    "no": 7,
    "chapter": "2",
    "group": "ER",
    "question": "Lý do nào sau đây KHÔNG phải là lý do nên dùng mô hình ER?",
    "options": [
      "Yêu cầu người dùng được đặc tả một cách hình thức và không nhập nhằng",
      "Mô hình khái niệm độc lập với mọi DBMS cụ thể và không dính tới chi tiết cài đặt",
      "Người dùng thông thường cũng có thể hiểu được, tạo cầu nối hiệu quả giữa yêu cầu và thiết kế logic",
      "Mô hình ER tự động sinh ra các chỉ mục và kế hoạch thực thi truy vấn tối ưu"
    ],
    "answer": "D"
  },
  {
    "id": "B2-8",
    "bankCh": 2,
    "no": 8,
    "chapter": "2",
    "group": "ER",
    "question": "Một sơ đồ ER mô tả Customer, Order, Product có thể áp dụng cho cả MySQL lẫn SQL Server mà không cần sửa đổi. Điều này thể hiện đặc tính nào của mô hình ER?",
    "options": [
      "Tính độc lập với hệ quản trị và với chi tiết cài đặt",
      "Tính tối ưu hóa truy vấn",
      "Tính lưu trữ vật lý",
      "Tính bảo mật dữ liệu"
    ],
    "answer": "A"
  },
  {
    "id": "B2-9",
    "bankCh": 2,
    "no": 9,
    "chapter": "2",
    "group": "ER",
    "question": "Entity (thực thể) được định nghĩa là gì?",
    "options": [
      "Một sự vật trong thế giới thực có sự tồn tại độc lập, ví dụ nhân viên John Smith, phòng Research, dự án ProductX",
      "Một dòng dữ liệu trong bảng quan hệ",
      "Một thuộc tính có giá trị duy nhất",
      "Một mối liên kết giữa hai bảng"
    ],
    "answer": "A"
  },
  {
    "id": "B2-10",
    "bankCh": 2,
    "no": 10,
    "chapter": "2",
    "group": "ER",
    "question": "Phát biểu nào mô tả đúng về Entity và Attribute?",
    "options": [
      "Entity đại diện cho đối tượng thực tế; Attribute mô tả đặc điểm của thực thể đó, mỗi thuộc tính gắn với một tập giá trị (value set / kiểu dữ liệu)",
      "Entity là tập dữ liệu được lưu trữ; Attribute là mối quan hệ giữa các thực thể",
      "Entity luôn có khóa duy nhất; Attribute không cần có giá trị",
      "Entity mô tả mối quan hệ; Attribute xác định cardinality"
    ],
    "answer": "A"
  },
  {
    "id": "B2-11",
    "bankCh": 2,
    "no": 11,
    "chapter": "2",
    "group": "ER",
    "question": "Xét thực thể BOOK với các thuộc tính sau:\n• BookID, Title: mỗi quyển sách có đúng một giá trị nguyên tử\n• Genres: một quyển sách có thể thuộc nhiều thể loại\n• Publisher: gồm PubName và PubAddress\n• Reviews: mỗi sách có nhiều đánh giá, mỗi đánh giá gồm Reviewer, Score, Comment\n• AvgScore: tính từ các giá trị Score trong Reviews\nPhân loại nào đúng?",
    "options": [
      "Simple: BookID, Title; Multi-valued: Genres; Composite: Publisher; Complex: Reviews; Derived: AvgScore",
      "Simple: BookID, Title; Multi-valued: Genres, Reviews; Composite: Publisher; Derived: AvgScore",
      "Simple: BookID; Multi-valued: Genres; Composite: Publisher, Reviews; Derived: AvgScore",
      "Simple: BookID, Title, AvgScore; Multi-valued: Genres, Reviews; Composite: Publisher"
    ],
    "answer": "A",
    "explanation": "Reviews vừa đa trị vừa tổ hợp → là thuộc tính phức (complex); theo định nghĩa, thuộc tính tổ hợp và đa trị có thể lồng nhau tùy ý. Phương án {{1}} gọi Reviews chỉ là đa trị (bỏ sót phần tổ hợp bên trong); {{2}} gọi nhầm là tổ hợp thuần túy; {{3}} xếp nhầm AvgScore là đơn thay vì suy diễn."
  },
  {
    "id": "B2-12",
    "bankCh": 2,
    "no": 12,
    "chapter": "2",
    "group": "ER",
    "question": "Thuộc tính suy diễn (derived attribute) là gì?",
    "options": [
      "Thuộc tính có nhiều giá trị cho một thực thể",
      "Thuộc tính mà giá trị của nó tính ra được từ giá trị của một thuộc tính khác hoặc một tập thuộc tính có liên quan",
      "Thuộc tính được cấu thành từ nhiều thành phần nhỏ hơn",
      "Thuộc tính bắt buộc phải là khóa"
    ],
    "answer": "B",
    "explanation": "Ví dụ: Age suy ra từ BirthDate, hoặc số nhân viên của một phòng suy ra từ quan hệ WORKS_FOR."
  },
  {
    "id": "B2-13",
    "bankCh": 2,
    "no": 13,
    "chapter": "2",
    "group": "ER",
    "question": "Entity Type là gì?",
    "options": [
      "Tập hợp (collection) các thực thể có cùng tập thuộc tính",
      "Một thực thể duy nhất trong thế giới thực",
      "Một mối quan hệ giữa hai hay nhiều thuộc tính",
      "Một thuộc tính suy diễn của thực thể khác"
    ],
    "answer": "A"
  },
  {
    "id": "B2-14",
    "bankCh": 2,
    "no": 14,
    "chapter": "2",
    "group": "ER",
    "question": "Phát biểu nào ĐÚNG về ràng buộc khóa (key / uniqueness constraint) trong mô hình ER?",
    "options": [
      "Mỗi kiểu thực thể chỉ được có đúng một khóa",
      "Một kiểu thực thể có thể có nhiều hơn một khóa; ví dụ STUDENT có thể có cả CitizenID lẫn StudentID",
      "Khóa chỉ cần duy nhất trong một số tập thực thể chứ không phải mọi tập",
      "Khóa bắt buộc phải gồm nhiều thuộc tính"
    ],
    "answer": "B",
    "explanation": "Tính duy nhất phải đúng với mọi tập thực thể hợp lệ của kiểu thực thể đó, chứ không chỉ với dữ liệu hiện có."
  },
  {
    "id": "B2-15",
    "bankCh": 2,
    "no": 15,
    "chapter": "2",
    "group": "ER",
    "question": "Xét bảng Customer sau:",
    "options": [
      "Name",
      "CustomerID",
      "Email hoặc Phone",
      "Không tìm được thuộc tính nào"
    ],
    "answer": "C",
    "ask": "Thuộc tính nào có thể chọn làm khóa?",
    "table": {
      "head": [
        "CustomerID",
        "Name",
        "Phone",
        "Email"
      ],
      "rows": [
        [
          "1",
          "An",
          "0904",
          "an@gmail.com"
        ],
        [
          "2",
          "Binh",
          "0902",
          "binh@gmail.com"
        ],
        [
          "3",
          "An",
          "0901",
          "an01@gmail.com"
        ],
        [
          "3",
          "Dung",
          "0903",
          "dung@gmail.com"
        ]
      ]
    },
    "explanation": "CustomerID có giá trị 3 lặp hai lần, Name có \"An\" lặp hai lần ⇒ đều vi phạm tính duy nhất. Chỉ Phone và Email có mọi giá trị phân biệt."
  },
  {
    "id": "B2-16",
    "bankCh": 2,
    "no": 16,
    "chapter": "2",
    "group": "ER",
    "question": "Degree (bậc) của một kiểu quan hệ được định nghĩa là:",
    "options": [
      "Số thực thể tham gia vào một thể hiện quan hệ cụ thể",
      "Số kiểu thực thể tham gia vào kiểu quan hệ đó: bậc 2 là binary, bậc 3 là ternary, bậc n là n-ary",
      "Số thuộc tính của kiểu quan hệ",
      "Tỉ số lực lượng của quan hệ"
    ],
    "answer": "B"
  },
  {
    "id": "B2-17",
    "bankCh": 2,
    "no": 17,
    "chapter": "2",
    "group": "ER",
    "question": "Phát biểu nào ĐÚNG?",
    "options": [
      "Giữa hai kiểu thực thể chỉ có thể tồn tại đúng một kiểu quan hệ",
      "Giữa cùng hai kiểu thực thể có thể tồn tại nhiều kiểu quan hệ khác nhau; ví dụ MANAGES và WORKS_FOR giữa EMPLOYEE và DEPARTMENT có ý nghĩa và các thể hiện hoàn toàn khác nhau",
      "Hai kiểu quan hệ giữa cùng hai thực thể luôn có cùng tỉ số lực lượng",
      "Quan hệ không được phép có thuộc tính riêng"
    ],
    "answer": "B"
  },
  {
    "id": "B2-18",
    "bankCh": 2,
    "no": 18,
    "chapter": "2",
    "group": "ER",
    "question": "Quan hệ đệ quy (recursive relationship) là gì và cần lưu ý điều gì?",
    "options": [
      "Cùng một kiểu thực thể tham gia nhiều hơn một lần vào một kiểu quan hệ với các vai trò khác nhau; bắt buộc phải đặt tên vai trò cho mỗi lần tham gia",
      "Quan hệ giữa một thực thể mạnh và một thực thể yếu",
      "Quan hệ có bậc lớn hơn 3",
      "Quan hệ mà mọi thực thể đều tham gia toàn phần"
    ],
    "answer": "A",
    "explanation": "Ví dụ kinh điển: quan hệ SUPERVISION giữa EMPLOYEE (vai trò người giám sát) và EMPLOYEE (vai trò nhân viên cấp dưới)."
  },
  {
    "id": "B2-19",
    "bankCh": 2,
    "no": 19,
    "chapter": "2",
    "group": "ER",
    "question": "Structural constraints (ràng buộc cấu trúc) của một quan hệ nhị phân gồm hai thành phần nào?",
    "options": [
      "Khóa chính và khóa ngoại",
      "Tỉ số lực lượng (cardinality ratio) và lớp thành viên / ràng buộc tham gia (membership class / participation constraint)",
      "Bậc quan hệ và số thuộc tính",
      "Thuộc tính đơn và thuộc tính đa trị"
    ],
    "answer": "B"
  },
  {
    "id": "B2-20",
    "bankCh": 2,
    "no": 20,
    "chapter": "2",
    "group": "ER",
    "question": "Quan hệ nào sau đây là one-to-one (1:1)?",
    "options": [
      "Một nhân viên chỉ quản lý một phòng ban, và một phòng ban chỉ do một nhân viên quản lý",
      "Một nhân viên có thể tham gia nhiều dự án, một dự án có nhiều nhân viên",
      "Một lớp học có nhiều sinh viên, mỗi sinh viên chỉ thuộc một lớp",
      "Một nhân viên có thể làm nhiều công việc, mỗi công việc có nhiều nhân viên"
    ],
    "answer": "A"
  },
  {
    "id": "B2-21",
    "bankCh": 2,
    "no": 21,
    "chapter": "2",
    "group": "ER",
    "question": "Quan hệ nào sau đây là one-to-many (1:M)?",
    "options": [
      "Một phòng ban có nhiều nhân viên, mỗi nhân viên chỉ thuộc một phòng ban",
      "Một nhân viên chỉ quản lý một phòng ban, một phòng ban chỉ do một nhân viên quản lý",
      "Một sinh viên có thể đăng ký nhiều câu lạc bộ, mỗi câu lạc bộ có nhiều sinh viên",
      "Một dự án có nhiều nhân viên, mỗi nhân viên tham gia nhiều dự án"
    ],
    "answer": "A"
  },
  {
    "id": "B2-22",
    "bankCh": 2,
    "no": 22,
    "chapter": "2",
    "group": "ER",
    "question": "Quan hệ nào sau đây là many-to-many (M:N)?",
    "options": [
      "Một lớp học có nhiều sinh viên, mỗi sinh viên chỉ thuộc một lớp",
      "Một nhân viên chỉ quản lý một dự án, một dự án chỉ do một nhân viên quản lý",
      "Một sinh viên có thể đăng ký nhiều câu lạc bộ, mỗi câu lạc bộ có nhiều sinh viên",
      "Nhiều nhân viên làm cho cùng một phòng ban, mỗi nhân viên chỉ thuộc một phòng ban"
    ],
    "answer": "C"
  },
  {
    "id": "B2-23",
    "bankCh": 2,
    "no": 23,
    "chapter": "2",
    "group": "ER",
    "question": "Trong sơ đồ ER, ràng buộc tham gia toàn phần (total participation) được ký hiệu bằng gì?",
    "options": [
      "Đường đơn (single line)",
      "Đường đôi (double line)",
      "Hình tròn",
      "Hình thoi nét đứt"
    ],
    "answer": "B",
    "explanation": "Tham gia bộ phận (partial) dùng đường đơn."
  },
  {
    "id": "B2-24",
    "bankCh": 2,
    "no": 24,
    "chapter": "2",
    "group": "ER",
    "question": "Xét mối quan hệ ĐĂNG_KÝ giữa SINH_VIÊN và LỚP_HỌC với hai quy tắc: (i) mọi sinh viên phải đăng ký ít nhất một lớp; (ii) một lớp có thể chưa có sinh viên nào đăng ký. Ràng buộc tham gia đúng là:",
    "options": [
      "Sinh viên: total; Lớp học: total",
      "Sinh viên: total; Lớp học: partial",
      "Sinh viên: partial; Lớp học: total",
      "Sinh viên: partial; Lớp học: partial"
    ],
    "answer": "B"
  },
  {
    "id": "B2-25",
    "bankCh": 2,
    "no": 25,
    "chapter": "2",
    "group": "ER",
    "question": "Về thuộc tính của kiểu quan hệ, phát biểu nào ĐÚNG?",
    "options": [
      "Mọi thuộc tính của quan hệ đều có thể chuyển sang một trong hai kiểu thực thể",
      "Thuộc tính của quan hệ 1:1 hoặc 1:N có thể chuyển sang kiểu thực thể (với 1:N thì chỉ chuyển được sang phía N); còn với quan hệ M:N thì bắt buộc phải giữ làm thuộc tính của quan hệ",
      "Quan hệ M:N không được phép có thuộc tính",
      "Thuộc tính của quan hệ 1:N chỉ chuyển được sang phía 1"
    ],
    "answer": "B",
    "explanation": "Ví dụ Hours của quan hệ M:N WORKS_ON không thể chuyển vào EMPLOYEE hay PROJECT."
  },
  {
    "id": "B2-26",
    "bankCh": 2,
    "no": 26,
    "chapter": "2",
    "group": "ER",
    "question": "Trong ký hiệu (min, max), ràng buộc nào phải được thỏa?",
    "options": [
      "0 ≤ min ≤ max và max ≥ 1",
      "min ≥ 1 và max ≤ min",
      "min = max trong mọi trường hợp",
      "Không có ràng buộc nào"
    ],
    "answer": "A",
    "explanation": "Ký hiệu (min, max) thay thế cho cả tỉ số lực lượng (1:1, 1:N, M:N) lẫn ký hiệu đường đơn/đường đôi của ràng buộc tham gia. Lưu ý min > 0 nghĩa là tham gia toàn phần."
  },
  {
    "id": "B2-27",
    "bankCh": 2,
    "no": 27,
    "chapter": "2",
    "group": "ER",
    "question": "Chọn phát biểu ĐÚNG về thực thể yếu (weak entity type):",
    "options": [
      "Thực thể yếu tồn tại độc lập, không cần liên kết với thực thể chủ",
      "Thực thể yếu được định danh bằng khóa riêng của chính nó",
      "Thực thể yếu luôn có ràng buộc tham gia toàn phần vào mối quan hệ xác định (identifying relationship) với thực thể chủ",
      "Nếu đã có identifying relationship thì thực thể yếu không cần partial key"
    ],
    "answer": "C"
  },
  {
    "id": "B2-28",
    "bankCh": 2,
    "no": 28,
    "chapter": "2",
    "group": "ER",
    "question": "Một thực thể yếu được định danh bằng cách nào?",
    "options": [
      "Bằng chính khóa chính của nó",
      "Bằng tổ hợp của khóa bộ phận (partial key) và thực thể chủ mà nó liên kết tới qua identifying relationship",
      "Bằng một khóa thay thế (surrogate key) do hệ thống sinh ra",
      "Bằng thuộc tính suy diễn của thực thể chủ"
    ],
    "answer": "B"
  },
  {
    "id": "B2-29",
    "bankCh": 2,
    "no": 29,
    "chapter": "2",
    "group": "ER",
    "question": "Với công cụ thiết kế chỉ hỗ trợ quan hệ nhị phân, một quan hệ bậc ba (ternary) được biểu diễn như thế nào theo bài giảng?",
    "options": [
      "Bỏ bớt một thực thể và chỉ giữ hai thực thể còn lại",
      "Biểu diễn thành một thực thể yếu không có partial key, kết nối với ba thực thể gốc bằng ba identifying relationship",
      "Tách thành ba quan hệ nhị phân độc lập, không cần thực thể trung gian",
      "Không thể biểu diễn được bằng công cụ đó"
    ],
    "answer": "B",
    "explanation": "Lưu ý phương án {{2}} làm mất thông tin: ba quan hệ nhị phân rời rạc không tương đương nổi một quan hệ ba ngôi."
  },
  {
    "id": "B2-30",
    "bankCh": 2,
    "no": 30,
    "chapter": "2",
    "group": "ER",
    "question": "Cách thứ hai để biểu diễn một quan hệ bậc ba là gì?",
    "options": [
      "Biểu diễn thành một thực thể thông thường (regular entity type) bằng cách đưa vào một khóa nhân tạo / khóa thay thế (surrogate key)",
      "Gộp ba thực thể thành một thực thể duy nhất",
      "Chuyển thành quan hệ đệ quy",
      "Dùng thuộc tính đa trị thay cho quan hệ"
    ],
    "answer": "A"
  },
  {
    "id": "B2-31",
    "bankCh": 2,
    "no": 31,
    "chapter": "2",
    "group": "ER",
    "question": "Quy ước đặt tên trong sơ đồ ER là gì?",
    "options": [
      "Danh từ dùng đặt tên kiểu thực thể; động từ dùng đặt tên kiểu quan hệ; đặt tên quan hệ nhị phân sao cho sơ đồ đọc được từ trái sang phải và từ trên xuống dưới",
      "Động từ đặt tên thực thể; danh từ đặt tên quan hệ",
      "Tên phải viết tắt tối đa để sơ đồ gọn",
      "Không có quy ước nào, đặt tên tùy ý"
    ],
    "answer": "A"
  },
  {
    "id": "B2-32",
    "bankCh": 2,
    "no": 32,
    "chapter": "2",
    "group": "ER",
    "question": "Trong UML class diagram, một lớp được chia thành ba phần theo thứ tự nào?",
    "options": [
      "Tên lớp → các thuộc tính → các thao tác (operations) áp dụng được lên đối tượng",
      "Các thuộc tính → tên lớp → các thao tác",
      "Tên lớp → các thao tác → các thuộc tính",
      "Khóa chính → khóa ngoại → các ràng buộc"
    ],
    "answer": "A",
    "explanation": "Trong UML, thực thể của EER tương ứng với object, kiểu quan hệ tương ứng với association, thể hiện quan hệ tương ứng với link."
  },
  {
    "id": "B2-33",
    "bankCh": 2,
    "no": 33,
    "chapter": "2",
    "group": "ER",
    "question": "Trong UML class diagram, ký hiệu * trong multiplicity có ý nghĩa gì?",
    "options": [
      "Thuộc tính bắt buộc",
      "Không có giới hạn trên cho số lần tham gia (min..max với max không giới hạn)",
      "Quan hệ đệ quy",
      "Khóa chính của lớp"
    ],
    "answer": "B",
    "explanation": "UML còn phân biệt association với aggregation, phân biệt liên kết một chiều với hai chiều, và mô hình hóa thực thể yếu bằng qualified association."
  },
  {
    "id": "B2-34",
    "bankCh": 2,
    "no": 34,
    "chapter": "2",
    "group": "ER",
    "question": "Connection traps trong mô hình ER là gì?",
    "options": [
      "Lỗi cú pháp khi vẽ sơ đồ ER",
      "Các vấn đề phát sinh khi thiết kế mô hình khái niệm, thường do hiểu sai ý nghĩa của một số mối quan hệ; có hai loại chính là fan trap và chasm trap",
      "Trường hợp một thực thể có quá nhiều thuộc tính",
      "Trường hợp sơ đồ ER có quan hệ đệ quy"
    ],
    "answer": "B"
  },
  {
    "id": "B2-35",
    "bankCh": 2,
    "no": 35,
    "chapter": "2",
    "group": "ER",
    "question": "Fan trap xảy ra khi nào?",
    "options": [
      "Mô hình có biểu diễn quan hệ giữa các kiểu thực thể nhưng đường đi giữa các thể hiện cụ thể lại nhập nhằng – thường do hai hay nhiều quan hệ 1:N cùng \"tỏa ra\" từ một thực thể",
      "Mô hình gợi ý có quan hệ nhưng đường đi lại không tồn tại giữa một số thể hiện",
      "Một thực thể yếu không có identifying relationship",
      "Một quan hệ có bậc lớn hơn 2"
    ],
    "answer": "A",
    "explanation": "Hệ quả: không trả lời được những câu hỏi như \"nhân viên SG37 làm việc ở chi nhánh nào?\". Cách khắc phục là tái cấu trúc lại mô hình."
  },
  {
    "id": "B2-36",
    "bankCh": 2,
    "no": 36,
    "chapter": "2",
    "group": "ER",
    "question": "Chasm trap xảy ra khi nào?",
    "options": [
      "Hai quan hệ 1:N cùng tỏa ra từ một thực thể",
      "Mô hình gợi ý có tồn tại quan hệ giữa các kiểu thực thể, nhưng đường đi lại không tồn tại giữa một số thể hiện cụ thể – thường do có ràng buộc tham gia bộ phận (optional)",
      "Một thực thể có nhiều hơn một khóa",
      "Một quan hệ M:N có thuộc tính riêng"
    ],
    "answer": "B",
    "explanation": "Ví dụ: không trả lời được \"bất động sản PA14 đang được rao ở chi nhánh nào?\"; cách khắc phục là bổ sung mối quan hệ còn thiếu (ví dụ quan hệ Offers)."
  },
  {
    "id": "B2-37",
    "bankCh": 2,
    "no": 37,
    "chapter": "2",
    "group": "ER",
    "question": "Điểm khác biệt cốt lõi giữa fan trap và chasm trap là gì?",
    "options": [
      "Fan trap: đường đi có tồn tại nhưng nhập nhằng; chasm trap: đường đi không tồn tại với một số thể hiện",
      "Fan trap xảy ra với quan hệ M:N, chasm trap với quan hệ 1:1",
      "Fan trap là lỗi cú pháp, chasm trap là lỗi ngữ nghĩa",
      "Hai loại bẫy này là một, chỉ khác tên gọi"
    ],
    "answer": "A"
  },
  {
    "id": "B2-38",
    "bankCh": 2,
    "no": 38,
    "chapter": "2",
    "group": "ER",
    "question": "Mô hình EER bổ sung thêm những khái niệm nào so với mô hình ER?",
    "options": [
      "Subclass/superclass, specialization/generalization, category (union type), và kế thừa thuộc tính lẫn mối quan hệ",
      "Khóa chính, khóa ngoại và ràng buộc tham chiếu",
      "Chỉ mục, phân mảnh và nhân bản",
      "Chuẩn hóa và phụ thuộc hàm"
    ],
    "answer": "A",
    "explanation": "EER ra đời để thiết kế lược đồ chính xác hơn, phản ánh sát hơn các tính chất và ràng buộc của dữ liệu trong những ứng dụng phức tạp."
  },
  {
    "id": "B2-39",
    "bankCh": 2,
    "no": 39,
    "chapter": "2",
    "group": "ER",
    "question": "Quan hệ lớp cha/lớp con thường được gọi là quan hệ gì và có tỉ số lực lượng bao nhiêu?",
    "options": [
      "Quan hệ HAS-A, tỉ số 1:N",
      "Quan hệ IS-A, tỉ số 1:1",
      "Quan hệ PART-OF, tỉ số M:N",
      "Quan hệ đệ quy, tỉ số 1:1"
    ],
    "answer": "B"
  },
  {
    "id": "B2-40",
    "bankCh": 2,
    "no": 40,
    "chapter": "2",
    "group": "ER",
    "question": "Phát biểu nào SAI về quan hệ superclass/subclass?",
    "options": [
      "Một thực thể của lớp con chính là thực thể của lớp cha, chỉ đóng một vai trò cụ thể khác",
      "Một thực thể không thể tồn tại trong CSDL nếu chỉ là thành viên của lớp con mà không phải thành viên của lớp cha",
      "Không nhất thiết mọi thực thể của lớp cha đều phải thuộc về một lớp con nào đó",
      "Một thực thể của lớp con có thể tồn tại độc lập mà không cần thuộc lớp cha"
    ],
    "answer": "D"
  },
  {
    "id": "B2-41",
    "bankCh": 2,
    "no": 41,
    "chapter": "2",
    "group": "ER",
    "question": "Chọn phát biểu ĐÚNG về tính kế thừa (inheritance):",
    "options": [
      "Một thực thể thuộc lớp con có thể tồn tại mà không thuộc lớp cha",
      "Thực thể thuộc lớp con kế thừa tất cả thuộc tính và mối quan hệ của lớp cha; lớp con cùng với các thuộc tính riêng (local attributes) của nó có thể được xem là một kiểu thực thể độc lập",
      "Một thực thể lớp cha bắt buộc phải thuộc ít nhất một lớp con",
      "Lớp con không được có thuộc tính riêng"
    ],
    "answer": "B"
  },
  {
    "id": "B2-42",
    "bankCh": 2,
    "no": 42,
    "chapter": "2",
    "group": "ER",
    "question": "Chọn phát biểu ĐÚNG phân biệt Specialization và Generalization:",
    "options": [
      "Specialization là \"bottom-up\", Generalization là \"top-down\"",
      "Specialization là quá trình \"top-down\" phân chia lớp cha thành các lớp con dựa trên một đặc điểm phân biệt; Generalization là quá trình \"bottom-up\" gộp nhiều kiểu thực thể có đặc điểm chung thành một lớp cha",
      "Cả hai đều là \"top-down\", chỉ khác ngữ cảnh",
      "Cả hai đều là \"bottom-up\", chỉ khác ngữ cảnh"
    ],
    "answer": "B",
    "explanation": "Một kiểu thực thể có thể có nhiều specialization khác nhau dựa trên các đặc điểm phân biệt khác nhau."
  },
  {
    "id": "B2-43",
    "bankCh": 2,
    "no": 43,
    "chapter": "2",
    "group": "ER",
    "question": "Ba cách xác định thành viên của một lớp con là:",
    "options": [
      "Predicate-defined (condition-defined), attribute-defined specialization, và user-defined",
      "Total, partial và disjoint",
      "Simple, composite và derived",
      "Hierarchy, lattice và category"
    ],
    "answer": "A"
  },
  {
    "id": "B2-44",
    "bankCh": 2,
    "no": 44,
    "chapter": "2",
    "group": "ER",
    "question": "Thế nào là attribute-defined specialization?",
    "options": [
      "Mỗi lớp con được xác định bởi một điều kiện trên một thuộc tính khác nhau",
      "Tất cả các lớp con trong một specialization đều có điều kiện thành viên đặt trên cùng một thuộc tính của lớp cha; thuộc tính đó gọi là defining attribute",
      "Người dùng tự quyết định từng thực thể thuộc lớp con nào",
      "Lớp con không có thuộc tính riêng nào"
    ],
    "answer": "B",
    "explanation": "Ví dụ: JobType là defining attribute của specialization {SECRETARY, TECHNICIAN, ENGINEER} của EMPLOYEE."
  },
  {
    "id": "B2-45",
    "bankCh": 2,
    "no": 45,
    "chapter": "2",
    "group": "ER",
    "question": "Lớp con user-defined khác predicate-defined ở điểm nào?",
    "options": [
      "Không có điều kiện nào xác định thành viên; người dùng chỉ định riêng lẻ cho từng thực thể bằng một thao tác thêm thực thể vào lớp con",
      "Do hệ thống tự động xác định dựa trên khóa chính",
      "Chỉ áp dụng cho category",
      "Luôn kèm ràng buộc total"
    ],
    "answer": "A"
  },
  {
    "id": "B2-46",
    "bankCh": 2,
    "no": 46,
    "chapter": "2",
    "group": "ER",
    "question": "Hai ràng buộc cơ bản áp dụng cho một specialization/generalization là gì, và chúng có quan hệ ra sao?",
    "options": [
      "Total và partial; chúng loại trừ lẫn nhau",
      "Ràng buộc rời nhau (disjointness: disjoint hoặc overlapping) và ràng buộc đầy đủ (completeness: total hoặc partial); hai ràng buộc này độc lập với nhau nên có 4 tổ hợp",
      "Disjoint và overlapping; chúng luôn đi kèm total",
      "Predicate-defined và user-defined"
    ],
    "answer": "B",
    "explanation": "Bốn tổ hợp: disjoint-total, disjoint-partial, overlapping-total, overlapping-partial."
  },
  {
    "id": "B2-47",
    "bankCh": 2,
    "no": 47,
    "chapter": "2",
    "group": "ER",
    "question": "Trong một công ty, mỗi nhân viên có thể là Kỹ sư hoặc Thư ký nhưng không thể là cả hai. Ràng buộc áp dụng là:",
    "options": [
      "Disjoint (ký hiệu d)",
      "Overlapping (ký hiệu o)",
      "Total (đường đôi)",
      "Partial (đường đơn)"
    ],
    "answer": "A"
  },
  {
    "id": "B2-48",
    "bankCh": 2,
    "no": 48,
    "chapter": "2",
    "group": "ER",
    "question": "Trong một công ty, một nhân viên có thể vừa là Kỹ sư vừa là Trưởng nhóm. Ràng buộc áp dụng là:",
    "options": [
      "Disjoint (d)",
      "Overlapping (o)",
      "Total (đường đôi)",
      "Partial (đường đơn)"
    ],
    "answer": "B"
  },
  {
    "id": "B2-49",
    "bankCh": 2,
    "no": 49,
    "chapter": "2",
    "group": "ER",
    "question": "Mọi nhân viên trong công ty đều phải thuộc ít nhất một trong các lớp con: Kỹ sư, Thư ký, Quản lý. Ràng buộc áp dụng là:",
    "options": [
      "Disjoint (d)",
      "Overlapping (o)",
      "Total (đường đôi)",
      "Partial (đường đơn)"
    ],
    "answer": "C"
  },
  {
    "id": "B2-50",
    "bankCh": 2,
    "no": 50,
    "chapter": "2",
    "group": "ER",
    "question": "Một số nhân viên có thể không thuộc bất kỳ lớp con nào. Ràng buộc áp dụng là:",
    "options": [
      "Disjoint (d)",
      "Overlapping (o)",
      "Total (đường đôi)",
      "Partial (đường đơn)"
    ],
    "answer": "D"
  },
  {
    "id": "B2-51",
    "bankCh": 2,
    "no": 51,
    "chapter": "2",
    "group": "ER",
    "question": "Vì sao generalization thường mang ràng buộc total?",
    "options": [
      "Vì generalization luôn tạo ra lớp con rời nhau",
      "Vì lớp cha được dẫn xuất từ chính các lớp con, nên hợp của các lớp con đúng bằng lớp cha",
      "Vì generalization là quá trình top-down",
      "Vì generalization không cho phép thuộc tính riêng ở lớp con"
    ],
    "answer": "B"
  },
  {
    "id": "B2-52",
    "bankCh": 2,
    "no": 52,
    "chapter": "2",
    "group": "ER",
    "question": "Theo định nghĩa hình thức, specialization Z = {S<sub>1</sub>, S<sub>2</sub>, ..., S<sub>n</sub>} với lớp cha G là total khi nào và disjoint khi nào?",
    "options": [
      "Total khi S<sub>1</sub> ∪ S<sub>2</sub> ∪ ... ∪ S<sub>n</sub> = G; disjoint khi S<sub>i</sub> ∩ S<sub>j</sub> = ∅ với mọi i ≠ j",
      "Total khi S<sub>i</sub> ∩ S<sub>j</sub> = ∅; disjoint khi S<sub>1</sub> ∪ ... ∪ S<sub>n</sub> = G",
      "Total khi n ≥ 2; disjoint khi n = 1",
      "Total khi mọi S<sub>i</sub> có cùng số thực thể"
    ],
    "answer": "A"
  },
  {
    "id": "B2-53",
    "bankCh": 2,
    "no": 53,
    "chapter": "2",
    "group": "ER",
    "question": "Phân biệt specialization hierarchy và specialization lattice:",
    "options": [
      "Hierarchy: mỗi lớp con chỉ tham gia vào một quan hệ lớp cha/lớp con ⇒ cấu trúc cây, đơn kế thừa. Lattice: một lớp con có thể tham gia vào nhiều quan hệ lớp cha/lớp con ⇒ đa kế thừa",
      "Hierarchy cho phép đa kế thừa, lattice chỉ cho đơn kế thừa",
      "Hierarchy dùng cho specialization, lattice dùng cho generalization",
      "Hai khái niệm hoàn toàn tương đương"
    ],
    "answer": "A"
  },
  {
    "id": "B2-54",
    "bankCh": 2,
    "no": 54,
    "chapter": "2",
    "group": "ER",
    "question": "Trong một lattice, nếu cùng một thuộc tính bắt nguồn từ một lớp cha được kế thừa nhiều lần qua các đường khác nhau thì sao?",
    "options": [
      "Thuộc tính đó bị nhân bản thành nhiều bản sao",
      "Thuộc tính chỉ được đưa vào lớp con dùng chung (shared subclass) đúng một lần",
      "Xảy ra lỗi thiết kế, phải tách lattice thành hierarchy",
      "Thuộc tính đó bị loại bỏ hoàn toàn"
    ],
    "answer": "B",
    "explanation": "Ngoài ra, trong lattice/hierarchy một lớp con kế thừa thuộc tính của cả lớp cha trực tiếp lẫn mọi lớp cha tiền bối của nó."
  },
  {
    "id": "B2-55",
    "bankCh": 2,
    "no": 55,
    "chapter": "2",
    "group": "ER",
    "question": "Category (union type) được định nghĩa là gì?",
    "options": [
      "Một lớp con của đúng một lớp cha, được xác định bằng điều kiện",
      "Lớp con trong một quan hệ lớp cha/lớp con duy nhất nhưng có nhiều hơn một lớp cha; nó là tập con của hợp các lớp cha đó: T ⊆ (D<sub>1</sub> ∪ D<sub>2</sub> ∪ ... ∪ D<sub>n</sub>)",
      "Một lớp con nằm trong nhiều quan hệ riêng biệt, mỗi quan hệ có một lớp cha",
      "Một kiểu thực thể yếu có nhiều thực thể chủ"
    ],
    "answer": "B"
  },
  {
    "id": "B2-56",
    "bankCh": 2,
    "no": 56,
    "chapter": "2",
    "group": "ER",
    "question": "So sánh Category và Shared Subclass, phát biểu nào ĐÚNG?",
    "options": [
      "Category: thành viên chỉ tồn tại trong một lớp cha (quan hệ OR), là tập con của hợp các lớp cha. Shared subclass: thành viên phải tồn tại trong tất cả lớp cha (quan hệ AND), là tập con của giao các lớp cha",
      "Category: thành viên phải tồn tại trong mọi lớp cha; Shared subclass: chỉ cần một lớp cha",
      "Cả hai đều là tập con của hợp các lớp cha",
      "Cả hai đều chỉ có đúng một lớp cha"
    ],
    "answer": "A",
    "explanation": "Ví dụ: OWNER (là COMPANY hoặc BANK hoặc PERSON) là category; ENGINEERING_MANAGER (phải đồng thời là ENGINEER, MANAGER và SALARIED_EMPLOYEE) là shared subclass."
  },
  {
    "id": "B2-57",
    "bankCh": 2,
    "no": 57,
    "chapter": "2",
    "group": "ER",
    "question": "Cơ chế kế thừa của category khác shared subclass ra sao?",
    "options": [
      "Category kế thừa toàn bộ thuộc tính của mọi lớp cha",
      "Kế thừa của category hoạt động chọn lọc: mỗi thực thể chỉ kế thừa thuộc tính của lớp cha mà nó thực sự thuộc về; còn shared subclass kế thừa tất cả thuộc tính của mọi lớp cha",
      "Category không kế thừa gì cả",
      "Hai cơ chế kế thừa hoàn toàn giống nhau"
    ],
    "answer": "B"
  },
  {
    "id": "B2-58",
    "bankCh": 2,
    "no": 58,
    "chapter": "2",
    "group": "ER",
    "question": "Category total và partial khác nhau thế nào và được ký hiệu ra sao?",
    "options": [
      "Total: chứa hợp của tất cả thực thể trong các lớp cha, ký hiệu bằng đường đôi nối category với hình tròn. Partial: chỉ chứa một tập con của hợp đó, ký hiệu bằng đường đơn",
      "Total dùng đường đơn, partial dùng đường đôi",
      "Total nghĩa là các lớp cha rời nhau",
      "Category luôn là total, không có loại partial"
    ],
    "answer": "A",
    "explanation": "Các lớp cha của một category có thể có khóa khác nhau (ví dụ category OWNER) hoặc cùng khóa (ví dụ REGISTERED_VEHICLE)."
  },
  {
    "id": "B2-59",
    "bankCh": 2,
    "no": 59,
    "chapter": "2",
    "group": "ER",
    "question": "Ví dụ nào là Category (Union Type) trong EER?",
    "options": [
      "Một nhân viên có thể là Kỹ sư hoặc Thư ký, nhưng chỉ thuộc một lớp con",
      "Chủ sở hữu xe (OWNER) trong CSDL đăng ký xe có thể là một PERSON, một BANK hoặc một COMPANY – ba kiểu thực thể khác nhau và độc lập",
      "Một nhân viên phải thuộc ít nhất một trong các lớp con Kỹ sư, Thư ký, Quản lý",
      "Một trưởng nhóm kỹ thuật vừa là Kỹ sư vừa là Quản lý"
    ],
    "answer": "B",
    "explanation": "Phương án {{0}} và {{2}} là specialization thông thường (chỉ một lớp cha); {{3}} là shared subclass."
  },
  {
    "id": "B2-60",
    "bankCh": 2,
    "no": 60,
    "chapter": "2",
    "group": "ER",
    "question": "So sánh category REGISTERED_VEHICLE với lớp cha VEHICLE trong specialization. Phát biểu nào ĐÚNG?",
    "options": [
      "Category REGISTERED_VEHICLE chỉ gồm một số xe hơi và một số xe tải (những xe đã đăng ký), và chỉ hai loại này mới có thể là thành viên. Ngược lại, nếu VEHICLE là lớp cha thì mọi xe hơi và xe tải đều là VEHICLE, và VEHICLE còn có thể chứa các loại khác như xe máy",
      "Category và lớp cha là hai tên gọi của cùng một khái niệm",
      "Category luôn chứa nhiều thực thể hơn lớp cha",
      "Lớp cha chỉ chứa các thực thể đã đăng ký"
    ],
    "answer": "A"
  },
  {
    "id": "B2-61",
    "bankCh": 2,
    "no": 61,
    "chapter": "2",
    "group": "ER",
    "question": "Theo hướng dẫn về lựa chọn thiết kế cho specialization/generalization, khi nào nên gộp lớp con vào lớp cha?",
    "options": [
      "Khi lớp con có nhiều thuộc tính riêng",
      "Khi lớp con có rất ít thuộc tính riêng và không có mối quan hệ riêng nào; nếu mọi lớp con đều như vậy thì gộp tất cả vào lớp cha và thay bằng một hoặc vài thuộc tính kiểu (type attribute)",
      "Khi có nhiều hơn ba lớp con",
      "Khi specialization là total"
    ],
    "answer": "B",
    "explanation": "Bài giảng cũng khuyến nghị nên hạn chế dùng union type / category, và việc chọn disjoint/overlapping, total/partial phải do quy tắc của miền ứng dụng quyết định."
  },
  {
    "id": "B2-62",
    "bankCh": 2,
    "no": 62,
    "chapter": "3",
    "group": "MAP",
    "question": "Chọn phát biểu ĐÚNG về Superkey và Key:",
    "options": [
      "Superkey là tập thuộc tính tối tiểu xác định bộ, Key là tập thuộc tính bất kỳ",
      "Superkey là tập thuộc tính sao cho không hai bộ nào trùng giá trị trên nó; Key là superkey tối tiểu (bỏ bất kỳ thuộc tính nào cũng không còn là superkey)",
      "Superkey và Key đều cho phép trùng bộ",
      "Key được phép NULL, Superkey thì không"
    ],
    "answer": "B"
  },
  {
    "id": "B2-63",
    "bankCh": 2,
    "no": 63,
    "chapter": "3",
    "group": "MAP",
    "question": "Chọn phát biểu ĐÚNG về Primary Key:",
    "options": [
      "Primary Key có thể chứa giá trị NULL",
      "Primary Key được chọn ra từ một trong các candidate key và không được phép NULL",
      "Primary Key là toàn bộ tập thuộc tính của quan hệ",
      "Primary Key chỉ áp dụng cho khóa ngoại"
    ],
    "answer": "B"
  },
  {
    "id": "B2-64",
    "bankCh": 2,
    "no": 64,
    "chapter": "3",
    "group": "MAP",
    "question": "Trong mô hình quan hệ, foreign key được dùng để:",
    "options": [
      "Xác định tập thuộc tính tối tiểu của một bộ",
      "Tham chiếu tới khóa chính của một quan hệ khác, hoặc mang giá trị NULL",
      "Xác định bậc (degree) của quan hệ",
      "Đếm số bộ trong quan hệ"
    ],
    "answer": "B"
  },
  {
    "id": "B2-65",
    "bankCh": 2,
    "no": 65,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho STUDENT(Name, SSN, HomePhone, Address, OfficePhone, Age, GPA) có 200 bộ. Chọn đáp án đúng:",
    "options": [
      "Cardinality = 7, Degree = 200",
      "Cardinality = 200, Degree = 7",
      "Cardinality = 7, Degree = 7",
      "Cardinality = 200, Degree = 200"
    ],
    "answer": "B",
    "explanation": "Degree là số cột (thuộc tính); Cardinality là số dòng (bộ)."
  },
  {
    "id": "B2-66",
    "bankCh": 2,
    "no": 66,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho hai thực thể A(<u>a<sub>1</sub></u>, a<sub>2</sub>) và B(<u>b<sub>1</sub></u>, b<sub>2</sub>) có quan hệ 1:1, trong đó B tham gia toàn phần. Cách ánh xạ tốt nhất là:",
    "options": [
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>, b<sub>1</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>, a<sub>1</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>, a<sub>2</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>, b<sub>1</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>, a<sub>1</sub>)"
    ],
    "answer": "B",
    "explanation": "Quy tắc: với quan hệ 1:1, đặt khóa ngoại vào phía tham gia toàn phần để tránh giá trị NULL. Vì mọi thực thể B đều tham gia nên cột a<sub>1</sub> trong B không bao giờ NULL. Phương án {{3}} nhân đôi khóa ngoại một cách dư thừa; {{2}} tham chiếu sai (dùng a<sub>2</sub> thay vì khóa a<sub>1</sub>)."
  },
  {
    "id": "B2-67",
    "bankCh": 2,
    "no": 67,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho A(<u>a<sub>1</sub></u>, a<sub>2</sub>) và B(<u>b<sub>1</sub></u>, b<sub>2</sub>) có quan hệ 1:N (một A liên kết nhiều B). Cách ánh xạ đúng là:",
    "options": [
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>, b<sub>1</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>, a<sub>1</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>, b<sub>1</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>, a<sub>1</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>) và thêm bảng R(a<sub>1</sub>, b<sub>1</sub>)"
    ],
    "answer": "B",
    "explanation": "Quy tắc: khóa ngoại luôn đặt ở phía N. Nếu đặt ở phía 1 (phương án {{0}}) thì mỗi A chỉ lưu được một b<sub>1</sub> ⇒ mất thông tin. Phương án {{3}} đúng về mặt kỹ thuật nhưng dư thừa một bảng cho quan hệ 1:N."
  },
  {
    "id": "B2-68",
    "bankCh": 2,
    "no": 68,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho A(<u>a<sub>1</sub></u>, a<sub>2</sub>) và B(<u>b<sub>1</sub></u>, b<sub>2</sub>) có quan hệ M:N kèm thuộc tính riêng d của quan hệ. Cách ánh xạ đúng là:",
    "options": [
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>), R(<u>a<sub>1</sub>, b<sub>1</sub></u>, d)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>, b<sub>1</sub>, d), B(<u>b<sub>1</sub></u>, b<sub>2</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>, b<sub>1</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>, a<sub>1</sub>)",
      "A(<u>a<sub>1</sub></u>, a<sub>2</sub>), B(<u>b<sub>1</sub></u>, b<sub>2</sub>, a<sub>1</sub>, d)"
    ],
    "answer": "A",
    "explanation": "Quan hệ M:N bắt buộc phải tạo một quan hệ riêng, khóa chính là tổ hợp hai khóa ngoại; thuộc tính của quan hệ M:N cũng đặt vào bảng này vì không thể chuyển sang bên nào."
  },
  {
    "id": "B2-69",
    "bankCh": 2,
    "no": 69,
    "chapter": "3",
    "group": "MAP",
    "question": "Một quan hệ bậc ba (ternary) giữa A, B, C được ánh xạ như thế nào?",
    "options": [
      "Tạo ba quan hệ nhị phân riêng biệt giữa từng cặp",
      "Tạo một quan hệ mới chứa khóa ngoại của cả ba thực thể, khóa chính thường là tổ hợp ba khóa ngoại đó (kèm các thuộc tính của quan hệ nếu có)",
      "Đưa khóa ngoại của B và C vào bảng A",
      "Không thể ánh xạ, phải chuyển về nhị phân trước"
    ],
    "answer": "B"
  },
  {
    "id": "B2-70",
    "bankCh": 2,
    "no": 70,
    "chapter": "3",
    "group": "MAP",
    "question": "Một thuộc tính đa trị M của thực thể E(<u>e<sub>1</sub></u>, e<sub>2</sub>) được ánh xạ thành gì?",
    "options": [
      "Một cột M trong bảng E, lưu các giá trị cách nhau bởi dấu phẩy",
      "Một quan hệ riêng E_M(<u>e<sub>1</sub>, M</u>) với khóa chính là tổ hợp khóa của E và chính giá trị M; e<sub>1</sub> là khóa ngoại tham chiếu E",
      "Nhiều cột M<sub>1</sub>, M<sub>2</sub>, ..., M<sub>k</sub> trong bảng E",
      "Bỏ qua vì mô hình quan hệ không hỗ trợ"
    ],
    "answer": "B",
    "explanation": "Đây cũng chính là lý do mô hình quan hệ yêu cầu dạng chuẩn 1 – mỗi ô chỉ chứa một giá trị nguyên tử."
  },
  {
    "id": "B2-71",
    "bankCh": 2,
    "no": 71,
    "chapter": "3",
    "group": "MAP",
    "question": "Một thuộc tính tổ hợp (composite) được ánh xạ như thế nào?",
    "options": [
      "Tạo một bảng riêng cho thuộc tính tổ hợp",
      "Chỉ giữ lại các thành phần đơn của nó làm các cột riêng biệt trong bảng; bản thân thuộc tính tổ hợp không xuất hiện",
      "Lưu toàn bộ thuộc tính tổ hợp vào một cột kiểu chuỗi",
      "Chuyển thành thuộc tính suy diễn"
    ],
    "answer": "B",
    "explanation": "Ví dụ Address(Street, City, Zip) trở thành ba cột Street, City, Zip."
  },
  {
    "id": "B2-72",
    "bankCh": 2,
    "no": 72,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho thực thể yếu DEPENDENT với partial key DepName, thuộc về EMPLOYEE(EmpID, Name), và DEPENDENT có thuộc tính đa trị PhoneNumbers. Cách ánh xạ đúng là:",
    "options": [
      "EMPLOYEE(<u>EmpID</u>, Name), DEPENDENT(<u>EmpID, DepName</u>, ...), DEP_PHONE(<u>EmpID, DepName, PhoneNumber</u>)",
      "EMPLOYEE(<u>EmpID</u>, Name, PhoneNumbers), DEPENDENT(<u>DepName</u>, ...)",
      "DEPENDENT(<u>DepName</u>, PhoneNumbers), EMPLOYEE(<u>EmpID</u>, Name)",
      "EMPLOYEE(<u>EmpID</u>, Name), DEPENDENT(<u>DepName</u>, EmpID, PhoneNumbers)"
    ],
    "answer": "A",
    "explanation": "Hai quy tắc cùng áp dụng: (1) thực thể yếu lấy khóa chính là tổ hợp khóa của thực thể chủ với partial key; (2) thuộc tính đa trị tách thành bảng riêng, và bảng này phải tham chiếu tới toàn bộ khóa chính của thực thể gốc – tức cả EmpID lẫn DepName, chứ không chỉ DepName."
  },
  {
    "id": "B2-73",
    "bankCh": 2,
    "no": 73,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho quan hệ đệ quy SUPERVISION trên EMPLOYEE(SSN, Name, Salary): mỗi nhân viên có nhiều nhất một người giám sát, một người giám sát có thể quản lý nhiều nhân viên. Cách ánh xạ đúng là:",
    "options": [
      "EMPLOYEE(<u>SSN</u>, Name, Salary, SuperSSN) với SuperSSN là khóa ngoại tham chiếu tới chính EMPLOYEE(SSN) và cho phép NULL",
      "Tạo hai bảng SUPERVISOR và SUBORDINATE, mỗi bảng chép lại toàn bộ nhân viên",
      "EMPLOYEE(<u>SSN</u>, Name, Salary) và SUPERVISION(<u>SSN</u>, SuperSSN)",
      "Không ánh xạ được vì mô hình quan hệ không cho phép bảng tham chiếu chính nó"
    ],
    "answer": "A",
    "explanation": "Quan hệ đệ quy vẫn tuân theo quy tắc chung của 1:N – đặt khóa ngoại ở phía N – chỉ khác là bảng tham chiếu chính nó. SuperSSN phải cho phép NULL vì người đứng đầu công ty không có ai giám sát. Phương án {{2}} tuy không sai về mặt bảo toàn thông tin nhưng dư thừa một bảng cho quan hệ 1:N, và cần thêm ràng buộc UNIQUE(SSN) mới đúng ngữ nghĩa."
  },
  {
    "id": "B2-74",
    "bankCh": 2,
    "no": 74,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho A(<u>a<sub>1</sub></u>, a<sub>2</sub>) và B(<u>b<sub>1</sub></u>, b<sub>2</sub>) có quan hệ 1:1 và cả hai đều tham gia bộ phận (partial). Nhận định nào ĐÚNG NHẤT?",
    "options": [
      "Bắt buộc phải gộp A và B thành một bảng duy nhất",
      "Có thể đặt khóa ngoại ở một trong hai phía, nhưng cột đó phải cho phép NULL và phải khai báo UNIQUE để bảo đảm tính 1:1; nếu muốn tránh hoàn toàn NULL thì tạo bảng quan hệ riêng R(a<sub>1</sub>, b<sub>1</sub>) với UNIQUE trên cả hai cột",
      "Phải đặt khóa ngoại ở cả hai phía để bảo đảm 1:1",
      "Quan hệ 1:1 với hai phía đều partial là không hợp lệ trong mô hình ER"
    ],
    "answer": "B",
    "explanation": "Điểm mấu chốt hay bị quên: chỉ đặt khóa ngoại thôi thì mới ra 1:N; phải thêm UNIQUE trên cột khóa ngoại mới ép được thành 1:1. Phương án {{2}} tạo dư thừa và có nguy cơ hai chiều mâu thuẫn nhau."
  },
  {
    "id": "B2-75",
    "bankCh": 2,
    "no": 75,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho chuỗi thực thể yếu hai cấp: BUILDING(BldgID, Address); ROOM là thực thể yếu của BUILDING với partial key RoomNo; EQUIPMENT là thực thể yếu của ROOM với partial key EqNo. Khóa chính của bảng EQUIPMENT là:",
    "options": [
      "(EqNo)",
      "(RoomNo, EqNo)",
      "(BldgID, RoomNo, EqNo)",
      "(BldgID, EqNo)"
    ],
    "answer": "C",
    "explanation": "Khóa của thực thể yếu lan truyền theo chuỗi: ROOM có khóa (BldgID, RoomNo); EQUIPMENT lấy toàn bộ khóa của thực thể chủ rồi ghép thêm partial key của mình. Phương án {{1}} sai vì RoomNo chỉ là partial key – hai tòa nhà khác nhau đều có thể có phòng số 101."
  },
  {
    "id": "B2-76",
    "bankCh": 2,
    "no": 76,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho quan hệ bậc ba SUPPLY giữa SUPPLIER, PART, PROJECT với ràng buộc: với mỗi cặp (linh kiện, dự án) chỉ có đúng một nhà cung cấp. Sau khi ánh xạ, khóa chính của bảng SUPPLY là:",
    "options": [
      "(SupplierID, PartID, ProjectID)",
      "(PartID, ProjectID)",
      "(SupplierID, PartID)",
      "(SupplierID)"
    ],
    "answer": "B",
    "explanation": "Quy tắc tổng quát cho quan hệ n-ngôi: khóa chính là tổ hợp các khóa ngoại của những thực thể nằm ở phía N; thực thể nằm ở phía 1 (ở đây là SUPPLIER) chỉ là thuộc tính thường. Nếu không có ràng buộc gì thì mới lấy cả ba (phương án A)."
  },
  {
    "id": "B2-77",
    "bankCh": 2,
    "no": 77,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho ký hiệu (min, max): EMPLOYEE –(1,1)– WORKS_FOR –(0,N)– DEPARTMENT. Cách ánh xạ đúng là:",
    "options": [
      "DEPARTMENT(DNumber, DName, SSN) với SSN cho phép NULL",
      "EMPLOYEE(SSN, Name, DNo) với DNo là khóa ngoại NOT NULL; DEPARTMENT(DNumber, DName)",
      "Tạo bảng riêng WORKS_FOR(SSN, DNumber)",
      "EMPLOYEE(SSN, Name, DNo) với DNo cho phép NULL"
    ],
    "answer": "B",
    "explanation": "Đọc ký hiệu: EMPLOYEE (1,1) nghĩa là mỗi nhân viên tham gia ít nhất 1 và nhiều nhất 1 lần ⇒ vừa toàn phần (min = 1) vừa nằm ở phía N (max = 1 nên phía đối diện là phía 1). DEPARTMENT (0,N) nghĩa là phòng có thể chưa có nhân viên nào. Vậy khóa ngoại đặt ở EMPLOYEE và vì tham gia toàn phần nên phải NOT NULL – đây chính là chỗ phương án {{3}} bỏ sót."
  },
  {
    "id": "B2-78",
    "bankCh": 2,
    "no": 78,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho specialization disjoint và total của EMPLOYEE thành SECRETARY, TECHNICIAN, ENGINEER, trong đó mỗi lớp con chỉ có một, hai thuộc tính riêng và không có mối quan hệ riêng nào. Cách ánh xạ gọn nhất là:",
    "options": [
      "Tạo 4 bảng: một cho lớp cha và ba cho ba lớp con",
      "Tạo 3 bảng, mỗi bảng cho một lớp con và chép lại toàn bộ thuộc tính của lớp cha",
      "Tạo một bảng duy nhất EMPLOYEE chứa mọi thuộc tính của cả lớp cha lẫn ba lớp con, kèm một thuộc tính kiểu JobType cho biết mỗi nhân viên thuộc lớp con nào",
      "Không thể ánh xạ specialization sang mô hình quan hệ"
    ],
    "answer": "C",
    "explanation": "Cách này chỉ dùng được khi specialization disjoint (mỗi thực thể thuộc tối đa một lớp con nên một cột kiểu là đủ) và khi các lớp con ít thuộc tính riêng – nếu không, bảng sẽ đầy giá trị NULL. Phương án {{1}} chỉ hợp lệ khi specialization là total (nếu partial sẽ mất những nhân viên không thuộc lớp con nào)."
  },
  {
    "id": "B2-79",
    "bankCh": 2,
    "no": 79,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho specialization của EMPLOYEE thành các lớp con ENGINEER, MANAGER, TECHNICIAN, mỗi lớp con chỉ có vài thuộc tính riêng và không có mối quan hệ riêng nào, nhưng specialization là overlapping (một nhân viên có thể vừa là ENGINEER vừa là MANAGER). Nếu vẫn muốn dùng một bảng duy nhất thì phải làm sao?",
    "options": [
      "Vẫn dùng một cột JobType như trường hợp disjoint",
      "Thay cột kiểu đơn bằng nhiều cột cờ Boolean, mỗi lớp con một cột (IsEngineer, IsManager, ...), vì một thực thể có thể thuộc nhiều lớp con cùng lúc",
      "Tạo thêm một bảng trung gian M:N giữa EMPLOYEE và JobType",
      "Overlapping specialization bắt buộc phải tách thành nhiều bảng, không dùng một bảng được"
    ],
    "answer": "B",
    "explanation": "Một cột JobType chỉ lưu được một giá trị nên không diễn tả được tình huống overlapping – đây là lý do phương án {{0}} sai. (Phương án {{2}} cũng là một thiết kế hợp lệ nhưng không còn là \"một bảng duy nhất\".)"
  },
  {
    "id": "B2-80",
    "bankCh": 2,
    "no": 80,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho category OWNER là tập con của hợp ba lớp cha PERSON(SSN, ...), BANK(BankCode, ...), COMPANY(TaxID, ...). Vấn đề gì nảy sinh khi ánh xạ và cách giải quyết là gì?",
    "options": [
      "Không có vấn đề gì, chỉ cần đặt khóa ngoại tới cả ba bảng",
      "Ba lớp cha có khóa chính khác nhau nên không có thuộc tính nào dùng chung làm khóa cho OWNER; phải đưa vào một khóa thay thế (surrogate key) OwnerID, rồi thêm cột này vào cả ba bảng cha làm khóa ngoại",
      "Phải gộp ba lớp cha thành một bảng duy nhất",
      "Category không thể ánh xạ sang mô hình quan hệ"
    ],
    "answer": "B",
    "explanation": "Trường hợp các lớp cha cùng khóa (ví dụ category REGISTERED_VEHICLE với CAR và TRUCK cùng dùng VehicleID) thì không cần surrogate key – đây chính là điểm khác biệt cần nhớ."
  },
  {
    "id": "B2-81",
    "bankCh": 2,
    "no": 81,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho shared subclass ENGINEERING_MANAGER kế thừa từ ba lớp cha ENGINEER, MANAGER, SALARIED_EMPLOYEE – cả ba đều là lớp con của EMPLOYEE(SSN, ...). Cách ánh xạ đúng là:",
    "options": [
      "ENG_MANAGER(SSN, các thuộc tính riêng) với SSN là khóa ngoại tham chiếu tới cả ba bảng lớp cha, bảo đảm mỗi thành viên phải tồn tại đồng thời trong cả ba",
      "ENG_MANAGER(SSN, ...) với SSN chỉ tham chiếu tới một trong ba lớp cha",
      "Cần một surrogate key vì có nhiều hơn một lớp cha",
      "Phải tạo ba bảng riêng, mỗi bảng ứng với một đường kế thừa"
    ],
    "answer": "A",
    "explanation": "Điểm phân biệt then chốt với category: shared subclass là tập con của giao các lớp cha (quan hệ AND) nên thành viên phải có mặt ở mọi lớp cha; hơn nữa ba lớp cha ở đây cùng khóa SSN (vì cùng dẫn xuất từ EMPLOYEE) nên không cần surrogate key – đó là lý do phương án {{2}} sai."
  },
  {
    "id": "B2-82",
    "bankCh": 2,
    "no": 82,
    "chapter": "3",
    "group": "MAP",
    "question": "Thực thể EMPLOYEE(SSN, Name) có thuộc tính đa trị Phones, trong đó mỗi phần tử lại là thuộc tính tổ hợp {PhoneType, PhoneNumber} (một nhân viên có thể có nhiều số, mỗi số kèm loại \"nhà riêng\"/\"cơ quan\"; một số điện thoại không lặp lại ở cùng một người). Cách ánh xạ đúng là:",
    "options": [
      "EMPLOYEE(<u>SSN</u>, Name, PhoneType, PhoneNumber)",
      "EMPLOYEE(<u>SSN</u>, Name, Phone1, Phone2, Phone3)",
      "EMPLOYEE(<u>SSN</u>, Name) và EMP_PHONE(<u>SSN, PhoneNumber</u>, PhoneType), trong đó SSN là khóa ngoại tham chiếu EMPLOYEE",
      "EMPLOYEE(<u>SSN</u>, Name) và EMP_PHONE(<u>SSN, PhoneType</u>, PhoneNumber)"
    ],
    "answer": "C",
    "explanation": "Thuộc tính đa trị luôn tách thành bảng riêng; vì phần tử là thuộc tính tổ hợp nên các thành phần của nó trở thành các cột riêng. Phương án {{0}} vi phạm dạng chuẩn 1 và làm SSN không còn là khóa; {{1}} cố định cứng số lượng nên không mở rộng được. Phương án {{3}} là bẫy tinh vi: lấy (SSN, PhoneType) làm khóa sẽ chỉ cho phép mỗi nhân viên có đúng một số cho mỗi loại – một ràng buộc mà đề bài không hề nêu."
  },
  {
    "id": "B2-83",
    "bankCh": 2,
    "no": 83,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ sau:",
    "options": [
      "Mọi nhân viên đều phải quản lý một phòng ban",
      "Mọi phòng ban đều phải có người quản lý, nhưng không phải nhân viên nào cũng quản lý phòng ban",
      "Một phòng ban có thể có nhiều người quản lý",
      "Cả hai phía đều tham gia bộ phận"
    ],
    "answer": "B",
    "ask": "Phát biểu nào ĐÚNG?",
    "image": "/images/csdl/bank/ch2-q83.png",
    "explanation": "Đường đôi phía DEPARTMENT ⇒ tham gia toàn phần; đường đơn phía EMPLOYEE ⇒ tham gia bộ phận. Tỉ số 1:1 loại bỏ phương án {{2}}. Hệ quả khi ánh xạ: khóa ngoại MgrSSN phải đặt trong bảng DEPARTMENT và khai báo NOT NULL UNIQUE."
  },
  {
    "id": "B2-84",
    "bankCh": 2,
    "no": 84,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ sau (gạch chân là khóa, gạch chân nét đứt là partial key):",
    "options": [
      "DEPENDENT là thực thể yếu, HAS_DEP là identifying relationship",
      "DepName là partial key, không đủ để định danh một DEPENDENT",
      "Khi ánh xạ, DEPENDENT có khóa chính là (SSN, DepName)",
      "Ràng buộc tham gia toàn phần ở phía DEPENDENT là tùy chọn, có thể vẽ bằng đường đơn"
    ],
    "answer": "D",
    "ask": "Phát biểu nào SAI?",
    "image": "/images/csdl/bank/ch2-q84.png",
    "explanation": "Thực thể yếu luôn luôn tham gia toàn phần vào identifying relationship – đó là hệ quả trực tiếp của việc nó không tồn tại độc lập được. Ba phát biểu còn lại đều đúng."
  },
  {
    "id": "B2-85",
    "bankCh": 2,
    "no": 85,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ sau:",
    "options": [
      "Chasm trap; khắc phục bằng cách bổ sung một quan hệ còn thiếu",
      "Fan trap: hai quan hệ 1:N cùng \"tỏa ra\" từ DIVISION khiến đường đi từ STAFF tới BRANCH nhập nhằng; khắc phục bằng cách tái cấu trúc mô hình (nối trực tiếp BRANCH với STAFF)",
      "Lỗi thực thể yếu thiếu partial key",
      "Không phải lỗi; chỉ cần thêm chỉ mục là truy vấn được"
    ],
    "answer": "B",
    "ask": "Câu hỏi \"nhân viên SG37 làm việc tại chi nhánh nào?\" không trả lời được. Đây là lỗi gì và khắc phục ra sao?",
    "image": "/images/csdl/bank/ch2-q85.png",
    "explanation": "Dấu hiệu nhận biết fan trap: một thực thể ở phía 1 của hai hay nhiều quan hệ 1:N. Đường đi có tồn tại nhưng dẫn tới nhiều chi nhánh khác nhau nên không xác định được."
  },
  {
    "id": "B2-86",
    "bankCh": 2,
    "no": 86,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ sau (đường đơn ở cả hai phía của Oversees nghĩa là tham gia bộ phận):",
    "options": [
      "Fan trap",
      "Chasm trap: do PROPERTY tham gia bộ phận vào Oversees, những bất động sản chưa có nhân viên phụ trách sẽ không có đường đi tới BRANCH; khắc phục bằng cách bổ sung quan hệ trực tiếp BRANCH–Offers–PROPERTY",
      "Lỗi quan hệ đệ quy thiếu tên vai trò",
      "Lỗi thuộc tính đa trị chưa chuẩn hóa"
    ],
    "answer": "B",
    "ask": "Câu hỏi \"bất động sản PA14 thuộc chi nhánh nào?\" không trả lời được với một số bất động sản. Đây là lỗi gì?",
    "image": "/images/csdl/bank/ch2-q86.png",
    "explanation": "Phân biệt: fan trap ⇒ đường đi có nhưng nhập nhằng (do nhiều 1:N tỏa ra); chasm trap ⇒ đường đi không tồn tại với một số thể hiện (do tham gia bộ phận)."
  },
  {
    "id": "B2-87",
    "bankCh": 2,
    "no": 87,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ quan hệ đệ quy sau:",
    "options": [
      "Sơ đồ sai vì một kiểu thực thể không thể tham gia hai lần vào cùng một quan hệ",
      "Cùng một kiểu thực thể tham gia hai lần với hai vai trò khác nhau; việc ghi tên vai trò là bắt buộc để sơ đồ không nhập nhằng. Khi ánh xạ, thêm cột SuperSSN vào chính bảng EMPLOYEE",
      "Phải tạo một bảng riêng SUPERVISION(SSN, SuperSSN) vì đây là quan hệ M:N",
      "Đây là một trường hợp của fan trap"
    ],
    "answer": "B",
    "ask": "Phát biểu nào ĐÚNG?",
    "image": "/images/csdl/bank/ch2-q87.png",
    "explanation": "Tỉ số 1:N nên khóa ngoại đặt ở phía N, mà cả hai phía đều là EMPLOYEE ⇒ bảng tự tham chiếu."
  },
  {
    "id": "B2-88",
    "bankCh": 2,
    "no": 88,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ quan hệ bậc ba sau:",
    "options": [
      "Có thể thay thế bằng ba quan hệ nhị phân SUPPLIER–PART, PART–PROJECT, SUPPLIER–PROJECT mà không mất thông tin",
      "Với mỗi cặp (PART, PROJECT) chỉ có đúng một SUPPLIER; khi ánh xạ, bảng SUPPLY có khóa chính (PartID, ProjectID) và SupplierID, Quantity là thuộc tính thường",
      "Khóa chính của bảng SUPPLY luôn là cả ba khóa ngoại, bất kể ràng buộc lực lượng",
      "Thuộc tính Quantity phải chuyển vào bảng PART"
    ],
    "answer": "B",
    "ask": "Phát biểu nào ĐÚNG về sơ đồ này?",
    "image": "/images/csdl/bank/ch2-q88.png",
    "explanation": "Phương án {{0}} là sai lầm kinh điển: ba quan hệ nhị phân không khôi phục lại được thông tin \"nhà cung cấp X cung cấp linh kiện Y cho dự án Z\". Phương án {{3}} sai vì thuộc tính của quan hệ bậc ba không chuyển sang thực thể nào được."
  },
  {
    "id": "B2-89",
    "bankCh": 2,
    "no": 89,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ EER sau:",
    "options": [
      "Overlapping và partial; khi ánh xạ phải dùng nhiều cột cờ Boolean",
      "Disjoint (ký hiệu d) và total (đường đôi từ lớp cha xuống vòng tròn): mỗi nhân viên thuộc đúng một lớp con và mọi nhân viên đều phải thuộc một lớp con ⇒ có thể gộp thành một bảng duy nhất với một cột JobType",
      "Disjoint và partial; không thể gộp thành một bảng",
      "Đây là một category (union type)"
    ],
    "answer": "B",
    "ask": "Sơ đồ này biểu diễn ràng buộc gì và kéo theo hệ quả nào khi ánh xạ?",
    "image": "/images/csdl/bank/ch2-q89.png",
    "explanation": "Hai ký hiệu độc lập nhau: chữ trong vòng tròn (d/o) cho biết rời nhau hay chồng lắp; số đường nối lớp cha với vòng tròn (đơn/đôi) cho biết partial hay total."
  },
  {
    "id": "B2-90",
    "bankCh": 2,
    "no": 90,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ EER sau:",
    "options": [
      "Category (union type): thành viên chỉ cần thuộc một trong hai lớp cha",
      "Shared subclass trong một specialization lattice: thành viên phải đồng thời là MANAGER và ENGINEER (tập con của giao), và kế thừa toàn bộ thuộc tính của cả hai lớp cha – đây là đa kế thừa",
      "Thực thể yếu có hai thực thể chủ",
      "Quan hệ M:N giữa MANAGER và ENGINEER"
    ],
    "answer": "B",
    "ask": "ENG_MANAGER thuộc loại cấu trúc nào và có tính chất gì?",
    "image": "/images/csdl/bank/ch2-q90.png",
    "explanation": "Dấu hiệu nhận biết: lớp con nằm trong nhiều quan hệ lớp cha/lớp con riêng biệt, mỗi quan hệ có một lớp cha (hai vòng tròn riêng). Nếu chỉ có một vòng tròn nối tới nhiều lớp cha thì mới là category."
  },
  {
    "id": "B2-91",
    "bankCh": 2,
    "no": 91,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ EER sau (chú ý: chỉ có một vòng tròn, ký hiệu ∪):",
    "options": [
      "OWNER phải đồng thời là PERSON, BANK và COMPANY",
      "Đây là category: mỗi OWNER là PERSON hoặc BANK hoặc COMPANY (tập con của hợp), kế thừa chọn lọc thuộc tính của đúng lớp cha mà nó thuộc về; vì ba lớp cha có khóa khác nhau nên khi ánh xạ cần một surrogate key",
      "Đây là specialization của OWNER thành ba lớp con",
      "Vòng tròn đơn nghĩa là category này bắt buộc phải là total"
    ],
    "answer": "B",
    "ask": "Phát biểu nào ĐÚNG?",
    "image": "/images/csdl/bank/ch2-q91.png",
    "explanation": "Ba điểm phân biệt với câu trước: một vòng tròn nối nhiều lớp cha (thay vì nhiều vòng tròn, mỗi cái một lớp cha); quan hệ OR thay vì AND; kế thừa chọn lọc thay vì kế thừa toàn bộ. Phương án {{3}} sai: total/partial của category được thể hiện bằng đường đôi/đơn nối category tới vòng tròn, ở đây là đường đơn ⇒ partial."
  },
  {
    "id": "B2-92",
    "bankCh": 2,
    "no": 92,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho sơ đồ sau, trong đó StartDate là thuộc tính của quan hệ:",
    "options": [
      "DEPARTMENT(<u>DNo</u>, DName, StartDate), EMPLOYEE(<u>SSN</u>, Name)",
      "DEPARTMENT(<u>DNo</u>, DName), EMPLOYEE(<u>SSN</u>, Name, DNo, StartDate) với DNo là khóa ngoại NOT NULL",
      "DEPARTMENT(<u>DNo</u>, DName), EMPLOYEE(<u>SSN</u>, Name), WORKS_FOR(<u>SSN, DNo</u>, StartDate)",
      "DEPARTMENT(<u>DNo</u>, DName), EMPLOYEE(<u>SSN</u>, Name, DNo) và bỏ StartDate"
    ],
    "answer": "B",
    "ask": "Kết quả ánh xạ đúng là:",
    "image": "/images/csdl/bank/ch2-q92.png",
    "explanation": "Ba quy tắc cùng áp dụng: (1) quan hệ 1:N ⇒ khóa ngoại đặt ở phía N; (2) thuộc tính của quan hệ 1:N chuyển được sang thực thể phía N (nếu là M:N thì bắt buộc giữ lại ở bảng quan hệ như phương án {{2}}); (3) đường đôi phía EMPLOYEE ⇒ tham gia toàn phần ⇒ DNo phải NOT NULL. Phương án {{0}} đặt StartDate vào phía 1 – sai vì mỗi phòng có nhiều nhân viên với ngày vào làm khác nhau."
  },
  {
    "id": "B2-93",
    "bankCh": 2,
    "no": 93,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho sơ đồ thực thể với đầy đủ các loại thuộc tính (hình elip đôi là đa trị, elip nét đứt là suy diễn):",
    "options": [
      "EMPLOYEE(<u>SSN</u>, Name, Phones, Age, BDate)",
      "EMPLOYEE(<u>SSN</u>, FName, LName, BDate) và EMP_PHONE(<u>SSN, Phone</u>); Age không được lưu vì là thuộc tính suy diễn từ BDate",
      "EMPLOYEE(<u>SSN</u>, Name, BDate, Age) và EMP_PHONE(<u>SSN, Phone</u>)",
      "EMPLOYEE(<u>SSN</u>, FName, LName, Phones, Age, BDate)"
    ],
    "answer": "B",
    "ask": "Kết quả ánh xạ đúng là:",
    "image": "/images/csdl/bank/ch2-q93.png",
    "explanation": "Ba quy tắc cùng lúc: thuộc tính tổ hợp Name bị thay bằng các thành phần đơn FName, LName; thuộc tính đa trị Phones tách thành bảng riêng; thuộc tính suy diễn Age thường không lưu mà tính khi cần (lưu sẽ gây dư thừa và dễ sai lệch theo thời gian)."
  },
  {
    "id": "B2-94",
    "bankCh": 2,
    "no": 94,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ có hai quan hệ giữa cùng hai kiểu thực thể:",
    "options": [
      "Sơ đồ sai vì giữa hai kiểu thực thể chỉ được có một quan hệ",
      "Hoàn toàn hợp lệ: MANAGES và WORKS_FOR là hai quan hệ khác nhau về ngữ nghĩa và có tập thể hiện khác nhau. Khi ánh xạ, DEPARTMENT nhận khóa ngoại MgrSSN (từ 1:1) còn EMPLOYEE nhận khóa ngoại DNo (từ 1:N)",
      "Hai quan hệ này có thể gộp thành một vì cùng nối EMPLOYEE với DEPARTMENT",
      "Đây là một trường hợp của fan trap"
    ],
    "answer": "B",
    "ask": "Phát biểu nào ĐÚNG?",
    "image": "/images/csdl/bank/ch2-q94.png",
    "explanation": "Lưu ý hai đường đôi nằm ở hai phía khác nhau: mọi phòng ban phải có người quản lý, và mọi nhân viên phải thuộc một phòng ban ⇒ cả MgrSSN lẫn DNo đều phải NOT NULL."
  },
  {
    "id": "B2-95",
    "bankCh": 2,
    "no": 95,
    "chapter": "3",
    "group": "MAP",
    "question": "Cho sơ đồ quan hệ M:N có thuộc tính riêng:",
    "options": [
      "Vì Hours là thuộc tính suy diễn",
      "Vì Hours phụ thuộc vào cả cặp (nhân viên, dự án): một nhân viên làm nhiều dự án với số giờ khác nhau, một dự án có nhiều nhân viên với số giờ khác nhau ⇒ bắt buộc lưu ở bảng WORKS_ON(<u>SSN, PNo</u>, Hours)",
      "Vì Hours là thuộc tính đa trị",
      "Thực ra có thể chuyển vào PROJECT vì mỗi dự án có tổng số giờ cố định"
    ],
    "answer": "B",
    "ask": "Vì sao Hours không thể chuyển vào bảng EMPLOYEE hoặc PROJECT?",
    "image": "/images/csdl/bank/ch2-q95.png",
    "explanation": "So sánh: thuộc tính của quan hệ 1:N chuyển được sang phía N (vì mỗi thực thể phía N chỉ tham gia một lần), còn quan hệ M:N thì không phía nào chứa được."
  },
  {
    "id": "B2-96",
    "bankCh": 2,
    "no": 96,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ EER sau (chữ ghi cạnh các đường nối là điều kiện thành viên):",
    "options": [
      "User-defined specialization",
      "Attribute-defined specialization: mọi lớp con đều có điều kiện thành viên đặt trên cùng một thuộc tính JobType của lớp cha; JobType gọi là defining attribute",
      "Category (union type)",
      "Generalization bottom-up"
    ],
    "answer": "B",
    "ask": "Đây là loại specialization nào?",
    "image": "/images/csdl/bank/ch2-q96.png",
    "explanation": "Phân biệt ba mức: nếu mỗi lớp con có điều kiện riêng nhưng trên các thuộc tính khác nhau thì chỉ là predicate-defined; nếu không có điều kiện nào và người dùng tự gán từng thực thể thì là user-defined. Lưu ý ký hiệu d ⇒ disjoint, và đường đơn từ EMPLOYEE xuống vòng tròn ⇒ partial."
  },
  {
    "id": "B2-97",
    "bankCh": 2,
    "no": 97,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ EER ba tầng:",
    "options": [
      "Chỉ các thuộc tính của EMPLOYEE",
      "Thuộc tính và mối quan hệ của cả EMPLOYEE (lớp cha trực tiếp) lẫn PERSON (lớp cha tiền bối), cộng với các thuộc tính riêng của chính nó",
      "Chỉ các thuộc tính của PERSON",
      "Không kế thừa gì vì đây là ba kiểu thực thể độc lập"
    ],
    "answer": "B",
    "ask": "Một thực thể MANAGER kế thừa những gì?",
    "image": "/images/csdl/bank/ch2-q97.png",
    "explanation": "Đây là một specialization hierarchy (mọi lớp con chỉ có một lớp cha ⇒ cấu trúc cây, đơn kế thừa). Trong hierarchy hay lattice, lớp con kế thừa từ mọi lớp cha tiền bối chứ không chỉ lớp cha trực tiếp."
  },
  {
    "id": "B2-98",
    "bankCh": 2,
    "no": 98,
    "chapter": "2",
    "group": "ER",
    "question": "Cho hai sơ đồ category sau, khác nhau ở số đường nối vòng tròn với category:",
    "options": [
      "(I) là disjoint, (II) là overlapping",
      "(I) là category total: mọi xe hơi và xe tải đều là REG_VEHICLE; (II) là category partial: chỉ một số xe hơi và xe tải được đăng ký",
      "(I) là shared subclass, (II) là category",
      "Hai sơ đồ hoàn toàn tương đương"
    ],
    "answer": "B",
    "ask": "Khác biệt về ngữ nghĩa giữa (I) và (II) là gì?",
    "image": "/images/csdl/bank/ch2-q98.png",
    "explanation": "Với category, ràng buộc total/partial thể hiện bằng đường đôi/đơn nối vòng tròn với category – khác với specialization, nơi đường đôi/đơn nằm giữa lớp cha và vòng tròn."
  },
  {
    "id": "B2-99",
    "bankCh": 2,
    "no": 99,
    "chapter": "2",
    "group": "ER",
    "question": "Cho sơ đồ sau, trong đó EXAM_RESULT là thực thể yếu và OF là identifying relationship bậc ba:",
    "options": [
      "Sơ đồ sai vì identifying relationship bắt buộc phải có bậc bằng 2",
      "Identifying relationship có thể có bậc lớn hơn 2: EXAM_RESULT cần cả STUDENT và COURSE để định danh; khi ánh xạ, khóa chính là (StudentID, CourseID, Attempt)",
      "Attempt là khóa chính của EXAM_RESULT",
      "EXAM_RESULT nên được mô hình hóa thành category"
    ],
    "answer": "B",
    "ask": "Phát biểu nào ĐÚNG?",
    "image": "/images/csdl/bank/ch2-q99.png",
    "explanation": "Một thực thể yếu có thể có nhiều thực thể chủ; khi đó khóa chính là tổ hợp khóa của tất cả thực thể chủ ghép với partial key. Phương án {{2}} sai vì Attempt (gạch nét đứt) chỉ là partial key – lần thi thứ 2 của sinh viên A ở môn X và của sinh viên B ở môn Y đều mang giá trị 2."
  },
  {
    "id": "B3-1",
    "bankCh": 3,
    "no": 1,
    "chapter": "3",
    "group": "ALG",
    "question": "Vì sao đại số quan hệ được gọi là một hệ \"đóng\" (closed)?",
    "options": [
      "Vì không thể bổ sung thêm phép toán mới vào đại số quan hệ",
      "Vì kết quả của mọi phép toán đều là một quan hệ mới, nên mọi đối tượng trong đại số quan hệ đều là quan hệ",
      "Vì các phép toán chỉ áp dụng được trên đúng hai quan hệ",
      "Vì mọi quan hệ đều phải ở dạng chuẩn BCNF"
    ],
    "answer": "B",
    "explanation": "Nhờ tính đóng, ta có thể lồng các phép toán để tạo thành một biểu thức đại số quan hệ."
  },
  {
    "id": "B3-2",
    "bankCh": 3,
    "no": 2,
    "chapter": "3",
    "group": "ALG",
    "question": "Nhóm phép toán nào sau đây là Unary Relational Operations?",
    "options": [
      "UNION, INTERSECTION, DIFFERENCE",
      "SELECT (σ), PROJECT (π), RENAME (ρ)",
      "JOIN, DIVISION",
      "CARTESIAN PRODUCT, OUTER JOIN"
    ],
    "answer": "B"
  },
  {
    "id": "B3-3",
    "bankCh": 3,
    "no": 3,
    "chapter": "3",
    "group": "ALG",
    "question": "Tập phép toán nào được gọi là tập đầy đủ (complete set) của đại số quan hệ?",
    "options": [
      "{σ, π, ⋈, ÷}",
      "{σ, π, ∪, −, ×}",
      "{∪, ∩, −, ×, ÷}",
      "{σ, π, ρ, ⋈, ∪}"
    ],
    "answer": "B",
    "explanation": "Mọi phép toán khác đều biểu diễn được qua năm phép này, ví dụ R ∩ S = (R ∪ S) − ((R − S) ∪ (S − R)) và R ⋈<sub>θ</sub> S = σ<sub>θ</sub>(R × S)."
  },
  {
    "id": "B3-4",
    "bankCh": 3,
    "no": 4,
    "chapter": "3",
    "group": "ALG",
    "question": "Khi thực hiện nhiều phép toán liên tiếp, ta có hai cách viết. Phát biểu nào ĐÚNG?",
    "options": [
      "Chỉ được phép viết lồng các phép toán thành một biểu thức duy nhất",
      "Có thể viết lồng thành một biểu thức duy nhất, hoặc thực hiện từng phép một và đặt tên cho các quan hệ kết quả trung gian",
      "Chỉ được phép dùng quan hệ trung gian, không được viết lồng",
      "Hai cách viết cho ra kết quả khác nhau"
    ],
    "answer": "B"
  },
  {
    "id": "B3-5",
    "bankCh": 3,
    "no": 5,
    "chapter": "3",
    "group": "ALG",
    "question": "Trong query tree (cây truy vấn), nút lá và nút trong lần lượt biểu diễn cho cái gì?",
    "options": [
      "Nút lá là phép toán, nút trong là quan hệ đầu vào",
      "Nút lá là các quan hệ đầu vào của truy vấn, nút trong là các phép toán đại số quan hệ",
      "Cả nút lá và nút trong đều là quan hệ",
      "Nút lá là điều kiện chọn, nút trong là danh sách thuộc tính"
    ],
    "answer": "B"
  },
  {
    "id": "B3-6",
    "bankCh": 3,
    "no": 6,
    "chapter": "3",
    "group": "ALG",
    "question": "Quan hệ kết quả S = σ<sub>(cond)</sub>(R) có đặc điểm gì?",
    "options": [
      "S có cùng lược đồ (cùng tập thuộc tính) với R, và số bộ của S nhỏ hơn hoặc bằng số bộ của R",
      "S có ít thuộc tính hơn R",
      "S luôn có nhiều bộ hơn R",
      "S có cùng số bộ với R nhưng ít thuộc tính hơn"
    ],
    "answer": "A",
    "explanation": "SELECT là phân hoạch theo chiều ngang; những bộ làm điều kiện đúng được giữ lại, bộ làm điều kiện sai bị loại."
  },
  {
    "id": "B3-7",
    "bankCh": 3,
    "no": 7,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho quan hệ R và các điều kiện cond1, cond2, cond3. Biểu thức nào sau đây SAI?",
    "options": [
      "σ<sub>cond1</sub>(σ<sub>cond2</sub>(R)) = σ<sub>cond2</sub>(σ<sub>cond1</sub>(R))",
      "σ<sub>cond1</sub>(σ<sub>cond2</sub>(σ<sub>cond3</sub>(R))) = σ<sub>cond2</sub>(σ<sub>cond3</sub>(σ<sub>cond1</sub>(R)))",
      "σ<sub>cond1</sub>(σ<sub>cond2</sub>(σ<sub>cond3</sub>(R))) = σ<sub>cond1 ∧ cond2 ∧ cond3</sub>(R)",
      "σ<sub>cond1</sub>(σ<sub>cond2</sub>(R)) = σ<sub>cond1</sub>(R) ∪ σ<sub>cond2</sub>(R)"
    ],
    "answer": "D",
    "explanation": "Dãy SELECT lồng nhau tương đương với phép AND (giao), không phải hợp. Ba phương án còn lại thể hiện tính giao hoán và tính xếp tầng của SELECT."
  },
  {
    "id": "B3-8",
    "bankCh": 3,
    "no": 8,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho quan hệ R, ký hiệu |R| là lượng số (cardinality). Phát biểu nào ĐÚNG?",
    "options": [
      "|σ<sub>cond1</sub>(σ<sub>cond2</sub>(R))| ≤ |σ<sub>cond1</sub>(R)|",
      "σ<sub>cond1</sub>(σ<sub>cond2</sub>(R)) = σ<sub>cond2</sub>(σ<sub>cond1</sub>(R))",
      "σ<sub>cond1</sub>(σ<sub>cond2</sub>(R)) = σ<sub>cond1 ∧ cond2</sub>(R)",
      "Tất cả các phát biểu trên đều đúng"
    ],
    "answer": "D"
  },
  {
    "id": "B3-9",
    "bankCh": 3,
    "no": 9,
    "chapter": "3",
    "group": "ALG",
    "question": "Phép PROJECT (π) thực hiện điều gì?",
    "options": [
      "Tạo phân hoạch theo chiều dọc: giữ lại các cột trong danh sách thuộc tính và loại bỏ các cột còn lại",
      "Giữ lại các dòng thỏa điều kiện và loại bỏ các dòng còn lại",
      "Đổi tên các cột của quan hệ",
      "Ghép hai quan hệ theo một điều kiện"
    ],
    "answer": "A"
  },
  {
    "id": "B3-10",
    "bankCh": 3,
    "no": 10,
    "chapter": "3",
    "group": "ALG",
    "question": "Phát biểu nào sau đây ĐÚNG về phép PROJECT?",
    "options": [
      "Số bộ trong π<sub>list</sub>(R) luôn lớn hơn hoặc bằng số bộ trong R",
      "Nếu list có chứa một khóa của R thì số bộ trong π<sub>list</sub>(R) bằng đúng số bộ trong R",
      "PROJECT luôn giao hoán: π<sub>list1</sub>(π<sub>list2</sub>(R)) = π<sub>list2</sub>(π<sub>list1</sub>(R))",
      "Kết quả của PROJECT cho phép tồn tại các bộ trùng lặp"
    ],
    "answer": "B",
    "explanation": "PROJECT loại bỏ mọi bộ trùng lặp nên nói chung |π<sub>list</sub>(R)| ≤ |R|; chỉ khi list chứa khóa thì mới không có bộ nào bị gộp."
  },
  {
    "id": "B3-11",
    "bankCh": 3,
    "no": 11,
    "chapter": "3",
    "group": "ALG",
    "question": "Đẳng thức nào sau đây đúng với phép PROJECT?",
    "options": [
      "π<sub>list1</sub>(π<sub>list2</sub>(R)) = π<sub>list1</sub>(R), với điều kiện list2 chứa các thuộc tính trong list1",
      "π<sub>list1</sub>(π<sub>list2</sub>(R)) = π<sub>list2</sub>(R) trong mọi trường hợp",
      "π<sub>list1</sub>(π<sub>list2</sub>(R)) = π<sub>list1 ∪ list2</sub>(R)",
      "PROJECT lồng nhau luôn cho quan hệ rỗng"
    ],
    "answer": "A",
    "explanation": "Nếu list2 không chứa đủ thuộc tính của list1 thì biểu thức không hợp lệ – đây chính là lý do PROJECT không giao hoán."
  },
  {
    "id": "B3-12",
    "bankCh": 3,
    "no": 12,
    "chapter": "3",
    "group": "ALG",
    "question": "Mục đích của phép RENAME (ρ) là gì?",
    "options": [
      "Thay đổi giá trị trong các bộ của quan hệ",
      "Đổi tên quan hệ và/hoặc đổi tên các thuộc tính của quan hệ",
      "Loại bỏ các bộ trùng lặp",
      "Kết hợp hai quan hệ theo một điều kiện"
    ],
    "answer": "B"
  },
  {
    "id": "B3-13",
    "bankCh": 3,
    "no": 13,
    "chapter": "3",
    "group": "ALG",
    "question": "Ba dạng của phép RENAME là ρ<sub>S(B1, ..., Bn)</sub>(R), ρ<sub>S</sub>(R) và ρ<sub>(B1, ..., Bn)</sub>(R). Chúng lần lượt có tác dụng gì?",
    "options": [
      "Đổi cả tên quan hệ lẫn tên cột; chỉ đổi tên quan hệ; chỉ đổi tên cột",
      "Chỉ đổi tên cột; đổi cả hai; chỉ đổi tên quan hệ",
      "Chỉ đổi tên quan hệ; chỉ đổi tên cột; đổi cả hai",
      "Cả ba dạng đều chỉ đổi tên quan hệ"
    ],
    "answer": "A",
    "explanation": "RENAME đặc biệt cần thiết khi truy vấn có nhiều phép toán, hoặc khi cần chuẩn bị tên thuộc tính cho phép NATURAL JOIN."
  },
  {
    "id": "B3-14",
    "bankCh": 3,
    "no": 14,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho lược đồ R(A<sub>1</sub>, A<sub>2</sub>, A<sub>3</sub>) và hai biểu thức:\nP<sub>1</sub> ← π<sub>A1, A2</sub>(σ<sub>A3 = 'a'</sub>(R)),   P<sub>2</sub> ← `SELECT A1, A2 FROM R WHERE A3 = 'a'`\nQuan hệ giữa |P<sub>1</sub>| và |P<sub>2</sub>| là:",
    "options": [
      "|P<sub>1</sub>| = |P<sub>2</sub>| trong mọi trường hợp",
      "|P<sub>1</sub>| > |P<sub>2</sub>|",
      "|P<sub>1</sub>| ≤ |P<sub>2</sub>|",
      "|P<sub>1</sub>| ≥ |P<sub>2</sub>|"
    ],
    "answer": "C",
    "explanation": "Phép PROJECT của đại số quan hệ tự động loại bỏ bộ trùng, trong khi SELECT của SQL giữ lại bộ trùng nếu không có DISTINCT. Hai kết quả chỉ bằng nhau khi không có cặp (A<sub>1</sub>, A<sub>2</sub>) nào bị lặp trong các dòng thỏa điều kiện."
  },
  {
    "id": "B3-15",
    "bankCh": 3,
    "no": 15,
    "chapter": "3",
    "group": "ALG",
    "question": "Hai quan hệ được gọi là type compatible (tương hợp kiểu) khi nào?",
    "options": [
      "Khi chúng có cùng số thuộc tính và từng cặp thuộc tính tương ứng có miền giá trị giống nhau hoặc tương thích",
      "Khi chúng chỉ cần có cùng tên các cột",
      "Khi chúng có cùng số hàng",
      "Khi chúng có cùng khóa chính"
    ],
    "answer": "A",
    "explanation": "Đây là điều kiện bắt buộc của UNION, INTERSECTION và DIFFERENCE."
  },
  {
    "id": "B3-16",
    "bankCh": 3,
    "no": 16,
    "chapter": "3",
    "group": "ALG",
    "question": "Tên các thuộc tính trong quan hệ kết quả của R<sub>1</sub> ∪ R<sub>2</sub> (cũng như R<sub>1</sub> ∩ R<sub>2</sub>, R<sub>1</sub> − R<sub>2</sub>) được lấy theo quy ước nào?",
    "options": [
      "Lấy theo tên của toán hạng thứ hai R<sub>2</sub>",
      "Lấy theo tên của toán hạng thứ nhất R<sub>1</sub>",
      "Ghép tên của cả hai quan hệ",
      "Hệ thống sinh tên mới tự động"
    ],
    "answer": "B"
  },
  {
    "id": "B3-17",
    "bankCh": 3,
    "no": 17,
    "chapter": "3",
    "group": "ALG",
    "question": "Phát biểu nào sau đây về tính chất của UNION, INTERSECTION và DIFFERENCE là ĐÚNG?",
    "options": [
      "Cả ba phép đều giao hoán và kết hợp",
      "UNION và INTERSECTION đều giao hoán và kết hợp (nên có thể mở rộng cho nhiều quan hệ); riêng DIFFERENCE không giao hoán, nói chung R − S ≠ S − R",
      "Chỉ DIFFERENCE là giao hoán",
      "Không phép nào trong ba phép này có tính kết hợp"
    ],
    "answer": "B"
  },
  {
    "id": "B3-18",
    "bankCh": 3,
    "no": 18,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của R<sub>1</sub> ∪ R<sub>2</sub> là:",
    "options": [
      "{(1, X), (2, Y), (3, Z), (3, W), (4, Z)}",
      "{(1, X), (2, Y), (3, Z), (4, Z)}",
      "{(1, X), (2, Y), (3, Z)}",
      "{(2, Y)}"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: R1(A, B) = {(1, X), (2, Y), (3, Z)};  R2(A, B) = {(2, Y), (3, W), (4, Z)}",
    "explanation": "Hợp lấy mọi bộ có trong R<sub>1</sub> hoặc R<sub>2</sub> và chỉ loại bộ trùng hoàn toàn. Bộ (3, W) khác bộ (3, Z) nên vẫn được giữ; chỉ có (2, Y) bị trùng và tính một lần ⇒ kết quả có 5 bộ."
  },
  {
    "id": "B3-19",
    "bankCh": 3,
    "no": 19,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của R<sub>1</sub> ∩ R<sub>2</sub> là:",
    "options": [
      "{(2, Y)}",
      "{(3, Z)}",
      "{(2, Y), (3, Z)}",
      "∅"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: R1(A, B) = {(1, X), (2, Y), (3, Z)};  R2(A, B) = {(2, Y), (3, W), (4, Z)}",
    "explanation": "Chỉ bộ (2, Y) xuất hiện trong cả hai quan hệ."
  },
  {
    "id": "B3-20",
    "bankCh": 3,
    "no": 20,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của R<sub>1</sub> − R<sub>2</sub> là:",
    "options": [
      "{(1, X), (3, Z)}",
      "{(1, X)}",
      "{(2, Y), (3, Z)}",
      "∅"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: R1(A, B) = {(1, X), (2, Y), (3, Z)};  R2(A, B) = {(2, Y), (3, W), (4, Z)}",
    "explanation": "Lấy các bộ của R<sub>1</sub> không có trong R<sub>2</sub>. Chú ý (3, Z) vẫn được giữ: R<sub>2</sub> chỉ chứa (3, W) và (4, Z), không chứa (3, Z) – phép hiệu so sánh cả bộ, không so sánh từng cột riêng lẻ."
  },
  {
    "id": "B3-21",
    "bankCh": 3,
    "no": 21,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của R<sub>2</sub> − R<sub>1</sub> là:",
    "options": [
      "{(1, X), (3, Z)}",
      "{(3, W), (4, Z)}",
      "{(2, Y)}",
      "Giống hệt kết quả của R<sub>1</sub> − R<sub>2</sub>"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: R1(A, B) = {(1, X), (2, Y), (3, Z)};  R2(A, B) = {(2, Y), (3, W), (4, Z)}",
    "explanation": "So sánh với câu trước cho thấy rõ DIFFERENCE không giao hoán."
  },
  {
    "id": "B3-22",
    "bankCh": 3,
    "no": 22,
    "chapter": "3",
    "group": "ALG",
    "question": "Phép CARTESIAN PRODUCT R(A<sub>1</sub>, ..., A<sub>n</sub>) × S(B<sub>1</sub>, ..., B<sub>m</sub>) có kết quả như thế nào?",
    "options": [
      "Bậc là n + m, lượng số là |R| × |S|, và hai toán hạng không cần tương hợp kiểu",
      "Bậc là n × m, lượng số là |R| + |S|",
      "Bậc là n + m, nhưng hai toán hạng phải tương hợp kiểu",
      "Bậc là max(n, m), lượng số là |R| × |S|"
    ],
    "answer": "A"
  },
  {
    "id": "B3-23",
    "bankCh": 3,
    "no": 23,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho R(A, B) = {(1, X), (2, Y)} và S(C, D) = {(10, P), (20, Q), (30, R)}. Phát biểu nào về R × S là ĐÚNG?",
    "options": [
      "Kết quả có 2 bộ và 2 thuộc tính",
      "Kết quả có 3 bộ và 4 thuộc tính",
      "Kết quả có 6 bộ và 4 thuộc tính",
      "Kết quả có 5 bộ và 4 thuộc tính"
    ],
    "answer": "C",
    "explanation": "|R| × |S| = 2 × 3 = 6; bậc = 2 + 2 = 4."
  },
  {
    "id": "B3-24",
    "bankCh": 3,
    "no": 24,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho R(A, B) = {(1, X), (2, Y)} và S(A, C) = {(2, P), (3, Q)}. Phát biểu nào về R × S là ĐÚNG?",
    "options": [
      "Kết quả có 2 bộ và 3 thuộc tính",
      "Kết quả có 4 bộ và 3 thuộc tính",
      "Kết quả có 4 bộ và 4 thuộc tính",
      "Kết quả có 2 bộ và 4 thuộc tính"
    ],
    "answer": "C",
    "explanation": "Thuộc tính A tuy trùng tên nhưng tích Descartes vẫn giữ đầy đủ cả hai bản (R.A và S.A) ⇒ bậc = 4."
  },
  {
    "id": "B3-25",
    "bankCh": 3,
    "no": 25,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho hai quan hệ R và S bất kỳ. Phát biểu nào ĐÚNG?",
    "options": [
      "|R × S| = |R| · |S|",
      "|R × S| < |R| · |S|",
      "bậc(R × S) = bậc(R) · bậc(S)",
      "bậc(R × S) < bậc(R) + bậc(S)"
    ],
    "answer": "A",
    "explanation": "Lượng số nhân với nhau, còn bậc thì cộng lại."
  },
  {
    "id": "B3-26",
    "bankCh": 3,
    "no": 26,
    "chapter": "3",
    "group": "ALG",
    "question": "Phép JOIN thực chất là sự kết hợp của hai phép toán nào?",
    "options": [
      "PROJECT rồi SELECT",
      "CARTESIAN PRODUCT rồi SELECT: R ⋈<sub>θ</sub> S = σ<sub>θ</sub>(R × S)",
      "UNION rồi PROJECT",
      "DIVISION rồi RENAME"
    ],
    "answer": "B",
    "explanation": "Vì dãy tích Descartes → chọn được dùng rất thường xuyên nên người ta gộp thành một phép riêng."
  },
  {
    "id": "B3-27",
    "bankCh": 3,
    "no": 27,
    "chapter": "3",
    "group": "ALG",
    "question": "Về bậc và lượng số của R(A<sub>1</sub>, ..., A<sub>n</sub>) ⋈<sub>R.Ai = S.Bj</sub> S(B<sub>1</sub>, ..., B<sub>m</sub>), phát biểu nào ĐÚNG?",
    "options": [
      "Bậc là n + m − 1 và lượng số bằng |R| · |S|",
      "Bậc là n + m, và lượng số nói chung nhỏ hơn |R| · |S| vì chỉ những bộ thỏa điều kiện kết mới xuất hiện",
      "Bậc là n + m và lượng số luôn bằng |R| · |S|",
      "Bậc là max(n, m) và lượng số bằng min(|R|, |S|)"
    ],
    "answer": "B"
  },
  {
    "id": "B3-28",
    "bankCh": 3,
    "no": 28,
    "chapter": "3",
    "group": "ALG",
    "question": "Theta-join là gì?",
    "options": [
      "Là phép JOIN chỉ dùng toán tử so sánh bằng (=)",
      "Là dạng tổng quát của JOIN, trong đó điều kiện kết (θ) có thể là bất kỳ biểu thức Boolean nào trên các thuộc tính của R và S (=, <, >, ≤, ≥, ≠, kết hợp AND/OR)",
      "Là phép JOIN giữ lại toàn bộ các bộ của quan hệ bên trái",
      "Là phép JOIN giữ lại toàn bộ các bộ của quan hệ bên phải"
    ],
    "answer": "B"
  },
  {
    "id": "B3-29",
    "bankCh": 3,
    "no": 29,
    "chapter": "3",
    "group": "ALG",
    "question": "EQUIJOIN khác Theta-join ở điểm nào, và có đặc điểm gì?",
    "options": [
      "EQUIJOIN là Theta-join chỉ dùng toán tử \"=\"; trong kết quả luôn tồn tại một hoặc nhiều cặp thuộc tính có giá trị trùng nhau trong mọi bộ",
      "EQUIJOIN loại bỏ luôn thuộc tính thừa nên bậc nhỏ hơn Theta-join",
      "EQUIJOIN chỉ dùng được khi hai thuộc tính kết có cùng tên",
      "EQUIJOIN và NATURAL JOIN là một"
    ],
    "answer": "A"
  },
  {
    "id": "B3-30",
    "bankCh": 3,
    "no": 30,
    "chapter": "3",
    "group": "ALG",
    "question": "NATURAL JOIN (*) được tạo ra nhằm mục đích gì và yêu cầu điều kiện gì?",
    "options": [
      "Nhằm loại bỏ thuộc tính thừa (bản sao thứ hai) trong điều kiện EQUIJOIN; yêu cầu các cặp thuộc tính kết phải có cùng tên ở cả hai quan hệ, nếu không phải áp dụng RENAME trước",
      "Nhằm giữ lại tất cả các bộ của cả hai quan hệ",
      "Nhằm cho phép điều kiện kết là bất kỳ biểu thức so sánh nào",
      "Nhằm loại bỏ các bộ có giá trị NULL"
    ],
    "answer": "A"
  },
  {
    "id": "B3-31",
    "bankCh": 3,
    "no": 31,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho R(A, B, C, D) và S(C, D, E). Bậc của R * S (NATURAL JOIN) và bậc của R ⋈<sub>R.C=S.C ∧ R.D=S.D</sub> S (EQUIJOIN) lần lượt là:",
    "options": [
      "5 và 5",
      "5 và 7",
      "7 và 5",
      "7 và 7"
    ],
    "answer": "B",
    "explanation": "NATURAL JOIN chỉ giữ một bản của mỗi cặp thuộc tính trùng tên ⇒ Q(A, B, C, D, E), bậc 5. EQUIJOIN giữ đủ cả hai bản ⇒ bậc = 4 + 3 = 7, giống tích Descartes. Đây là khác biệt then chốt giữa hai phép."
  },
  {
    "id": "B3-32",
    "bankCh": 3,
    "no": 32,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho R(A, B, C) và S(B, D). Xét:\nQ<sub>1</sub> ← σ<sub>R.B=S.B</sub>(R × S),   Q<sub>2</sub> ← R ⋈<sub>R.B=S.B</sub> S,   Q<sub>3</sub> ← R * S\nPhát biểu nào ĐÚNG?",
    "options": [
      "Bậc của Q<sub>1</sub> = bậc của Q<sub>2</sub> = bậc của Q<sub>3</sub>",
      "Q<sub>2</sub> và Q<sub>3</sub> tương hợp kiểu với nhau",
      "Lượng số của Q<sub>1</sub> = lượng số của Q<sub>2</sub> = lượng số của Q<sub>3</sub>",
      "Q<sub>1</sub> và Q<sub>3</sub> tương hợp kiểu với nhau"
    ],
    "answer": "C",
    "explanation": "Bậc: Q<sub>1</sub> = Q<sub>2</sub> = 5 nhưng Q<sub>3</sub> = 4 (natural join gộp cột B) ⇒ {{0}}, {{1}}, {{3}} đều sai. Cả ba đều chọn đúng những cặp bộ khớp trên B nên số bộ bằng nhau."
  },
  {
    "id": "B3-33",
    "bankCh": 3,
    "no": 33,
    "chapter": "3",
    "group": "ALG",
    "question": "Phép toán nào sau đây KHÔNG đòi hỏi hai quan hệ tham gia phải tương hợp kiểu?",
    "options": [
      "Phép hội (UNION)",
      "Phép giao (INTERSECTION)",
      "Phép hiệu (DIFFERENCE)",
      "Phép kết (JOIN)"
    ],
    "answer": "D",
    "explanation": "Tích Descartes cũng không đòi hỏi tương hợp kiểu."
  },
  {
    "id": "B3-34",
    "bankCh": 3,
    "no": 34,
    "chapter": "3",
    "group": "ALG",
    "question": "Truy vấn T<sub>1</sub> ⋈<sub>T1.P=T2.A</sub> T<sub>2</sub> tương ứng với loại JOIN nào trong SQL?",
    "options": [
      "LEFT JOIN",
      "RIGHT JOIN",
      "FULL OUTER JOIN",
      "INNER JOIN"
    ],
    "answer": "D",
    "explanation": "Các bộ không tìm được bộ khớp ở quan hệ kia sẽ bị loại khỏi kết quả."
  },
  {
    "id": "B3-35",
    "bankCh": 3,
    "no": 35,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho EMPLOYEE(SSN, FNAME, LNAME, DNO) và DEPARTMENT(DNUMBER, DNAME, MGRSSN). Biểu thức nào đúng để liệt kê tên người quản lý của mỗi phòng ban?",
    "options": [
      "DEPT_MGR ← DEPARTMENT ⋈<sub>MGRSSN=SSN</sub> EMPLOYEE",
      "DEPT_MGR ← EMPLOYEE ⋈<sub>DNO=DNUMBER</sub> DEPARTMENT",
      "DEPT_MGR ← DEPARTMENT × EMPLOYEE",
      "DEPT_MGR ← EMPLOYEE ⋈<sub>SSN=DNUMBER</sub> DEPARTMENT"
    ],
    "answer": "A",
    "explanation": "Phương án {{1}} ghép phòng ban với mọi nhân viên của phòng chứ không riêng người quản lý."
  },
  {
    "id": "B3-36",
    "bankCh": 3,
    "no": 36,
    "chapter": "3",
    "group": "ALG",
    "question": "Phép DIVISION R(Z) ÷ S(X) với Z = X ∪ Y cho kết quả là gì?",
    "options": [
      "Quan hệ T(X) gồm các giá trị của X xuất hiện trong R",
      "Quan hệ T(Y) gồm các bộ t sao cho giá trị của t xuất hiện trong R khi kết hợp với mọi bộ của S",
      "Quan hệ T(Z) gồm các bộ của R không xuất hiện trong S",
      "Quan hệ gồm phần dư của phép chia lượng số |R|/|S|"
    ],
    "answer": "B"
  },
  {
    "id": "B3-37",
    "bankCh": 3,
    "no": 37,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho hai quan hệ sau. Kết quả của DangKy ÷ MonHoc là:",
    "options": [
      "SV01, SV02, SV03, SV04",
      "SV01, SV02",
      "SV01, SV03",
      "Không có bộ nào"
    ],
    "answer": "C",
    "ask": "Bảng trên là DangKy; MonHoc(MaMH) = {CSDL, MMT, HDH}.",
    "table": {
      "head": [
        "MaSV",
        "MaMH"
      ],
      "rows": [
        [
          "SV01",
          "CSDL"
        ],
        [
          "SV01",
          "MMT"
        ],
        [
          "SV01",
          "HDH"
        ],
        [
          "SV02",
          "CSDL"
        ],
        [
          "SV02",
          "HDH"
        ],
        [
          "SV03",
          "CSDL"
        ],
        [
          "SV03",
          "MMT"
        ],
        [
          "SV03",
          "HDH"
        ],
        [
          "SV03",
          "AI"
        ],
        [
          "SV04",
          "MMT"
        ]
      ]
    },
    "explanation": "Chỉ SV01 và SV03 đăng ký đủ cả ba môn trong MonHoc. SV02 thiếu MMT, SV04 chỉ có MMT. Việc SV03 học thêm môn AI không làm mất tư cách – phép chia chỉ đòi hỏi chứa đủ, không đòi hỏi đúng bằng."
  },
  {
    "id": "B3-38",
    "bankCh": 3,
    "no": 38,
    "chapter": "3",
    "group": "ALG",
    "question": "Vì sao hàm gộp (aggregate functions) được xếp vào nhóm Additional Relational Operations?",
    "options": [
      "Vì chúng chỉ dùng được trong SQL chứ không dùng trong đại số quan hệ",
      "Vì các yêu cầu tính toán gộp trên tập giá trị (SUM, AVERAGE, MAX, MIN, COUNT) không biểu diễn được bằng đại số quan hệ cơ bản",
      "Vì chúng luôn cho kết quả là một số chứ không phải quan hệ",
      "Vì chúng chỉ áp dụng cho thuộc tính khóa"
    ],
    "answer": "B"
  },
  {
    "id": "B3-39",
    "bankCh": 3,
    "no": 39,
    "chapter": "3",
    "group": "ALG",
    "question": "Biểu thức <sub>DNO</sub>ℱ<sub>COUNT SSN, AVERAGE Salary</sub>(Employee) có ý nghĩa gì?",
    "options": [
      "Đếm toàn bộ nhân viên và tính lương trung bình của cả công ty",
      "Gom nhóm nhân viên theo DNO, rồi với mỗi phòng tính số nhân viên và lương trung bình",
      "Chọn các nhân viên có DNO bằng giá trị trung bình",
      "Đổi tên thuộc tính DNO thành COUNT_SSN"
    ],
    "answer": "B",
    "explanation": "Thuộc tính viết bên trái ℱ là thuộc tính gom nhóm; nếu bỏ trống thì hàm gộp áp dụng cho toàn bộ quan hệ."
  },
  {
    "id": "B3-40",
    "bankCh": 3,
    "no": 40,
    "chapter": "3",
    "group": "ALG",
    "question": "Lưu ý quan trọng nào về hàm COUNT trong đại số quan hệ?",
    "options": [
      "COUNT tự động loại bỏ các giá trị trùng lặp trước khi đếm",
      "COUNT chỉ đơn thuần đếm số dòng, không loại bỏ giá trị trùng lặp",
      "COUNT chỉ áp dụng được cho thuộc tính kiểu số",
      "COUNT luôn bỏ qua các bộ có giá trị NULL ở mọi thuộc tính"
    ],
    "answer": "B"
  },
  {
    "id": "B3-41",
    "bankCh": 3,
    "no": 41,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho SinhVien(MSSV, Ho, Ten, NienKhoa) với MSSV là khóa chính. Biểu thức nào KHÔNG cho ra đúng số sinh viên thuộc niên khóa 2020?",
    "options": [
      "ℱ<sub>COUNT MSSV</sub>(σ<sub>NienKhoa=2020</sub>(SinhVien))",
      "ℱ<sub>COUNT MSSV</sub>(π<sub>MSSV, Ho, Ten</sub>(σ<sub>NienKhoa=2020</sub>(SinhVien)))",
      "ℱ<sub>COUNT Ten</sub>(π<sub>Ho, Ten</sub>(σ<sub>NienKhoa=2020</sub>(SinhVien)))",
      "ℱ<sub>COUNT MSSV</sub>(π<sub>MSSV, NienKhoa</sub>(σ<sub>NienKhoa=2020</sub>(SinhVien)))"
    ],
    "answer": "C",
    "explanation": "Phép PROJECT lên {Ho, Ten} loại bỏ bộ trùng, nên hai sinh viên trùng cả họ lẫn tên sẽ bị gộp thành một ⇒ đếm thiếu. Các phương án còn lại đều chiếu lên danh sách có chứa khóa MSSV nên không mất bộ nào."
  },
  {
    "id": "B3-42",
    "bankCh": 3,
    "no": 42,
    "chapter": "3",
    "group": "ALG",
    "question": "Vì sao cần đến các phép OUTER JOIN?",
    "options": [
      "Vì INNER JOIN không dùng được khi hai quan hệ khác bậc",
      "Vì NATURAL JOIN và EQUIJOIN loại bỏ những bộ không tìm được bộ khớp (kể cả bộ có NULL ở thuộc tính kết), dẫn tới mất thông tin",
      "Vì OUTER JOIN chạy nhanh hơn INNER JOIN",
      "Vì OUTER JOIN không đòi hỏi điều kiện kết"
    ],
    "answer": "B"
  },
  {
    "id": "B3-43",
    "bankCh": 3,
    "no": 43,
    "chapter": "3",
    "group": "ALG",
    "question": "Phân biệt LEFT, RIGHT và FULL OUTER JOIN:",
    "options": [
      "LEFT giữ mọi bộ của quan hệ bên trái; RIGHT giữ mọi bộ của quan hệ bên phải; FULL giữ mọi bộ của cả hai. Các thuộc tính không khớp được \"độn\" (padded) bằng giá trị NULL",
      "LEFT giữ mọi bộ của quan hệ bên phải; RIGHT giữ mọi bộ của quan hệ bên trái",
      "Cả ba đều giữ mọi bộ của cả hai quan hệ, chỉ khác thứ tự cột",
      "Cả ba đều loại bỏ các bộ không khớp, chỉ khác cách sắp xếp"
    ],
    "answer": "A"
  },
  {
    "id": "B3-44",
    "bankCh": 3,
    "no": 44,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu \"Liệt kê tên tất cả nhân viên, kèm theo tên phòng ban mà họ quản lý nếu có (nếu không quản lý phòng nào thì để NULL)\" cần dùng phép toán nào?",
    "options": [
      "INNER JOIN",
      "LEFT OUTER JOIN (giữ mọi bộ EMPLOYEE)",
      "DIVISION",
      "INTERSECTION"
    ],
    "answer": "B"
  },
  {
    "id": "B3-45",
    "bankCh": 3,
    "no": 45,
    "chapter": "3",
    "group": "ALG",
    "question": "Phép toán recursive closure (bao đóng đệ quy) có đặc điểm gì?",
    "options": [
      "Là một phép toán cơ bản của đại số quan hệ, ký hiệu là ÷",
      "Áp dụng cho mối kết hợp đệ quy (ví dụ: tìm tất cả nhân viên cấp dưới của một người ở mọi cấp); nói chung không biểu diễn được bằng đại số quan hệ cơ bản vì cần cơ chế lặp",
      "Chỉ là một cách gọi khác của phép NATURAL JOIN lặp lại",
      "Chỉ dùng được khi quan hệ đã ở dạng chuẩn 3NF"
    ],
    "answer": "B",
    "explanation": "Chuẩn SQL3 có cú pháp hỗ trợ bao đóng đệ quy."
  },
  {
    "id": "B3-46",
    "bankCh": 3,
    "no": 46,
    "chapter": "3",
    "group": "ALG",
    "question": "Khác biệt cốt lõi giữa đại số quan hệ và phép tính quan hệ là gì?",
    "options": [
      "Đại số quan hệ là ngôn ngữ thủ tục (phải chỉ ra trình tự các phép toán để lấy kết quả); phép tính quan hệ là ngôn ngữ phi thủ tục (chỉ đặc tả kết quả cần chứa gì)",
      "Phép tính quan hệ mạnh hơn hẳn đại số quan hệ về khả năng biểu diễn",
      "Đại số quan hệ chỉ dùng cho truy vấn, phép tính quan hệ chỉ dùng cho cập nhật",
      "Phép tính quan hệ không cho kết quả là một quan hệ"
    ],
    "answer": "A"
  },
  {
    "id": "B3-47",
    "bankCh": 3,
    "no": 47,
    "chapter": "3",
    "group": "ALG",
    "question": "Dạng tổng quát của một truy vấn tuple relational calculus là:",
    "options": [
      "{x<sub>1</sub>, ..., x<sub>n</sub> | COND(x<sub>1</sub>, ..., x<sub>n</sub>)} với x<sub>i</sub> chạy trên miền giá trị",
      "{t | COND(t)} với t là biến bộ (tuple variable) nhận giá trị là một bộ bất kỳ của một quan hệ",
      "π<sub>list</sub>(σ<sub>cond</sub>(R))",
      "ℱ<sub>AGG</sub>(R)"
    ],
    "answer": "B",
    "explanation": "Ví dụ: {t.FNAME, t.LNAME | EMPLOYEE(t) AND t.SALARY > 50000}, trong đó EMPLOYEE(t) xác định quan hệ miền giá trị của t."
  },
  {
    "id": "B3-48",
    "bankCh": 3,
    "no": 48,
    "chapter": "3",
    "group": "ALG",
    "question": "Hai lượng từ (quantifiers) xuất hiện trong công thức của phép tính quan hệ là gì, và khi nào một biến bộ được gọi là bound?",
    "options": [
      "Lượng từ phổ dụng ∀ và lượng từ tồn tại ∃; biến bộ là bound nếu nó được lượng từ hóa (xuất hiện trong mệnh đề ∀t hoặc ∃t), ngược lại là free",
      "Lượng từ ∪ và ∩; biến là bound nếu xuất hiện ở vế trái",
      "Lượng từ σ và π; biến là bound nếu nằm trong điều kiện chọn",
      "Chỉ có lượng từ ∃; mọi biến đều là free"
    ],
    "answer": "A"
  },
  {
    "id": "B3-49",
    "bankCh": 3,
    "no": 49,
    "chapter": "3",
    "group": "ALG",
    "question": "Domain relational calculus khác tuple relational calculus ở điểm nào?",
    "options": [
      "Domain calculus mạnh hơn tuple calculus và đại số quan hệ",
      "Biến trong domain calculus chạy trên giá trị đơn thuộc miền giá trị của thuộc tính thay vì chạy trên các bộ; để tạo quan hệ kết quả bậc n cần n biến miền",
      "Domain calculus là ngôn ngữ thủ tục, tuple calculus là phi thủ tục",
      "Domain calculus không dùng được lượng từ"
    ],
    "answer": "B",
    "explanation": "Domain calculus tương đương với tuple calculus và với đại số quan hệ về khả năng biểu diễn; QBE (Query-By-Example) là ngôn ngữ dựa trên domain calculus."
  },
  {
    "id": "B3-50",
    "bankCh": 3,
    "no": 50,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho EMPLOYEE(EID, FNAME, LNAME, DNO, SALARY) và DEPARTMENT(DNUMBER, DNAME). Biểu thức sau trả về gì?\nπ<sub>Dname, Average_sal</sub>(σ<sub>Count_eid > 10</sub>(<sub>Dname</sub>ℱ<sub>COUNT EID, AVERAGE Salary</sub>(EMPLOYEE ⋈<sub>Dno=Dnumber</sub> DEPARTMENT)))",
    "options": [
      "Tên phòng ban và mức lương trung bình của những phòng có hơn 10 nhân viên",
      "Tất cả nhân viên có lương lớn hơn 10",
      "Nhân viên thuộc phòng ban \"HR\"",
      "Toàn bộ bảng EMPLOYEE"
    ],
    "answer": "A"
  },
  {
    "id": "B3-51",
    "bankCh": 3,
    "no": 51,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho thêm thuộc tính MGRSSN trong EMPLOYEE. Biểu thức sau trả về gì?\nMgrs ← σ<sub>MGRSSN ≠ NULL</sub>(EMPLOYEE)\nMgrData ← Mgrs ⋈<sub>DNO=DNUMBER</sub> DEPARTMENT\nResult ← π<sub>DNAME, MAX_SAL, MIN_SAL</sub>(<sub>DNAME</sub>ℱ<sub>COUNT MGRSSN, MAX Salary, MIN Salary</sub>(MgrData))",
    "options": [
      "Tên phòng ban cùng mức lương cao nhất và thấp nhất của nhóm nhân viên có quản lý trong từng phòng",
      "Toàn bộ nhân viên có lương cao hơn 5000",
      "Toàn bộ nhân viên thuộc phòng ban \"IT\"",
      "Toàn bộ bảng EMPLOYEE"
    ],
    "answer": "A"
  },
  {
    "id": "B3-52",
    "bankCh": 3,
    "no": 52,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu: lấy họ tên các nhân viên thuộc những phòng ban có ít nhất 5 người và lương trung bình lớn hơn 1000. Biểu thức nào đúng?\nDeptStats ← <sub>DNAME</sub>ℱ<sub>COUNT EID, AVG Salary</sub>(EMPLOYEE ⋈<sub>DNO=DNUMBER</sub> DEPARTMENT)",
    "options": [
      "Qualified ← σ<sub>Count_eid ≥ 5 ∧ Avg_salary > 1000</sub>(DeptStats); Result ← π<sub>FNAME, LNAME</sub>(EMPLOYEE ⋈<sub>DNAME=DNAME</sub> Qualified)",
      "Cùng biểu thức trên nhưng dùng ∨ (OR) thay cho ∧ (AND) trong điều kiện chọn",
      "π<sub>FNAME, LNAME</sub>(σ<sub>SALARY > 1000</sub>(EMPLOYEE))",
      "π<sub>FNAME, LNAME</sub>(EMPLOYEE)"
    ],
    "answer": "A",
    "explanation": "Phương án {{1}} là bẫy: dùng OR sẽ lấy cả những phòng chỉ thỏa một trong hai điều kiện, không đúng với yêu cầu \"và\"."
  },
  {
    "id": "B3-53",
    "bankCh": 3,
    "no": 53,
    "chapter": "3",
    "group": "ALG",
    "question": "Với CSDL COMPANY chuẩn của bài học, biểu thức nào trả về các nhân viên thuộc phòng 'Administration', có tham gia một dự án đặt tại 'Stafford', và có lương dưới $40000?",
    "options": [
      "σ<sub>DNAME='Administration' ∧ PLOCATION='Stafford' ∧ SALARY<40000</sub>(((EMPLOYEE ⋈<sub>DNO=DNUMBER</sub> DEPARTMENT) ⋈<sub>SSN=ESSN</sub> WORKS_ON) ⋈<sub>PNO=PNUMBER</sub> PROJECT)",
      "σ<sub>DNAME='Administration' ∧ PLOCATION='Stafford' ∧ SALARY<40000</sub>((EMPLOYEE ⋈<sub>DNO=DNUMBER</sub> DEPARTMENT) ⋈<sub>DNUMBER=DNUM</sub> PROJECT)",
      "σ<sub>DNAME='Administration' ∧ DLOCATION='Stafford' ∧ SALARY<40000</sub>(((EMPLOYEE ⋈<sub>DNO=DNUMBER</sub> DEPARTMENT) ⋈<sub>SSN=ESSN</sub> WORKS_ON) ⋈<sub>DNUMBER=DNUMBER</sub> DEPT_LOCATIONS)",
      "σ<sub>DNAME='Administration' ∧ PLOCATION='Stafford' ∧ SALARY<40000</sub>(((EMPLOYEE ⋈<sub>SSN=MGRSSN</sub> DEPARTMENT) ⋈<sub>SSN=ESSN</sub> WORKS_ON) ⋈<sub>PNO=PNUMBER</sub> PROJECT)"
    ],
    "answer": "A",
    "explanation": "{{1}} thiếu WORKS_ON nên chỉ lấy dự án do phòng quản lý chứ không phải dự án nhân viên tham gia; {{2}} dùng DLOCATION (địa điểm phòng ban) thay vì PLOCATION; {{3}} kết sai điều kiện, chỉ lấy được người quản lý phòng."
  },
  {
    "id": "B3-54",
    "bankCh": 3,
    "no": 54,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho Project(pnumber, pname, plocation) và Works_on(essn, pno, hours). Biểu thức nào đúng để liệt kê thông tin dự án kèm số nhân viên làm cho dự án đó?",
    "options": [
      "π<sub>pnumber, pname, plocation, count_essn</sub>(<sub>pnumber</sub>ℱ<sub>COUNT essn</sub>(Project ⋈<sub>pnumber=pno</sub> Works_on))",
      "π<sub>pnumber, pname, plocation, count_essn</sub>(<sub>pnumber</sub>ℱ<sub>COUNT essn</sub>(Project * Works_on))",
      "π<sub>pnumber, pname, plocation, count_essn</sub>((<sub>pno</sub>ℱ<sub>COUNT essn</sub>(Works_on)) ⋈<sub>pno=pnumber</sub> Project)",
      "π<sub>pnumber, pname, plocation, count_essn</sub>((<sub>pno</sub>ℱ<sub>COUNT essn</sub>(Works_on)) * Project)"
    ],
    "answer": "C",
    "explanation": "Sau khi gom nhóm, quan hệ kết quả chỉ còn thuộc tính gom nhóm và các cột gộp, nên {{0}} và {{1}} không thể chiếu ra pname, plocation ⇒ không hợp lệ. {{3}} sai vì NATURAL JOIN đòi hỏi trùng tên thuộc tính, mà pno và pnumber khác tên."
  },
  {
    "id": "B3-55",
    "bankCh": 3,
    "no": 55,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho Employee(ssn, fname, lname) và Works_on(essn, pno, hours). Biểu thức nào đúng để liệt kê họ, tên nhân viên có tổng số giờ làm trên tất cả dự án lớn hơn 1000?",
    "options": [
      "π<sub>fname, lname</sub>(σ<sub>count_hours > 1000</sub>((<sub>essn</sub>ℱ<sub>COUNT hours</sub>(Works_on)) ⋈<sub>essn=ssn</sub> Employee))",
      "π<sub>fname, lname</sub>(σ<sub>sum_hours > 1000</sub>((<sub>essn</sub>ℱ<sub>SUM hours</sub>(Works_on)) ⋈<sub>essn=ssn</sub> Employee))",
      "π<sub>fname, lname</sub>(σ<sub>sum_hours > 1000</sub>(<sub>essn</sub>ℱ<sub>SUM hours</sub>(Works_on ⋈<sub>essn=ssn</sub> Employee)))",
      "π<sub>fname, lname</sub>(σ<sub>count_hours > 1000</sub>(<sub>essn</sub>ℱ<sub>COUNT hours</sub>(Works_on ⋈<sub>essn=ssn</sub> Employee)))"
    ],
    "answer": "B",
    "explanation": "{{0}} và {{3}} dùng COUNT (đếm số dòng) trong khi yêu cầu là SUM (tổng số giờ). {{2}} tuy dùng đúng SUM nhưng gom nhóm sau khi đã kết, nên quan hệ kết quả chỉ còn essn và sum_hours – không còn fname, lname để chiếu ra ⇒ không hợp lệ. Chỉ {{1}} mới gom nhóm trước rồi mới kết với Employee để lấy họ tên."
  },
  {
    "id": "B3-56",
    "bankCh": 3,
    "no": 56,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho hai quan hệ với dữ liệu như dưới đây. Biểu thức π<sub>MSSV, Ho, Ten, TenKhoa</sub>(σ<sub>NienKhoa=2020</sub>(SinhVien) ⋈<sub>SinhVien.MaKhoa=Khoa.MaKhoa</sub> σ<sub>NamThanhLap≥1990</sub>(Khoa)) cho kết quả là gì?",
    "options": [
      "Đúng một bộ: 20120011 | Tran Minh | An | CNTT",
      "Hai bộ: 20120011 | Tran Minh | An | CNTT và 20120022 | Le Thi | Binh | CoKhi",
      "Hai bộ: 20120011 | Tran Minh | An | CNTT và 21130033 | Pham Quoc | Cuong | XayDung",
      "Kết quả rỗng"
    ],
    "answer": "A",
    "context": "SinhVien(MSSV, Ho, Ten, NienKhoa, MaKhoa) = {(20120011, Tran Minh, An, 2020, 10), (20120022, Le Thi, Binh, 2020, 20), (21130033, Pham Quoc, Cuong, 2021, 30), (19110044, Vo Thi, Dung, 2019, 40)}\nKhoa(MaKhoa, TenKhoa, NamThanhLap, DiaDiem) = {(10, CNTT, 1995, H1), (20, CoKhi, 1957, H2), (30, XayDung, 2001, H3), (40, HoaHoc, 1960, H4)}",
    "explanation": "σ<sub>NienKhoa=2020</sub> giữ lại hai sinh viên có MaKhoa là 10 và 20. σ<sub>NamThanhLap≥1990</sub> giữ lại khoa 10 (1995) và khoa 30 (2001). Phép kết trên MaKhoa chỉ khớp được ở giá trị 10 ⇒ duy nhất sinh viên 20120011."
  },
  {
    "id": "B3-57",
    "bankCh": 3,
    "no": 57,
    "chapter": "3",
    "group": "ALG",
    "question": "Tích Descartes R × S có bao nhiêu bộ và bậc bằng bao nhiêu?",
    "options": [
      "7 bộ, bậc 5",
      "12 bộ, bậc 5",
      "12 bộ, bậc 6",
      "2 bộ, bậc 5"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "Lượng số nhân: 4 × 3 = 12; bậc cộng: 3 + 2 = 5. Tích Descartes ghép mọi bộ với mọi bộ, không quan tâm giá trị MaPhong có khớp hay không."
  },
  {
    "id": "B3-58",
    "bankCh": 3,
    "no": 58,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của phép kết tự nhiên R * S (NATURAL JOIN) gồm những bộ nào?",
    "options": [
      "{(E1, An, 10, Kinh doanh), (E2, Binh, 20, Ky thuat)}",
      "{(E1, An, 10, Kinh doanh), (E2, Binh, 20, Ky thuat), (E3, Cuong, 40, ⊥)}",
      "{(E1, An, 10, Kinh doanh), (E2, Binh, 20, Ky thuat), (⊥, ⊥, 30, Nhan su)}",
      "Toàn bộ 12 bộ của R × S"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "Chỉ hai giá trị MaPhong là 10 và 20 xuất hiện ở cả hai quan hệ. E3 (MaPhong = 40) không có phòng tương ứng, E4 có MaPhong = ⊥ nên không khớp với bất kỳ giá trị nào, phòng 30 không có nhân viên nào."
  },
  {
    "id": "B3-59",
    "bankCh": 3,
    "no": 59,
    "chapter": "3",
    "group": "ALG",
    "question": "Bậc của R * S (NATURAL JOIN) và bậc của R ⋈<sub>R.MaPhong=S.MaPhong</sub> S (EQUIJOIN) lần lượt là:",
    "options": [
      "5 và 5",
      "4 và 5",
      "4 và 4",
      "5 và 4"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "NATURAL JOIN gộp hai cột MaPhong trùng tên thành một ⇒ (EID, HoTen, MaPhong, TenPhong), bậc 4. EQUIJOIN giữ cả hai cột ⇒ (EID, HoTen, R.MaPhong, S.MaPhong, TenPhong), bậc 5. Hai phép cho cùng số bộ (2 bộ) nhưng khác bậc."
  },
  {
    "id": "B3-60",
    "bankCh": 3,
    "no": 60,
    "chapter": "3",
    "group": "ALG",
    "question": "So sánh Q<sub>1</sub> ← σ<sub>R.MaPhong=S.MaPhong</sub>(R × S) với Q<sub>2</sub> ← R ⋈<sub>R.MaPhong=S.MaPhong</sub> S. Phát biểu nào ĐÚNG?",
    "options": [
      "Q<sub>1</sub> có 12 bộ còn Q<sub>2</sub> có 2 bộ",
      "Q<sub>1</sub> và Q<sub>2</sub> hoàn toàn giống nhau: cùng 2 bộ và cùng bậc 5, vì theo định nghĩa R ⋈<sub>θ</sub> S = σ<sub>θ</sub>(R × S)",
      "Q<sub>1</sub> có bậc 5 còn Q<sub>2</sub> có bậc 4",
      "Q<sub>2</sub> có nhiều bộ hơn Q<sub>1</sub> vì JOIN giữ lại cả bộ không khớp"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL."
  },
  {
    "id": "B3-61",
    "bankCh": 3,
    "no": 61,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của phép theta-join R ⋈<sub>R.MaPhong < S.MaPhong</sub> S có bao nhiêu bộ?",
    "options": [
      "2",
      "3",
      "6",
      "12"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "E1 (10) khớp với phòng 20 và 30 ⇒ 2 bộ; E2 (20) khớp với phòng 30 ⇒ 1 bộ; E3 (40) không nhỏ hơn phòng nào; E4 có ⊥ nên mọi phép so sánh đều không thỏa. Tổng: 3 bộ."
  },
  {
    "id": "B3-62",
    "bankCh": 3,
    "no": 62,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của phép theta-join R ⋈<sub>R.MaPhong ≥ S.MaPhong</sub> S có bao nhiêu bộ?",
    "options": [
      "3",
      "4",
      "6",
      "9"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "E1 (10) ≥ 10 ⇒ 1 bộ; E2 (20) ≥ 10, 20 ⇒ 2 bộ; E3 (40) ≥ 10, 20, 30 ⇒ 3 bộ; E4 (⊥) ⇒ 0 bộ. Tổng: 6 bộ. Lưu ý theta-join không bắt buộc điều kiện phải là \"=\"."
  },
  {
    "id": "B3-63",
    "bankCh": 3,
    "no": 63,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của R ⟕ S (LEFT OUTER JOIN trên MaPhong) gồm bao nhiêu bộ, và bộ nào bị độn NULL?",
    "options": [
      "2 bộ, không có bộ nào bị độn NULL",
      "4 bộ; hai bộ của E3 và E4 được độn ⊥ ở phần thuộc tính của PhongBan",
      "3 bộ; bộ của phòng 30 được độn ⊥ ở phần thuộc tính của NhanVien",
      "5 bộ; cả E3, E4 và phòng 30 đều được độn ⊥"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "LEFT OUTER JOIN giữ mọi bộ của quan hệ bên trái: (E1, An, 10, 10, Kinh doanh), (E2, Binh, 20, 20, Ky thuat), (E3, Cuong, 40, ⊥, ⊥), (E4, Dung, ⊥, ⊥, ⊥)."
  },
  {
    "id": "B3-64",
    "bankCh": 3,
    "no": 64,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của R ⟖ S (RIGHT OUTER JOIN trên MaPhong) gồm bao nhiêu bộ?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "Giữ mọi bộ của quan hệ bên phải: hai bộ khớp của phòng 10 và 20, cộng thêm (⊥, ⊥, ⊥, 30, Nhan su) vì phòng Nhan su chưa có nhân viên nào."
  },
  {
    "id": "B3-65",
    "bankCh": 3,
    "no": 65,
    "chapter": "3",
    "group": "ALG",
    "question": "Kết quả của R ⟗ S (FULL OUTER JOIN trên MaPhong) gồm bao nhiêu bộ?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "Gồm 2 bộ khớp + 2 bộ chỉ có ở bên trái (E3, E4) + 1 bộ chỉ có ở bên phải (phòng 30) = 5 bộ."
  },
  {
    "id": "B3-66",
    "bankCh": 3,
    "no": 66,
    "chapter": "3",
    "group": "ALG",
    "question": "Bộ nào xuất hiện trong FULL OUTER JOIN nhưng KHÔNG xuất hiện trong LEFT OUTER JOIN?",
    "options": [
      "(E3, Cuong, 40, ⊥, ⊥)",
      "(E4, Dung, ⊥, ⊥, ⊥)",
      "(⊥, ⊥, ⊥, 30, Nhan su)",
      "(E1, An, 10, 10, Kinh doanh)"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "LEFT OUTER JOIN chỉ bảo toàn các bộ của NhanVien; bộ \"mồ côi\" bên phía PhongBan chỉ được giữ lại bởi RIGHT hoặc FULL OUTER JOIN."
  },
  {
    "id": "B3-67",
    "bankCh": 3,
    "no": 67,
    "chapter": "3",
    "group": "ALG",
    "question": "Vì sao bộ của nhân viên E4 (MaPhong = ⊥) bị loại khỏi mọi phép INNER JOIN?",
    "options": [
      "Vì E4 chưa có tên phòng ban nên vi phạm ràng buộc khóa ngoại",
      "Vì mọi phép so sánh với NULL đều không cho kết quả đúng, nên bộ này không thỏa điều kiện kết với bất kỳ bộ nào của PhongBan",
      "Vì INNER JOIN tự động loại bỏ bộ cuối cùng của quan hệ",
      "Vì MaPhong không phải là khóa chính của NhanVien"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "Đây chính là kiểu \"mất thông tin\" mà OUTER JOIN sinh ra để khắc phục."
  },
  {
    "id": "B3-68",
    "bankCh": 3,
    "no": 68,
    "chapter": "3",
    "group": "ALG",
    "question": "Sắp xếp đúng lượng số của các phép kết trên hai bảng đã cho, từ nhỏ đến lớn:",
    "options": [
      "|R * S| = 2 ≤ |R ⟖ S| = 3 ≤ |R ⟕ S| = 4 ≤ |R ⟗ S| = 5 ≤ |R × S| = 12",
      "|R × S| ≤ |R * S| ≤ |R ⟕ S| ≤ |R ⟗ S|",
      "|R ⟗ S| ≤ |R ⟕ S| ≤ |R * S| ≤ |R × S|",
      "Tất cả các phép kết trên đều cho cùng một lượng số"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: NhanVien(EID, HoTen, MaPhong) = {(E1, An, 10), (E2, Binh, 20), (E3, Cuong, 40), (E4, Dung, ⊥)} – gọi là R\nPhongBan(MaPhong, TenPhong) = {(10, Kinh doanh), (20, Ky thuat), (30, Nhan su)} – gọi là S\nMaPhong là thuộc tính chung (cùng tên ở cả hai quan hệ); ⊥ là giá trị NULL.",
    "explanation": "Tổng quát luôn có: |INNER JOIN| ≤ |LEFT/RIGHT OUTER| ≤ |FULL OUTER| ≤ |R × S|."
  },
  {
    "id": "B3-69",
    "bankCh": 3,
    "no": 69,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu: tìm họ tên các nhân viên làm việc trên tất cả các dự án do phòng số 5 quản lý. Trình tự nào đúng?",
    "options": [
      "SSN_PNOS ← π<sub>ESSN, PNO</sub>(WORKS_ON); DEPT5_PROJS ← ρ<sub>(PNO)</sub>(π<sub>PNUMBER</sub>(σ<sub>DNUM=5</sub>(PROJECT))); RESULT_SSNS ← SSN_PNOS ÷ DEPT5_PROJS; Result ← π<sub>FNAME, LNAME</sub>(EMPLOYEE ⋈<sub>SSN=ESSN</sub> RESULT_SSNS)",
      "π<sub>FNAME, LNAME</sub>(EMPLOYEE ⋈<sub>SSN=ESSN</sub> (WORKS_ON ⋈<sub>PNO=PNUMBER</sub> σ<sub>DNUM=5</sub>(PROJECT)))",
      "π<sub>FNAME, LNAME</sub>(EMPLOYEE) ÷ π<sub>PNUMBER</sub>(σ<sub>DNUM=5</sub>(PROJECT))",
      "π<sub>ESSN, PNO</sub>(WORKS_ON) ∩ π<sub>PNUMBER</sub>(σ<sub>DNUM=5</sub>(PROJECT))"
    ],
    "answer": "A",
    "explanation": "Ba điểm mấu chốt: (i) yêu cầu \"tất cả\" ⇒ dùng phép CHIA; (ii) phải RENAME PNUMBER thành PNO để tên thuộc tính khớp với vế chia; (iii) phải kết ngược lại với EMPLOYEE để lấy họ tên. {{1}} chỉ cho nhân viên làm ít nhất một dự án của phòng 5. {{3}} vi phạm tương hợp kiểu (2 cột so với 1 cột)."
  },
  {
    "id": "B3-70",
    "bankCh": 3,
    "no": 70,
    "chapter": "3",
    "group": "ALG",
    "question": "Phép chia R(Z) ÷ S(X) với Z = X ∪ Y có thể biểu diễn bằng các phép cơ bản như sau. Chỗ trống (*) là gì?\nT<sub>1</sub> ← π<sub>Y</sub>(R),   T<sub>2</sub> ← π<sub>Y</sub>((*) − R),   T ← T<sub>1</sub> − T<sub>2</sub>",
    "options": [
      "R × S",
      "T<sub>1</sub> × S",
      "T<sub>1</sub> ∪ S",
      "R ⋈ S"
    ],
    "answer": "B",
    "explanation": "Diễn giải: T<sub>1</sub> × S sinh ra mọi tổ hợp lẽ ra phải có; trừ đi R ta được các tổ hợp còn thiếu; chiếu lên Y ta có tập những y không đi kèm đủ mọi bộ của S; lấy T<sub>1</sub> trừ đi tập đó là kết quả. Điều này chứng minh DIVISION không phải phép toán cơ bản."
  },
  {
    "id": "B3-71",
    "bankCh": 3,
    "no": 71,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu: tìm mã các nhân viên làm việc trên tất cả các dự án mà nhân viên 'John Smith' tham gia. Biểu thức nào đúng?\nSMITH ← σ<sub>FNAME='John' ∧ LNAME='Smith'</sub>(EMPLOYEE)",
    "options": [
      "SMITH_PNOS ← π<sub>PNO</sub>(WORKS_ON ⋈<sub>ESSN=SSN</sub> SMITH); Result ← π<sub>ESSN, PNO</sub>(WORKS_ON) ÷ SMITH_PNOS",
      "π<sub>ESSN</sub>(WORKS_ON) ÷ π<sub>PNO</sub>(WORKS_ON)",
      "π<sub>ESSN, PNO</sub>(WORKS_ON) ∩ SMITH_PNOS",
      "π<sub>ESSN, PNO</sub>(WORKS_ON) − SMITH_PNOS"
    ],
    "answer": "A",
    "explanation": "Lưu ý kết quả bao gồm cả chính John Smith (anh ta hiển nhiên làm mọi dự án của mình); nếu đề yêu cầu loại trừ thì phải trừ thêm π<sub>SSN</sub>(SMITH)."
  },
  {
    "id": "B3-72",
    "bankCh": 3,
    "no": 72,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu: tìm mức lương cao thứ hai trong EMPLOYEE, chỉ dùng đại số quan hệ. Cách làm nào đúng?",
    "options": [
      "ℱ<sub>MAX Salary</sub>(EMPLOYEE) − 1",
      "E<sub>1</sub> ← ρ<sub>E1</sub>(EMPLOYEE), E<sub>2</sub> ← ρ<sub>E2</sub>(EMPLOYEE); NOT_MAX ← π<sub>E1.Salary</sub>(σ<sub>E1.Salary < E2.Salary</sub>(E<sub>1</sub> × E<sub>2</sub>)); Result ← ℱ<sub>MAX Salary</sub>(NOT_MAX)",
      "ℱ<sub>MIN Salary</sub>(σ<sub>Salary > 0</sub>(EMPLOYEE))",
      "π<sub>Salary</sub>(EMPLOYEE) − ℱ<sub>MAX Salary</sub>(EMPLOYEE)"
    ],
    "answer": "B",
    "explanation": "Ý tưởng: NOT_MAX là tập mọi mức lương nhỏ hơn ít nhất một mức lương khác – tức là tất cả trừ mức cao nhất. Lấy MAX trên tập đó chính là mức cao thứ hai. Phương án {{3}} sai vì hai toán hạng của phép hiệu không cùng lược đồ (ℱ trả về quan hệ có tên thuộc tính MAX_Salary)."
  },
  {
    "id": "B3-73",
    "bankCh": 3,
    "no": 73,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu: tìm phòng ban có lương trung bình cao nhất. Biểu thức nào đúng?",
    "options": [
      "ℱ<sub>MAX Salary</sub>(EMPLOYEE)",
      "σ<sub>Avg_salary = MAX</sub>(<sub>DNO</sub>ℱ<sub>AVERAGE Salary</sub>(EMPLOYEE))",
      "DAVG ← <sub>DNO</sub>ℱ<sub>AVERAGE Salary</sub>(EMPLOYEE); A<sub>1</sub> ← ρ<sub>A1</sub>(DAVG), A<sub>2</sub> ← ρ<sub>A2</sub>(DAVG); NOT_MAX ← π<sub>A1.DNO</sub>(σ<sub>A1.Avg_salary < A2.Avg_salary</sub>(A<sub>1</sub> × A<sub>2</sub>)); Result ← π<sub>DNO</sub>(DAVG) − NOT_MAX",
      "<sub>DNO</sub>ℱ<sub>MAX Salary</sub>(EMPLOYEE)"
    ],
    "answer": "C",
    "explanation": "Đây là bài toán gộp lồng gộp: phải tính trung bình theo nhóm trước, rồi mới lấy cực đại trên kết quả gộp đó. Đại số quan hệ không cho phép viết σ so sánh với một hàm gộp (phương án {{1}}), nên phải dùng mẹo tự-kết + phép hiệu. Phương án {{3}} cho lương cao nhất của từng phòng, khác hẳn yêu cầu."
  },
  {
    "id": "B3-74",
    "bankCh": 3,
    "no": 74,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu: tìm họ tên các nhân viên có lương cao hơn người giám sát trực tiếp của mình. Biểu thức nào đúng?",
    "options": [
      "π<sub>FNAME, LNAME</sub>(σ<sub>SALARY > SALARY</sub>(EMPLOYEE))",
      "E ← ρ<sub>E</sub>(EMPLOYEE), S ← ρ<sub>S</sub>(EMPLOYEE); Result ← π<sub>E.FNAME, E.LNAME</sub>(σ<sub>E.SUPERSSN=S.SSN ∧ E.SALARY > S.SALARY</sub>(E × S))",
      "π<sub>FNAME, LNAME</sub>(EMPLOYEE ⋈<sub>SUPERSSN=SSN ∧ SALARY>SALARY</sub> EMPLOYEE)",
      "π<sub>FNAME, LNAME</sub>(σ<sub>SALARY > ℱ AVG Salary (EMPLOYEE)</sub>(EMPLOYEE))"
    ],
    "answer": "B",
    "explanation": "Đây là theta-join tự thân với điều kiện gồm hai vế: một vế nối quan hệ giám sát, một vế so sánh lương. {{0}} và {{2}} nhập nhằng tên thuộc tính vì thiếu RENAME. {{3}} so với lương trung bình toàn công ty, không phải lương người giám sát."
  },
  {
    "id": "B3-75",
    "bankCh": 3,
    "no": 75,
    "chapter": "3",
    "group": "ALG",
    "question": "Trong tối ưu hóa truy vấn, phép biến đổi σ<sub>c</sub>(R ⋈<sub>θ</sub> S) ≡ (σ<sub>c</sub>(R)) ⋈<sub>θ</sub> S (đẩy phép chọn xuống dưới phép kết) là hợp lệ khi nào?",
    "options": [
      "Luôn luôn hợp lệ với mọi điều kiện c",
      "Chỉ khi điều kiện c chỉ liên quan tới các thuộc tính của R",
      "Chỉ khi R và S tương hợp kiểu",
      "Chỉ khi θ là điều kiện đẳng thức"
    ],
    "answer": "B",
    "explanation": "Nếu c có tham chiếu tới thuộc tính của S thì σ<sub>c</sub>(R) không hợp lệ. Kỹ thuật này giúp giảm kích thước toán hạng trước khi kết, nên giảm mạnh chi phí."
  },
  {
    "id": "B3-76",
    "bankCh": 3,
    "no": 76,
    "chapter": "3",
    "group": "ALG",
    "question": "Xét hai biểu thức: X<sub>1</sub> ← π<sub>FNAME, LNAME</sub>(σ<sub>SALARY > 50000</sub>(EMPLOYEE)) và X<sub>2</sub> ← σ<sub>SALARY > 50000</sub>(π<sub>FNAME, LNAME</sub>(EMPLOYEE)). Nhận định nào ĐÚNG?",
    "options": [
      "Hai biểu thức luôn cho kết quả như nhau, nhưng X<sub>2</sub> chạy nhanh hơn",
      "X<sub>2</sub> không hợp lệ: sau phép chiếu, thuộc tính SALARY đã bị loại bỏ nên không còn để đặt điều kiện chọn",
      "X<sub>1</sub> không hợp lệ vì phải chọn trước rồi mới chiếu",
      "Hai biểu thức cho số bộ khác nhau nhưng cùng bậc"
    ],
    "answer": "B",
    "explanation": "Đây là lý do trong tối ưu hóa, ta đẩy σ xuống dưới π chứ không bao giờ làm ngược lại."
  },
  {
    "id": "B3-77",
    "bankCh": 3,
    "no": 77,
    "chapter": "3",
    "group": "ALG",
    "question": "Yêu cầu \"liệt kê tất cả nhân viên cấp dưới của 'James Borg' ở mọi cấp\" không thể viết bằng đại số quan hệ cơ bản. Vì sao?",
    "options": [
      "Vì SUPERSSN có thể mang giá trị NULL",
      "Vì đây là bao đóng đệ quy trên một mối kết hợp đệ quy: số cấp cần duyệt không biết trước, nên cần cơ chế lặp mà đại số quan hệ cơ bản không có",
      "Vì EMPLOYEE không thể tự kết với chính nó",
      "Vì phép hợp không có tính kết hợp"
    ],
    "answer": "B",
    "explanation": "Ta có thể lấy cấp dưới ở từng cấp cụ thể rồi hợp lại, nhưng không viết được một biểu thức tổng quát cho \"mọi cấp\". Chuẩn SQL3 bổ sung cú pháp đệ quy để giải quyết."
  },
  {
    "id": "B3-78",
    "bankCh": 3,
    "no": 78,
    "chapter": "3",
    "group": "ALG",
    "question": "Cho R(A, B) có 5 bộ, S(B, C) có 4 bộ, trong đó thuộc tính B của S là khóa và mọi giá trị B trong R đều tồn tại trong S. Lượng số của R * S (NATURAL JOIN) là:",
    "options": [
      "4",
      "5",
      "9",
      "20"
    ],
    "answer": "B",
    "explanation": "Vì B là khóa của S nên mỗi bộ của R khớp với đúng một bộ của S; lại có mọi giá trị B của R đều tìm được bộ khớp, nên không bộ nào bị mất ⇒ kết quả đúng 5 bộ. Đây là trường hợp kết theo cặp khóa ngoại – khóa chính: lượng số kết quả luôn bằng lượng số của quan hệ chứa khóa ngoại."
  },
  {
    "id": "B3-79",
    "bankCh": 3,
    "no": 79,
    "chapter": "3",
    "group": "ALG",
    "question": "Vẫn với R(A, B) 5 bộ và S(B, C) 4 bộ nhưng không có ràng buộc nào về khóa. Khoảng giá trị có thể của |R * S| là:",
    "options": [
      "Đúng bằng 5",
      "Từ 4 đến 5",
      "Từ 0 đến 20",
      "Luôn bằng 20"
    ],
    "answer": "C",
    "explanation": "Cận dưới 0 khi không có giá trị B nào chung; cận trên 5 × 4 = 20 khi tất cả các bộ của cả hai quan hệ đều có cùng một giá trị B – lúc đó natural join suy biến thành tích Descartes."
  },
  {
    "id": "B4-1",
    "bankCh": 4,
    "no": 1,
    "chapter": "4",
    "group": "SQL",
    "question": "Chọn phát biểu ĐÚNG về phân loại câu lệnh SQL:",
    "options": [
      "DML gồm SELECT, INSERT, UPDATE, DELETE",
      "DDL gồm CREATE, ALTER, DROP, TRUNCATE, RENAME",
      "DCL gồm COMMIT, ROLLBACK, GRANT, REVOKE",
      "Tất cả các phát biểu trên đều đúng"
    ],
    "answer": "D"
  },
  {
    "id": "B4-2",
    "bankCh": 4,
    "no": 2,
    "chapter": "4",
    "group": "SQL",
    "question": "Phiên bản chuẩn SQL nào bổ sung trigger, truy vấn đệ quy (recursive queries) và các đặc trưng hướng đối tượng?",
    "options": [
      "SQL-86",
      "SQL-92 (SQL2)",
      "SQL:1999 (SQL3)",
      "SQL:2006"
    ],
    "answer": "C",
    "explanation": "SQL-92 là bản sửa đổi lớn đầu tiên; SQL:2003 thêm các đặc trưng XML, hàm cửa sổ (window functions) và cột tự sinh giá trị; SQL:2006 định nghĩa cách dùng SQL kết hợp với XML/XQuery."
  },
  {
    "id": "B4-3",
    "bankCh": 4,
    "no": 3,
    "chapter": "4",
    "group": "SQL",
    "question": "Schema trong SQL là gì?",
    "options": [
      "Tập hợp các phần tử (bảng, ràng buộc, view, domain, ...), được định danh bởi một tên schema và một định danh phân quyền (authorization identifier)",
      "Một tập hợp dữ liệu được lưu vật lý trên đĩa",
      "Một kiểu dữ liệu số nguyên",
      "Một câu lệnh DML dùng để thao tác dữ liệu"
    ],
    "answer": "A",
    "explanation": "Cú pháp: `CREATE SCHEMA SchemaName AUTHORIZATION AuthorizationIdentifier;` xuất hiện từ SQL-92."
  },
  {
    "id": "B4-4",
    "bankCh": 4,
    "no": 4,
    "chapter": "4",
    "group": "SQL",
    "question": "Catalog trong SQL là gì?",
    "options": [
      "Một tập hợp có tên gồm nhiều schema trong một môi trường SQL",
      "Một bảng chứa các ràng buộc",
      "Một view ảo",
      "Một kiểu dữ liệu ký tự"
    ],
    "answer": "A"
  },
  {
    "id": "B4-5",
    "bankCh": 4,
    "no": 5,
    "chapter": "4",
    "group": "SQL",
    "question": "Phân biệt base table và virtual table:",
    "options": [
      "Base table (quan hệ cơ sở) được DBMS thực sự tạo và lưu thành tập tin trên đĩa; virtual table được tạo bằng CREATE VIEW và không lưu dữ liệu vật lý",
      "Base table là view, virtual table mới là bảng thật",
      "Base table chỉ dùng cho kiểu số, virtual table chỉ dùng cho kiểu ký tự",
      "Base table là schema, virtual table là catalog"
    ],
    "answer": "A"
  },
  {
    "id": "B4-6",
    "bankCh": 4,
    "no": 6,
    "chapter": "4",
    "group": "SQL",
    "question": "Nhóm kiểu dữ liệu số nguyên và số thực trong SQL lần lượt gồm:",
    "options": [
      "Số nguyên: INTEGER, INT, SMALLINT; số thực: FLOAT, REAL, DOUBLE PRECISION",
      "Số nguyên: FLOAT, REAL; số thực: INT, SMALLINT",
      "Số nguyên: NUMBER; số thực: DECIMAL (không còn kiểu nào khác)",
      "Số nguyên: BIT(n); số thực: BIT VARYING(n)"
    ],
    "answer": "A"
  },
  {
    "id": "B4-7",
    "bankCh": 4,
    "no": 7,
    "chapter": "4",
    "group": "SQL",
    "question": "Kiểu dữ liệu DATE chuẩn của SQL có đặc điểm gì?",
    "options": [
      "Gồm 8 vị trí, dạng DD-MM-YY",
      "Gồm 10 vị trí, gồm ba thành phần YEAR, MONTH, DAY theo dạng YYYY-MM-DD",
      "Là kiểu chuỗi ký tự có độ dài thay đổi",
      "Bao gồm cả phần giờ, phút, giây"
    ],
    "answer": "B",
    "explanation": "Kiểu bao gồm cả ngày lẫn giờ là TIMESTAMP (có tối thiểu 6 vị trí cho phần thập phân của giây, tùy chọn WITH TIME ZONE)."
  },
  {
    "id": "B4-8",
    "bankCh": 4,
    "no": 8,
    "chapter": "4",
    "group": "SQL",
    "question": "Kiểu dữ liệu INTERVAL dùng để làm gì?",
    "options": [
      "Lưu một khoảng số nguyên liên tục",
      "Đặc tả một giá trị tương đối, dùng để tăng hoặc giảm một giá trị tuyệt đối kiểu date, time hoặc timestamp",
      "Lưu chuỗi bit có độ dài thay đổi",
      "Định nghĩa khoảng giá trị hợp lệ cho một cột"
    ],
    "answer": "B"
  },
  {
    "id": "B4-9",
    "bankCh": 4,
    "no": 9,
    "chapter": "4",
    "group": "SQL",
    "question": "Kiểu BOOLEAN trong SQL có thể nhận những giá trị nào?",
    "options": [
      "Chỉ TRUE và FALSE",
      "TRUE, FALSE hoặc NULL",
      "Chỉ 0 và 1",
      "TRUE, FALSE và ERROR"
    ],
    "answer": "B",
    "explanation": "Đây là hệ quả của logic ba trị trong SQL."
  },
  {
    "id": "B4-10",
    "bankCh": 4,
    "no": 10,
    "chapter": "4",
    "group": "SQL",
    "question": "Mục đích của CREATE DOMAIN là gì?",
    "options": [
      "Tạo một cơ sở dữ liệu mới",
      "Đặt tên cho một kiểu dữ liệu để dùng lại cho nhiều thuộc tính, giúp dễ thay đổi kiểu về sau và tăng tính dễ đọc của lược đồ",
      "Giới hạn phạm vi truy cập của người dùng",
      "Tạo một bảng ảo từ nhiều bảng khác"
    ],
    "answer": "B",
    "explanation": "Ví dụ: `CREATE DOMAIN SSN_TYPE AS CHAR(9);` và có thể kết hợp CHECK: `CREATE DOMAIN D_NUM AS INTEGER CHECK (D_NUM > 0 AND D_NUM < 21);`"
  },
  {
    "id": "B4-11",
    "bankCh": 4,
    "no": 11,
    "chapter": "4",
    "group": "SQL",
    "question": "Cú pháp cơ bản để tạo bảng trong SQL là:",
    "options": [
      "`CREATE TABLE TableName (colName dataType [NOT NULL] [UNIQUE] [DEFAULT value] [CHECK condition], PRIMARY KEY (...), FOREIGN KEY (...) REFERENCES ...);`",
      "`INSERT INTO TableName VALUES (...);`",
      "`SELECT * FROM TableName;`",
      "`ALTER TABLE TableName ADD COLUMN ...;`"
    ],
    "answer": "A"
  },
  {
    "id": "B4-12",
    "bankCh": 4,
    "no": 12,
    "chapter": "4",
    "group": "SQL",
    "question": "Khi khai báo khóa ngoại trong CREATE TABLE, tình huống nào có thể gây lỗi?",
    "options": [
      "Tham chiếu vòng (circular references) giữa các bảng, hoặc tham chiếu tới một bảng chưa được tạo",
      "Khóa ngoại tham chiếu tới khóa chính của chính bảng đó",
      "Khóa ngoại gồm nhiều hơn một thuộc tính",
      "Khóa ngoại có giá trị NULL"
    ],
    "answer": "A"
  },
  {
    "id": "B4-13",
    "bankCh": 4,
    "no": 13,
    "chapter": "4",
    "group": "SQL",
    "question": "Kiểu dữ liệu và ràng buộc thích hợp để lưu số điện thoại gồm đúng 10 chữ số, không phải khóa chính, mặc định là 10 số 0 và không được trùng nhau:",
    "options": [
      "`CHAR(10) DEFAULT '0000000000' UNIQUE`",
      "`VARCHAR(10) DEFAULT '0000000000' UNIQUE`",
      "`INT DEFAULT 0 UNIQUE`",
      "`NUMERIC(10) DEFAULT 0 UNIQUE`"
    ],
    "answer": "A",
    "explanation": "Độ dài cố định nên dùng CHAR; dùng kiểu số sẽ làm mất số 0 ở đầu và không lưu được giá trị mặc định gồm 10 số 0."
  },
  {
    "id": "B4-14",
    "bankCh": 4,
    "no": 14,
    "chapter": "4",
    "group": "SQL",
    "question": "Nếu một thuộc tính không khai báo NOT NULL và cũng không có mệnh đề DEFAULT thì giá trị mặc định của nó là gì?",
    "options": [
      "0 nếu là kiểu số, chuỗi rỗng nếu là kiểu ký tự",
      "NULL",
      "Giá trị của dòng liền trước",
      "Lệnh INSERT sẽ báo lỗi"
    ],
    "answer": "B"
  },
  {
    "id": "B4-15",
    "bankCh": 4,
    "no": 15,
    "chapter": "4",
    "group": "SQL",
    "question": "Ràng buộc nào bảo đảm cột DNUMBER nhận giá trị nguyên từ 1 đến 20 và không được NULL?",
    "options": [
      "`DNUMBER INT CHECK (DNUMBER >= 1 AND DNUMBER <= 20)`",
      "`DNUMBER INT NOT NULL CHECK (DNUMBER > 0 AND DNUMBER < 21)`",
      "`DNUMBER INT DEFAULT 1 CHECK (DNUMBER < 21)`",
      "`DNUMBER INT NOT NULL UNIQUE`"
    ],
    "answer": "B",
    "explanation": "Phương án {{0}} đúng khoảng giá trị nhưng thiếu NOT NULL."
  },
  {
    "id": "B4-16",
    "bankCh": 4,
    "no": 16,
    "chapter": "4",
    "group": "SQL",
    "question": "Việc đặt tên cho ràng buộc bằng từ khóa CONSTRAINT có ý nghĩa gì?",
    "options": [
      "Bắt buộc phải có, nếu không DBMS sẽ báo lỗi",
      "Là tùy chọn; tên phải duy nhất trong một schema và được dùng để định danh ràng buộc khi cần xóa hoặc thay thế nó về sau",
      "Giúp tăng tốc độ kiểm tra ràng buộc",
      "Cho phép ràng buộc áp dụng cho nhiều bảng cùng lúc"
    ],
    "answer": "B"
  },
  {
    "id": "B4-17",
    "bankCh": 4,
    "no": 17,
    "chapter": "4",
    "group": "SQL",
    "question": "Hành động mặc định của một khóa ngoại khi có thao tác vi phạm ràng buộc tham chiếu là gì?",
    "options": [
      "Tự động gán NULL cho cột khóa ngoại",
      "Tự động xóa các dòng con",
      "Từ chối (reject) thao tác cập nhật",
      "Gán giá trị DEFAULT cho cột khóa ngoại"
    ],
    "answer": "C",
    "explanation": "Muốn khác đi, phải gắn thêm mệnh đề referential triggered action: SET NULL, CASCADE hoặc SET DEFAULT, và bắt buộc kèm ON DELETE hoặc ON UPDATE."
  },
  {
    "id": "B4-18",
    "bankCh": 4,
    "no": 18,
    "chapter": "4",
    "group": "SQL",
    "question": "Ràng buộc nào trong SQL KHÔNG kích hoạt một chuỗi các thao tác kéo theo?",
    "options": [
      "CASCADE",
      "SET NULL",
      "SET DEFAULT",
      "RESTRICT"
    ],
    "answer": "D",
    "explanation": "RESTRICT chỉ đơn giản từ chối thao tác, không sửa đổi thêm dòng nào."
  },
  {
    "id": "B4-19",
    "bankCh": 4,
    "no": 19,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho các bảng và các lệnh đã được thực thi như dưới đây. Nếu /* CODE 1 */ là ON DELETE CASCADE, bảng SinhVien sẽ:",
    "options": [
      "Trống (không còn dòng nào)",
      "Còn dòng của An với MaKhoa = NULL",
      "Còn dòng của An với MaKhoa = 100",
      "Không xóa được gì, lệnh DELETE báo lỗi"
    ],
    "answer": "A",
    "code": "CREATE TABLE Khoa (\n  MaKhoa  INT PRIMARY KEY,\n  TenKhoa VARCHAR(50)\n);\nCREATE TABLE SinhVien (\n  MSSV   CHAR(8) PRIMARY KEY,\n  HoTen  VARCHAR(50),\n  MaKhoa INT DEFAULT 100,\n  FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa) /* CODE 1 */\n);\nINSERT INTO Khoa VALUES (100, 'CNTT');\nINSERT INTO Khoa VALUES (200, 'Co Khi');\nINSERT INTO SinhVien VALUES ('20120011', 'Tran Minh An', 200);\nDELETE FROM Khoa WHERE MaKhoa = 200;\nSELECT * FROM SinhVien;",
    "explanation": "Xóa khoa 200 kéo theo xóa mọi sinh viên thuộc khoa đó."
  },
  {
    "id": "B4-20",
    "bankCh": 4,
    "no": 20,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho các bảng và các lệnh đã được thực thi như dưới đây. Nếu /* CODE 1 */ là ON DELETE SET NULL, bảng SinhVien sẽ:",
    "options": [
      "Trống",
      "Còn dòng của An với MaKhoa = NULL",
      "Còn dòng của An với MaKhoa = 100",
      "Không xóa được gì, lệnh DELETE báo lỗi"
    ],
    "answer": "B",
    "code": "CREATE TABLE Khoa (\n  MaKhoa  INT PRIMARY KEY,\n  TenKhoa VARCHAR(50)\n);\nCREATE TABLE SinhVien (\n  MSSV   CHAR(8) PRIMARY KEY,\n  HoTen  VARCHAR(50),\n  MaKhoa INT DEFAULT 100,\n  FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa) /* CODE 1 */\n);\nINSERT INTO Khoa VALUES (100, 'CNTT');\nINSERT INTO Khoa VALUES (200, 'Co Khi');\nINSERT INTO SinhVien VALUES ('20120011', 'Tran Minh An', 200);\nDELETE FROM Khoa WHERE MaKhoa = 200;\nSELECT * FROM SinhVien;"
  },
  {
    "id": "B4-21",
    "bankCh": 4,
    "no": 21,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho các bảng và các lệnh đã được thực thi như dưới đây. Nếu /* CODE 1 */ là ON DELETE SET DEFAULT (giả sử hệ quản trị có hỗ trợ), bảng SinhVien sẽ:",
    "options": [
      "Trống",
      "Còn dòng của An với MaKhoa = NULL",
      "Còn dòng của An với MaKhoa = 100",
      "Không xóa được gì, lệnh DELETE báo lỗi"
    ],
    "answer": "C",
    "code": "CREATE TABLE Khoa (\n  MaKhoa  INT PRIMARY KEY,\n  TenKhoa VARCHAR(50)\n);\nCREATE TABLE SinhVien (\n  MSSV   CHAR(8) PRIMARY KEY,\n  HoTen  VARCHAR(50),\n  MaKhoa INT DEFAULT 100,\n  FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa) /* CODE 1 */\n);\nINSERT INTO Khoa VALUES (100, 'CNTT');\nINSERT INTO Khoa VALUES (200, 'Co Khi');\nINSERT INTO SinhVien VALUES ('20120011', 'Tran Minh An', 200);\nDELETE FROM Khoa WHERE MaKhoa = 200;\nSELECT * FROM SinhVien;",
    "explanation": "Cột MaKhoa được đưa về giá trị DEFAULT 100; giá trị này phải tồn tại trong bảng chủ, nếu không sẽ lại vi phạm ràng buộc."
  },
  {
    "id": "B4-22",
    "bankCh": 4,
    "no": 22,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho các bảng và các lệnh đã được thực thi như dưới đây. Nếu /* CODE 1 */ để trống (không khai báo hành động nào), kết quả sẽ là:",
    "options": [
      "Trống",
      "Còn dòng của An với MaKhoa = NULL",
      "Còn dòng của An với MaKhoa = 100",
      "Không xóa được gì – lệnh DELETE bị lỗi vi phạm ràng buộc tham chiếu"
    ],
    "answer": "D",
    "code": "CREATE TABLE Khoa (\n  MaKhoa  INT PRIMARY KEY,\n  TenKhoa VARCHAR(50)\n);\nCREATE TABLE SinhVien (\n  MSSV   CHAR(8) PRIMARY KEY,\n  HoTen  VARCHAR(50),\n  MaKhoa INT DEFAULT 100,\n  FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa) /* CODE 1 */\n);\nINSERT INTO Khoa VALUES (100, 'CNTT');\nINSERT INTO Khoa VALUES (200, 'Co Khi');\nINSERT INTO SinhVien VALUES ('20120011', 'Tran Minh An', 200);\nDELETE FROM Khoa WHERE MaKhoa = 200;\nSELECT * FROM SinhVien;",
    "explanation": "Không khai báo thì áp dụng hành động mặc định là từ chối thao tác."
  },
  {
    "id": "B4-23",
    "bankCh": 4,
    "no": 23,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho Invoice(InvoiceID, CustomerID, InvoiceDate) và InvoiceLine(InvoiceID, LineNo, ProductID, Qty), trong đó InvoiceLine.InvoiceID tham chiếu Invoice.InvoiceID. Nghiệp vụ yêu cầu: xóa một hóa đơn thì mọi dòng chi tiết của nó cũng bị xóa. Cách làm ĐÚNG là:",
    "options": [
      "Trong CREATE TABLE InvoiceLine, tại dòng `InvoiceID INT NOT NULL`, thêm mệnh đề ON DELETE CASCADE",
      "Trong CREATE TABLE Invoice, tại dòng `PRIMARY KEY (InvoiceID)`, thêm mệnh đề ON DELETE CASCADE",
      "Trong CREATE TABLE Invoice, thêm `FOREIGN KEY (InvoiceID) REFERENCES InvoiceLine(InvoiceID) ON DELETE CASCADE`",
      "Trong CREATE TABLE InvoiceLine, thêm `FOREIGN KEY (InvoiceID) REFERENCES Invoice(InvoiceID) ON DELETE CASCADE`"
    ],
    "answer": "D",
    "explanation": "Mệnh đề ON DELETE phải gắn vào định nghĩa khóa ngoại ở bảng con, không gắn vào khóa chính hay vào dòng khai báo kiểu dữ liệu. Phương án {{2}} đặt khóa ngoại ngược chiều."
  },
  {
    "id": "B4-24",
    "bankCh": 4,
    "no": 24,
    "chapter": "4",
    "group": "SQL",
    "question": "Ràng buộc toàn vẹn nào có nguy cơ bị vi phạm khi xóa các dòng trong bảng DEPARTMENT (có EMPLOYEE.DNO tham chiếu tới)?",
    "options": [
      "Key constraint",
      "Entity integrity constraint",
      "Referential integrity constraint",
      "NULL constraint"
    ],
    "answer": "C",
    "explanation": "Xóa dòng cha khiến các dòng con đang tham chiếu tới nó trở nên \"mồ côi\" ⇒ vi phạm ràng buộc tham chiếu. Key constraint và entity integrity chỉ có thể bị vi phạm khi INSERT hoặc UPDATE, không phải khi DELETE."
  },
  {
    "id": "B4-25",
    "bankCh": 4,
    "no": 25,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: trạng thái của một ô tủ chỉ được nhận một trong ba giá trị −1, 0, 1. Cách giải quyết tối ưu nhất là:",
    "options": [
      "Tạo một TRIGGER khi INSERT hoặc UPDATE để kiểm tra giá trị",
      "Tạo một thủ tục INSERT và kiểm tra giá trị bên trong thủ tục",
      "Dùng mệnh đề CHECK ngay trong CREATE TABLE",
      "Không thể thực hiện ở mức hệ quản trị CSDL"
    ],
    "answer": "C",
    "explanation": "Đây là ràng buộc trên miền giá trị của một thuộc tính, thuộc đúng phạm vi của CHECK; dùng trigger hay thủ tục là \"dùng dao mổ trâu giết gà\" và khó bảo trì hơn."
  },
  {
    "id": "B4-26",
    "bankCh": 4,
    "no": 26,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: lương của một nhân viên không được lớn hơn lương của người quản lý phòng ban mà nhân viên đó làm việc. Ràng buộc liên-bảng phức tạp như vậy nên khai báo bằng gì?",
    "options": [
      "CHECK trên cột SALARY",
      "CREATE ASSERTION với mệnh đề CHECK (NOT EXISTS (...))",
      "CREATE DOMAIN kèm CHECK",
      "UNIQUE trên cặp (SSN, SALARY)"
    ],
    "answer": "B",
    "explanation": "CREATE ASSERTION dùng cho các ràng buộc ngoài phạm vi của CHECK trên thuộc tính/miền giá trị: đặc tả một truy vấn chọn ra những bộ vi phạm, rồi yêu cầu tập đó phải rỗng."
  },
  {
    "id": "B4-27",
    "bankCh": 4,
    "no": 27,
    "chapter": "4",
    "group": "SQL",
    "question": "Chọn phát biểu ĐÚNG về CASCADE và RESTRICT khi dùng lệnh DROP:",
    "options": [
      "CASCADE: xóa luôn mọi đối tượng phụ thuộc (ràng buộc, view...) cùng với đối tượng bị xóa",
      "RESTRICT: chỉ cho phép xóa nếu không còn đối tượng phụ thuộc nào tham chiếu tới",
      "Cả hai đều là tùy chọn kiểm soát hành vi xóa đối tượng phụ thuộc",
      "Tất cả các phát biểu trên đều đúng"
    ],
    "answer": "D"
  },
  {
    "id": "B4-28",
    "bankCh": 4,
    "no": 28,
    "chapter": "4",
    "group": "SQL",
    "question": "Câu lệnh nào đúng để đổi tên một cột?",
    "options": [
      "`ALTER TABLE TableName RENAME COLUMN OldName TO NewName;`",
      "`ALTER TABLE TableName CHANGE OldName NewName DataType;`",
      "`ALTER TABLE TableName MODIFY COLUMN OldName NewName;`",
      "`RENAME COLUMN TableName.OldName TO NewName;`"
    ],
    "answer": "A"
  },
  {
    "id": "B4-29",
    "bankCh": 4,
    "no": 29,
    "chapter": "4",
    "group": "SQL",
    "question": "Thực thi `ALTER TABLE Employee ADD Job VARCHAR(15) NOT NULL;` trên một bảng đã có dữ liệu sẽ dẫn tới điều gì?",
    "options": [
      "Mọi dòng cũ nhận giá trị chuỗi rỗng cho cột Job",
      "Lệnh bị lỗi, vì các dòng đã tồn tại sẽ nhận NULL cho cột mới trong khi cột lại khai báo NOT NULL – muốn thành công phải kèm DEFAULT, hoặc thêm cột cho phép NULL rồi UPDATE sau",
      "Mọi dòng cũ bị xóa",
      "Cột mới chỉ áp dụng cho các dòng được chèn về sau"
    ],
    "answer": "B"
  },
  {
    "id": "B4-30",
    "bankCh": 4,
    "no": 30,
    "chapter": "4",
    "group": "SQL",
    "question": "Khi xóa một cột bằng ALTER TABLE ... DROP COLUMN, hai tùy chọn CASCADE/RESTRICT có nghĩa gì?",
    "options": [
      "CASCADE: mọi ràng buộc và view đang tham chiếu tới cột đó bị xóa theo; RESTRICT: chỉ thành công nếu không có ràng buộc hay view nào tham chiếu tới cột",
      "CASCADE: xóa cả bảng; RESTRICT: xóa cả schema",
      "Hai tùy chọn này chỉ dùng cho DROP TABLE, không dùng cho cột",
      "CASCADE: giữ lại dữ liệu cột; RESTRICT: xóa dữ liệu cột"
    ],
    "answer": "A"
  },
  {
    "id": "B4-31",
    "bankCh": 4,
    "no": 31,
    "chapter": "4",
    "group": "SQL",
    "question": "Khác biệt quan trọng giữa quan hệ trong SQL và quan hệ trong mô hình quan hệ hình thức là gì?",
    "options": [
      "SQL cho phép một bảng có hai hay nhiều bộ giống hệt nhau ở mọi thuộc tính, tức bảng SQL là một đa tập (multi-set / bag) chứ không phải một tập hợp",
      "SQL không cho phép giá trị NULL",
      "SQL không có khái niệm khóa chính",
      "Bảng SQL luôn được sắp thứ tự theo khóa chính"
    ],
    "answer": "A",
    "explanation": "Muốn ép về tập hợp, phải khai báo PRIMARY KEY/UNIQUE hoặc dùng DISTINCT trong truy vấn. Cũng lưu ý: SELECT của SQL không giống phép SELECT (σ) của đại số quan hệ."
  },
  {
    "id": "B4-32",
    "bankCh": 4,
    "no": 32,
    "chapter": "4",
    "group": "SQL",
    "question": "Thứ tự thực thi (không phải thứ tự viết) của các mệnh đề trong câu SELECT là:",
    "options": [
      "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
      "FROM → SELECT → WHERE → GROUP BY → HAVING → ORDER BY",
      "FROM → WHERE → SELECT → GROUP BY → HAVING → ORDER BY"
    ],
    "answer": "A",
    "explanation": "Đây là lý do không dùng được bí danh cột đặt trong SELECT ở mệnh đề WHERE, và không dùng được hàm gộp trong WHERE."
  },
  {
    "id": "B4-33",
    "bankCh": 4,
    "no": 33,
    "chapter": "4",
    "group": "SQL",
    "question": "Trong khối SELECT-FROM-WHERE, nếu thiếu mệnh đề WHERE thì điều gì xảy ra?",
    "options": [
      "Câu lệnh báo lỗi cú pháp",
      "Không có điều kiện nào được áp dụng, tương đương WHERE TRUE, nên mọi bộ của các quan hệ trong FROM đều được chọn",
      "Chỉ dòng đầu tiên được chọn",
      "Kết quả luôn rỗng"
    ],
    "answer": "B"
  },
  {
    "id": "B4-34",
    "bankCh": 4,
    "no": 34,
    "chapter": "4",
    "group": "SQL",
    "question": "Điều gì xảy ra nếu mệnh đề FROM liệt kê nhiều bảng nhưng WHERE không có điều kiện kết?",
    "options": [
      "Câu lệnh báo lỗi",
      "Hệ thống lấy tích Descartes của các bảng, cho ra quan hệ rất lớn và thường là sai ý định của người viết",
      "Hệ thống tự động dùng natural join",
      "Chỉ bảng đầu tiên được truy vấn"
    ],
    "answer": "B"
  },
  {
    "id": "B4-35",
    "bankCh": 4,
    "no": 35,
    "chapter": "4",
    "group": "SQL",
    "question": "Khi trong SELECT chỉ liệt kê nhiều bảng ở FROM và viết điều kiện nối trong WHERE, SQL mặc định dùng kiểu JOIN nào?",
    "options": [
      "INNER JOIN",
      "LEFT OUTER JOIN",
      "RIGHT OUTER JOIN",
      "FULL OUTER JOIN"
    ],
    "answer": "A"
  },
  {
    "id": "B4-36",
    "bankCh": 4,
    "no": 36,
    "chapter": "4",
    "group": "SQL",
    "question": "Câu lệnh `SELECT * FROM Employee, Department;` tương đương với loại JOIN nào?",
    "options": [
      "INNER JOIN",
      "LEFT JOIN",
      "RIGHT JOIN",
      "CROSS JOIN"
    ],
    "answer": "D"
  },
  {
    "id": "B4-37",
    "bankCh": 4,
    "no": 37,
    "chapter": "4",
    "group": "SQL",
    "question": "Khi hai bảng trong FROM có thuộc tính trùng tên, ta phải làm gì?",
    "options": [
      "Đổi tên cột trong bảng gốc bằng ALTER TABLE",
      "Định danh rõ tên thuộc tính bằng cách thêm tiền tố tên quan hệ, ví dụ DEPARTMENT.DNUMBER, DEPT_LOCATIONS.DNUMBER",
      "Không thể truy vấn hai bảng đó cùng lúc",
      "SQL tự động chọn cột của bảng đầu tiên"
    ],
    "answer": "B"
  },
  {
    "id": "B4-38",
    "bankCh": 4,
    "no": 38,
    "chapter": "4",
    "group": "SQL",
    "question": "Mục đích của Aliases (bí danh / tuple variable) trong SQL là gì?",
    "options": [
      "Tạo tên tạm cho bảng hoặc cột để câu truy vấn dễ đọc hơn",
      "Rút ngắn tên dài, và bắt buộc khi cần tham chiếu tới cùng một quan hệ hai lần trong một truy vấn",
      "Đặt tên mới cho biểu thức tính toán trong SELECT bằng từ khóa AS",
      "Tất cả các mục đích trên"
    ],
    "answer": "D",
    "explanation": "Ví dụ điển hình: `FROM EMPLOYEE E, EMPLOYEE S WHERE E.SUPERSSN = S.SSN` – E đóng vai người bị giám sát, S đóng vai người giám sát."
  },
  {
    "id": "B4-39",
    "bankCh": 4,
    "no": 39,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của `SELECT DISTINCT SALARY FROM EMPLOYEE;`",
    "options": [
      "Lấy mọi giá trị SALARY, kể cả trùng lặp",
      "Lấy các giá trị SALARY, đã loại bỏ những giá trị trùng lặp",
      "Lấy giá trị SALARY lớn nhất",
      "Lấy giá trị SALARY nhỏ nhất"
    ],
    "answer": "B"
  },
  {
    "id": "B4-40",
    "bankCh": 4,
    "no": 40,
    "chapter": "4",
    "group": "SQL",
    "question": "Trong logic ba trị của SQL, biểu thức UNKNOWN AND FALSE cho kết quả là gì?",
    "options": [
      "TRUE",
      "FALSE",
      "UNKNOWN",
      "NULL"
    ],
    "answer": "B",
    "explanation": "Theo bảng chân trị: UNKNOWN AND FALSE = FALSE, nhưng UNKNOWN AND TRUE = UNKNOWN và UNKNOWN OR TRUE = TRUE. Chỉ những bộ làm điều kiện WHERE nhận giá trị TRUE mới xuất hiện trong kết quả."
  },
  {
    "id": "B4-41",
    "bankCh": 4,
    "no": 41,
    "chapter": "4",
    "group": "SQL",
    "question": "Vì sao không viết được `WHERE SuperSSN = NULL` để tìm nhân viên không có người giám sát?",
    "options": [
      "Vì SuperSSN là khóa ngoại",
      "Vì mọi phép so sánh với NULL đều cho kết quả UNKNOWN chứ không phải TRUE; phải dùng IS NULL / IS NOT NULL",
      "Vì NULL không phải là từ khóa hợp lệ trong WHERE",
      "Vì SuperSSN có kiểu CHAR"
    ],
    "answer": "B"
  },
  {
    "id": "B4-42",
    "bankCh": 4,
    "no": 42,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của `SELECT * FROM Employee WHERE SuperSSN IS NOT NULL;`",
    "options": [
      "Liệt kê nhân viên không có người giám sát",
      "Liệt kê nhân viên có người giám sát",
      "Liệt kê nhân viên thuộc một phòng ban bất kỳ",
      "Liệt kê nhân viên có mức lương khác NULL"
    ],
    "answer": "B"
  },
  {
    "id": "B4-43",
    "bankCh": 4,
    "no": 43,
    "chapter": "4",
    "group": "SQL",
    "question": "Hai ký tự đặc biệt của toán tử LIKE là gì và có ý nghĩa gì?",
    "options": [
      "% thay cho một chuỗi ký tự bất kỳ (kể cả rỗng); _ thay cho đúng một ký tự bất kỳ",
      "* thay cho chuỗi bất kỳ; ? thay cho một ký tự",
      "% thay cho một ký tự; _ thay cho chuỗi bất kỳ",
      "& và #"
    ],
    "answer": "A"
  },
  {
    "id": "B4-44",
    "bankCh": 4,
    "no": 44,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của `SELECT * FROM Employee WHERE Address LIKE '%HCMC%';`",
    "options": [
      "Nhân viên đang làm việc tại phòng ban HCMC",
      "Nhân viên có địa chỉ kết thúc bằng HCMC",
      "Nhân viên có địa chỉ chứa chuỗi ký tự HCMC ở bất kỳ vị trí nào",
      "Nhân viên chỉ sống duy nhất tại HCMC"
    ],
    "answer": "C"
  },
  {
    "id": "B4-45",
    "bankCh": 4,
    "no": 45,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào hiển thị lương của nhân viên sau khi được tăng 10%, đặt tên cột kết quả là INC_SAL?",
    "options": [
      "`SELECT FNAME, LNAME, 1.1*SALARY AS INC_SAL FROM EMPLOYEE;`",
      "`SELECT FNAME, LNAME, SALARY + 10% AS INC_SAL FROM EMPLOYEE;`",
      "`UPDATE EMPLOYEE SET SALARY = 1.1*SALARY;`",
      "`SELECT FNAME, LNAME, INC_SAL FROM EMPLOYEE;`"
    ],
    "answer": "A",
    "explanation": "Lưu ý phương án {{2}} thay đổi dữ liệu thật trong bảng, khác hẳn với việc chỉ hiển thị kết quả tính toán."
  },
  {
    "id": "B4-46",
    "bankCh": 4,
    "no": 46,
    "chapter": "4",
    "group": "SQL",
    "question": "Phát biểu nào mô tả ĐÚNG về UNION, INTERSECT và EXCEPT trong SQL?",
    "options": [
      "UNION lấy tất cả các dòng của hai truy vấn (đã loại trùng); INTERSECT lấy các dòng chung; EXCEPT lấy các dòng chỉ có ở truy vấn thứ nhất",
      "UNION lấy các dòng chung; INTERSECT loại bỏ trùng; EXCEPT lấy tất cả các dòng",
      "UNION ghép cột; INTERSECT ghép bảng; EXCEPT xóa dữ liệu",
      "Ba toán tử này chỉ dùng được cho bảng có khóa ngoại"
    ],
    "answer": "A",
    "explanation": "Ba phép này đòi hỏi hai truy vấn phải tương hợp kiểu (union compatible), và kết quả tự động loại bỏ bộ trùng; muốn giữ trùng phải dùng UNION ALL, INTERSECT ALL, EXCEPT ALL."
  },
  {
    "id": "B4-47",
    "bankCh": 4,
    "no": 47,
    "chapter": "4",
    "group": "SQL",
    "question": "Toán tử IN trong truy vấn lồng có ý nghĩa gì?",
    "options": [
      "So sánh một giá trị v với một tập (hoặc đa tập) giá trị V; cho TRUE nếu v là một trong các phần tử của V",
      "Kiểm tra một bảng có rỗng hay không",
      "Kiểm tra một chuỗi có chứa chuỗi con hay không",
      "Nối hai bảng theo điều kiện bằng"
    ],
    "answer": "A"
  },
  {
    "id": "B4-48",
    "bankCh": 4,
    "no": 48,
    "chapter": "4",
    "group": "SQL",
    "question": "Thế nào là correlated nested query (truy vấn lồng tương quan)?",
    "options": [
      "Truy vấn lồng có nhiều hơn hai cấp",
      "Truy vấn lồng mà điều kiện trong WHERE của nó tham chiếu tới một thuộc tính của quan hệ khai báo ở truy vấn ngoài",
      "Truy vấn lồng trả về nhiều hơn một cột",
      "Truy vấn lồng đặt trong mệnh đề FROM"
    ],
    "answer": "B",
    "explanation": "Truy vấn lồng viết bằng IN luôn có thể viết lại thành một khối SELECT-FROM-WHERE duy nhất."
  },
  {
    "id": "B4-49",
    "bankCh": 4,
    "no": 49,
    "chapter": "4",
    "group": "SQL",
    "question": "Toán tử = ANY (hay = SOME) tương đương với toán tử nào?",
    "options": [
      "= ALL",
      "IN",
      "EXISTS",
      "NOT IN"
    ],
    "answer": "B",
    "explanation": "Các toán tử >, ≥, <, ≤, <> đều kết hợp được với ANY/SOME và ALL."
  },
  {
    "id": "B4-50",
    "bankCh": 4,
    "no": 50,
    "chapter": "4",
    "group": "SQL",
    "question": "Hàm EXISTS và UNIQUE(Q) trong SQL dùng để làm gì?",
    "options": [
      "EXISTS kiểm tra kết quả của truy vấn lồng tương quan có rỗng hay không; UNIQUE(Q) trả về TRUE nếu kết quả của truy vấn Q không có bộ trùng lặp",
      "Cả hai đều kiểm tra tính duy nhất của khóa chính",
      "EXISTS đếm số dòng; UNIQUE loại bỏ dòng trùng",
      "Cả hai chỉ dùng được trong mệnh đề HAVING"
    ],
    "answer": "A"
  },
  {
    "id": "B4-51",
    "bankCh": 4,
    "no": 51,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn sau trả về gì?",
    "options": [
      "Nhân viên có ít nhất một người phụ thuộc",
      "Nhân viên không có người phụ thuộc nào",
      "Nhân viên có từ hai người phụ thuộc trở lên",
      "Toàn bộ nhân viên"
    ],
    "answer": "B",
    "code": "SELECT FNAME, LNAME\nFROM   EMPLOYEE\nWHERE  NOT EXISTS (SELECT * FROM DEPENDENT WHERE SSN = ESSN);",
    "explanation": "Truy vấn lồng tương quan lấy mọi DEPENDENT gắn với bộ EMPLOYEE đang xét; nếu tập đó rỗng thì nhân viên được chọn. EXISTS là cần thiết cho sức mạnh biểu diễn của SQL."
  },
  {
    "id": "B4-52",
    "bankCh": 4,
    "no": 52,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn sau trả về gì?",
    "options": [
      "Nhân viên có ít nhất một người phụ thuộc",
      "Nhân viên không có người phụ thuộc",
      "Nhân viên có người phụ thuộc trùng tên với chính mình, hoặc hoàn toàn không có người phụ thuộc nào",
      "Nhân viên có từ hai người phụ thuộc trở lên"
    ],
    "answer": "C",
    "code": "SELECT *\nFROM   EMPLOYEE\nWHERE  EXISTS (SELECT * FROM DEPENDENT\n               WHERE SSN = ESSN AND FNAME = DEPENDENT_NAME)\n   OR  NOT EXISTS (SELECT * FROM DEPENDENT WHERE SSN = ESSN);"
  },
  {
    "id": "B4-53",
    "bankCh": 4,
    "no": 53,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn sau trả về gì?",
    "options": [
      "Nhân viên phòng Research có lương lớn hơn 30000",
      "Nhân viên phòng HR không có người giám sát",
      "Nhân viên thuộc phòng Research, không có người giám sát, và có lương lớn hơn lương của mọi nhân viên phòng HR",
      "Nhân viên có lương cao nhất toàn công ty"
    ],
    "answer": "C",
    "code": "SELECT *\nFROM   EMPLOYEE\nWHERE  SuperSSN IS NULL\n  AND  DNO IN (SELECT DNUMBER FROM DEPARTMENT WHERE DNAME = 'Research')\n  AND  SALARY > ALL (SELECT SALARY FROM EMPLOYEE\n                     WHERE DNO IN (SELECT DNUMBER FROM DEPARTMENT\n                                   WHERE DNAME = 'HR'));",
    "explanation": "Chú ý: điều kiện lọc phòng ban phải qua truy vấn lồng trên DEPARTMENT, vì DNAME không phải là thuộc tính của EMPLOYEE."
  },
  {
    "id": "B4-54",
    "bankCh": 4,
    "no": 54,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn sau minh họa kỹ thuật nào của SQL?",
    "options": [
      "So sánh bộ giá trị (tuple) với tập kết quả của truy vấn lồng – lấy các nhân viên có cùng cặp (dự án, số giờ) với nhân viên 123456789",
      "Phép kết tự nhiên giữa hai bản sao của WORKS_ON",
      "Phép hợp của hai truy vấn",
      "Truy vấn lồng tương quan"
    ],
    "answer": "A",
    "code": "SELECT DISTINCT ESSN\nFROM   WORKS_ON\nWHERE  (PNO, HOURS) IN (SELECT PNO, HOURS FROM WORKS_ON\n                        WHERE ESSN = '123456789');",
    "explanation": "Đây không phải truy vấn tương quan, vì truy vấn lồng không tham chiếu tới thuộc tính nào của truy vấn ngoài."
  },
  {
    "id": "B4-55",
    "bankCh": 4,
    "no": 55,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn `SELECT DISTINCT ESSN FROM WORKS_ON WHERE PNO IN (1, 2, 3);` sử dụng cái gì?",
    "options": [
      "Một truy vấn lồng tương quan",
      "Một tập liệt kê tường minh (enumerated set) trong mệnh đề WHERE, thay cho truy vấn lồng",
      "Phép hợp của ba truy vấn con",
      "Toán tử EXISTS"
    ],
    "answer": "B"
  },
  {
    "id": "B4-56",
    "bankCh": 4,
    "no": 56,
    "chapter": "4",
    "group": "SQL",
    "question": "Kết quả của `SELECT E.FNAME, D.DNAME FROM EMPLOYEE E INNER JOIN DEPARTMENT D ON E.DNO = D.DNUMBER;` là:",
    "options": [
      "(An, HR)",
      "(An, HR), (Binh, NULL)",
      "(An, HR), (Cuong, NULL)",
      "(An, HR), (Binh, NULL), (Cuong, NULL)"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: EMPLOYEE(EID, FNAME, DNO) = {(1, An, 10), (2, Binh, 20), (3, Cuong, NULL)}\nDEPARTMENT(DNUMBER, DNAME) = {(10, HR), (30, IT)}",
    "explanation": "Chỉ giá trị 10 khớp được. Binh (20) và phòng IT (30) không có đối tác; Cuong có DNO = NULL nên mọi so sánh đều cho UNKNOWN."
  },
  {
    "id": "B4-57",
    "bankCh": 4,
    "no": 57,
    "chapter": "4",
    "group": "SQL",
    "question": "Kết quả của `SELECT E.FNAME, D.DNAME FROM EMPLOYEE E INNER JOIN DEPARTMENT D ON E.DNO = D.DNUMBER;` nhưng dùng LEFT JOIN là:",
    "options": [
      "(An, HR)",
      "(An, HR), (Binh, NULL), (Cuong, NULL)",
      "(An, HR), (Binh, IT)",
      "(An, HR), (Cuong, NULL)"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: EMPLOYEE(EID, FNAME, DNO) = {(1, An, 10), (2, Binh, 20), (3, Cuong, NULL)}\nDEPARTMENT(DNUMBER, DNAME) = {(10, HR), (30, IT)}",
    "explanation": "Giữ mọi dòng của bảng trái, độn NULL cho các cột của bảng phải."
  },
  {
    "id": "B4-58",
    "bankCh": 4,
    "no": 58,
    "chapter": "4",
    "group": "SQL",
    "question": "Kết quả của `SELECT E.FNAME, D.DNAME FROM EMPLOYEE E INNER JOIN DEPARTMENT D ON E.DNO = D.DNUMBER;` nhưng dùng RIGHT JOIN là:",
    "options": [
      "(An, HR)",
      "(An, HR), (NULL, IT)",
      "(An, HR), (Binh, NULL)",
      "(An, HR), (Cuong, NULL)"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: EMPLOYEE(EID, FNAME, DNO) = {(1, An, 10), (2, Binh, 20), (3, Cuong, NULL)}\nDEPARTMENT(DNUMBER, DNAME) = {(10, HR), (30, IT)}"
  },
  {
    "id": "B4-59",
    "bankCh": 4,
    "no": 59,
    "chapter": "4",
    "group": "SQL",
    "question": "Kết quả của `SELECT E.FNAME, D.DNAME FROM EMPLOYEE E INNER JOIN DEPARTMENT D ON E.DNO = D.DNUMBER;` nhưng dùng FULL OUTER JOIN là:",
    "options": [
      "(An, HR)",
      "(An, HR), (Binh, NULL), (Cuong, NULL)",
      "(An, HR), (NULL, IT)",
      "(An, HR), (Binh, NULL), (Cuong, NULL), (NULL, IT)"
    ],
    "answer": "D",
    "context": "Dữ kiện chung: EMPLOYEE(EID, FNAME, DNO) = {(1, An, 10), (2, Binh, 20), (3, Cuong, NULL)}\nDEPARTMENT(DNUMBER, DNAME) = {(10, HR), (30, IT)}"
  },
  {
    "id": "B4-60",
    "bankCh": 4,
    "no": 60,
    "chapter": "4",
    "group": "SQL",
    "question": "Với cùng truy vấn kết E.DNO = D.DNUMBER, kết quả của LEFT JOIN không bao gồm phần giao (thêm `WHERE D.DNUMBER IS NULL`) là:",
    "options": [
      "(Binh, NULL)",
      "(Cuong, NULL)",
      "(Binh, NULL), (Cuong, NULL)",
      "Không có dòng nào"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: EMPLOYEE(EID, FNAME, DNO) = {(1, An, 10), (2, Binh, 20), (3, Cuong, NULL)}\nDEPARTMENT(DNUMBER, DNAME) = {(10, HR), (30, IT)}",
    "explanation": "Đây là kỹ thuật tìm các dòng \"mồ côi\" ở bảng trái."
  },
  {
    "id": "B4-61",
    "bankCh": 4,
    "no": 61,
    "chapter": "4",
    "group": "SQL",
    "question": "Với cùng truy vấn kết E.DNO = D.DNUMBER, kết quả của RIGHT JOIN không bao gồm phần giao (thêm `WHERE E.EID IS NULL`) là:",
    "options": [
      "(NULL, HR)",
      "(NULL, IT)",
      "(An, HR)",
      "Không có dòng nào"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: EMPLOYEE(EID, FNAME, DNO) = {(1, An, 10), (2, Binh, 20), (3, Cuong, NULL)}\nDEPARTMENT(DNUMBER, DNAME) = {(10, HR), (30, IT)}",
    "explanation": "Lưu ý phải kiểm tra IS NULL trên một cột không thể NULL của bảng trái (ở đây là khóa EID), chứ không phải trên DNO."
  },
  {
    "id": "B4-62",
    "bankCh": 4,
    "no": 62,
    "chapter": "4",
    "group": "SQL",
    "question": "Với cùng truy vấn kết E.DNO = D.DNUMBER, kết quả của FULL JOIN không bao gồm phần giao (thêm `WHERE E.EID IS NULL OR D.DNUMBER IS NULL`) là:",
    "options": [
      "(Binh, NULL), (Cuong, NULL)",
      "(NULL, IT)",
      "(Binh, NULL), (Cuong, NULL), (NULL, IT)",
      "(An, HR)"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: EMPLOYEE(EID, FNAME, DNO) = {(1, An, 10), (2, Binh, 20), (3, Cuong, NULL)}\nDEPARTMENT(DNUMBER, DNAME) = {(10, HR), (30, IT)}"
  },
  {
    "id": "B4-63",
    "bankCh": 4,
    "no": 63,
    "chapter": "4",
    "group": "SQL",
    "question": "Trong mệnh đề FROM, phép NATURAL JOIN giữa hai quan hệ R và S hoạt động thế nào?",
    "options": [
      "Người dùng phải chỉ rõ điều kiện kết bằng ON",
      "Không cần chỉ điều kiện kết; hệ thống ngầm áp dụng điều kiện EQUIJOIN cho mỗi cặp thuộc tính trùng tên giữa R và S",
      "Luôn giữ lại mọi dòng của cả hai bảng",
      "Chỉ dùng được khi hai bảng có cùng số cột"
    ],
    "answer": "B",
    "explanation": "Nếu tên thuộc tính không khớp, phải đổi tên trước, ví dụ `EMPLOYEE NATURAL JOIN (DEPARTMENT AS DEPT(DNAME, DNO, MSSN, MSDATE))`."
  },
  {
    "id": "B4-64",
    "bankCh": 4,
    "no": 64,
    "chapter": "4",
    "group": "SQL",
    "question": "Hai truy vấn sau khác nhau ở điểm nào?",
    "options": [
      "Hai truy vấn luôn cho kết quả giống nhau",
      "Q2 giữ lại cả những nhân viên không có người giám sát (cột tên người giám sát là NULL), còn Q1 loại bỏ họ; hai truy vấn chỉ trùng kết quả khi mọi nhân viên đều có người giám sát",
      "Q1 báo lỗi cú pháp vì thiếu từ khóa JOIN",
      "Q2 luôn cho ít dòng hơn Q1"
    ],
    "answer": "B",
    "code": "-- Q1\nSELECT E.FNAME, S.FNAME FROM EMPLOYEE E, EMPLOYEE S\nWHERE  E.SUPERSSN = S.SSN;\n-- Q2\nSELECT E.FNAME, S.FNAME\nFROM   (EMPLOYEE E LEFT OUTER JOIN EMPLOYEE S ON E.SUPERSSN = S.SSN);"
  },
  {
    "id": "B4-65",
    "bankCh": 4,
    "no": 65,
    "chapter": "4",
    "group": "SQL",
    "question": "Các hàm gộp trong SQL xử lý giá trị NULL như thế nào?",
    "options": [
      "Coi NULL là 0 khi tính SUM và AVG",
      "Giá trị NULL bị loại bỏ khi hàm gộp được áp dụng lên một cột cụ thể",
      "Toàn bộ dòng chứa NULL bị loại khỏi truy vấn",
      "Hàm gộp trả về NULL nếu cột có bất kỳ giá trị NULL nào"
    ],
    "answer": "B",
    "explanation": "Đây là lý do COUNT(*) và COUNT(cot) có thể ra kết quả khác nhau: COUNT(*) đếm số dòng, còn COUNT(cot) chỉ đếm các giá trị khác NULL."
  },
  {
    "id": "B4-66",
    "bankCh": 4,
    "no": 66,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của `SELECT MAX(SALARY), MIN(SALARY), AVG(SALARY) FROM EMPLOYEE;`",
    "options": [
      "Liệt kê tất cả mức lương của nhân viên",
      "Trả về mức lương cao nhất, thấp nhất và trung bình của toàn bộ nhân viên (một dòng duy nhất)",
      "Trả về mức lương cao nhất của từng phòng ban",
      "Đếm số nhân viên theo từng mức lương"
    ],
    "answer": "B"
  },
  {
    "id": "B4-67",
    "bankCh": 4,
    "no": 67,
    "chapter": "4",
    "group": "SQL",
    "question": "Quy tắc nào bắt buộc khi dùng GROUP BY?",
    "options": [
      "Các thuộc tính gom nhóm phải xuất hiện trong mệnh đề SELECT; SELECT chỉ được chứa thuộc tính gom nhóm và các hàm gộp",
      "Mệnh đề GROUP BY phải đi kèm HAVING",
      "Chỉ được gom nhóm theo đúng một thuộc tính",
      "Không được kết hợp GROUP BY với điều kiện kết bảng"
    ],
    "answer": "A",
    "explanation": "Nếu thuộc tính gom nhóm có giá trị NULL, một nhóm riêng được tạo cho tất cả các bộ có NULL ở thuộc tính đó."
  },
  {
    "id": "B4-68",
    "bankCh": 4,
    "no": 68,
    "chapter": "4",
    "group": "SQL",
    "question": "Khác biệt giữa WHERE và HAVING là gì?",
    "options": [
      "WHERE lọc trên từng dòng trước khi gom nhóm; HAVING lọc trên từng nhóm sau khi đã gom nhóm và tính hàm gộp",
      "HAVING lọc dòng, WHERE lọc nhóm",
      "Hai mệnh đề hoàn toàn tương đương, chỉ khác tên gọi",
      "HAVING chỉ dùng được khi không có GROUP BY"
    ],
    "answer": "A",
    "explanation": "Vì thứ tự thực thi là WHERE → GROUP BY → HAVING, không thể đặt hàm gộp trong WHERE."
  },
  {
    "id": "B4-69",
    "bankCh": 4,
    "no": 69,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của truy vấn sau?",
    "options": [
      "Liệt kê mọi dự án và số nhân viên tham gia",
      "Liệt kê các dự án có ít nhất 2 nhân viên",
      "Liệt kê các dự án có số nhân viên tham gia lớn hơn 2 (tức từ 3 người trở lên), kèm mã và tên dự án",
      "Liệt kê các dự án không có nhân viên nào"
    ],
    "answer": "C",
    "code": "SELECT   PNUMBER, PNAME, COUNT(*)\nFROM     PROJECT, WORKS_ON\nWHERE    PNUMBER = PNO\nGROUP BY PNUMBER, PNAME\nHAVING   COUNT(*) > 2;"
  },
  {
    "id": "B4-70",
    "bankCh": 4,
    "no": 70,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho NhanVien(MSNV, HoTen, Luong, MSPB, CongViec). Câu lệnh nào tìm lương cao nhất của từng công việc trong từng phòng ban?",
    "options": [
      "`SELECT MSPB, CongViec, MAX(Luong) FROM NhanVien WHERE Luong > MAX(Luong);`",
      "`SELECT MSPB, CongViec, MAX(Luong) FROM NhanVien GROUP BY CongViec;`",
      "`SELECT MSPB, CongViec, MAX(Luong) FROM NhanVien GROUP BY MSPB, CongViec;`",
      "`SELECT MSPB, CongViec, MAX(Luong) FROM NhanVien;`"
    ],
    "answer": "C",
    "explanation": "{{0}} sai vì đặt hàm gộp trong WHERE; {{1}} gom nhóm thiếu MSPB trong khi vẫn chiếu ra cột này; {{3}} thiếu hẳn GROUP BY. (Thứ tự các cột trong GROUP BY không ảnh hưởng tới kết quả.)"
  },
  {
    "id": "B4-71",
    "bankCh": 4,
    "no": 71,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho Products(ProductID, ProductName, SupplierID, CategoryID, UnitPrice, UnitsInStock, ...). Truy vấn nào cho biết các danh mục có tổng số lượng tồn kho nhỏ hơn 50?",
    "options": [
      "`SELECT CategoryID, SUM(UnitsInStock) FROM Products WHERE SUM(UnitsInStock) < 50 GROUP BY CategoryID;`",
      "`SELECT CategoryID, COUNT(UnitsInStock) FROM Products WHERE COUNT(UnitsInStock) < 50 GROUP BY CategoryID;`",
      "`SELECT CategoryID, COUNT(UnitsInStock) FROM Products GROUP BY CategoryID HAVING COUNT(UnitsInStock) < 50;`",
      "`SELECT CategoryID, SUM(UnitsInStock) FROM Products GROUP BY CategoryID HAVING SUM(UnitsInStock) < 50;`"
    ],
    "answer": "D",
    "explanation": "{{0}} và {{1}} sai vì đặt hàm gộp trong WHERE; {{2}} dùng COUNT (đếm số sản phẩm) thay vì SUM (tổng số lượng tồn)."
  },
  {
    "id": "B4-72",
    "bankCh": 4,
    "no": 72,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào liệt kê tên phòng ban có ít nhất 3 nhân viên lương trên 40000?",
    "options": [
      "`SELECT DNAME FROM EMPLOYEE, DEPARTMENT WHERE SALARY > 40000 AND COUNT(*) >= 3`",
      "`SELECT DNAME FROM EMPLOYEE, DEPARTMENT WHERE SALARY > 40000 AND DNUMBER = DNO GROUP BY DNO HAVING COUNT(*) >= 3;`",
      "`SELECT DNAME FROM EMPLOYEE, DEPARTMENT WHERE SALARY > 40000 AND DNO = DNUMBER AND COUNT(*) >= 3 GROUP BY DNO;`",
      "`SELECT DNAME FROM EMPLOYEE JOIN DEPARTMENT ON DNO = DNUMBER WHERE SALARY > 40000 GROUP BY DNAME HAVING COUNT(*) >= 3;`"
    ],
    "answer": "D",
    "explanation": "{{0}} và {{2}} đặt hàm gộp trong WHERE. {{1}} gom nhóm theo DNO nhưng lại chiếu ra DNAME – cột không nằm trong GROUP BY và cũng không phải hàm gộp ⇒ lỗi."
  },
  {
    "id": "B4-73",
    "bankCh": 4,
    "no": 73,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của `SELECT * FROM EMPLOYEE ORDER BY DNO, LNAME DESC;`",
    "options": [
      "Sắp xếp cả hai cột theo thứ tự giảm dần",
      "Sắp xếp theo DNO tăng dần (mặc định ASC), và trong mỗi DNO thì sắp theo LNAME giảm dần",
      "Sắp xếp theo LNAME trước rồi mới tới DNO",
      "Sắp xếp ngẫu nhiên"
    ],
    "answer": "B",
    "explanation": "Từ khóa DESC chỉ áp dụng cho cột đứng ngay trước nó."
  },
  {
    "id": "B4-74",
    "bankCh": 4,
    "no": 74,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của truy vấn sau?",
    "options": [
      "Nhân viên có lương cao hơn mức lương trung bình công ty",
      "Nhân viên có lương cao hơn người giám sát trực tiếp của chính họ",
      "Các quản lý có lương thấp hơn một nhân viên bất kỳ",
      "Tất cả nhân viên không có quản lý"
    ],
    "answer": "B",
    "code": "SELECT E.* FROM EMPLOYEE E JOIN EMPLOYEE M ON E.SUPERSSN = M.SSN\nWHERE  E.SALARY > M.SALARY;"
  },
  {
    "id": "B4-75",
    "bankCh": 4,
    "no": 75,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của truy vấn sau?",
    "options": [
      "Lương của những nhân viên mà người giám sát của họ đồng thời là người quản lý phòng ban mà họ đang làm việc",
      "Lương của những người vừa là giám sát vừa là quản lý phòng ban",
      "Lương của mọi người quản lý phòng ban",
      "Lương của mọi nhân viên trong công ty"
    ],
    "answer": "A",
    "code": "SELECT SALARY FROM EMPLOYEE, DEPARTMENT\nWHERE  SUPERSSN = MGRSSN AND DNO = DNUMBER;",
    "explanation": "Lưu ý kết quả có thể chứa các dòng trùng nhau vì không dùng DISTINCT."
  },
  {
    "id": "B4-76",
    "bankCh": 4,
    "no": 76,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của truy vấn sau?",
    "options": [
      "Liệt kê các phòng ban có ít nhất 2 nhân viên và lương trung bình cao hơn lương trung bình toàn công ty, sắp xếp giảm dần theo lương trung bình",
      "Liệt kê mọi phòng ban và số nhân viên của từng phòng",
      "Liệt kê các nhân viên có lương cao hơn lương trung bình phòng ban của họ",
      "Liệt kê các phòng ban có nhân viên lương cao nhất công ty"
    ],
    "answer": "A",
    "code": "SELECT   D.DNAME, COUNT(E.SSN) AS NumEmp, AVG(E.SALARY) AS AvgSal\nFROM     DEPARTMENT D LEFT JOIN EMPLOYEE E ON D.DNUMBER = E.DNO\nWHERE    D.DNUMBER IN (SELECT DNO FROM EMPLOYEE\n                       GROUP BY DNO HAVING COUNT(*) >= 2)\nGROUP BY D.DNAME\nHAVING   AVG(E.SALARY) > (SELECT AVG(SALARY) FROM EMPLOYEE)\nORDER BY AvgSal DESC;"
  },
  {
    "id": "B4-77",
    "bankCh": 4,
    "no": 77,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của truy vấn sau?",
    "options": [
      "Đếm số nhân viên theo từng cặp (phòng ban, người giám sát), chỉ giữ những nhóm có từ 2 nhân viên trở lên",
      "Liệt kê các quản lý phụ trách ít nhất 2 phòng ban",
      "Đếm số phòng ban có từ 2 quản lý trở lên",
      "Liệt kê nhân viên có ít nhất 2 quản lý"
    ],
    "answer": "A",
    "code": "SELECT   E.DNO, M.FNAME AS ManagerName, COUNT(E.SSN) AS NumEmployees\nFROM     EMPLOYEE E JOIN EMPLOYEE M ON E.SuperSSN = M.SSN\nGROUP BY E.DNO, M.FNAME\nHAVING   COUNT(E.SSN) >= 2;"
  },
  {
    "id": "B4-78",
    "bankCh": 4,
    "no": 78,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào KHÔNG gây lỗi khi thực thi trên Department(DepartmentName, Revenue, BranchID)?",
    "options": [
      "`SELECT DepartmentName, Revenue FROM Department WHERE Revenue = (SELECT MAX(Revenue) FROM Department GROUP BY BranchID);`",
      "`SELECT DepartmentName, Revenue FROM Department WHERE Revenue = (SELECT MAX(Revenue) FROM Department);`",
      "`SELECT DepartmentName, Revenue FROM Department WHERE Revenue = MAX(Revenue);`",
      "Tất cả các câu trên đều gây lỗi"
    ],
    "answer": "B",
    "explanation": "{{0}} lỗi vì truy vấn con có GROUP BY nên trả về nhiều dòng trong khi phép so sánh \"=\" cần một giá trị đơn (phải dùng IN hoặc = ANY). {{2}} lỗi vì đặt hàm gộp trực tiếp trong WHERE."
  },
  {
    "id": "B4-79",
    "bankCh": 4,
    "no": 79,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho bảng EMPLOYEE(FNAME VARCHAR(20), LNAME VARCHAR(20)). Câu lệnh INSERT nào SAI?",
    "options": [
      "`INSERT INTO EMPLOYEE VALUES ('A', 'B');`",
      "`INSERT INTO EMPLOYEE (FNAME, LNAME) VALUES ('D', 'C');`",
      "`INSERT INTO EMPLOYEE (LNAME, FNAME) VALUES ('E', 'F');`",
      "`INSERT INTO EMPLOYEE VALUES ('G');`"
    ],
    "answer": "D",
    "explanation": "Khi không liệt kê danh sách cột, giá trị phải được cung cấp đủ và đúng thứ tự như trong CREATE TABLE. Phương án {{2}} hợp lệ vì đã liệt kê cột nên thứ tự có thể đảo."
  },
  {
    "id": "B4-80",
    "bankCh": 4,
    "no": 80,
    "chapter": "4",
    "group": "SQL",
    "question": "Dạng INSERT nào cho phép nạp dữ liệu tổng hợp từ truy vấn vào một bảng khác?",
    "options": [
      "`INSERT INTO T VALUES (...);`",
      "`INSERT INTO T (danh sách cột) SELECT ... FROM ... WHERE ... GROUP BY ...;`",
      "`INSERT INTO T SET col = value;`",
      "`INSERT SELECT INTO T;`"
    ],
    "answer": "B",
    "explanation": "Ví dụ: tạo bảng DEPTS_INFO(DEPT_NAME, NO_OF_EMPS, TOTAL_SAL) rồi nạp bằng `SELECT DNAME, COUNT(*), SUM(SALARY) ... GROUP BY DNAME`."
  },
  {
    "id": "B4-81",
    "bankCh": 4,
    "no": 81,
    "chapter": "4",
    "group": "SQL",
    "question": "Phát biểu nào ĐÚNG về việc DBMS kiểm tra ràng buộc khi cập nhật dữ liệu?",
    "options": [
      "DBMS tự động kiểm tra mọi quy tắc nghiệp vụ của tổ chức",
      "DBMS chỉ tự động thực thi những ràng buộc đã được đặc tả trong các lệnh DDL; các quy tắc khác phải xử lý bằng trigger, assertion hoặc ở mức ứng dụng",
      "DBMS không kiểm tra ràng buộc nào khi INSERT",
      "Ràng buộc chỉ được kiểm tra khi COMMIT"
    ],
    "answer": "B"
  },
  {
    "id": "B4-82",
    "bankCh": 4,
    "no": 82,
    "chapter": "4",
    "group": "SQL",
    "question": "Điều gì xảy ra khi thực thi `DELETE FROM EMPLOYEE;` (không có WHERE)?",
    "options": [
      "Câu lệnh báo lỗi thiếu điều kiện",
      "Chỉ xóa dòng đầu tiên",
      "Xóa toàn bộ các bộ của quan hệ, bảng trở thành bảng rỗng (nhưng cấu trúc bảng vẫn còn)",
      "Xóa luôn cả bảng khỏi schema"
    ],
    "answer": "C",
    "explanation": "Mỗi lệnh DELETE chỉ xóa trên một bảng, trừ khi có CASCADE trên ràng buộc tham chiếu."
  },
  {
    "id": "B4-83",
    "bankCh": 4,
    "no": 83,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho DocGia(MaDG, HoTen) và PhieuMuon(MaPhieu, MaDG, NgayMuon), trong đó PhieuMuon.MaDG tham chiếu DocGia.MaDG. Thực thi:",
    "options": [
      "Lệnh chắc chắn thực thi thành công, xóa các độc giả chưa từng mượn sách",
      "Lệnh chắc chắn báo lỗi vì MaDG bị tham chiếu trong PhieuMuon",
      "Lệnh thực thi thành công vì nó chỉ xóa những độc giả không bị dòng nào trong PhieuMuon tham chiếu – tuy nhiên nếu PhieuMuon.MaDG có giá trị NULL thì truy vấn con chứa NULL và NOT IN sẽ không trả về dòng nào",
      "Lệnh báo lỗi sai cú pháp"
    ],
    "answer": "C",
    "code": "DELETE FROM DocGia\nWHERE  MaDG NOT IN (SELECT MaDG FROM PhieuMuon);",
    "ask": "Chọn phát biểu ĐÚNG:",
    "explanation": "Đây là cạm bẫy kinh điển của NOT IN với NULL: `x NOT IN (1, NULL)` luôn cho UNKNOWN chứ không bao giờ TRUE. Cách an toàn hơn là dùng NOT EXISTS."
  },
  {
    "id": "B4-84",
    "bankCh": 4,
    "no": 84,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho bảng EMPLOYEE(SSN, FNAME, SALARY, SUPERSSN, DNO). Thực thi:",
    "options": [
      "Lệnh báo lỗi cú pháp",
      "Giảm 10% lương của tất cả nhân viên đang làm giám sát",
      "Chỉ giảm 10% lương của những nhân viên đang giám sát đúng một nhân viên khác",
      "Giảm 10% lương của những người không giám sát ai và những người chỉ giám sát 1 người"
    ],
    "answer": "C",
    "code": "UPDATE EMPLOYEE\nSET    SALARY = SALARY - 0.1 * SALARY\nWHERE  SSN IN (SELECT SUPERSSN FROM EMPLOYEE\n               GROUP BY SUPERSSN HAVING COUNT(SSN) < 2);",
    "ask": "Chọn phát biểu ĐÚNG NHẤT:",
    "explanation": "Mệnh đề GROUP BY SUPERSSN chỉ tạo nhóm cho những giá trị SUPERSSN thực sự xuất hiện trong bảng. Người không giám sát ai thì mã của họ không bao giờ xuất hiện ở cột SUPERSSN ⇒ không nằm trong kết quả truy vấn con. Vì mỗi nhóm có ít nhất 1 dòng, điều kiện COUNT(SSN) < 2 tương đương = 1."
  },
  {
    "id": "B4-85",
    "bankCh": 4,
    "no": 85,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho Project_History(PName, PNumber, MgrSsn, StartDate, EndDate) đang lưu sẵn dữ liệu lịch sử, và Project(PName, PNumber, MgrSsn, StartDate). Cần chép toàn bộ Project sang bảng lịch sử với EndDate là ngày hiện tại. Phương án nào ĐÚNG?",
    "options": [
      "`INSERT INTO Project_History (PName, PNumber, MgrSsn, StartDate) SELECT * FROM Project;` rồi `UPDATE Project_History SET EndDate = SYSDATE;`",
      "Chèn thủ công từng dòng bằng nhiều lệnh INSERT ... VALUES với ngày ghi cứng",
      "`INSERT INTO Project_History SELECT Project.*, SYSDATE FROM Project;`",
      "Không thể chèn bằng INSERT, bắt buộc phải dùng thủ tục"
    ],
    "answer": "C",
    "explanation": "Project.* cho 4 cột, cộng SYSDATE là đủ 5 cột đúng thứ tự. Phương án {{0}} hỏng dữ liệu: lệnh UPDATE không có WHERE sẽ ghi đè EndDate của cả những dòng lịch sử cũ. Phương án {{1}} ghi cứng ngày nên không phải \"ngày hiện tại\" và không tự động hóa được."
  },
  {
    "id": "B4-86",
    "bankCh": 4,
    "no": 86,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào đúng để hiển thị ProductID, ProductName của các sản phẩm còn hàng (UnitsInStock > 0) thuộc nhà cung cấp SupplierID = 6?",
    "options": [
      "`SELECT ProductID, ProductName FROM Products WHERE SupplierID = 6, UnitsInStock > 0;`",
      "`SELECT ProductID, ProductName FROM Products WHERE ProductID IN (SELECT * FROM Products WHERE SupplierID = 6 AND UnitsInStock > 0);`",
      "`SELECT ProductID, ProductName FROM Products WHERE SupplierID = 6 AND UnitsInStock > 0;`",
      "Tất cả các câu trên đều đúng"
    ],
    "answer": "C",
    "explanation": "{{0}} dùng dấu phẩy thay cho AND ⇒ lỗi cú pháp. {{1}} lỗi vì truy vấn con trả về nhiều cột (SELECT *) trong khi IN so sánh với một cột."
  },
  {
    "id": "B4-87",
    "bankCh": 4,
    "no": 87,
    "chapter": "4",
    "group": "SQL",
    "question": "VIEW trong SQL là gì?",
    "options": [
      "Một bảng \"ảo\" được dẫn xuất từ các bảng khác; cho phép mọi thao tác truy vấn nhưng chỉ cho phép cập nhật một cách hạn chế",
      "Một bản sao vật lý của bảng gốc, được làm mới định kỳ",
      "Một chỉ mục đặc biệt để tăng tốc truy vấn",
      "Một thủ tục lưu trữ trả về nhiều dòng"
    ],
    "answer": "A"
  },
  {
    "id": "B4-88",
    "bankCh": 4,
    "no": 88,
    "chapter": "4",
    "group": "SQL",
    "question": "Chọn phát biểu ĐÚNG về VIEW:",
    "options": [
      "Khi cập nhật dữ liệu trên VIEW, các bảng cơ sở tạo nên VIEW luôn được tự động cập nhật theo",
      "Dữ liệu của VIEW được lưu trữ vật lý như các bảng khác",
      "Vì VIEW không lưu vật lý nên SQL không có câu lệnh xóa VIEW",
      "Tất cả các phát biểu trên đều sai"
    ],
    "answer": "D",
    "explanation": "Thực tế: (i) chỉ cập nhật được trên view định nghĩa từ một bảng và không có hàm gộp; view có phép kết thường không xác định được ý định cập nhật; (ii) VIEW không lưu dữ liệu vật lý; (iii) vẫn có lệnh DROP VIEW."
  },
  {
    "id": "B4-89",
    "bankCh": 4,
    "no": 89,
    "chapter": "4",
    "group": "SQL",
    "question": "Ai chịu trách nhiệm bảo đảm dữ liệu của một VIEW luôn cập nhật (up-to-date)?",
    "options": [
      "Người dùng phải chạy lệnh làm mới thủ công",
      "DBMS, chứ không phải người dùng",
      "Chỉ được cập nhật khi COMMIT",
      "VIEW không bao giờ thay đổi sau khi tạo"
    ],
    "answer": "B"
  },
  {
    "id": "B4-90",
    "bankCh": 4,
    "no": 90,
    "chapter": "4",
    "group": "SQL",
    "question": "Mệnh đề WITH CHECK OPTION ở cuối định nghĩa VIEW dùng để làm gì?",
    "options": [
      "Kiểm tra cú pháp của truy vấn định nghĩa view",
      "Phải thêm vào khi muốn VIEW có thể cập nhật được, nhằm bảo đảm các dòng được thêm/sửa vẫn thỏa điều kiện của view",
      "Tự động tạo chỉ mục cho view",
      "Cho phép view chứa hàm gộp"
    ],
    "answer": "B",
    "explanation": "Còn in-line view là view được định nghĩa ngay trong mệnh đề FROM của một truy vấn."
  },
  {
    "id": "B4-91",
    "bankCh": 4,
    "no": 91,
    "chapter": "4",
    "group": "SQL",
    "question": "Cần cho tài khoản Alice xem mọi thông tin nhân viên nhưng không biết lương thật của những nhân viên không có người giám sát. Giải pháp khả thi là:",
    "options": [
      "Cấp quyền trên bảng EMPLOYEE cho Alice trên tất cả thuộc tính trừ SALARY",
      "Cấp quyền trên bảng EMPLOYEE cho Alice kèm điều kiện SUPERSSN <> NULL",
      "Tạo view `SELECT * FROM EMPLOYEE WHERE SUPERSSN IS NOT NULL` rồi cấp quyền trên view đó",
      "Tạo view bằng `SELECT ..., SALARY, ... FROM EMPLOYEE WHERE SUPERSSN IS NOT NULL UNION SELECT ..., 0, ... FROM EMPLOYEE WHERE SUPERSSN IS NULL` rồi cấp quyền trên view này"
    ],
    "answer": "D",
    "explanation": "Yêu cầu là vẫn thấy đủ mọi nhân viên nhưng che lương của một nhóm. {{0}} che lương của tất cả; {{1}} không phải cách cấp quyền hợp lệ trong SQL (và <> NULL luôn cho UNKNOWN); {{2}} giấu mất nhóm nhân viên không có giám sát. Chỉ {{3}} vừa hiện đủ mọi nhân viên vừa thay lương thật bằng giá trị 0."
  },
  {
    "id": "B4-92",
    "bankCh": 4,
    "no": 92,
    "chapter": "4",
    "group": "SQL",
    "question": "CREATE ASSERTION khác CHECK ở điểm nào?",
    "options": [
      "ASSERTION nhanh hơn CHECK",
      "CHECK chỉ áp dụng trên thuộc tính/miền giá trị hoặc trên từng bộ riêng lẻ; ASSERTION dùng cho các ràng buộc vượt ngoài phạm vi đó, thường liên quan nhiều bảng",
      "ASSERTION chỉ dùng cho khóa ngoại",
      "Hai cơ chế hoàn toàn tương đương"
    ],
    "answer": "B",
    "explanation": "Thành phần của assertion gồm: tên ràng buộc, từ khóa CHECK, và một điều kiện – thường viết dạng NOT EXISTS(truy vấn chọn ra các bộ vi phạm)."
  },
  {
    "id": "B4-93",
    "bankCh": 4,
    "no": 93,
    "chapter": "4",
    "group": "SQL",
    "question": "Trigger là gì?",
    "options": [
      "Một thủ tục được thực thi ngầm định mỗi khi sự kiện kích hoạt xảy ra; việc thực thi trigger gọi là \"fire\" trigger",
      "Một hàm do người dùng gọi tường minh bằng SELECT",
      "Một loại chỉ mục đặc biệt",
      "Một view có thể cập nhật"
    ],
    "answer": "A"
  },
  {
    "id": "B4-94",
    "bankCh": 4,
    "no": 94,
    "chapter": "4",
    "group": "SQL",
    "question": "Nhóm sự kiện nào KHÔNG phải sự kiện kích hoạt trigger trong Oracle?",
    "options": [
      "Lệnh DML: INSERT, UPDATE, DELETE",
      "Lệnh DDL: CREATE, ALTER, DROP",
      "Sự kiện CSDL: SERVERERROR, LOGON, LOGOFF, STARTUP, SHUTDOWN",
      "Sự kiện phần cứng: đầy đĩa, mất điện, quá tải CPU"
    ],
    "answer": "D"
  },
  {
    "id": "B4-95",
    "bankCh": 4,
    "no": 95,
    "chapter": "4",
    "group": "SQL",
    "question": "Công dụng nào sau đây KHÔNG phải công dụng điển hình của trigger?",
    "options": [
      "Tự động sinh giá trị cho các cột dẫn xuất",
      "Duy trì các ràng buộc toàn vẹn phức tạp và các quy tắc nghiệp vụ",
      "Ghi nhận thông tin kiểm toán (auditing) về các thay đổi trên CSDL",
      "Thay thế hoàn toàn cho việc đánh chỉ mục nhằm tăng tốc truy vấn"
    ],
    "answer": "D"
  },
  {
    "id": "B4-96",
    "bankCh": 4,
    "no": 96,
    "chapter": "4",
    "group": "SQL",
    "question": "Ba tiêu chí phân loại trigger là gì?",
    "options": [
      "DML (INSERT/UPDATE/DELETE), Timing (BEFORE/AFTER/INSTEAD OF), Level (row / statement)",
      "Tên, kiểu dữ liệu, và phạm vi",
      "Bảng, cột, và chỉ mục",
      "Người tạo, thời gian tạo, và quyền"
    ],
    "answer": "A"
  },
  {
    "id": "B4-97",
    "bankCh": 4,
    "no": 97,
    "chapter": "4",
    "group": "SQL",
    "question": "Phát biểu nào ĐÚNG về trigger mức row và mức statement?",
    "options": [
      "Trigger mức statement được kích hoạt cho mỗi dòng bị ảnh hưởng",
      "Trigger mức row được kích hoạt một lần cho mỗi câu lệnh DML",
      "Trigger mức row được kích hoạt cho từng dòng bị ảnh hưởng và được xác định bởi từ khóa FOR EACH ROW; trigger mức statement chạy một lần cho mỗi câu lệnh DML",
      "Trigger mức statement bắt buộc phải dùng FOR EACH ROW"
    ],
    "answer": "C"
  },
  {
    "id": "B4-98",
    "bankCh": 4,
    "no": 98,
    "chapter": "4",
    "group": "SQL",
    "question": "Thứ tự kích hoạt (firing order) của các trigger là:",
    "options": [
      "Before statement → (với mỗi dòng: before row → thực hiện INSERT/UPDATE/DELETE → after row) → After statement",
      "After statement → before row → after row → before statement",
      "Before row → before statement → after statement → after row",
      "Các trigger được kích hoạt theo thứ tự ngẫu nhiên"
    ],
    "answer": "A"
  },
  {
    "id": "B4-99",
    "bankCh": 4,
    "no": 99,
    "chapter": "4",
    "group": "SQL",
    "question": "Phát biểu nào ĐÚNG về hai pseudo-record :old và :new?",
    "options": [
      ":old không xác định với lệnh INSERT; :new không xác định với lệnh DELETE; trong phần action phải có tiền tố dấu hai chấm, còn trong condition thì không",
      ":new không xác định với INSERT; :old không xác định với DELETE",
      "Cả hai đều có sẵn trong mọi loại trigger",
      "Cả hai chỉ dùng được trong trigger mức statement"
    ],
    "answer": "A",
    "explanation": "Chúng có kiểu table_name%ROWTYPE và tham chiếu cột bằng ký hiệu chấm."
  },
  {
    "id": "B4-100",
    "bankCh": 4,
    "no": 100,
    "chapter": "4",
    "group": "SQL",
    "question": "Trigger sau có ý nghĩa gì?",
    "options": [
      "Không cho phép INSERT nếu Salary < 3000",
      "Tự động hủy câu lệnh INSERT nếu Salary < 3000",
      "Tự động điều chỉnh Salary lên 3000 trước khi ghi dữ liệu",
      "Chỉ kiểm tra Salary sau khi đã INSERT"
    ],
    "answer": "C",
    "code": "CREATE OR REPLACE TRIGGER trg_check_salary\nBEFORE INSERT ON Employee\nFOR EACH ROW\nBEGIN\n  IF :NEW.Salary < 3000 THEN\n    :NEW.Salary := 3000;\n  END IF;\nEND;",
    "explanation": "Chỉ trigger BEFORE mới sửa được :NEW – với AFTER thì dữ liệu đã ghi xong."
  },
  {
    "id": "B4-101",
    "bankCh": 4,
    "no": 101,
    "chapter": "4",
    "group": "SQL",
    "question": "Trigger sau có ý nghĩa gì?",
    "options": [
      "Trigger chạy trước khi dữ liệu được thêm vào Employee",
      "Trigger chạy sau khi dữ liệu đã được thêm vào Employee, dùng để ghi nhật ký kiểm toán",
      "Trigger có thể thay đổi giá trị :NEW trước khi INSERT",
      "Trigger chỉ chạy khi lệnh INSERT bị lỗi"
    ],
    "answer": "B",
    "code": "CREATE OR REPLACE TRIGGER trg_log_insert\nAFTER INSERT ON Employee\nFOR EACH ROW\nBEGIN\n  INSERT INTO Employee_Log(EmpSSN, LogDate) VALUES (:NEW.SSN, SYSDATE);\nEND;"
  },
  {
    "id": "B4-102",
    "bankCh": 4,
    "no": 102,
    "chapter": "4",
    "group": "SQL",
    "question": "Trigger sau có ý nghĩa gì?",
    "options": [
      "Trigger chạy trước khi INSERT vào bảng Employee",
      "Trigger chạy sau khi INSERT vào bảng Employee",
      "Trigger thay thế hoàn toàn thao tác INSERT trên view Employee_View, chuyển nó thành INSERT vào bảng cơ sở",
      "Trigger chỉ dùng được cho bảng, không dùng cho view"
    ],
    "answer": "C",
    "code": "CREATE OR REPLACE TRIGGER trg_insert_view\nINSTEAD OF INSERT ON Employee_View\nFOR EACH ROW\nBEGIN\n  INSERT INTO Employee(SSN, FNAME, SALARY)\n  VALUES (:NEW.SSN, :NEW.FNAME, :NEW.SALARY);\nEND;",
    "explanation": "INSTEAD OF chính là cơ chế giúp cập nhật được những view vốn không cập nhật trực tiếp được."
  },
  {
    "id": "B4-103",
    "bankCh": 4,
    "no": 103,
    "chapter": "4",
    "group": "SQL",
    "question": "Vì sao trigger dưới đây là nguy hiểm?",
    "options": [
      "Vì AFTER UPDATE không được phép có mệnh đề WHEN",
      "Vì bản thân trigger lại UPDATE chính cột đã kích hoạt nó, tạo ra vòng lặp kích hoạt vô hạn",
      "Vì không thể dùng :new trong trigger AFTER",
      "Vì thiếu COMMIT ở cuối trigger"
    ],
    "answer": "B",
    "code": "CREATE TRIGGER Bad_trigger\nAFTER UPDATE OF price ON Product\nFOR EACH ROW\nWHEN (new.price > 50)\nBEGIN\n  UPDATE Product SET price = :new.price * 2 WHERE p_name = :new.p_name;\nEND;"
  },
  {
    "id": "B4-104",
    "bankCh": 4,
    "no": 104,
    "chapter": "4",
    "group": "SQL",
    "question": "Chọn phát biểu ĐÚNG về trigger:",
    "options": [
      "Khi tạo bảng, người dùng phải gọi tường minh các trigger tương ứng để kiểm tra ràng buộc",
      "Trên mỗi bảng chỉ có thể tạo đúng một trigger",
      "Trigger có thể dùng để tự động cập nhật giá trị của các thuộc tính dẫn xuất",
      "Trigger chỉ chạy được khi người dùng gọi bằng EXECUTE"
    ],
    "answer": "C",
    "explanation": "Trigger chạy ngầm định, không cần gọi; và một bảng có thể có nhiều trigger khác nhau về timing/level/sự kiện."
  },
  {
    "id": "B4-105",
    "bankCh": 4,
    "no": 105,
    "chapter": "4",
    "group": "SQL",
    "question": "Trong CSDL VNTEL có các bảng CUSTOMER(SSN, PhoneNumber, PlanCode), PRICING_PLAN(Code, PricePerSecond, FreeSecondsPerCall), PHONE_CALL(SSN, CallingDate, CallingTime, CalledNum, Seconds), BILL(SSN, BMonth, BYear, Amount). Trigger sau đã được tạo, sau đó các lệnh INSERT bên dưới được thực thi thành công:",
    "options": [
      "0",
      "700",
      "1150",
      "2000"
    ],
    "answer": "C",
    "code": "CREATE TRIGGER CALL_CHARGES\nAFTER INSERT ON PHONE_CALL\nFOR EACH ROW\nBEGIN\n  FOR r_record IN (\n      SELECT PP.PricePerSecond * (:NEW.Seconds - PP.FreeSecondsPerCall) AS CAmount\n      FROM   PRICING_PLAN PP JOIN CUSTOMER C ON C.PlanCode = PP.Code\n      WHERE  C.SSN = :NEW.SSN AND :NEW.Seconds > PP.FreeSecondsPerCall)\n  LOOP\n      UPDATE BILL SET Amount = Amount + r_record.CAmount\n      WHERE  BILL.SSN = :NEW.SSN\n        AND  BILL.BYear  = EXTRACT(YEAR  FROM :NEW.CallingDate)\n        AND  BILL.BMonth = EXTRACT(MONTH FROM :NEW.CallingDate);\n  END LOOP;\nEND;\n\nINSERT INTO PRICING_PLAN VALUES (1, 5, 60);\nINSERT INTO PRICING_PLAN VALUES (2, 4, 120);\nINSERT INTO CUSTOMER VALUES ('070111111', '0901111111', 1);\nINSERT INTO BILL     VALUES ('070111111', 3, 2024, 0);\nINSERT INTO PHONE_CALL VALUES ('070111111','05-MAR-2024','08:10:00','0902222222', 200);\nINSERT INTO PHONE_CALL VALUES ('070111111','06-MAR-2024','09:20:00','0903333333',  50);\nINSERT INTO PHONE_CALL VALUES ('070111111','07-MAR-2024','10:30:00','0904444444', 150);",
    "ask": "Giá trị Amount của hóa đơn tháng 3/2024 của khách hàng '070111111' là bao nhiêu?",
    "explanation": "Khách dùng gói 1: miễn phí 60 giây/cuộc, 5 đơn vị/giây cho phần vượt. Cuộc 200s: (200 − 60) × 5 = 700. Cuộc 50s: không vượt 60 giây ⇒ điều kiện :NEW.Seconds > FreeSecondsPerCall sai, vòng lặp không chạy, tính 0. Cuộc 150s: (150 − 60) × 5 = 450. Tổng = 700 + 0 + 450 = 1150."
  },
  {
    "id": "B4-106",
    "bankCh": 4,
    "no": 106,
    "chapter": "4",
    "group": "SQL",
    "question": "Vì sao nên dùng stored procedure / function?",
    "options": [
      "Khi một chương trình CSDL được nhiều ứng dụng cùng cần; để giảm chi phí truyền dữ liệu và giao tiếp giữa client và server; để tăng khả năng mô hình hóa so với view",
      "Vì chúng thay thế hoàn toàn nhu cầu đánh chỉ mục",
      "Vì chúng làm cho CSDL không cần ràng buộc toàn vẹn",
      "Vì chúng chỉ chạy được ở phía client"
    ],
    "answer": "A"
  },
  {
    "id": "B4-107",
    "bankCh": 4,
    "no": 107,
    "chapter": "4",
    "group": "SQL",
    "question": "Phát biểu nào ĐÚNG về Stored Procedure và Function?",
    "options": [
      "Stored Procedure bắt buộc phải trả về một giá trị bằng RETURN",
      "Function không thể được dùng trong câu lệnh SELECT",
      "Stored Procedure thường dùng để thực hiện các thao tác xử lý như INSERT, UPDATE, DELETE",
      "Function bắt buộc phải chứa lệnh COMMIT"
    ],
    "answer": "C",
    "explanation": "Điểm phân biệt cốt lõi: Function khai báo RETURN datatype và trả về một giá trị nên gọi được trong biểu thức/truy vấn; Procedure thì không."
  },
  {
    "id": "B4-108",
    "bankCh": 4,
    "no": 108,
    "chapter": "4",
    "group": "SQL",
    "question": "Ý nghĩa của các chế độ tham số IN, OUT, IN OUT?",
    "options": [
      "IN: phải truyền giá trị khi gọi, chỉ dùng để đọc bên trong chương trình con",
      "OUT: không cần truyền giá trị khi gọi, dùng để trả kết quả ra ngoài",
      "IN OUT: phải truyền giá trị khi gọi và giá trị đó có thể bị thay đổi sau khi thực thi",
      "Tất cả đều đúng"
    ],
    "answer": "D",
    "explanation": "Chế độ mặc định nếu không ghi rõ là IN."
  },
  {
    "id": "B4-109",
    "bankCh": 4,
    "no": 109,
    "chapter": "4",
    "group": "SQL",
    "question": "Thủ tục sau có ý nghĩa gì?",
    "options": [
      "Tăng lương cho tất cả nhân viên trong công ty",
      "Tăng lương cho một nhân viên cụ thể theo mã nhân viên",
      "Tăng lương theo phần trăm cho tất cả nhân viên thuộc một phòng ban truyền vào",
      "Chỉ tính toán mức lương mới mà không cập nhật vào bảng"
    ],
    "answer": "C",
    "code": "CREATE OR REPLACE PROCEDURE increase_salary\n  (p_dept_no IN NUMBER, p_percent IN NUMBER)\nAS\nBEGIN\n  UPDATE EMPLOYEE SET SALARY = SALARY * (1 + p_percent/100)\n  WHERE  DNO = p_dept_no;\nEND;"
  },
  {
    "id": "B4-110",
    "bankCh": 4,
    "no": 110,
    "chapter": "4",
    "group": "SQL",
    "question": "Hàm sau có ý nghĩa gì?",
    "options": [
      "Cập nhật số lượng nhân viên của một phòng ban",
      "Trả về tổng lương của một phòng ban",
      "Trả về số lượng nhân viên thuộc một phòng ban",
      "In danh sách nhân viên của một phòng ban"
    ],
    "answer": "C",
    "code": "CREATE OR REPLACE FUNCTION count_employees (p_dept_no IN NUMBER)\nRETURN NUMBER AS\n  v_count NUMBER;\nBEGIN\n  SELECT COUNT(*) INTO v_count FROM EMPLOYEE WHERE DNO = p_dept_no;\n  RETURN v_count;\nEND;"
  },
  {
    "id": "B4-111",
    "bankCh": 4,
    "no": 111,
    "chapter": "4",
    "group": "SQL",
    "question": "Cách gọi hàm count_employees nào ĐÚNG?",
    "options": [
      "`EXECUTE count_employees(1);`",
      "`CALL count_employees(1);`",
      "`SELECT count_employees(1) FROM dual;`",
      "`BEGIN count_employees(1); END;`"
    ],
    "answer": "C",
    "explanation": "Hàm trả về giá trị nên phải gọi trong một biểu thức; có thể dùng trực tiếp trong truy vấn, ví dụ `SELECT * FROM EMPLOYEE WHERE SALARY = get_salary('123456789');`"
  },
  {
    "id": "B4-112",
    "bankCh": 4,
    "no": 112,
    "chapter": "4",
    "group": "SQL",
    "question": "Cách gọi thủ tục update_salary nào KHÔNG hợp lệ?",
    "options": [
      "`SELECT update_salary('123456789', 1.5) FROM dual;`",
      "`EXECUTE update_salary('123456789', 1.5);`",
      "`CALL update_salary('123456789', 1.5);`",
      "`BEGIN update_salary('123456789', 1.5); END;`"
    ],
    "answer": "A",
    "explanation": "Thủ tục không trả về giá trị nên không thể đặt trong mệnh đề SELECT; ba cách còn lại đều hợp lệ."
  },
  {
    "id": "B4-113",
    "bankCh": 4,
    "no": 113,
    "chapter": "4",
    "group": "SQL",
    "question": "Thủ tục sau đã được tạo trong CSDL VNTEL; bảng CUSTOMER đang có ba dòng với PhoneNumber lần lượt là '0901111111', '0902222222', '0903333333'.",
    "options": [
      "Báo lỗi, không thêm được dữ liệu vào PHONE_CALL",
      "Thực thi thành công nhưng không thêm dòng nào",
      "Tương đương với `INSERT INTO PHONE_CALL VALUES ('070111111','05-MAR-2024','08:10:00','0902222222', 0);`",
      "Tương đương với `INSERT INTO PHONE_CALL VALUES ('070111111','05-MAR-2024','08:10:00','0902222222', 180);`"
    ],
    "answer": "C",
    "code": "CREATE OR REPLACE PROCEDURE p_insert_phone_call (\n  p_SSN IN CHAR, p_CallingDate IN TIMESTAMP, p_CallingTime IN VARCHAR,\n  p_CalledNum IN CHAR, p_Seconds IN INT)\nIS\n  flg_exst INT;\nBEGIN\n  SELECT COUNT(*) INTO flg_exst FROM CUSTOMER WHERE PhoneNumber = p_CalledNum;\n  IF flg_exst = 0 THEN\n    INSERT INTO PHONE_CALL VALUES (p_SSN, p_CallingDate, p_CallingTime, p_CalledNum, p_Seconds);\n  ELSE\n    INSERT INTO PHONE_CALL VALUES (p_SSN, p_CallingDate, p_CallingTime, p_CalledNum, 0);\n  END IF;\n  COMMIT;\nEND;",
    "ask": "Thực thi `EXEC p_insert_phone_call('070111111','05-MAR-2024','08:10:00','0902222222',180);` sẽ cho kết quả gì?",
    "explanation": "Số bị gọi '0902222222' có trong bảng CUSTOMER ⇒ flg_exst = 1 ⇒ rẽ vào nhánh ELSE, ghi Seconds = 0 (cuộc gọi nội mạng được miễn phí)."
  },
  {
    "id": "B4-114",
    "bankCh": 4,
    "no": 114,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: khi tạo đơn hàng, ngày giờ thuê, giá thuê và tổng tiền không cần truyền vào mà được suy ra tự động. Cách giải quyết phù hợp nhất là:",
    "options": [
      "Tạo các ràng buộc CHECK trên ba thuộc tính đó",
      "Cho phép NULL và thiết lập DEFAULT cho ba thuộc tính đó",
      "Tạo TRIGGER kiểm tra giá trị người dùng nhập, nếu không thỏa thì ROLLBACK",
      "Tạo một thủ tục để INSERT vào bảng đơn hàng, bên trong tự tính ba giá trị này mà không cần người gọi truyền vào"
    ],
    "answer": "D",
    "explanation": "CHECK chỉ kiểm tra chứ không tính toán; DEFAULT không thể lấy giá trị phụ thuộc bảng khác (giá thuê tại thời điểm thuê); trigger có thể làm được nhưng thủ tục là cách gọn và rõ ràng hơn cho một nghiệp vụ tạo đơn hàng nhiều bước."
  },
  {
    "id": "B4-115",
    "bankCh": 4,
    "no": 115,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: nếu quá số ngày thuê trong đơn hàng thì ô tủ tự động chuyển sang trạng thái trống. Phát biểu nào ĐÚNG?",
    "options": [
      "Đây là ràng buộc tham chiếu toàn vẹn giữa hai bảng",
      "Đây là ràng buộc kiểm tra được bằng TRIGGER khi INSERT/UPDATE trên bảng Đơn hàng",
      "Đây là ràng buộc ngữ nghĩa chỉ cần kiểm tra ở mức ứng dụng khi người dùng mở tủ",
      "Đây là ràng buộc ngữ nghĩa phụ thuộc vào thời gian trôi qua, nên cần một tiến trình định thời (scheduled job) ở server chạy định kỳ để rà soát đơn hàng và cập nhật trạng thái"
    ],
    "answer": "D",
    "explanation": "Trigger chỉ kích hoạt khi có thao tác DML; ở đây không có thao tác nào xảy ra tại thời điểm đơn hàng hết hạn, nên trigger không thể phát hiện được."
  },
  {
    "id": "B4-116",
    "bankCh": 4,
    "no": 116,
    "chapter": "4",
    "group": "SQL",
    "question": "Vì sao cần dùng cursor trong PL/SQL?",
    "options": [
      "Vì cursor giúp tăng tốc độ truy vấn",
      "Vì khi kết quả của truy vấn có nhiều hơn một dòng thì câu lệnh SELECT INTO đơn giản không dùng được; cursor cho phép lấy và xử lý dữ liệu từng dòng một",
      "Vì cursor thay thế cho mệnh đề WHERE",
      "Vì cursor tự động tạo chỉ mục cho bảng"
    ],
    "answer": "B"
  },
  {
    "id": "B4-117",
    "bankCh": 4,
    "no": 117,
    "chapter": "4",
    "group": "SQL",
    "question": "Phân biệt explicit cursor và implicit cursor:",
    "options": [
      "Explicit cursor do người lập trình khai báo, dùng cho truy vấn trả về nhiều dòng; implicit cursor do PL/SQL tự định nghĩa cho các lệnh SELECT INTO trả về không quá một dòng",
      "Explicit cursor nhanh hơn implicit cursor",
      "Implicit cursor phải được OPEN và CLOSE thủ công",
      "Explicit cursor chỉ dùng được trong trigger"
    ],
    "answer": "A"
  },
  {
    "id": "B4-118",
    "bankCh": 4,
    "no": 118,
    "chapter": "4",
    "group": "SQL",
    "question": "Ba thao tác xử lý một explicit cursor theo đúng thứ tự là:",
    "options": [
      "FETCH → OPEN → CLOSE",
      "OPEN → FETCH → CLOSE",
      "DECLARE → CLOSE → FETCH",
      "OPEN → CLOSE → FETCH"
    ],
    "answer": "B"
  },
  {
    "id": "B4-119",
    "bankCh": 4,
    "no": 119,
    "chapter": "4",
    "group": "SQL",
    "question": "Thuộc tính nào của cursor cho biết số dòng đã lấy được cho tới thời điểm hiện tại?",
    "options": [
      "%FOUND",
      "%NOTFOUND",
      "%ROWCOUNT",
      "%ISOPEN"
    ],
    "answer": "C",
    "explanation": "%ROWCOUNT bằng 0 khi cursor vừa mở và trước lần FETCH đầu tiên. %FOUND cho TRUE nếu lần FETCH gần nhất lấy được một dòng; %NOTFOUND là phủ định của nó; %ISOPEN cho biết cursor có đang mở hay không."
  },
  {
    "id": "B4-120",
    "bankCh": 4,
    "no": 120,
    "chapter": "4",
    "group": "SQL",
    "question": "Ưu điểm của cấu trúc `FOR record_index IN cursor_name LOOP ... END LOOP;` là gì?",
    "options": [
      "Không cần OPEN, FETCH, CLOSE thủ công và cũng không cần khai báo biến record; vòng lặp tự kết thúc khi đã duyệt hết mọi dòng",
      "Cho phép duyệt cursor theo chiều ngược lại",
      "Chạy nhanh hơn vì bỏ qua bước đọc đĩa",
      "Cho phép sửa trực tiếp dữ liệu trong bảng gốc"
    ],
    "answer": "A",
    "explanation": "Biến record_index được PL/SQL khai báo ngầm và chỉ có phạm vi trong vòng lặp."
  },
  {
    "id": "B4-121",
    "bankCh": 4,
    "no": 121,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho CuaHang(MaCH, TenCH, DiaChi) và QuayHang(MaQH, TenQH, DoanhThu, MaCH). Truy vấn nào liệt kê tên các cửa hàng có ít nhất một quầy đạt doanh thu trên 50.000?",
    "options": [
      "`SELECT TenCH FROM CuaHang CH WHERE CH.MaCH IN (SELECT MaCH FROM QuayHang WHERE DoanhThu > 50000);`",
      "`SELECT DISTINCT CH.TenCH FROM CuaHang CH, QuayHang QH WHERE CH.MaCH = QH.MaCH AND QH.DoanhThu > 50000;`",
      "`SELECT TenCH FROM CuaHang CH WHERE EXISTS (SELECT * FROM QuayHang QH WHERE QH.MaCH = CH.MaCH AND QH.DoanhThu > 50000);`",
      "Tất cả các truy vấn trên đều đúng"
    ],
    "answer": "D",
    "explanation": "Ba cách viết – truy vấn lồng IN, phép kết kèm DISTINCT, và truy vấn lồng tương quan EXISTS – đều cho cùng kết quả. Lưu ý phương án {{1}} bắt buộc phải có DISTINCT, vì một cửa hàng có nhiều quầy đạt điều kiện sẽ xuất hiện nhiều lần."
  },
  {
    "id": "B4-122",
    "bankCh": 4,
    "no": 122,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào đúng để lấy Fname, Ssn, Dname của những người quản lý các phòng ban có hơn 15 nhân viên?",
    "options": [
      "`SELECT Fname, Ssn, Dname FROM Department JOIN Employee ON Mgrssn = Ssn WHERE Dnumber IN (SELECT Dnumber, COUNT(Ssn) FROM Department, Employee WHERE Dno = Dnumber AND COUNT(Ssn) > 15);`",
      "`... WHERE EXISTS (SELECT D2.Dnumber, COUNT(E2.Ssn) FROM Department D2, Employee E2 WHERE D2.Mgrssn = E2.Ssn AND D2.Dnumber = D1.Dnumber GROUP BY D2.Dnumber HAVING COUNT(E2.Ssn) > 15);`",
      "`... WHERE EXISTS (SELECT D2.Dnumber, COUNT(E2.Ssn) FROM Department D2, Employee E2 WHERE D2.Dnumber = E2.Dno AND D2.Dnumber = D1.Dnumber HAVING COUNT(E2.Ssn) > 15);`",
      "`SELECT E1.Fname, E1.Ssn, D1.Dname FROM Department D1 JOIN Employee E1 ON D1.Mgrssn = E1.Ssn WHERE EXISTS (SELECT E2.Dno, COUNT(E2.Ssn) FROM Employee E2 WHERE E2.Dno = D1.Dnumber GROUP BY E2.Dno HAVING COUNT(E2.Ssn) > 15);`"
    ],
    "answer": "D",
    "explanation": "{{0}} sai vì đặt hàm gộp trong WHERE và truy vấn con trả về 2 cột cho toán tử IN. {{1}} đếm nhầm: điều kiện D2.Mgrssn = E2.Ssn chỉ khớp đúng một người quản lý chứ không đếm nhân viên của phòng. {{2}} thiếu GROUP BY."
  },
  {
    "id": "B4-123",
    "bankCh": 4,
    "no": 123,
    "chapter": "4",
    "group": "SQL",
    "question": "Chọn phát biểu ĐÚNG về ngôn ngữ CSDL:",
    "options": [
      "DML là Data Manipulation Language, gồm SELECT, INSERT, UPDATE, DELETE",
      "DDL là Data Definition Language, gồm các lệnh mô tả dữ liệu như tạo bảng, tạo ràng buộc, tạo thủ tục",
      "DCL là Data Control Language, gồm những lệnh không thuộc DML và DDL, thường liên quan tới bảo mật và quản lý giao tác",
      "Tất cả đều đúng"
    ],
    "answer": "D"
  },
  {
    "id": "B4-124",
    "bankCh": 4,
    "no": 124,
    "chapter": "4",
    "group": "SQL",
    "question": "Phát biểu \"Mọi ngôn ngữ thao tác dữ liệu (DML) đều là ngôn ngữ phi thủ tục\" là đúng hay sai?",
    "options": [
      "Đúng",
      "Chỉ DML cho mô hình dữ liệu mạng là ngôn ngữ thủ tục",
      "Chỉ DML cho mô hình dữ liệu phân cấp là ngôn ngữ thủ tục",
      "Sai – DML của cả mô hình mạng lẫn mô hình phân cấp đều là ngôn ngữ thủ tục (chỉ rõ cách lấy dữ liệu); chỉ các DML như SQL, QBE mới là phi thủ tục"
    ],
    "answer": "D"
  },
  {
    "id": "B4-125",
    "bankCh": 4,
    "no": 125,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: bảo đảm tuổi của nhân viên luôn nằm trong khoảng 18 đến 60 khi thêm mới hoặc cập nhật. Trigger nào cài đặt đúng?",
    "options": [
      "Đoạn mã như trên",
      "Cùng đoạn mã trên nhưng dùng AFTER INSERT OR UPDATE",
      "Cùng đoạn mã trên nhưng bỏ FOR EACH ROW",
      "Cùng đoạn mã trên nhưng thay :NEW.BDATE bằng :OLD.BDATE"
    ],
    "answer": "A",
    "code": "CREATE OR REPLACE TRIGGER trg_check_age\nBEFORE INSERT OR UPDATE ON EMPLOYEE\nFOR EACH ROW\nBEGIN\n  IF MONTHS_BETWEEN(SYSDATE, :NEW.BDATE)/12 NOT BETWEEN 18 AND 60 THEN\n    RAISE_APPLICATION_ERROR(-20001, 'Tuoi nhan vien phai tu 18 den 60');\n  END IF;\nEND;",
    "explanation": "Ba lý do: (i) phải là BEFORE để chặn dữ liệu xấu trước khi ghi; (ii) phải có FOR EACH ROW vì cần kiểm tra từng dòng và cần truy cập :NEW; (iii) phải dùng :NEW vì đây là giá trị sắp được ghi – với lệnh INSERT thì :OLD không xác định."
  },
  {
    "id": "B4-126",
    "bankCh": 4,
    "no": 126,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho bảng Account(AccID, Balance) với ba dòng có Balance lần lượt là 300, 700, 1000 và trigger:",
    "options": [
      "−200, 200, 500",
      "0, 200, 500",
      "0, 0, 0",
      "300, 700, 1000 (lệnh bị hủy)"
    ],
    "answer": "B",
    "code": "CREATE OR REPLACE TRIGGER trg_no_negative\nBEFORE UPDATE ON Account\nFOR EACH ROW\nBEGIN\n  IF :NEW.Balance < 0 THEN :NEW.Balance := 0; END IF;\nEND;",
    "ask": "Sau khi chạy `UPDATE Account SET Balance = Balance - 500;` giá trị Balance của ba dòng lần lượt là:",
    "explanation": "Trigger chạy một lần cho mỗi dòng: dòng 1 cho 300 − 500 = −200 < 0 ⇒ ép về 0; dòng 2 cho 700 − 500 = 200 > 0 ⇒ giữ nguyên; dòng 3 cho 1000 − 500 = 500 ⇒ giữ nguyên. Trigger BEFORE sửa được :NEW nên không cần hủy lệnh."
  },
  {
    "id": "B4-127",
    "bankCh": 4,
    "no": 127,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: khi một nhân viên được phân công vào một dự án mới, lương của họ được tăng thêm 10% × số giờ làm/tuần trên dự án đó. Trigger nào đúng?",
    "options": [
      "Đoạn mã như trên",
      "Cùng đoạn mã nhưng đặt BEFORE INSERT ON EMPLOYEE",
      "Cùng đoạn mã nhưng dùng :OLD.HOURS và :OLD.ESSN",
      "Cùng đoạn mã nhưng đặt AFTER INSERT ON EMPLOYEE FOR EACH ROW"
    ],
    "answer": "A",
    "code": "CREATE OR REPLACE TRIGGER trg_raise_on_project\nAFTER INSERT ON WORKS_ON\nFOR EACH ROW\nBEGIN\n  UPDATE EMPLOYEE\n  SET    SALARY = SALARY * (1 + 0.1 * :NEW.HOURS)\n  WHERE  SSN = :NEW.ESSN;\nEND;",
    "explanation": "Sự kiện kích hoạt là thêm một dòng phân công, tức INSERT ON WORKS_ON, chứ không phải trên EMPLOYEE. Dùng AFTER là hợp lý vì trigger tác động lên bảng khác (EMPLOYEE), không sửa :NEW của chính dòng đang chèn."
  },
  {
    "id": "B4-128",
    "bankCh": 4,
    "no": 128,
    "chapter": "4",
    "group": "SQL",
    "question": "Vì sao trigger sau gây lỗi mutating table (ORA-04091) khi chạy?",
    "options": [
      "Vì BEFORE INSERT không cho phép khai báo biến cục bộ",
      "Vì trigger mức dòng đang truy vấn chính bảng mà nó được định nghĩa trên đó, trong khi bảng này đang ở trạng thái bị thay đổi dở dang",
      "Vì RAISE_APPLICATION_ERROR không dùng được trong trigger",
      "Vì thiếu mệnh đề WHEN"
    ],
    "answer": "B",
    "code": "CREATE OR REPLACE TRIGGER trg_limit_dept\nBEFORE INSERT ON EMPLOYEE\nFOR EACH ROW\nDECLARE v_cnt NUMBER;\nBEGIN\n  SELECT COUNT(*) INTO v_cnt FROM EMPLOYEE WHERE DNO = :NEW.DNO;\n  IF v_cnt >= 50 THEN\n    RAISE_APPLICATION_ERROR(-20002, 'Phong ban da du 50 nhan vien');\n  END IF;\nEND;",
    "explanation": "Cách khắc phục thông dụng: chuyển sang trigger mức statement (bỏ FOR EACH ROW), hoặc kết hợp trigger row ghi tạm khóa vào một biến/bảng tạm rồi kiểm tra ở trigger statement, hoặc thay bằng một ASSERTION/thủ tục nghiệp vụ."
  },
  {
    "id": "B4-129",
    "bankCh": 4,
    "no": 129,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho hai trigger cùng đặt trên bảng Product:",
    "options": [
      "8 dòng: 4 dòng BEFORE-STATEMENT rồi 4 dòng AFTER-ROW",
      "5 dòng: 1 dòng BEFORE-STATEMENT trước, sau đó 4 dòng AFTER-ROW",
      "5 dòng: 4 dòng AFTER-ROW trước, sau đó 1 dòng BEFORE-STATEMENT",
      "2 dòng: mỗi trigger chạy đúng một lần"
    ],
    "answer": "B",
    "code": "-- T1\nCREATE TRIGGER t_before_stmt BEFORE UPDATE ON Product\nBEGIN INSERT INTO LogTbl VALUES ('BEFORE-STATEMENT', SYSDATE); END;\n-- T2\nCREATE TRIGGER t_after_row AFTER UPDATE ON Product FOR EACH ROW\nBEGIN INSERT INTO LogTbl VALUES ('AFTER-ROW', SYSDATE); END;",
    "ask": "Nếu một lệnh UPDATE tác động lên 4 dòng, bảng LogTbl nhận thêm bao nhiêu dòng và theo thứ tự nào?",
    "explanation": "Trigger mức statement (không có FOR EACH ROW) chạy một lần cho cả câu lệnh; trigger mức row chạy một lần cho mỗi dòng. Thứ tự kích hoạt: before statement → (before row → DML → after row) × số dòng → after statement."
  },
  {
    "id": "B4-130",
    "bankCh": 4,
    "no": 130,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho bảng EMPLOYEE với phòng DNO = 5 gồm ba nhân viên có lương 30000, 40000 và 25000. Thực thi thủ tục sau:",
    "options": [
      "1500",
      "2000",
      "4750",
      "95000"
    ],
    "answer": "C",
    "code": "CREATE OR REPLACE PROCEDURE tinh_quy_thuong\n  (p_dno IN NUMBER, p_bonus OUT NUMBER)\nAS\nBEGIN\n  SELECT SUM(SALARY) * 0.05 INTO p_bonus FROM EMPLOYEE WHERE DNO = p_dno;\nEND;",
    "ask": "Sau khi gọi với p_dno = 5, giá trị trả ra ở p_bonus là:",
    "explanation": "(30000 + 40000 + 25000) × 0.05 = 95000 × 0.05 = 4750. Tham số OUT không cần truyền giá trị vào mà dùng để trả kết quả ra môi trường gọi."
  },
  {
    "id": "B4-131",
    "bankCh": 4,
    "no": 131,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho hàm sau:",
    "options": [
      "'A', 'A', 'B'",
      "'A', 'B', 'C'",
      "'B', 'B', 'C'",
      "'B', 'C', 'C'"
    ],
    "answer": "B",
    "code": "CREATE OR REPLACE FUNCTION xep_loai (p_sal IN NUMBER)\nRETURN VARCHAR2 AS\nBEGIN\n  IF p_sal >= 50000 THEN RETURN 'A';\n  ELSIF p_sal >= 30000 THEN RETURN 'B';\n  ELSE RETURN 'C';\n  END IF;\nEND;",
    "ask": "Truy vấn `SELECT xep_loai(50000), xep_loai(30000), xep_loai(29999) FROM dual;` cho kết quả:",
    "explanation": "Chú ý các mốc biên dùng ≥: 50000 rơi vào nhánh đầu, 30000 rơi vào nhánh ELSIF, 29999 rơi vào ELSE. Vì đây là function (có RETURN datatype) nên gọi được trực tiếp trong SELECT."
  },
  {
    "id": "B4-132",
    "bankCh": 4,
    "no": 132,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: viết một thủ tục nhận vào mã nhân viên và in ra tên tất cả người phụ thuộc của nhân viên đó. Cấu trúc nào phù hợp nhất?",
    "options": [
      "`SELECT DEPENDENT_NAME INTO v_name FROM DEPENDENT WHERE ESSN = p_ssn;` rồi in v_name",
      "Dùng một cursor duyệt qua `SELECT DEPENDENT_NAME FROM DEPENDENT WHERE ESSN = p_ssn`, kết hợp vòng lặp FOR ... LOOP và DBMS_OUTPUT.PUT_LINE",
      "Dùng một function trả về kiểu NUMBER",
      "Dùng một trigger AFTER SELECT ON DEPENDENT"
    ],
    "answer": "B",
    "explanation": "Phương án {{0}} sai vì SELECT INTO chỉ dùng được khi kết quả có không quá một dòng; một nhân viên có thể có nhiều người phụ thuộc ⇒ sẽ báo lỗi TOO_MANY_ROWS. Phương án {{3}} vô nghĩa: SQL không có trigger cho lệnh SELECT."
  },
  {
    "id": "B4-133",
    "bankCh": 4,
    "no": 133,
    "chapter": "4",
    "group": "SQL",
    "question": "Trigger sau có vấn đề gì?",
    "options": [
      "Không có vấn đề gì, trigger chạy đúng",
      "Sai ở chỗ dùng :NEW; với lệnh DELETE thì :NEW không xác định, phải dùng :OLD",
      "Sai vì AFTER DELETE không được phép chèn vào bảng khác",
      "Sai vì thiếu COMMIT ở cuối trigger"
    ],
    "answer": "B",
    "code": "CREATE OR REPLACE TRIGGER trg_audit_delete\nAFTER DELETE ON EMPLOYEE\nFOR EACH ROW\nBEGIN\n  INSERT INTO EMP_ARCHIVE(SSN, FNAME, SALARY, DeletedAt)\n  VALUES (:NEW.SSN, :NEW.FNAME, :NEW.SALARY, SYSDATE);\nEND;",
    "explanation": "Quy tắc cần nhớ: :OLD không xác định với INSERT, :NEW không xác định với DELETE; riêng UPDATE thì có cả hai. Ngoài ra, không được đặt COMMIT bên trong trigger vì trigger chạy trong cùng giao tác với lệnh DML đã kích hoạt nó."
  },
  {
    "id": "B4-134",
    "bankCh": 4,
    "no": 134,
    "chapter": "4",
    "group": "SQL",
    "question": "So sánh ba cách hiện thực quy tắc \"lương nhân viên không được vượt quá lương người quản lý phòng ban của họ\". Nhận định nào ĐÚNG NHẤT?",
    "options": [
      "Dùng CHECK trên cột SALARY là cách gọn và đúng nhất",
      "CHECK không làm được vì ràng buộc liên quan nhiều dòng và nhiều bảng; ASSERTION diễn đạt đúng ý nghĩa nhất nhưng ít hệ quản trị hỗ trợ; trên thực tế thường cài bằng TRIGGER BEFORE INSERT OR UPDATE trên EMPLOYEE kèm kiểm tra cả khi lương người quản lý thay đổi",
      "Chỉ cần một trigger BEFORE INSERT ON EMPLOYEE là đủ trong mọi trường hợp",
      "Ràng buộc này không thể kiểm tra ở mức hệ quản trị CSDL"
    ],
    "answer": "B",
    "explanation": "Điểm dễ bỏ sót: quy tắc có thể bị vi phạm theo hai hướng – khi lương nhân viên tăng, và khi lương người quản lý giảm – nên chỉ một trigger trên thao tác chèn nhân viên là chưa đủ."
  },
  {
    "id": "B4-135",
    "bankCh": 4,
    "no": 135,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào lấy họ tên các nhân viên làm việc trên tất cả các dự án do phòng số 5 quản lý?",
    "options": [
      "Truy vấn (1) ở trên",
      "`SELECT FNAME, LNAME FROM EMPLOYEE E, WORKS_ON W, PROJECT P WHERE E.SSN = W.ESSN AND W.PNO = P.PNUMBER AND P.DNUM = 5;`",
      "`SELECT FNAME, LNAME FROM EMPLOYEE WHERE SSN IN (SELECT ESSN FROM WORKS_ON WHERE PNO IN (SELECT PNUMBER FROM PROJECT WHERE DNUM = 5));`",
      "`SELECT FNAME, LNAME FROM EMPLOYEE E WHERE EXISTS (SELECT * FROM PROJECT P WHERE P.DNUM = 5);`"
    ],
    "answer": "A",
    "code": "-- Truy vấn (1)\nSELECT FNAME, LNAME FROM EMPLOYEE E\nWHERE NOT EXISTS (\n  SELECT * FROM PROJECT P WHERE P.DNUM = 5\n  AND NOT EXISTS (SELECT * FROM WORKS_ON W\n                  WHERE W.ESSN = E.SSN AND W.PNO = P.PNUMBER));",
    "context": "Lược đồ COMPANY: EMPLOYEE(FNAME, LNAME, SSN, SALARY, SUPERSSN, DNO), DEPARTMENT(DNAME, DNUMBER, MGRSSN), PROJECT(PNAME, PNUMBER, PLOCATION, DNUM), WORKS_ON(ESSN, PNO, HOURS), DEPENDENT(ESSN, DEPENDENT_NAME, RELATIONSHIP).",
    "explanation": "Đây là phép chia diễn đạt bằng phủ định kép: \"không tồn tại dự án nào của phòng 5 mà nhân viên này không làm\". {{1}} và {{2}} chỉ cho những người làm ít nhất một dự án. {{3}} chọn ra mọi nhân viên nếu phòng 5 có bất kỳ dự án nào."
  },
  {
    "id": "B4-136",
    "bankCh": 4,
    "no": 136,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho EMPLOYEE có SSN là 1, 2, 3 và bảng DEPENDENT có ESSN là 1 và NULL. So sánh hai truy vấn:",
    "options": [
      "QA: 2, 3 – QB: 2, 3",
      "QA: rỗng – QB: 2, 3",
      "QA: 2, 3 – QB: rỗng",
      "Cả hai đều rỗng"
    ],
    "answer": "B",
    "code": "-- QA\nSELECT SSN FROM EMPLOYEE WHERE SSN NOT IN (SELECT ESSN FROM DEPENDENT);\n-- QB\nSELECT SSN FROM EMPLOYEE E\nWHERE NOT EXISTS (SELECT * FROM DEPENDENT D WHERE D.ESSN = E.SSN);",
    "ask": "Kết quả lần lượt là:",
    "explanation": "Với QA: điều kiện 2 NOT IN (1, NULL) được khai triển thành 2 <> 1 AND 2 <> NULL = TRUE AND UNKNOWN = UNKNOWN, mà WHERE chỉ giữ những dòng cho TRUE ⇒ không dòng nào được chọn. QB dùng NOT EXISTS nên không bị ảnh hưởng bởi NULL. Quy tắc: NOT IN với truy vấn con có thể chứa NULL là rất nguy hiểm."
  },
  {
    "id": "B4-137",
    "bankCh": 4,
    "no": 137,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho DEPARTMENT gồm (10, HR), (20, IT), (30, SALES) và EMPLOYEE gồm 3 nhân viên với DNO lần lượt là 10, 10, 20. Truy vấn:",
    "options": [
      "(0, 0)",
      "(1, 0)",
      "(0, 1)",
      "Phòng SALES không xuất hiện trong kết quả"
    ],
    "answer": "B",
    "code": "SELECT   D.DNAME, COUNT(*) AS C1, COUNT(E.SSN) AS C2\nFROM     DEPARTMENT D LEFT JOIN EMPLOYEE E ON D.DNUMBER = E.DNO\nGROUP BY D.DNAME;",
    "ask": "cho cặp giá trị (C1, C2) của phòng SALES là:",
    "explanation": "Sau LEFT JOIN, phòng SALES vẫn có một dòng (được độn NULL) nên COUNT(*) đếm được 1; còn COUNT(E.SSN) bỏ qua giá trị NULL nên trả về 0. Đây là lý do khi đếm \"số nhân viên mỗi phòng, kể cả phòng rỗng\" phải dùng COUNT(cột_của_bảng_phải) chứ không dùng COUNT(*)."
  },
  {
    "id": "B4-138",
    "bankCh": 4,
    "no": 138,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào lấy mức lương cao thứ hai trong công ty?",
    "options": [
      "`SELECT MAX(SALARY) FROM EMPLOYEE WHERE SALARY < MAX(SALARY);`",
      "`SELECT MAX(SALARY) FROM EMPLOYEE WHERE SALARY < (SELECT MAX(SALARY) FROM EMPLOYEE);`",
      "`SELECT SALARY FROM EMPLOYEE ORDER BY SALARY DESC;` rồi lấy dòng thứ hai",
      "`SELECT MIN(SALARY) FROM EMPLOYEE WHERE SALARY > (SELECT MIN(SALARY) FROM EMPLOYEE);`"
    ],
    "answer": "B",
    "explanation": "{{0}} lỗi vì đặt hàm gộp trong WHERE. {{2}} không phải một truy vấn hoàn chỉnh và sẽ sai nếu mức lương cao nhất bị trùng ở nhiều nhân viên. {{3}} cho mức lương thấp thứ hai."
  },
  {
    "id": "B4-139",
    "bankCh": 4,
    "no": 139,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho EMPLOYEE có cột DNO với các giá trị 10, 10, 20 và DEPARTMENT có DNUMBER là 10, 20, 30. Số dòng trả về của hai truy vấn sau lần lượt là:",
    "options": [
      "6 và 6",
      "3 và 6",
      "3 và 3",
      "6 và 3"
    ],
    "answer": "B",
    "code": "-- QA\nSELECT DNO FROM EMPLOYEE UNION SELECT DNUMBER FROM DEPARTMENT;\n-- QB\nSELECT DNO FROM EMPLOYEE UNION ALL SELECT DNUMBER FROM DEPARTMENT;",
    "explanation": "UNION loại bỏ bộ trùng ⇒ {10, 20, 30} = 3 dòng. UNION ALL giữ nguyên mọi dòng ⇒ 3 + 3 = 6 dòng. Lưu ý UNION còn tốn chi phí sắp xếp/khử trùng nên chậm hơn UNION ALL."
  },
  {
    "id": "B4-140",
    "bankCh": 4,
    "no": 140,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào lấy nhân viên có lương cao nhất trong phòng ban của chính họ?",
    "options": [
      "`SELECT FNAME, DNO, MAX(SALARY) FROM EMPLOYEE GROUP BY DNO;`",
      "`SELECT FNAME, DNO, SALARY FROM EMPLOYEE E1 WHERE SALARY >= ALL (SELECT SALARY FROM EMPLOYEE E2 WHERE E2.DNO = E1.DNO);`",
      "`SELECT FNAME, DNO, SALARY FROM EMPLOYEE WHERE SALARY = (SELECT MAX(SALARY) FROM EMPLOYEE);`",
      "`SELECT FNAME, DNO, SALARY FROM EMPLOYEE GROUP BY DNO HAVING SALARY = MAX(SALARY);`"
    ],
    "answer": "B",
    "explanation": "Đây là bài toán greatest-n-per-group: cần một truy vấn lồng tương quan so sánh lương của mỗi nhân viên với mọi đồng nghiệp cùng phòng. {{0}} không hợp lệ vì FNAME không nằm trong GROUP BY. {{2}} cho người lương cao nhất toàn công ty. {{3}} vừa sai GROUP BY vừa dùng sai HAVING."
  },
  {
    "id": "B4-141",
    "bankCh": 4,
    "no": 141,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho EMPLOYEE với cột SALARY nhận các giá trị 30000, 30000, 40000, NULL. Bộ ba giá trị của COUNT(*), COUNT(SALARY), COUNT(DISTINCT SALARY) lần lượt là:",
    "options": [
      "4, 4, 3",
      "4, 3, 2",
      "3, 3, 2",
      "4, 4, 2"
    ],
    "answer": "B",
    "explanation": "COUNT(*) đếm số dòng = 4. COUNT(SALARY) bỏ qua NULL = 3. COUNT(DISTINCT SALARY) vừa bỏ NULL vừa khử trùng ⇒ {30000, 40000} = 2."
  },
  {
    "id": "B4-142",
    "bankCh": 4,
    "no": 142,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho phòng 10 có các mức lương 20000, 50000, 60000 và phòng 20 có 40000, 45000. Kết quả của hai truy vấn:",
    "options": [
      "QA: {10, 20} – QB: {10, 20}",
      "QA: {10, 20} – QB: {20}",
      "QA: {20} – QB: {10, 20}",
      "Cả hai đều cho {20}"
    ],
    "answer": "B",
    "code": "-- QA\nSELECT DNO FROM EMPLOYEE WHERE SALARY > 30000\nGROUP BY DNO HAVING COUNT(*) >= 2;\n-- QB\nSELECT DNO FROM EMPLOYEE\nGROUP BY DNO HAVING COUNT(*) >= 2 AND MIN(SALARY) > 30000;",
    "explanation": "QA lọc dòng trước rồi mới gom nhóm: phòng 10 còn 2 người (50000, 60000) ⇒ thỏa; phòng 20 còn 2 người ⇒ thỏa. QB gom nhóm trên toàn bộ nhân viên rồi mới lọc nhóm: phòng 10 có MIN = 20000 ≤ 30000 ⇒ bị loại. Cùng \"ý tưởng\" nhưng WHERE và HAVING cho ngữ nghĩa khác nhau."
  },
  {
    "id": "B4-143",
    "bankCh": 4,
    "no": 143,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho EMPLOYEE có cột DNO nhận các giá trị 10, 10, NULL, NULL, 20. Truy vấn `SELECT DNO, COUNT(*) FROM EMPLOYEE GROUP BY DNO;` trả về bao nhiêu dòng?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "B",
    "explanation": "Khi thuộc tính gom nhóm có giá trị NULL, SQL tạo một nhóm riêng gồm tất cả các bộ có NULL. Kết quả: nhóm 10 (2 dòng), nhóm 20 (1 dòng), nhóm NULL (2 dòng) ⇒ 3 dòng."
  },
  {
    "id": "B4-144",
    "bankCh": 4,
    "no": 144,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào lấy họ tên các nhân viên có từ hai người phụ thuộc trở lên mà không dùng hàm gộp?",
    "options": [
      "Truy vấn (1) ở trên",
      "`SELECT FNAME, LNAME FROM EMPLOYEE E WHERE EXISTS (SELECT * FROM DEPENDENT D WHERE D.ESSN = E.SSN);`",
      "`SELECT FNAME, LNAME FROM EMPLOYEE, DEPENDENT WHERE SSN = ESSN AND DEPENDENT_NAME >= 2;`",
      "`SELECT FNAME, LNAME FROM EMPLOYEE WHERE SSN IN (SELECT ESSN FROM DEPENDENT);`"
    ],
    "answer": "A",
    "code": "-- Truy vấn (1)\nSELECT E.FNAME, E.LNAME FROM EMPLOYEE E\nWHERE EXISTS (\n  SELECT * FROM DEPENDENT D1, DEPENDENT D2\n  WHERE  D1.ESSN = E.SSN AND D2.ESSN = E.SSN\n    AND  D1.DEPENDENT_NAME <> D2.DEPENDENT_NAME);",
    "explanation": "Mẹo tự-kết bảng DEPENDENT với chính nó: chỉ khi tồn tại hai người phụ thuộc khác tên cùng thuộc một nhân viên thì điều kiện mới thỏa. {{1}} và {{3}} chỉ cho những người có ít nhất một người phụ thuộc; {{2}} so sánh một chuỗi tên với số 2 nên vô nghĩa."
  },
  {
    "id": "B4-145",
    "bankCh": 4,
    "no": 145,
    "chapter": "4",
    "group": "SQL",
    "question": "View nào sau đây có thể cập nhật được (updatable) một cách trực tiếp?",
    "options": [
      "`CREATE VIEW V1 AS SELECT SSN, FNAME, SALARY FROM EMPLOYEE WHERE DNO = 5;`",
      "`CREATE VIEW V2 AS SELECT DNO, AVG(SALARY) AS AvgSal FROM EMPLOYEE GROUP BY DNO;`",
      "`CREATE VIEW V3 AS SELECT E.FNAME, D.DNAME FROM EMPLOYEE E, DEPARTMENT D WHERE E.DNO = D.DNUMBER;`",
      "`CREATE VIEW V4 AS SELECT DISTINCT SALARY FROM EMPLOYEE;`"
    ],
    "answer": "A",
    "explanation": "Quy tắc: view định nghĩa trên một bảng duy nhất, không có hàm gộp, không có GROUP BY/DISTINCT, và có chứa khóa của bảng cơ sở thì mới ánh xạ được thao tác cập nhật xuống bảng gốc. V3 có phép kết nên hệ thống không xác định được ý định cập nhật; muốn cập nhật V2, V3, V4 phải dùng trigger INSTEAD OF."
  },
  {
    "id": "B4-146",
    "bankCh": 4,
    "no": 146,
    "chapter": "4",
    "group": "SQL",
    "question": "Yêu cầu: liệt kê tất cả nhân viên cấp dưới của một người ở mọi cấp. Cách nào là đúng trong SQL chuẩn?",
    "options": [
      "Một phép tự-kết EMPLOYEE với chính nó đúng một lần",
      "`SELECT * FROM EMPLOYEE WHERE SUPERSSN IS NOT NULL;`",
      "Dùng truy vấn đệ quy (WITH RECURSIVE ...), tính năng được bổ sung từ chuẩn SQL:1999 (SQL3)",
      "Không thể thực hiện được bằng bất kỳ cơ chế nào của hệ quản trị CSDL"
    ],
    "answer": "C",
    "explanation": "Số cấp cần duyệt không biết trước, nên tự-kết cố định một số lần không đủ; đây chính là bài toán bao đóng đệ quy không biểu diễn được bằng đại số quan hệ cơ bản. Oracle còn có cú pháp riêng CONNECT BY PRIOR."
  },
  {
    "id": "B4-147",
    "bankCh": 4,
    "no": 147,
    "chapter": "4",
    "group": "SQL",
    "question": "Trong Oracle, một trigger BEFORE INSERT ... FOR EACH ROW sửa giá trị :NEW.SALARY về 3000, trong khi cột SALARY có ràng buộc CHECK (SALARY >= 2000). Nếu người dùng chèn một dòng có SALARY = 500 thì kết quả là gì?",
    "options": [
      "Lệnh bị từ chối vì vi phạm CHECK trước khi trigger kịp chạy",
      "Chèn thành công với SALARY = 3000, vì trigger BEFORE mức dòng chạy trước khi ràng buộc toàn vẹn được kiểm tra trên dòng đó",
      "Chèn thành công với SALARY = 500, vì CHECK được ưu tiên hơn trigger",
      "Lệnh gây lỗi mutating table"
    ],
    "answer": "B",
    "explanation": "Thứ tự: before-row trigger → kiểm tra ràng buộc, ghi dòng → after-row trigger. Đây là lý do trigger BEFORE thường dùng để chuẩn hóa dữ liệu trước khi ràng buộc kiểm tra."
  },
  {
    "id": "B4-148",
    "bankCh": 4,
    "no": 148,
    "chapter": "4",
    "group": "SQL",
    "question": "Truy vấn nào lấy các phòng ban không có nhân viên nào, và an toàn ngay cả khi cột EMPLOYEE.DNO có giá trị NULL?",
    "options": [
      "`SELECT DNAME FROM DEPARTMENT WHERE DNUMBER NOT IN (SELECT DNO FROM EMPLOYEE);`",
      "`SELECT DNAME FROM DEPARTMENT D WHERE NOT EXISTS (SELECT * FROM EMPLOYEE E WHERE E.DNO = D.DNUMBER);`",
      "`SELECT DNAME FROM DEPARTMENT D, EMPLOYEE E WHERE D.DNUMBER <> E.DNO;`",
      "`SELECT DNAME FROM DEPARTMENT D LEFT JOIN EMPLOYEE E ON D.DNUMBER = E.DNO WHERE E.DNO IS NOT NULL;`"
    ],
    "answer": "B",
    "explanation": "{{0}} đúng về ý tưởng nhưng sụp đổ nếu truy vấn con trả về NULL (xem lại bẫy NOT IN). {{2}} ghép mỗi phòng với nhân viên của phòng khác nên hầu như phòng nào cũng xuất hiện. {{3}} lọc ngược – cho ra các phòng có nhân viên. (Cách khác cũng đúng: LEFT JOIN ... WHERE E.SSN IS NULL.)"
  },
  {
    "id": "B4-149",
    "bankCh": 4,
    "no": 149,
    "chapter": "4",
    "group": "SQL",
    "question": "Cho WORKS_ON với dữ liệu: (E1, P1, 20), (E1, P2, 20), (E2, P1, 35), (E3, P2, 5). Truy vấn:",
    "options": [
      "E1, E2",
      "Chỉ E1",
      "Chỉ E2",
      "E1, E2, E3"
    ],
    "answer": "B",
    "code": "SELECT   ESSN\nFROM     WORKS_ON\nGROUP BY ESSN\nHAVING   SUM(HOURS) > 30 AND COUNT(DISTINCT PNO) >= 2;",
    "ask": "trả về:",
    "explanation": "E1: SUM(HOURS) = 20 + 20 = 40 > 30 và tham gia 2 dự án phân biệt ⇒ thỏa cả hai điều kiện. E2: SUM = 35 > 30 nhưng chỉ 1 dự án ⇒ trượt điều kiện thứ hai. E3: SUM = 5 ⇒ trượt ngay điều kiện đầu. Bài này kiểm tra việc HAVING có thể chứa nhiều điều kiện gộp kết hợp bằng AND, và COUNT(DISTINCT ...) khác với COUNT(*)."
  },
  {
    "id": "B5-1",
    "bankCh": 5,
    "no": 1,
    "chapter": "5",
    "group": "NORM",
    "question": "Các tiêu chuẩn (goodness measures) để đánh giá một thiết kế cơ sở dữ liệu quan hệ là tốt bao gồm:",
    "options": [
      "Giảm dư thừa thông tin trong các bộ; loại bỏ các bất thường khi cập nhật; giảm số giá trị NULL; ngăn khả năng sinh ra bộ dữ liệu giả",
      "Chỉ cần giảm dư thừa dữ liệu, không cần quan tâm đến bất thường cập nhật",
      "Chỉ cần đưa mọi lược đồ về dạng chuẩn BCNF",
      "Tăng số lượng bảng và chấp nhận nhiều giá trị NULL để linh hoạt hơn"
    ],
    "answer": "A"
  },
  {
    "id": "B5-2",
    "bankCh": 5,
    "no": 2,
    "chapter": "5",
    "group": "NORM",
    "question": "Trong bảng NHANVIEN_PHONGBAN, mỗi khi thêm một nhân viên mới thì tên phòng ban và mã người quản lý phòng đó lại được ghi lặp thêm một lần. Đây là vấn đề nào?",
    "options": [
      "Redundant information in tuples",
      "Spurious tuples",
      "NULL values",
      "Insertion anomaly"
    ],
    "answer": "A"
  },
  {
    "id": "B5-3",
    "bankCh": 5,
    "no": 3,
    "chapter": "5",
    "group": "NORM",
    "question": "Phòng Kinh doanh thay đổi trưởng phòng. Hệ thống phải cập nhật lại giá trị MaTruongPhong trên tất cả các dòng của mọi nhân viên thuộc phòng này; nếu sót một dòng thì CSDL trở nên mâu thuẫn. Đây là bất thường loại nào?",
    "options": [
      "Modification anomaly",
      "Deletion anomaly",
      "Insertion anomaly",
      "Không phải bất thường cập nhật"
    ],
    "answer": "A"
  },
  {
    "id": "B5-4",
    "bankCh": 5,
    "no": 4,
    "chapter": "5",
    "group": "NORM",
    "question": "Nhân viên cuối cùng của phòng \"Nghiên cứu\" nghỉ việc. Khi xóa bộ dữ liệu của người này, hệ thống mất luôn thông tin về sự tồn tại, tên gọi và người quản lý của phòng \"Nghiên cứu\". Đây là bất thường loại nào?",
    "options": [
      "Modification anomaly",
      "Deletion anomaly",
      "Insertion anomaly",
      "Spurious tuple"
    ],
    "answer": "B"
  },
  {
    "id": "B5-5",
    "bankCh": 5,
    "no": 5,
    "chapter": "5",
    "group": "NORM",
    "question": "Công ty vừa thành lập phòng \"Chuyển đổi số\" nhưng chưa phân công nhân viên nào. Do khóa chính của bảng gộp là mã nhân viên nên không thể lưu thông tin phòng này. Đây là bất thường loại nào?",
    "options": [
      "Modification anomaly",
      "Deletion anomaly",
      "Insertion anomaly",
      "Redundancy"
    ],
    "answer": "C"
  },
  {
    "id": "B5-6",
    "bankCh": 5,
    "no": 6,
    "chapter": "5",
    "group": "NORM",
    "question": "Vì sao việc có nhiều giá trị NULL trong các bộ được xem là dấu hiệu thiết kế chưa tốt?",
    "options": [
      "NULL làm cho quan hệ vi phạm dạng chuẩn 1",
      "NULL gây lãng phí không gian lưu trữ và gây khó khăn cho các phép gộp (COUNT, SUM) cũng như phép kết",
      "NULL luôn bị DBMS từ chối khi chèn dữ liệu",
      "NULL làm mất khả năng phân rã không mất mát thông tin"
    ],
    "answer": "B"
  },
  {
    "id": "B5-7",
    "bankCh": 5,
    "no": 7,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho các lược đồ:",
    "options": [
      "Hai quan hệ có số lượng bộ khác nhau",
      "PLOCATION không phải khóa chính cũng không phải khóa ngoại trong bất kỳ quan hệ nào trong hai quan hệ trên",
      "PLOCATION chứa giá trị NULL",
      "Phép kết luôn sinh ra bộ giả khi có nhiều hơn hai quan hệ"
    ],
    "answer": "B",
    "code": "EMP_LOCS(ENAME, PLOCATION)\nEMP_PROJ1(SSN, PNUMBER, HOURS, PNAME, PLOCATION)",
    "ask": "Khi kết (JOIN) hai quan hệ này trên PLOCATION, kết quả xuất hiện những bộ dữ liệu không có thật. Nguyên nhân là gì?"
  },
  {
    "id": "B5-8",
    "bankCh": 5,
    "no": 8,
    "chapter": "5",
    "group": "NORM",
    "question": "Normalization được định nghĩa là:",
    "options": [
      "Quá trình gộp nhiều quan hệ nhỏ thành một quan hệ lớn để giảm số phép kết",
      "Quá trình phân rã các quan hệ chưa tốt bằng cách tách các thuộc tính của chúng thành những quan hệ nhỏ hơn",
      "Quá trình đánh chỉ mục cho các thuộc tính khóa",
      "Quá trình chuyển từ mô hình ER sang mô hình quan hệ"
    ],
    "answer": "B"
  },
  {
    "id": "B5-9",
    "bankCh": 5,
    "no": 9,
    "chapter": "5",
    "group": "NORM",
    "question": "Phát biểu nào sau đây về việc chuẩn hóa là ĐÚNG?",
    "options": [
      "Mọi lược đồ bắt buộc phải được chuẩn hóa tới 5NF",
      "Người thiết kế không nhất thiết phải chuẩn hóa tới dạng chuẩn cao nhất có thể; mức cần thiết tùy vào yêu cầu thực tế",
      "Chuẩn hóa càng cao thì hiệu năng truy vấn luôn càng tốt",
      "Chuẩn hóa chỉ áp dụng cho mô hình mạng và phân cấp"
    ],
    "answer": "B"
  },
  {
    "id": "B5-10",
    "bankCh": 5,
    "no": 10,
    "chapter": "5",
    "group": "NORM",
    "question": "Mục tiêu nào sau đây KHÔNG phải là mục đích của việc chuẩn hóa dữ liệu?",
    "options": [
      "Giảm thiểu dư thừa dữ liệu được lưu trữ",
      "Giảm thiểu các bất thường khi thêm, xóa, sửa dữ liệu",
      "Ngăn khả năng sinh ra các bộ dữ liệu giả khi thực hiện phép kết",
      "Giảm số lượng phép Join cần dùng trong câu truy vấn"
    ],
    "answer": "D",
    "explanation": "Chuẩn hóa tách bảng nên thường làm tăng số phép Join; đây là cái giá phải trả, không phải mục tiêu."
  },
  {
    "id": "B5-11",
    "bankCh": 5,
    "no": 11,
    "chapter": "5",
    "group": "NORM",
    "question": "Một quan hệ được xem là có cấu trúc tốt (well-structured relation) khi:",
    "options": [
      "Không chứa bất kỳ giá trị NULL nào",
      "Có số thuộc tính ít nhất có thể",
      "Có mức dư thừa dữ liệu tối thiểu và cho phép thêm, sửa, xóa dữ liệu mà không phát sinh lỗi hay mâu thuẫn",
      "Chỉ có duy nhất một khóa dự tuyển"
    ],
    "answer": "C"
  },
  {
    "id": "B5-12",
    "bankCh": 5,
    "no": 12,
    "chapter": "5",
    "group": "NORM",
    "question": "Ý nghĩa của phụ thuộc hàm X → Y là:",
    "options": [
      "Mỗi giá trị của Y xác định duy nhất một giá trị của X",
      "Mỗi giá trị của X xác định duy nhất một giá trị của Y",
      "X và Y luôn có cùng số bộ dữ liệu",
      "X và Y phải cùng thuộc khóa chính"
    ],
    "answer": "B"
  },
  {
    "id": "B5-13",
    "bankCh": 5,
    "no": 13,
    "chapter": "5",
    "group": "NORM",
    "question": "Định nghĩa hình thức của X → Y trên quan hệ R là: với hai bộ bất kỳ t<sub>1</sub>, t<sub>2</sub> ∈ r(R),",
    "options": [
      "Nếu t<sub>1</sub>[X] = t<sub>2</sub>[X] thì t<sub>1</sub>[Y] = t<sub>2</sub>[Y]",
      "Nếu t<sub>1</sub>[Y] = t<sub>2</sub>[Y] thì t<sub>1</sub>[X] = t<sub>2</sub>[X]",
      "Nếu t<sub>1</sub>[X] ≠ t<sub>2</sub>[X] thì t<sub>1</sub>[Y] ≠ t<sub>2</sub>[Y]",
      "t<sub>1</sub>[X] = t<sub>2</sub>[X] và t<sub>1</sub>[Y] = t<sub>2</sub>[Y] với mọi t<sub>1</sub>, t<sub>2</sub>"
    ],
    "answer": "A"
  },
  {
    "id": "B5-14",
    "bankCh": 5,
    "no": 14,
    "chapter": "5",
    "group": "NORM",
    "question": "Nếu K là một khóa của quan hệ R thì phát biểu nào đúng?",
    "options": [
      "K chỉ xác định được các thuộc tính không khóa",
      "K xác định hàm mọi thuộc tính của R, vì không tồn tại hai bộ phân biệt có cùng giá trị trên K",
      "K không được phép xuất hiện ở vế trái của phụ thuộc hàm nào",
      "K luôn gồm đúng một thuộc tính"
    ],
    "answer": "B"
  },
  {
    "id": "B5-15",
    "bankCh": 5,
    "no": 15,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho quan hệ R(<u>MaSV</u>, <u>MaMH</u>, TenSV, TenMH, Diem). Phụ thuộc hàm nào là phụ thuộc hàm đầy đủ (full/direct functional dependency) vào khóa chính?",
    "options": [
      "MaSV → TenSV",
      "MaMH → TenMH",
      "MaSV → Diem",
      "{MaSV, MaMH} → Diem"
    ],
    "answer": "D",
    "explanation": "Diem phụ thuộc vào toàn bộ khóa; bỏ bớt bất kỳ thuộc tính nào của khóa đều không còn xác định được Diem."
  },
  {
    "id": "B5-16",
    "bankCh": 5,
    "no": 16,
    "chapter": "5",
    "group": "NORM",
    "question": "Vẫn với quan hệ R(<u>MaSV</u>, <u>MaMH</u>, TenSV, TenMH, Diem), phụ thuộc hàm nào sau đây KHÔNG phải là phụ thuộc bộ phận (partial dependency)?",
    "options": [
      "MaSV → TenSV",
      "{MaSV, MaMH} → Diem",
      "MaMH → TenMH",
      "Cả ba câu trên đều là phụ thuộc bộ phận"
    ],
    "answer": "B"
  },
  {
    "id": "B5-17",
    "bankCh": 5,
    "no": 17,
    "chapter": "5",
    "group": "NORM",
    "question": "X → A được gọi là phụ thuộc hàm đầy đủ khi:",
    "options": [
      "Tồn tại Y ⊂ X sao cho Y → A",
      "Tồn tại X ⊂ Y sao cho Y → A",
      "Không tồn tại Y ⊂ X sao cho Y → A",
      "Không tồn tại X ⊂ Y sao cho Y → A"
    ],
    "answer": "C",
    "explanation": "Vế trái phải là tối giản: không tập con thực sự nào của X còn xác định được A."
  },
  {
    "id": "B5-18",
    "bankCh": 5,
    "no": 18,
    "chapter": "5",
    "group": "NORM",
    "question": "Trong quan hệ CATSI(MaCaSi, TenCaSi, LoaiHinh, NoiSinh, MaBauSo, ThuLao) với khóa chính MaCaSi, ta có MaCaSi → MaBauSo và MaBauSo → ThuLao, còn MaBauSo không phải khóa dự tuyển. Quan hệ giữa MaCaSi và ThuLao được gọi là gì?",
    "options": [
      "Phụ thuộc hàm đầy đủ",
      "Phụ thuộc bộ phận",
      "Phụ thuộc bắc cầu (indirect / transitive dependency)",
      "Phụ thuộc đa trị"
    ],
    "answer": "C"
  },
  {
    "id": "B5-19",
    "bankCh": 5,
    "no": 19,
    "chapter": "5",
    "group": "NORM",
    "question": "Khi cần nhiều hơn một thuộc tính kết hợp lại mới xác định được giá trị của một thuộc tính khác, tổ hợp đó được gọi là:",
    "options": [
      "Superkey",
      "Composite determinant",
      "Prime attribute",
      "Multivalued attribute"
    ],
    "answer": "B"
  },
  {
    "id": "B5-20",
    "bankCh": 5,
    "no": 20,
    "chapter": "5",
    "group": "NORM",
    "question": "Phát biểu nào sau đây về Armstrong's inference rules là SAI?",
    "options": [
      "(Reflexive) Nếu Y ⊆ X thì X → Y",
      "(Augmentation) Nếu X → Y thì XZ → YZ",
      "(Transitive) Nếu X → Y và Y → Z thì X → Z",
      "(Augmentation) Nếu XZ → YZ thì X → Y"
    ],
    "answer": "D",
    "explanation": "Luật bổ sung chỉ đúng theo một chiều."
  },
  {
    "id": "B5-21",
    "bankCh": 5,
    "no": 21,
    "chapter": "5",
    "group": "NORM",
    "question": "Phát biểu nào sau đây KHÔNG thuộc nhóm additional inference rules hữu ích?",
    "options": [
      "(Decomposition) Nếu X → YZ thì X → Y và X → Z",
      "(Union) Nếu X → Y và X → Z thì X → YZ",
      "(Symmetry) Nếu X → Y thì Y → X",
      "(Pseudotransitivity) Nếu X → Y và WY → Z thì WX → Z"
    ],
    "answer": "C"
  },
  {
    "id": "B5-22",
    "bankCh": 5,
    "no": 22,
    "chapter": "5",
    "group": "NORM",
    "question": "Phát biểu nào sau đây là ĐÚNG về ba luật suy diễn IR1, IR2, IR3?",
    "options": [
      "Ba luật này chỉ áp dụng được cho quan hệ ở dạng chuẩn BCNF",
      "Các luật bổ sung (Decomposition, Union, Pseudotransitivity) đều có thể suy ra từ IR1, IR2, IR3 – đây là tính đầy đủ (completeness)",
      "Ba luật này chỉ dùng để tìm khóa, không dùng để tính bao đóng",
      "Ba luật này chưa đủ, cần thêm luật Symmetry mới đầy đủ"
    ],
    "answer": "B"
  },
  {
    "id": "B5-23",
    "bankCh": 5,
    "no": 23,
    "chapter": "5",
    "group": "NORM",
    "question": "Phân biệt F<sup>+</sup> và X<sup>+</sup>: phát biểu nào ĐÚNG?",
    "options": [
      "F<sup>+</sup> là tập tất cả các phụ thuộc hàm suy ra được từ F; X<sup>+</sup> là tập tất cả các thuộc tính được xác định hàm bởi X",
      "F<sup>+</sup> là tập thuộc tính, X<sup>+</sup> là tập phụ thuộc hàm",
      "F<sup>+</sup> và X<sup>+</sup> là hai ký hiệu của cùng một khái niệm",
      "X<sup>+</sup> chỉ chứa các thuộc tính xuất hiện ở vế phải của các phụ thuộc hàm trong F"
    ],
    "answer": "A"
  },
  {
    "id": "B5-24",
    "bankCh": 5,
    "no": 24,
    "chapter": "5",
    "group": "NORM",
    "question": "Phát biểu nào sau đây về bao đóng X<sup>+</sup> là ĐÚNG?",
    "options": [
      "X<sup>+</sup> luôn chứa chính các thuộc tính của X và mọi thuộc tính suy ra được từ X dựa trên F",
      "Nếu Y ⊂ X thì luôn có Y<sup>+</sup> = X<sup>+</sup>",
      "X<sup>+</sup> không bao giờ chứa các thuộc tính trong X",
      "X<sup>+</sup> chỉ tính được khi X là khóa của quan hệ"
    ],
    "answer": "A"
  },
  {
    "id": "B5-25",
    "bankCh": 5,
    "no": 25,
    "chapter": "5",
    "group": "NORM",
    "question": "Thuật toán tính X<sup>+</sup> (Algorithm 16.1) dừng lại khi nào?",
    "options": [
      "Khi đã duyệt hết mọi phụ thuộc hàm trong F đúng một lần",
      "Khi một vòng lặp không bổ sung thêm được thuộc tính nào, tức X<sup>+</sup> = oldX<sup>+</sup>",
      "Khi X<sup>+</sup> chứa đủ tất cả thuộc tính của R",
      "Khi X<sup>+</sup> chứa một khóa dự tuyển"
    ],
    "answer": "B"
  },
  {
    "id": "B5-26",
    "bankCh": 5,
    "no": 26,
    "chapter": "5",
    "group": "NORM",
    "question": "Hai tập phụ thuộc hàm F và G được gọi là tương đương khi:",
    "options": [
      "F và G có cùng số lượng phụ thuộc hàm",
      "F ⊆ G hoặc G ⊆ F",
      "F<sup>+</sup> = G<sup>+</sup>, tức F phủ G và G phủ F",
      "F và G có cùng tập thuộc tính ở vế trái"
    ],
    "answer": "C"
  },
  {
    "id": "B5-27",
    "bankCh": 5,
    "no": 27,
    "chapter": "5",
    "group": "NORM",
    "question": "Điều kiện nào sau đây KHÔNG nằm trong định nghĩa tập phụ thuộc hàm tối thiểu (minimal set)?",
    "options": [
      "Mọi phụ thuộc hàm trong F đều có vế phải chỉ gồm một thuộc tính",
      "Không thể loại bỏ bất kỳ phụ thuộc hàm nào khỏi F mà vẫn thu được tập tương đương",
      "Không thể thay X → A bằng Y → A với Y ⊂ X mà vẫn thu được tập tương đương",
      "Mọi phụ thuộc hàm trong F đều có vế trái chỉ gồm một thuộc tính"
    ],
    "answer": "D"
  },
  {
    "id": "B5-28",
    "bankCh": 5,
    "no": 28,
    "chapter": "5",
    "group": "NORM",
    "question": "Phát biểu nào sau đây về tập tối thiểu là ĐÚNG?",
    "options": [
      "Mỗi tập phụ thuộc hàm có đúng một tập tối thiểu tương đương duy nhất",
      "Mọi tập phụ thuộc hàm đều có tập tối thiểu tương đương, và có thể có nhiều tập tối thiểu khác nhau",
      "Chỉ những tập phụ thuộc hàm ở dạng chuẩn BCNF mới có tập tối thiểu",
      "Tập tối thiểu luôn có ít phụ thuộc hàm hơn tập ban đầu"
    ],
    "answer": "B"
  },
  {
    "id": "B5-29",
    "bankCh": 5,
    "no": 29,
    "chapter": "5",
    "group": "NORM",
    "question": "Thứ tự đúng các bước của thuật toán tìm minimal cover (Algorithm 16.2) là:",
    "options": [
      "Tách vế phải thành đơn thuộc tính → rút gọn thuộc tính dư ở vế trái → loại bỏ phụ thuộc hàm dư thừa",
      "Loại bỏ phụ thuộc hàm dư thừa → tách vế phải → rút gọn vế trái",
      "Rút gọn vế trái → loại bỏ phụ thuộc hàm dư thừa → tách vế phải",
      "Tách vế trái thành đơn thuộc tính → gộp vế phải → loại bỏ dư thừa"
    ],
    "answer": "A"
  },
  {
    "id": "B5-30",
    "bankCh": 5,
    "no": 30,
    "chapter": "5",
    "group": "NORM",
    "question": "Bao đóng {A, B}<sup>+</sup> là:",
    "options": [
      "{A, B, C}",
      "{A, B, C, E}",
      "{A, B, C, D, E}",
      "{A, B}"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: R(A, B, C, D, E) với F = {(1) AB → C, (2) CD → E, (3) DE → B}",
    "explanation": "AB → C cho thêm C; không có D nên không dùng được (2) và (3)."
  },
  {
    "id": "B5-31",
    "bankCh": 5,
    "no": 31,
    "chapter": "5",
    "group": "NORM",
    "question": "Bao đóng {A, B, D}<sup>+</sup> là:",
    "options": [
      "{A, B, C}",
      "{A, B, C, E}",
      "{A, B, C, D, E}",
      "{A, B, D}"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: R(A, B, C, D, E) với F = {(1) AB → C, (2) CD → E, (3) DE → B}",
    "explanation": "ABD → ABCD → ABCDE."
  },
  {
    "id": "B5-32",
    "bankCh": 5,
    "no": 32,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E) và F = {AB → CD, A → C, C → D, D → E}. Tập phụ thuộc hàm tối thiểu tương đương với F là:",
    "options": [
      "{AB → C, AB → D, C → D, D → E}",
      "{A → C, A → D, C → D, D → E}",
      "{A → C, C → D, D → E}",
      "{AB → CD, A → C, D → E}"
    ],
    "answer": "C",
    "explanation": "(a) Tách vế phải: AB → C, AB → D, A → C, C → D, D → E. (b) Rút gọn vế trái: A<sup>+</sup> = {A, C, D, E} chứa cả C và D, nên B dư ở cả hai ⇒ còn A → C, A → D. (c) Loại phụ thuộc dư: A → D suy được từ A → C và C → D ⇒ bỏ. (d) Kết quả: {A → C, C → D, D → E}."
  },
  {
    "id": "B5-33",
    "bankCh": 5,
    "no": 33,
    "chapter": "5",
    "group": "NORM",
    "question": "Bao đóng của thuộc tính A là:",
    "options": [
      "{A, B, D}",
      "{A, B, D, E}",
      "{A, B, C, D, E}",
      "{A, B}"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: R(A, B, C, D, E) với F = {A → BD, BE → C, D → E, C → A}",
    "explanation": "A → ABD → ABDE (do D → E) → ABCDE (do BE → C)."
  },
  {
    "id": "B5-34",
    "bankCh": 5,
    "no": 34,
    "chapter": "5",
    "group": "NORM",
    "question": "Tập các khóa dự tuyển của R là:",
    "options": [
      "{A}, {C}",
      "{A}, {BD}, {BE}",
      "{A}, {C}, {BD}, {BE}",
      "{A}, {C}, {D}, {E}"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: R(A, B, C, D, E) với F = {A → BD, BE → C, D → E, C → A}",
    "explanation": "A<sup>+</sup> = R; C<sup>+</sup> = C, A, B, D, E = R; B<sup>+</sup> = B, D<sup>+</sup> = DE, E<sup>+</sup> = E đều thiếu; BD<sup>+</sup> = B, D, E, C, A = R; BE<sup>+</sup> = B, E, C, A, D = R; DE<sup>+</sup> = DE thiếu. Vậy có 4 khóa dự tuyển tối giản."
  },
  {
    "id": "B5-35",
    "bankCh": 5,
    "no": 35,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F, G, H) và F = {A → B, B → C, CD → E, AE → F, F → G}. Phụ thuộc hàm nào sau đây suy ra được từ F?",
    "options": [
      "ACD → E",
      "ABD → F",
      "AD → G",
      "Tất cả đều đúng"
    ],
    "answer": "D",
    "explanation": "AD<sup>+</sup> = A, D, B, C, E, F, G nên AD → G đúng; hai câu còn lại có vế trái chứa AD nên càng đúng."
  },
  {
    "id": "B5-36",
    "bankCh": 5,
    "no": 36,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E) và F = {AB → CE, B → D, D → A}. Phụ thuộc hàm nào KHÔNG suy ra được từ F?",
    "options": [
      "B → E",
      "AB → A",
      "BC → DE",
      "AD → CE"
    ],
    "answer": "D",
    "explanation": "AD<sup>+</sup> = {A, D} (thiếu B nên không kích hoạt được AB → CE). Trong khi B<sup>+</sup> = {A, B, C, D, E}."
  },
  {
    "id": "B5-37",
    "bankCh": 5,
    "no": 37,
    "chapter": "5",
    "group": "NORM",
    "question": "Phân biệt Superkey và Key của quan hệ R:",
    "options": [
      "Superkey là tập thuộc tính xác định duy nhất mỗi bộ; Key là superkey tối giản – bỏ đi bất kỳ thuộc tính nào cũng không còn là superkey",
      "Key là tập thuộc tính xác định duy nhất mỗi bộ; Superkey là Key tối giản",
      "Superkey luôn chỉ gồm một thuộc tính, còn Key gồm nhiều thuộc tính",
      "Superkey và Key là hai tên gọi của cùng một khái niệm"
    ],
    "answer": "A"
  },
  {
    "id": "B5-38",
    "bankCh": 5,
    "no": 38,
    "chapter": "5",
    "group": "NORM",
    "question": "Prime attribute và nonprime attribute được định nghĩa như thế nào?",
    "options": [
      "Prime attribute là thuộc tính thuộc về ít nhất một khóa dự tuyển; nonprime attribute không thuộc bất kỳ khóa dự tuyển nào",
      "Prime attribute là thuộc tính thuộc khóa chính; mọi thuộc tính còn lại là nonprime",
      "Prime attribute là thuộc tính có kiểu dữ liệu số nguyên tố",
      "Prime attribute là thuộc tính xuất hiện ở vế phải của mọi phụ thuộc hàm"
    ],
    "answer": "A",
    "explanation": "Lưu ý: định nghĩa dựa trên mọi khóa dự tuyển chứ không chỉ khóa chính."
  },
  {
    "id": "B5-39",
    "bankCh": 5,
    "no": 39,
    "chapter": "5",
    "group": "NORM",
    "question": "Hai tính chất quan trọng của một phép phân rã là gì, và tính chất nào không được phép hy sinh?",
    "options": [
      "Bảo toàn phụ thuộc hàm và giảm số bảng; không được hy sinh việc giảm số bảng",
      "Kết không mất mát thông tin (non-additive/lossless join) và bảo toàn phụ thuộc hàm; không được hy sinh tính kết không mất mát",
      "Kết không mất mát và bảo toàn phụ thuộc hàm; không được hy sinh việc bảo toàn phụ thuộc hàm",
      "Giảm NULL và giảm dư thừa; không được hy sinh việc giảm NULL"
    ],
    "answer": "B"
  },
  {
    "id": "B5-40",
    "bankCh": 5,
    "no": 40,
    "chapter": "5",
    "group": "NORM",
    "question": "Ghép đúng vai trò của từng dạng chuẩn:",
    "options": [
      "1NF khử phụ thuộc bắc cầu; 2NF khử phụ thuộc bộ phận; 3NF khử thuộc tính đa trị",
      "1NF loại bỏ thuộc tính đa trị/tổ hợp; 2NF khử phụ thuộc bộ phận; 3NF khử phụ thuộc bắc cầu; BCNF cho quan hệ chuẩn hóa tốt",
      "2NF khử phụ thuộc bắc cầu; 3NF khử phụ thuộc bộ phận",
      "BCNF khử phụ thuộc đa trị; 4NF khử phụ thuộc bộ phận"
    ],
    "answer": "B"
  },
  {
    "id": "B5-41",
    "bankCh": 5,
    "no": 41,
    "chapter": "5",
    "group": "NORM",
    "question": "Để một quan hệ thỏa dạng chuẩn 1 (1NF), điều kiện nào phải được đảm bảo?",
    "options": [
      "Quan hệ được phép chứa thuộc tính tổ hợp hoặc thuộc tính đa trị",
      "Mỗi ô giao giữa một hàng và một cột chỉ chứa đúng một giá trị nguyên tử; không có thuộc tính tổ hợp, đa trị hay quan hệ lồng nhau",
      "Quan hệ được phép lồng một quan hệ khác bên trong",
      "Quan hệ không được chứa bất kỳ giá trị NULL nào"
    ],
    "answer": "B"
  },
  {
    "id": "B5-42",
    "bankCh": 5,
    "no": 42,
    "chapter": "5",
    "group": "NORM",
    "question": "Định nghĩa tổng quát của dạng chuẩn 2 (xét mọi khóa) là:",
    "options": [
      "Mọi thuộc tính không khóa đều không phụ thuộc hàm bộ phận vào bất kỳ khóa nào của R",
      "Mọi thuộc tính đều phụ thuộc đầy đủ vào khóa chính",
      "Không tồn tại phụ thuộc bắc cầu vào khóa chính",
      "Mọi phụ thuộc hàm đều có vế trái là siêu khóa"
    ],
    "answer": "A"
  },
  {
    "id": "B5-43",
    "bankCh": 5,
    "no": 43,
    "chapter": "5",
    "group": "NORM",
    "question": "Định nghĩa tổng quát của dạng chuẩn 3 (xét mọi khóa): R ở 3NF nếu với mọi phụ thuộc hàm X → A thỏa trong R thì:",
    "options": [
      "X là siêu khóa của R",
      "A là thuộc tính khóa (prime) của R",
      "X là siêu khóa của R, hoặc A là thuộc tính khóa của R",
      "X là siêu khóa của R và A là thuộc tính khóa của R"
    ],
    "answer": "C"
  },
  {
    "id": "B5-44",
    "bankCh": 5,
    "no": 44,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho EMP(SSN, Emp#, Salary) với SSN → Emp#, Emp# → Salary, trong đó Emp# là một khóa dự tuyển. Nhận định nào ĐÚNG?",
    "options": [
      "Có phụ thuộc bắc cầu nên quan hệ vi phạm 3NF",
      "Có dạng bắc cầu nhưng không vi phạm 3NF, vì Emp# là khóa dự tuyển",
      "Quan hệ vi phạm 2NF vì có hai khóa",
      "Quan hệ vi phạm 1NF"
    ],
    "answer": "B",
    "explanation": "Bắc cầu X → Y → Z chỉ là vấn đề khi Y không phải khóa dự tuyển."
  },
  {
    "id": "B5-45",
    "bankCh": 5,
    "no": 45,
    "chapter": "5",
    "group": "NORM",
    "question": "Định nghĩa của Boyce–Codd Normal Form (BCNF) là:",
    "options": [
      "Với mọi phụ thuộc hàm X → A thỏa trong R, X phải là siêu khóa của R",
      "Với mọi phụ thuộc hàm X → A, A phải là thuộc tính khóa",
      "Không tồn tại phụ thuộc bộ phận nào trong R",
      "Không tồn tại phụ thuộc đa trị nào trong R"
    ],
    "answer": "A"
  },
  {
    "id": "B5-46",
    "bankCh": 5,
    "no": 46,
    "chapter": "5",
    "group": "NORM",
    "question": "Quan hệ TEACH(Student, Course, Instructor) với FD1: {Student, Course} → Instructor và FD2: Instructor → Course. Nhận định nào ĐÚNG?",
    "options": [
      "Quan hệ đã ở BCNF vì {Student, Course} là khóa",
      "Quan hệ ở 3NF nhưng không ở BCNF, vì Instructor không phải siêu khóa; mọi cách phân rã BCNF đều làm mất FD1",
      "Quan hệ vi phạm 2NF vì có phụ thuộc bộ phận",
      "Quan hệ vi phạm 1NF"
    ],
    "answer": "B",
    "explanation": "Course là thuộc tính khóa nên FD2 không vi phạm 3NF; cách phân rã được ưu tiên là {Instructor, Course} và {Instructor, Student} vì không sinh bộ giả khi kết."
  },
  {
    "id": "B5-47",
    "bankCh": 5,
    "no": 47,
    "chapter": "5",
    "group": "NORM",
    "question": "Quan hệ giữa các dạng chuẩn là:",
    "options": [
      "BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF",
      "1NF ⊂ 2NF ⊂ 3NF ⊂ BCNF",
      "3NF và BCNF là hai dạng chuẩn độc lập, không bao hàm nhau",
      "2NF ⊂ BCNF ⊂ 3NF"
    ],
    "answer": "A",
    "explanation": "Mọi quan hệ BCNF đều là 3NF, mọi 3NF đều là 2NF, nhưng chiều ngược lại không đúng."
  },
  {
    "id": "B5-48",
    "bankCh": 5,
    "no": 48,
    "chapter": "5",
    "group": "NORM",
    "question": "Dạng chuẩn 4 (4NF) và dạng chuẩn 5 (5NF) dựa trên khái niệm nào?",
    "options": [
      "4NF dựa trên phụ thuộc hàm đầy đủ; 5NF dựa trên phụ thuộc bắc cầu",
      "4NF dựa trên phụ thuộc đa trị (MVD); 5NF dựa trên phụ thuộc kết (join dependency)",
      "4NF dựa trên siêu khóa; 5NF dựa trên khóa ngoại",
      "Cả hai đều dựa trên phụ thuộc bộ phận"
    ],
    "answer": "B",
    "explanation": "Phụ thuộc kết rất khó phát hiện trong thực tế nên 5NF hiếm khi được áp dụng."
  },
  {
    "id": "B5-49",
    "bankCh": 5,
    "no": 49,
    "chapter": "5",
    "group": "NORM",
    "question": "Một quan hệ đã ở 1NF thì luôn luôn ở 2NF khi:",
    "options": [
      "Quan hệ chỉ có đúng hai thuộc tính",
      "Chỉ có một khóa và khóa đó chỉ gồm một thuộc tính",
      "Mọi khóa dự tuyển đều chỉ gồm một thuộc tính",
      "Tất cả các trường hợp trên đều đúng"
    ],
    "answer": "D",
    "explanation": "Khi mọi khóa đều đơn thuộc tính thì không thể tồn tại phụ thuộc bộ phận."
  },
  {
    "id": "B5-50",
    "bankCh": 5,
    "no": 50,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho trạng thái của quan hệ R(A, B, C) như sau:",
    "options": [
      "{A, B} và {A, C} đều là khóa của R",
      "{A} không phụ thuộc hàm vào {B, C}",
      "{C} phụ thuộc hàm vào {B}",
      "Tất cả các phát biểu trên đều đúng"
    ],
    "answer": "D",
    "ask": "Phát biểu nào sau đây ĐÚNG?",
    "table": {
      "head": [
        "A",
        "B",
        "C"
      ],
      "rows": [
        [
          "a1",
          "b1",
          "c1"
        ],
        [
          "a2",
          "b1",
          "c1"
        ],
        [
          "a2",
          "b2",
          "c2"
        ],
        [
          "a3",
          "b2",
          "c2"
        ]
      ]
    },
    "explanation": "(a) A, B, C đứng riêng đều có giá trị lặp nên không là siêu khóa; các cặp (A, B) và (A, C) đều phân biệt trên cả 4 bộ ⇒ là khóa tối giản. (b) (b1, c1) ứng với cả a1 và a2 ⇒ BC ↛ A. (c) b1 luôn đi với c1, b2 luôn đi với c2 ⇒ B → C."
  },
  {
    "id": "B5-51",
    "bankCh": 5,
    "no": 51,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) và F = {A → D, C → AF, AB → EC}. Tập nào sau đây là một khóa dự tuyển của R?",
    "options": [
      "{A, B, C}",
      "{B, C}",
      "{A, C}",
      "{C, D}"
    ],
    "answer": "B",
    "explanation": "Phân loại: UL = {B} (chỉ ở vế trái); UR = {D, E, F} (chỉ ở vế phải); UB = {A, C}. B<sup>+</sup> = {B} chưa đủ ⇒ ghép thêm tập con của UB. {A, B}<sup>+</sup> = A, B, D, E, C, F = R ⇒ khóa dự tuyển. {B, C}<sup>+</sup> = B, C, A, F, D, E = R ⇒ khóa dự tuyển. {A, C}<sup>+</sup> = A, C, D, F – thiếu B, E ⇒ không phải khóa. {A, B, C} là siêu khóa nhưng không tối giản. Vậy R có hai khóa dự tuyển {A, B} và {B, C}; trong các phương án chỉ có {B, C} là khóa."
  },
  {
    "id": "B5-52",
    "bankCh": 5,
    "no": 52,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) và F = {A → B, CD → A, BC → D, AE → F, CE → D}. Khóa dự tuyển của R là:",
    "options": [
      "{C, E}",
      "{B, C, E}",
      "{C, D, E}",
      "{A, D, E}"
    ],
    "answer": "A",
    "explanation": "UL = {C, E}, UR = {F}, UB = {A, B, D}. {C, E}<sup>+</sup> = C, E, D (CE → D), A (CD → A), B (A → B), F (AE → F) = R. Vì UL<sup>+</sup> = R nên {C, E} là khóa duy nhất."
  },
  {
    "id": "B5-53",
    "bankCh": 5,
    "no": 53,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) với AB → EF, A → C, B → D. Dạng chuẩn cao nhất mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "A",
    "explanation": "Khóa duy nhất là {A, B}. Các thuộc tính không khóa C và D chỉ phụ thuộc vào một phần của khóa (A → C, B → D) ⇒ phụ thuộc bộ phận ⇒ vi phạm 2NF."
  },
  {
    "id": "B5-54",
    "bankCh": 5,
    "no": 54,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) với AB → EFD, EF → A, D → C. Dạng chuẩn cao nhất mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "B",
    "explanation": "Khóa: {A, B} và {B, E, F}; thuộc tính khóa = A, B, E, F; không khóa = C, D. Không có phụ thuộc bộ phận ⇒ đạt 2NF. Nhưng D → C với D không phải siêu khóa và C không phải thuộc tính khóa ⇒ vi phạm 3NF."
  },
  {
    "id": "B5-55",
    "bankCh": 5,
    "no": 55,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) với AB → EFDC, EF → A. Dạng chuẩn cao nhất mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "C",
    "explanation": "Khóa: {A, B}, {B, E, F}. EF → A có A là thuộc tính khóa nên vẫn thỏa 3NF, nhưng EF không phải siêu khóa ⇒ vi phạm BCNF."
  },
  {
    "id": "B5-56",
    "bankCh": 5,
    "no": 56,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) với AD → B, AB → E, C → D, B → C, AC → F. Dạng chuẩn cao nhất mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "C",
    "explanation": "UL = {A}, A<sup>+</sup> = {A}; các khóa là {A, B}, {A, C}, {A, D}. Thuộc tính không khóa: E, F – đều phụ thuộc đầy đủ ⇒ 2NF. C → D và B → C có vế phải là thuộc tính khóa ⇒ vẫn thỏa 3NF, nhưng vế trái không phải siêu khóa ⇒ vi phạm BCNF."
  },
  {
    "id": "B5-57",
    "bankCh": 5,
    "no": 57,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) với A → B, C → AD, AF → CE. Dạng chuẩn cao nhất mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "A",
    "explanation": "UL = {F}; khóa là {A, F} và {C, F}. A → B với A là tập con thực sự của khóa {A, F} và B không phải thuộc tính khóa ⇒ phụ thuộc bộ phận ⇒ vi phạm 2NF."
  },
  {
    "id": "B5-58",
    "bankCh": 5,
    "no": 58,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D) với FD1: A → BCD, FD2: BC → AD, FD3: D → B. Dạng chuẩn tổng quát cao nhất (xét mọi khóa) mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "C",
    "explanation": "Khóa: {A} và {B, C}; thuộc tính khóa = A, B, C; không khóa = D. Không có phụ thuộc bộ phận (mọi khóa đơn hoặc D phụ thuộc đầy đủ) ⇒ 2NF. D → B có B là thuộc tính khóa ⇒ thỏa 3NF, nhưng D không phải siêu khóa ⇒ vi phạm BCNF."
  },
  {
    "id": "B5-59",
    "bankCh": 5,
    "no": 59,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E) với FD1: A → BCDE, FD2: CD → ABE, FD3: E → C. Dạng chuẩn tổng quát cao nhất mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "C",
    "explanation": "A<sup>+</sup> = R, {C, D}<sup>+</sup> = R, {D, E}<sup>+</sup> = D, E, C, A, B = R ⇒ khóa: {A}, {C, D}, {D, E}; thuộc tính khóa = A, C, D, E; không khóa = B. Không có phụ thuộc bộ phận ⇒ 2NF. E → C có C là thuộc tính khóa ⇒ thỏa 3NF, nhưng E không phải siêu khóa ⇒ vi phạm BCNF."
  },
  {
    "id": "B5-60",
    "bankCh": 5,
    "no": 60,
    "chapter": "5",
    "group": "NORM",
    "question": "Khóa của R là:",
    "options": [
      "{A, B}",
      "{A, D}",
      "{A, B, D}",
      "{B, D, H}"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: R = {A, B, C, D, E, F, G, H, I, J} và F = {AB → C, BD → EF, AD → GH, A → I, H → J}",
    "explanation": "UL = {A, B, D} (chỉ xuất hiện ở vế trái) nên phải nằm trong mọi khóa. {A, B, D}<sup>+</sup> = A, B, D, C, E, F, G, H, I, J = R ⇒ đây là khóa duy nhất."
  },
  {
    "id": "B5-61",
    "bankCh": 5,
    "no": 61,
    "chapter": "5",
    "group": "NORM",
    "question": "Dạng chuẩn cao nhất mà R đạt được là:",
    "options": [
      "1NF",
      "2NF",
      "3NF",
      "BCNF"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: R = {A, B, C, D, E, F, G, H, I, J} và F = {AB → C, BD → EF, AD → GH, A → I, H → J}",
    "explanation": "Tồn tại phụ thuộc bộ phận: A → I, AB → C, BD → EF, AD → GH đều có vế trái là tập con thực sự của khóa {A, B, D} trong khi I, C, E, F, G, H đều là thuộc tính không khóa ⇒ vi phạm 2NF."
  },
  {
    "id": "B5-62",
    "bankCh": 5,
    "no": 62,
    "chapter": "5",
    "group": "NORM",
    "question": "Trong thuật toán phân rã về BCNF (Algorithm 16.5), khi tìm được phụ thuộc hàm X → Y vi phạm BCNF trong quan hệ Q, ta thay Q bằng:",
    "options": [
      "(Q − X) và (X ∪ Y)",
      "(Q − Y) và (X ∪ Y)",
      "(Q − X − Y) và (X ∪ Y)",
      "(Q ∪ X) và (Q − Y)"
    ],
    "answer": "B"
  },
  {
    "id": "B5-63",
    "bankCh": 5,
    "no": 63,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho R(A, B, C, D, E, F) và FD1: A → B, FD2: C → AD, FD3: AF → CE. Phân rã R về BCNF ta được:",
    "options": [
      "R<sub>1</sub>(A, B), R<sub>2</sub>(A, C, D), R<sub>3</sub>(A, C, E, F)",
      "R<sub>1</sub>(A, B), R<sub>2</sub>(C, D), R<sub>3</sub>(A, C), R<sub>4</sub>(C, E, F)",
      "R<sub>1</sub>(A, B), R<sub>2</sub>(C, D), R<sub>3</sub>(A, C, E, F)",
      "R<sub>1</sub>(A, B), R<sub>2</sub>(A, C, D), R<sub>3</sub>(A, E), R<sub>4</sub>(A, F, C)"
    ],
    "answer": "B",
    "explanation": "Bước 1 – Tìm khóa: {A, F}<sup>+</sup> = R, {C, F}<sup>+</sup> = R; thuộc tính khóa = A, C, F. Bước 2 – Kiểm tra BCNF: A → B (A không là siêu khóa ⇒ vi phạm); C → AD (C không là siêu khóa ⇒ vi phạm); AF → CE (AF là khóa ⇒ đạt). Bước 3 – Phân rã: tách theo A → B: R<sub>1</sub>(A, B) và R'(A, C, D, E, F); trong R' tách tiếp theo C → A và C → D: R<sub>2</sub>(C, D), R<sub>3</sub>(A, C), R<sub>4</sub>(C, E, F). Vì sao không chọn A? Trong R<sub>3</sub>(A, C, E, F) vẫn còn C → A với C không phải siêu khóa của quan hệ đó ⇒ chưa đạt BCNF."
  },
  {
    "id": "B5-64",
    "bankCh": 5,
    "no": 64,
    "chapter": "5",
    "group": "NORM",
    "question": "Cho quan hệ R(BookID, Library, LibraryAddress, Copies, Title) với FD1: BookID → Title; FD2: Library → LibraryAddress; FD3: {BookID, Library} → Copies. Quan hệ nào sau đây KHÔNG xuất hiện trong kết quả phân rã về BCNF?",
    "options": [
      "R<sub>1</sub>(<u>BookID</u>, Title)",
      "R<sub>2</sub>(<u>Library</u>, LibraryAddress)",
      "R<sub>3</sub>(<u>BookID</u>, <u>Library</u>, Copies)",
      "R<sub>4</sub>(<u>Title</u>, Copies)"
    ],
    "answer": "D",
    "explanation": "Khóa của R là {BookID, Library}. FD1 và FD2 đều vi phạm BCNF nên được tách ra thành R<sub>1</sub> và R<sub>2</sub>; phần còn lại là R<sub>3</sub>. Không có phụ thuộc hàm nào giữa Title và Copies nên R<sub>4</sub> là quan hệ vô nghĩa và sẽ sinh ra bộ giả khi kết."
  },
  {
    "id": "B5-65",
    "bankCh": 5,
    "no": 65,
    "chapter": "5",
    "group": "NORM",
    "question": "Trong thuật toán tổng hợp về 3NF có bảo toàn phụ thuộc (Algorithm 16.4), bước đầu tiên là gì?",
    "options": [
      "Tính bao đóng của toàn bộ tập thuộc tính",
      "Tìm một phủ tối thiểu G của F",
      "Tách quan hệ theo từng phụ thuộc hàm vi phạm BCNF",
      "Xác định tất cả khóa dự tuyển của R"
    ],
    "answer": "B",
    "explanation": "Sau đó, với mỗi vế trái X trong G, tạo một quan hệ gồm X và tất cả các thuộc tính mà X xác định; X chính là khóa của quan hệ đó."
  },
  {
    "id": "B5-66",
    "bankCh": 5,
    "no": 66,
    "chapter": "5",
    "group": "NORM",
    "question": "Vì sao Algorithm 16.6 được ưu tiên hơn Algorithm 16.4 khi phân rã về 3NF?",
    "options": [
      "Vì nó tạo ra ít quan hệ hơn",
      "Vì ngoài việc bảo toàn phụ thuộc hàm, nó còn bảo đảm tính kết không mất mát thông tin",
      "Vì nó luôn đưa được lược đồ về BCNF",
      "Vì nó không cần tính phủ tối thiểu"
    ],
    "answer": "B",
    "explanation": "Algorithm 16.6 bổ sung bước tạo thêm một quan hệ chứa khóa của R (nếu chưa có) và bước loại bỏ quan hệ dư thừa."
  },
  {
    "id": "B5-67",
    "bankCh": 5,
    "no": 67,
    "chapter": "5",
    "group": "NORM",
    "question": "Hạn chế của thuật toán tìm khóa thứ nhất (Algorithm 16.2a – lần lượt loại bỏ thuộc tính khỏi R) là gì?",
    "options": [
      "Nó không bảo đảm kết quả là siêu khóa",
      "Nó chỉ tìm được một khóa, và khóa tìm được phụ thuộc vào thứ tự loại bỏ thuộc tính",
      "Nó chỉ áp dụng được khi R đã ở 3NF",
      "Nó đòi hỏi tập phụ thuộc hàm phải là tập tối thiểu"
    ],
    "answer": "B"
  },
  {
    "id": "B5-68",
    "bankCh": 5,
    "no": 68,
    "chapter": "5",
    "group": "NORM",
    "question": "Trong thuật toán tìm khóa thứ hai (phân loại UL, UR, UB), phát biểu nào ĐÚNG?",
    "options": [
      "Thuộc tính thuộc UL phải nằm trong mọi khóa dự tuyển; thuộc tính thuộc UR không nằm trong bất kỳ khóa dự tuyển nào",
      "Thuộc tính thuộc UR phải nằm trong mọi khóa dự tuyển",
      "Thuộc tính thuộc UB luôn nằm trong mọi khóa dự tuyển",
      "Ba tập UL, UR, UB có thể giao nhau"
    ],
    "answer": "A",
    "explanation": "Ba tập rời nhau đôi một và UL ∪ UR ∪ UB = U."
  },
  {
    "id": "B5-69",
    "bankCh": 5,
    "no": 69,
    "chapter": "5",
    "group": "NORM",
    "question": "Trong thuật toán tìm khóa thứ hai, nếu UL<sup>+</sup> = U thì kết luận gì?",
    "options": [
      "Cần tiếp tục xét mọi tập con của UB",
      "UL là khóa duy nhất của R và thuật toán dừng lại",
      "R không có khóa dự tuyển nào",
      "R chắc chắn đã ở dạng chuẩn BCNF"
    ],
    "answer": "B"
  },
  {
    "id": "B5-70",
    "bankCh": 5,
    "no": 70,
    "chapter": "5",
    "group": "NORM",
    "question": "Vẫn trong thuật toán trên: nếu (UL ∪ UB<sub>i</sub>) đã là khóa dự tuyển thì với mọi UB<sub>j</sub> mà UB<sub>i</sub> ⊂ UB<sub>j</sub>, ta:",
    "options": [
      "Vẫn phải kiểm tra vì UB<sub>j</sub> có thể cho khóa nhỏ hơn",
      "Không cần kiểm tra nữa, vì (UL ∪ UB<sub>j</sub>) chỉ có thể là siêu khóa chứ không tối giản",
      "Phải loại UB<sub>i</sub> ra khỏi kết quả",
      "Phải tính lại UL và UR"
    ],
    "answer": "B"
  },
  {
    "id": "B6-1",
    "bankCh": 6,
    "no": 1,
    "chapter": "6",
    "group": "STO",
    "question": "Dữ liệu trên đĩa từ được tổ chức như thế nào?",
    "options": [
      "Mỗi mặt đĩa được chia thành các track hình tròn đồng tâm; mỗi track lại được chia thành các block (sector)",
      "Mỗi mặt đĩa được chia thành các block, mỗi block chứa nhiều track",
      "Mỗi mặt đĩa là một vùng nhớ phẳng liên tục không phân chia",
      "Mỗi track tương ứng với đúng một bản ghi dữ liệu"
    ],
    "answer": "A"
  },
  {
    "id": "B6-2",
    "bankCh": 6,
    "no": 2,
    "chapter": "6",
    "group": "STO",
    "question": "Cylinder trong một disk pack được hiểu là:",
    "options": [
      "Toàn bộ các block nằm trên cùng một mặt đĩa",
      "Tập hợp (tưởng tượng) các track có cùng bán kính trên tất cả các mặt ghi của disk pack",
      "Một nhóm các sector liên tiếp trên cùng một track",
      "Trục quay nối các đĩa từ với nhau"
    ],
    "answer": "B"
  },
  {
    "id": "B6-3",
    "bankCh": 6,
    "no": 3,
    "chapter": "6",
    "group": "STO",
    "question": "Địa chỉ vật lý của một block trên đĩa gồm những thành phần nào?",
    "options": [
      "Chỉ cần số hiệu block trong toàn đĩa",
      "Số hiệu cylinder, số hiệu track (hoặc mặt đĩa) trong cylinder, và số hiệu block trong track",
      "Địa chỉ ô nhớ RAM tương ứng với block đó",
      "Tên tập tin và độ dời (offset) của block trong tập tin"
    ],
    "answer": "B"
  },
  {
    "id": "B6-4",
    "bankCh": 6,
    "no": 4,
    "chapter": "6",
    "group": "STO",
    "question": "Block trong lưu trữ dữ liệu là gì?",
    "options": [
      "Đơn vị lưu trữ vật lý trên đĩa, chứa một hoặc nhiều bản ghi; toàn bộ block được chuyển giữa đĩa và bộ nhớ chính khi xử lý",
      "Một bản ghi dữ liệu duy nhất",
      "Kích thước bộ nhớ đệm cache trong RAM",
      "Khoảng trống giữa các bản ghi trên đĩa"
    ],
    "answer": "A",
    "explanation": "Kích thước block B là cố định với mỗi hệ thống, thường từ 512 đến 4096 bytes."
  },
  {
    "id": "B6-5",
    "bankCh": 6,
    "no": 5,
    "chapter": "6",
    "group": "STO",
    "question": "Hai thành phần chính làm cho việc đọc/ghi một block trên đĩa tốn thời gian là:",
    "options": [
      "Thời gian mã hóa và thời gian nén dữ liệu",
      "Thời gian dịch chuyển đầu đọc đến track cần thiết (seek time s) và độ trễ quay (rotational delay rd)",
      "Thời gian phân tích cú pháp bản ghi và thời gian kiểm tra ràng buộc",
      "Thời gian cấp phát block và thời gian ghi nhật ký"
    ],
    "answer": "B"
  },
  {
    "id": "B6-6",
    "bankCh": 6,
    "no": 6,
    "chapter": "6",
    "group": "STO",
    "question": "Kỹ thuật double buffering được dùng để làm gì?",
    "options": [
      "Nhân đôi dữ liệu để phòng khi hỏng đĩa",
      "Tăng tốc quá trình chuyển các block liên tiếp trên đĩa, bằng cách xử lý block này trong khi đang đọc block kế tiếp",
      "Giảm kích thước block xuống một nửa",
      "Chuyển đổi giữa tổ chức spanned và unspanned"
    ],
    "answer": "B"
  },
  {
    "id": "B6-7",
    "bankCh": 6,
    "no": 7,
    "chapter": "6",
    "group": "STO",
    "question": "File descriptor (file header) của một tập tin chứa thông tin gì?",
    "options": [
      "Toàn bộ dữ liệu của các bản ghi trong tập tin",
      "Mô tả về tập tin: tên và kiểu dữ liệu của các trường, địa chỉ các block của tập tin trên đĩa",
      "Danh sách người dùng được phép truy cập tập tin",
      "Bản sao lưu của block đầu tiên"
    ],
    "answer": "B"
  },
  {
    "id": "B6-8",
    "bankCh": 6,
    "no": 8,
    "chapter": "6",
    "group": "STO",
    "question": "Vì sao bản ghi có chiều dài thay đổi cần thêm thông tin phụ khi lưu trữ?",
    "options": [
      "Vì DBMS không hỗ trợ kiểu dữ liệu chuỗi",
      "Vì cần ký tự phân cách hoặc trường ghi độ dài để có thể \"phân tích\" (parse) được bản ghi khi đọc",
      "Vì mỗi bản ghi phải chiếm trọn một block",
      "Vì bản ghi này không thể được đánh chỉ mục"
    ],
    "answer": "B"
  },
  {
    "id": "B6-9",
    "bankCh": 6,
    "no": 9,
    "chapter": "6",
    "group": "STO",
    "question": "Blocking factor (bfr) được định nghĩa là:",
    "options": [
      "Số block cần để lưu một bản ghi",
      "Số bản ghi (trung bình) được lưu trong một block đĩa",
      "Tỉ lệ giữa kích thước bản ghi và kích thước block",
      "Số byte trống còn lại trong một block"
    ],
    "answer": "B"
  },
  {
    "id": "B6-10",
    "bankCh": 6,
    "no": 10,
    "chapter": "6",
    "group": "STO",
    "question": "Với bản ghi chiều dài cố định, tổ chức unspanned, công thức tính bfr là:",
    "options": [
      "bfr = ⌊B / R⌋",
      "bfr = ⌈B / R⌉",
      "bfr = B × R",
      "bfr = R / B"
    ],
    "answer": "A",
    "explanation": "Lấy sàn vì bản ghi không được cắt ngang qua hai block, phần dư trong block bị bỏ trống."
  },
  {
    "id": "B6-11",
    "bankCh": 6,
    "no": 11,
    "chapter": "6",
    "group": "STO",
    "question": "Số block b cần để lưu r bản ghi (tổ chức unspanned) được tính bằng:",
    "options": [
      "b = ⌈r / bfr⌉",
      "b = r × bfr",
      "b = bfr / r",
      "b = ⌊r / bfr⌋"
    ],
    "answer": "A"
  },
  {
    "id": "B6-12",
    "bankCh": 6,
    "no": 12,
    "chapter": "6",
    "group": "STO",
    "question": "Phân biệt spanned và unspanned records:",
    "options": [
      "Unspanned: không bản ghi nào được nằm vắt qua hai block. Spanned: một bản ghi có thể được lưu trên nhiều block",
      "Unspanned: bản ghi có chiều dài cố định. Spanned: bản ghi có chiều dài thay đổi",
      "Unspanned: block được cấp phát liên tục. Spanned: block được cấp phát rời rạc",
      "Hai khái niệm này là như nhau"
    ],
    "answer": "A"
  },
  {
    "id": "B6-13",
    "bankCh": 6,
    "no": 13,
    "chapter": "6",
    "group": "STO",
    "question": "Với tập tin có bản ghi chiều dài cố định và tập tin có bản ghi chiều dài thay đổi, cách phân khối thường dùng lần lượt là:",
    "options": [
      "Unspanned cho bản ghi cố định; spanned cho bản ghi thay đổi",
      "Spanned cho bản ghi cố định; unspanned cho bản ghi thay đổi",
      "Cả hai đều dùng unspanned",
      "Cả hai đều dùng spanned"
    ],
    "answer": "A"
  },
  {
    "id": "B6-14",
    "bankCh": 6,
    "no": 14,
    "chapter": "6",
    "group": "STO",
    "question": "Các block vật lý được cấp phát cho một tập tin có thể theo những cách nào?",
    "options": [
      "Chỉ có thể liên tục (contiguous)",
      "Liên tục (contiguous), liên kết (linked), hoặc dùng chỉ mục (indexed)",
      "Chỉ có thể liên kết hoặc dùng chỉ mục",
      "Do người dùng chỉ định thủ công cho từng bản ghi"
    ],
    "answer": "B"
  },
  {
    "id": "B6-15",
    "bankCh": 6,
    "no": 15,
    "chapter": "6",
    "group": "STO",
    "question": "Trong cách cấp phát liên kết (linked allocation), vì sao số bản ghi trên mỗi block giảm đi so với cấp phát liên tục?",
    "options": [
      "Vì bản ghi phải được nhân đôi để dự phòng",
      "Vì mỗi block phải dành ra P bytes để chứa con trỏ tới block kế tiếp, nên bfr = ⌊(B − P) / R⌋",
      "Vì block phải để trống một nửa",
      "Vì các bản ghi phải được sắp xếp lại theo khóa"
    ],
    "answer": "B"
  },
  {
    "id": "B6-16",
    "bankCh": 6,
    "no": 16,
    "chapter": "6",
    "group": "STO",
    "question": "Thao tác FINDNEXT trên tập tin có ý nghĩa gì?",
    "options": [
      "Đọc bản ghi hiện hành vào biến chương trình",
      "Tìm bản ghi kế tiếp (tính từ bản ghi hiện hành) thỏa điều kiện, và đặt nó làm bản ghi hiện hành",
      "Chèn một bản ghi mới ngay sau bản ghi hiện hành",
      "Di chuyển con trỏ về bản ghi đầu tiên của tập tin"
    ],
    "answer": "B"
  },
  {
    "id": "B6-17",
    "bankCh": 6,
    "no": 17,
    "chapter": "6",
    "group": "STO",
    "question": "Thao tác DELETE trên tập tin thường được cài đặt như thế nào?",
    "options": [
      "Xóa vật lý bản ghi và dồn toàn bộ các bản ghi phía sau lên",
      "Thường chỉ đánh dấu bản ghi là không còn hợp lệ; việc xóa vật lý được thực hiện sau bởi thao tác REORGANIZE",
      "Ghi đè bản ghi bằng các giá trị NULL",
      "Chuyển bản ghi sang tập tin overflow"
    ],
    "answer": "B"
  },
  {
    "id": "B6-18",
    "bankCh": 6,
    "no": 18,
    "chapter": "6",
    "group": "STO",
    "question": "Thao tác nào đọc các block của tập tin theo thứ tự của một trường xác định?",
    "options": [
      "FIND",
      "REORGANIZE",
      "READ_ORDERED",
      "OPEN"
    ],
    "answer": "C"
  },
  {
    "id": "B6-19",
    "bankCh": 6,
    "no": 19,
    "chapter": "6",
    "group": "STO",
    "question": "Đặc điểm của tập tin không có thứ tự (unordered file / heap / pile file) là:",
    "options": [
      "Bản ghi mới luôn được chèn vào cuối tập tin nên thao tác chèn rất hiệu quả, nhưng tìm kiếm phải dùng linear search",
      "Bản ghi mới được chèn vào đúng vị trí theo thứ tự khóa",
      "Có thể dùng binary search để tìm kiếm trên mọi trường",
      "Đọc dữ liệu theo thứ tự một trường bất kỳ rất hiệu quả"
    ],
    "answer": "A"
  },
  {
    "id": "B6-20",
    "bankCh": 6,
    "no": 20,
    "chapter": "6",
    "group": "STO",
    "question": "Cho tập tin gồm b block. Phát biểu nào đúng về số lần truy xuất block trung bình để tìm một bản ghi?",
    "options": [
      "Heap file: trung bình b/2 block; Ordered file dùng binary search trên trường sắp thứ tự: khoảng log<sub>2</sub> b block",
      "Heap file: log<sub>2</sub> b block; Ordered file: b/2 block",
      "Cả hai loại đều cần b block",
      "Cả hai loại đều cần b/2 block"
    ],
    "answer": "A"
  },
  {
    "id": "B6-21",
    "bankCh": 6,
    "no": 21,
    "chapter": "6",
    "group": "STO",
    "question": "Nhược điểm chính của tập tin có thứ tự (ordered / sequential file) là gì, và người ta khắc phục ra sao?",
    "options": [
      "Tìm kiếm chậm; khắc phục bằng cách thêm chỉ mục",
      "Chèn bản ghi tốn kém vì phải giữ đúng thứ tự; khắc phục bằng cách giữ thêm một tập tin overflow không thứ tự cho bản ghi mới, định kỳ trộn vào tập tin chính",
      "Không thể xóa bản ghi; khắc phục bằng cách đánh dấu",
      "Tốn nhiều không gian; khắc phục bằng cách nén dữ liệu"
    ],
    "answer": "B"
  },
  {
    "id": "B6-22",
    "bankCh": 6,
    "no": 22,
    "chapter": "6",
    "group": "STO",
    "question": "Trong external hashing, bản ghi có giá trị khóa băm K được lưu ở đâu?",
    "options": [
      "Ở block cuối cùng của tập tin",
      "Ở bucket thứ i với i = h(K), trong đó h là hàm băm và tập tin được chia thành M bucket cùng kích thước",
      "Ở bucket được chọn ngẫu nhiên",
      "Ở bucket có nhiều chỗ trống nhất tại thời điểm chèn"
    ],
    "answer": "B"
  },
  {
    "id": "B6-23",
    "bankCh": 6,
    "no": 23,
    "chapter": "6",
    "group": "STO",
    "question": "Phương pháp giải quyết đụng độ nào được mô tả như sau: \"xuất phát từ vị trí đã bị chiếm ứng với địa chỉ băm, chương trình kiểm tra lần lượt các vị trí kế tiếp cho tới khi gặp một vị trí trống\"?",
    "options": [
      "Open addressing",
      "Chaining",
      "Multiple hashing",
      "Overflow file"
    ],
    "answer": "A"
  },
  {
    "id": "B6-24",
    "bankCh": 6,
    "no": 24,
    "chapter": "6",
    "group": "STO",
    "question": "Phương pháp chaining giải quyết đụng độ bằng cách nào?",
    "options": [
      "Áp dụng một hàm băm thứ hai khi hàm thứ nhất gây đụng độ",
      "Thêm trường con trỏ vào mỗi vị trí bản ghi; đặt bản ghi mới vào một vị trí overflow và cho con trỏ của vị trí bị chiếm trỏ tới đó",
      "Dò tuần tự các vị trí kế tiếp cho tới khi gặp chỗ trống",
      "Tăng gấp đôi số bucket M rồi băm lại toàn bộ"
    ],
    "answer": "B"
  },
  {
    "id": "B6-25",
    "bankCh": 6,
    "no": 25,
    "chapter": "6",
    "group": "STO",
    "question": "Cho hàm băm h(K) = K mod 7 và bảng băm đang chứa các giá trị ở các vị trí 0..6 như sau: vị trí 1 chứa 1, vị trí 3 chứa 3, vị trí 4 chứa 11, vị trí 6 chứa 6. Khi chèn giá trị 8 bằng open addressing, giá trị 8 sẽ nằm ở vị trí nào?",
    "options": [
      "Vị trí 1",
      "Vị trí 2",
      "Vị trí 5",
      "Vị trí 0"
    ],
    "answer": "B",
    "explanation": "h(8) = 8 mod 7 = 1, nhưng vị trí 1 đã bị chiếm; dò tiếp sang vị trí 2 đang trống ⇒ đặt 8 tại vị trí 2."
  },
  {
    "id": "B6-26",
    "bankCh": 6,
    "no": 26,
    "chapter": "6",
    "group": "STO",
    "question": "Để hạn chế số bản ghi tràn (overflow), một tập tin băm thường được giữ ở mức đầy bao nhiêu?",
    "options": [
      "30–40%",
      "50–60%",
      "70–80%",
      "95–100%"
    ],
    "answer": "C"
  },
  {
    "id": "B6-27",
    "bankCh": 6,
    "no": 27,
    "chapter": "6",
    "group": "STO",
    "question": "Nhược điểm chính của static external hashing là gì?",
    "options": [
      "Không hỗ trợ tìm kiếm theo khóa băm",
      "Số bucket M cố định gây khó khăn khi tập tin phình to hoặc thu nhỏ; và việc truy xuất theo thứ tự của khóa băm rất kém hiệu quả",
      "Không cho phép xóa bản ghi",
      "Bắt buộc phải dùng bản ghi chiều dài thay đổi"
    ],
    "answer": "B"
  },
  {
    "id": "B6-28",
    "bankCh": 6,
    "no": 28,
    "chapter": "6",
    "group": "STO",
    "question": "Một hàm băm h tốt cần có tính chất gì?",
    "options": [
      "Ánh xạ mọi khóa vào cùng một bucket để dễ quản lý",
      "Phân bố các bản ghi đều giữa các bucket, nếu không thời gian tìm kiếm sẽ tăng do có nhiều bản ghi tràn",
      "Sinh ra giá trị băm tăng dần theo giá trị khóa",
      "Luôn trả về giá trị nhỏ hơn số bản ghi trong tập tin"
    ],
    "answer": "B"
  },
  {
    "id": "B6-29",
    "bankCh": 6,
    "no": 29,
    "chapter": "6",
    "group": "STO",
    "question": "RAID ban đầu là viết tắt của cụm từ nào và nhằm mục tiêu gì?",
    "options": [
      "Random Access Indexed Disks – nhằm tăng tốc độ tìm kiếm ngẫu nhiên",
      "Redundant Arrays of Inexpensive Disks – nhằm san bằng khoảng cách về tốc độ cải thiện hiệu năng giữa đĩa với bộ nhớ và bộ vi xử lý",
      "Reliable Array of Integrated Devices – nhằm mã hóa dữ liệu trên đĩa",
      "Rapid Allocation of Indexed Data – nhằm cấp phát block nhanh hơn"
    ],
    "answer": "B"
  },
  {
    "id": "B6-30",
    "bankCh": 6,
    "no": 30,
    "chapter": "6",
    "group": "STO",
    "question": "Kỹ thuật data striping trong RAID là gì?",
    "options": [
      "Nhân bản toàn bộ dữ liệu sang một đĩa thứ hai",
      "Phân tán dữ liệu một cách trong suốt lên nhiều đĩa để chúng xuất hiện như một đĩa logic lớn và nhanh, tận dụng tính song song",
      "Nén dữ liệu trước khi ghi xuống đĩa",
      "Chia mỗi bản ghi thành các trường và lưu riêng từng trường"
    ],
    "answer": "B"
  },
  {
    "id": "B6-31",
    "bankCh": 6,
    "no": 31,
    "chapter": "6",
    "group": "STO",
    "question": "Mức RAID nào không có dữ liệu dư thừa và do đó có hiệu năng ghi tốt nhất?",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 3",
      "RAID 5"
    ],
    "answer": "A"
  },
  {
    "id": "B6-32",
    "bankCh": 6,
    "no": 32,
    "chapter": "6",
    "group": "STO",
    "question": "Mức RAID nào dùng đĩa gương (mirrored disks), dễ phục hồi nhất và thường được dùng cho các ứng dụng quan trọng như ghi nhật ký (log)?",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 2",
      "RAID 6"
    ],
    "answer": "B"
  },
  {
    "id": "B6-33",
    "bankCh": 6,
    "no": 33,
    "chapter": "6",
    "group": "STO",
    "question": "Mức RAID nào dùng mã Hamming, cho phép vừa phát hiện vừa sửa lỗi?",
    "options": [
      "RAID 1",
      "RAID 2",
      "RAID 3",
      "RAID 5"
    ],
    "answer": "B"
  },
  {
    "id": "B6-34",
    "bankCh": 6,
    "no": 34,
    "chapter": "6",
    "group": "STO",
    "question": "Điểm khác biệt giữa RAID 4 và RAID 5 là gì?",
    "options": [
      "RAID 4 dùng mirroring, RAID 5 dùng parity",
      "Cả hai đều striping ở mức block, nhưng RAID 5 phân tán cả dữ liệu lẫn thông tin parity trên tất cả các đĩa thay vì dồn parity vào một đĩa riêng",
      "RAID 4 không có dữ liệu dư thừa, RAID 5 có",
      "RAID 5 chỉ dùng được với đĩa SSD"
    ],
    "answer": "B"
  },
  {
    "id": "B6-35",
    "bankCh": 6,
    "no": 35,
    "chapter": "6",
    "group": "STO",
    "question": "Mức RAID nào áp dụng sơ đồ dư thừa P + Q với mã Reed–Solomon, chịu được hỏng đồng thời tối đa hai đĩa?",
    "options": [
      "RAID 3",
      "RAID 4",
      "RAID 5",
      "RAID 6"
    ],
    "answer": "D"
  },
  {
    "id": "B6-36",
    "bankCh": 6,
    "no": 36,
    "chapter": "6",
    "group": "STO",
    "question": "Các mức RAID được sử dụng phổ biến nhất hiện nay là:",
    "options": [
      "RAID 2, RAID 3, RAID 4",
      "RAID 0 (striping), RAID 1 (mirroring) và RAID 5 (kèm ổ dự phòng cho parity)",
      "RAID 4 và RAID 6",
      "Chỉ RAID 1"
    ],
    "answer": "B"
  },
  {
    "id": "B6-37",
    "bankCh": 6,
    "no": 37,
    "chapter": "6",
    "group": "STO",
    "question": "Trong một Storage Area Network (SAN), các thiết bị lưu trữ được tổ chức như thế nào?",
    "options": [
      "Gắn trực tiếp vào từng máy chủ và không thể tháo rời",
      "Được cấu hình như các nút trên một mạng tốc độ cao, có thể gắn vào hoặc tháo khỏi máy chủ một cách rất linh hoạt",
      "Chỉ nằm trong cùng một tủ rack với máy chủ",
      "Được ảo hóa hoàn toàn trong bộ nhớ chính"
    ],
    "answer": "B"
  },
  {
    "id": "B6-38",
    "bankCh": 6,
    "no": 38,
    "chapter": "6",
    "group": "STO",
    "question": "Ưu điểm nào sau đây KHÔNG phải của SAN?",
    "options": [
      "Kết nối nhiều–nhiều linh hoạt giữa máy chủ và thiết bị lưu trữ qua hub/switch cáp quang",
      "Khoảng cách giữa máy chủ và hệ thống lưu trữ có thể lên tới khoảng 10 km",
      "Cách ly tốt hơn, cho phép thêm thiết bị và máy chủ mới mà không gián đoạn hệ thống",
      "Loại bỏ hoàn toàn vấn đề tương thích giữa thiết bị lưu trữ của các nhà cung cấp khác nhau"
    ],
    "answer": "D",
    "explanation": "Ngược lại, SAN vẫn gặp khó khăn khi kết hợp thiết bị từ nhiều nhà cung cấp và các chuẩn quản lý lưu trữ còn đang thay đổi."
  },
  {
    "id": "B6-39",
    "bankCh": 6,
    "no": 39,
    "chapter": "6",
    "group": "STO",
    "question": "Một chỉ mục đơn mức về bản chất là gì?",
    "options": [
      "Một vùng nhớ đệm trong RAM chứa các bản ghi hay dùng",
      "Một tập tin phụ trợ gồm các mục dạng <giá trị trường, con trỏ tới bản ghi/block> được sắp thứ tự theo giá trị trường, đóng vai trò một access path",
      "Một bản sao đầy đủ của tập tin dữ liệu",
      "Một cấu trúc cây luôn có ít nhất hai mức"
    ],
    "answer": "B"
  },
  {
    "id": "B6-40",
    "bankCh": 6,
    "no": 40,
    "chapter": "6",
    "group": "STO",
    "question": "Vì sao tìm kiếm qua tập tin chỉ mục nhanh hơn tìm trực tiếp trên tập tin dữ liệu?",
    "options": [
      "Vì tập tin chỉ mục luôn nằm trong bộ nhớ chính",
      "Vì mỗi mục chỉ mục nhỏ hơn nhiều so với một bản ghi dữ liệu nên tập tin chỉ mục chiếm ít block hơn hẳn, và có thể dùng binary search trên đó",
      "Vì tập tin chỉ mục không cần truy xuất đĩa",
      "Vì chỉ mục lưu sẵn kết quả của mọi câu truy vấn"
    ],
    "answer": "B"
  },
  {
    "id": "B6-41",
    "bankCh": 6,
    "no": 41,
    "chapter": "6",
    "group": "STO",
    "question": "Phân biệt chỉ mục dense và sparse (nondense):",
    "options": [
      "Dense: có một mục chỉ mục cho mọi giá trị khóa tìm kiếm trong tập tin dữ liệu. Sparse: chỉ có mục chỉ mục cho một số giá trị",
      "Dense: chỉ mục chiếm nhiều block hơn tập tin dữ liệu",
      "Dense: chỉ mục được nén; sparse: chỉ mục không nén",
      "Dense: chỉ mục đa mức; sparse: chỉ mục đơn mức"
    ],
    "answer": "A"
  },
  {
    "id": "B6-42",
    "bankCh": 6,
    "no": 42,
    "chapter": "6",
    "group": "STO",
    "question": "Primary index được định nghĩa trên loại tập tin nào và có bao nhiêu mục chỉ mục?",
    "options": [
      "Trên tập tin đã sắp thứ tự theo trường khóa; số mục chỉ mục bằng số block của tập tin dữ liệu (mỗi block một mục, ứng với block anchor)",
      "Trên tập tin không sắp thứ tự; số mục bằng số bản ghi",
      "Trên tập tin sắp thứ tự theo trường không khóa; số mục bằng số giá trị phân biệt",
      "Trên tập tin bất kỳ; số mục do người dùng chỉ định"
    ],
    "answer": "A",
    "explanation": "Primary index là chỉ mục nondense."
  },
  {
    "id": "B6-43",
    "bankCh": 6,
    "no": 43,
    "chapter": "6",
    "group": "STO",
    "question": "Số mục chỉ mục (index entries) của một primary index đơn mức trên tập tin X bằng:",
    "options": [
      "Số giá trị phân biệt của trường không khóa của X",
      "Số block của tập tin X",
      "Số bản ghi của tập tin X",
      "Số giá trị trùng nhau của trường khóa của X"
    ],
    "answer": "B"
  },
  {
    "id": "B6-44",
    "bankCh": 6,
    "no": 44,
    "chapter": "6",
    "group": "STO",
    "question": "Clustering index được định nghĩa như thế nào?",
    "options": [
      "Trên tập tin không sắp thứ tự, mỗi bản ghi một mục chỉ mục",
      "Trên tập tin đã sắp thứ tự theo trường không khóa; mỗi giá trị phân biệt của trường đó có một mục chỉ mục, trỏ tới block dữ liệu đầu tiên chứa giá trị đó",
      "Trên tập tin sắp thứ tự theo trường khóa, mỗi block một mục",
      "Trên tập tin bất kỳ, dùng hàm băm để định vị bản ghi"
    ],
    "answer": "B",
    "explanation": "Clustering index cũng là chỉ mục nondense."
  },
  {
    "id": "B6-45",
    "bankCh": 6,
    "no": 45,
    "chapter": "6",
    "group": "STO",
    "question": "Phát biểu nào sau đây ĐÚNG về sự cùng tồn tại của các loại chỉ mục trên một tập tin?",
    "options": [
      "Một tập tin chỉ có thể có nhiều nhất một primary index hoặc một clustering index, không thể có cả hai; nhưng có thể có nhiều secondary index",
      "Một tập tin có thể có đồng thời một primary index và một clustering index",
      "Một tập tin chỉ được phép có đúng một secondary index",
      "Một tập tin không thể có đồng thời primary index và secondary index"
    ],
    "answer": "A",
    "explanation": "Lý do: cả primary lẫn clustering index đều đòi hỏi tập tin dữ liệu được sắp thứ tự vật lý, mà một tập tin chỉ sắp thứ tự theo một trường."
  },
  {
    "id": "B6-46",
    "bankCh": 6,
    "no": 46,
    "chapter": "6",
    "group": "STO",
    "question": "Secondary index có đặc điểm gì?",
    "options": [
      "Tập tin dữ liệu không sắp thứ tự theo trường được đánh chỉ mục; một tập tin có thể có nhiều secondary index",
      "Tập tin dữ liệu bắt buộc phải sắp thứ tự theo trường được đánh chỉ mục",
      "Chỉ được đánh trên trường khóa chính",
      "Luôn là chỉ mục nondense"
    ],
    "answer": "A"
  },
  {
    "id": "B6-47",
    "bankCh": 6,
    "no": 47,
    "chapter": "6",
    "group": "STO",
    "question": "Secondary index trên trường khóa (secondary key) có bao nhiêu mục chỉ mục và thuộc loại dense hay nondense?",
    "options": [
      "Bằng số block của tập tin; nondense",
      "Bằng số bản ghi của tập tin; dense",
      "Bằng số giá trị phân biệt; nondense",
      "Bằng số bucket băm; dense"
    ],
    "answer": "B"
  },
  {
    "id": "B6-48",
    "bankCh": 6,
    "no": 48,
    "chapter": "6",
    "group": "STO",
    "question": "Với secondary index trên trường không khóa (có giá trị trùng lặp), cách cài đặt phổ biến nhất là:",
    "options": [
      "Lặp lại mục chỉ mục với cùng giá trị K(i), mỗi bản ghi một mục",
      "Lưu trực tiếp danh sách con trỏ ⟨P(i, 1), ..., P(i, k)⟩ ngay trong mục chỉ mục",
      "Mỗi giá trị phân biệt một mục chỉ mục, kèm một mức gián tiếp (level of indirection) để xử lý nhiều con trỏ",
      "Không thể đánh secondary index trên trường không khóa"
    ],
    "answer": "C",
    "explanation": "Đây là Option 3 trong bài giảng; Option 1 và 2 vẫn dùng được nhưng ít phổ biến hơn."
  },
  {
    "id": "B6-49",
    "bankCh": 6,
    "no": 49,
    "chapter": "6",
    "group": "STO",
    "question": "Ghép đúng: chỉ mục nào là dense, chỉ mục nào là nondense?",
    "options": [
      "Primary index dense; secondary index nondense",
      "Primary index và clustering index luôn nondense; secondary index có thể dense (trên trường khóa) hoặc nondense",
      "Cả ba loại đều dense",
      "Cả ba loại đều nondense"
    ],
    "answer": "B"
  },
  {
    "id": "B6-50",
    "bankCh": 6,
    "no": 50,
    "chapter": "6",
    "group": "STO",
    "question": "Cho các phát biểu sau, chọn phương án ĐÚNG:\n• Primary index được đánh trên trường khóa của tập tin đã sắp thứ tự, và mỗi tập tin chỉ có nhiều nhất một primary index.\n• Clustering index gắn với thứ tự vật lý của dữ liệu, được đánh trên trường không khóa.\n• Secondary index có thể đánh trên bất kỳ trường nào và không ảnh hưởng tới thứ tự vật lý của bản ghi.",
    "options": [
      "Chỉ phát biểu thứ nhất đúng",
      "Chỉ phát biểu thứ hai và thứ ba đúng",
      "Cả ba phát biểu đều đúng",
      "Cả ba phát biểu đều sai"
    ],
    "answer": "C"
  },
  {
    "id": "B6-51",
    "bankCh": 6,
    "no": 51,
    "chapter": "6",
    "group": "STO",
    "question": "Chọn phát biểu ĐÚNG khi so sánh tập tin có thứ tự và tập tin không có thứ tự:",
    "options": [
      "Thao tác thêm dữ liệu trên tập tin có thứ tự rẻ hơn trên tập tin không có thứ tự",
      "Không thể tiến hành tìm kiếm tuyến tính trên tập tin có thứ tự",
      "Tìm kiếm trên tập tin có thứ tự hiệu quả hơn, với điều kiện tìm kiếm đặt trên chính trường sắp thứ tự (ordering field)",
      "Tất cả các phát biểu trên đều sai"
    ],
    "answer": "C",
    "explanation": "Nếu điều kiện tìm kiếm đặt trên trường không phải ordering field thì vẫn phải linear search như tập tin heap."
  },
  {
    "id": "B6-52",
    "bankCh": 6,
    "no": 52,
    "chapter": "6",
    "group": "STO",
    "question": "Ý tưởng của chỉ mục đa mức (multi-level index) là gì?",
    "options": [
      "Tạo nhiều chỉ mục độc lập trên nhiều trường khác nhau",
      "Vì bản thân tập tin chỉ mục cũng là một tập tin có thứ tự, ta tạo tiếp một primary index trên chính nó, lặp lại cho tới khi mức trên cùng vừa đúng một block đĩa",
      "Chia tập tin dữ liệu thành nhiều mức theo giá trị khóa",
      "Nhân bản chỉ mục lên nhiều đĩa để tăng tốc"
    ],
    "answer": "B"
  },
  {
    "id": "B6-53",
    "bankCh": 6,
    "no": 53,
    "chapter": "6",
    "group": "STO",
    "question": "Chỉ mục đa mức có thể xây dựng trên loại chỉ mục mức một nào?",
    "options": [
      "Chỉ trên primary index",
      "Chỉ trên primary index và clustering index",
      "Trên bất kỳ loại chỉ mục mức một nào (primary, clustering, secondary), miễn là chỉ mục mức một chiếm nhiều hơn một block",
      "Chỉ trên secondary index"
    ],
    "answer": "C"
  },
  {
    "id": "B6-54",
    "bankCh": 6,
    "no": 54,
    "chapter": "6",
    "group": "STO",
    "question": "Nếu chỉ mục đa mức có t mức thì tổng số lần truy xuất block để tìm một bản ghi là:",
    "options": [
      "t",
      "t + 1",
      "log<sub>2</sub> t",
      "2t"
    ],
    "answer": "B",
    "explanation": "t lần cho các mức chỉ mục, cộng 1 lần đọc block dữ liệu."
  },
  {
    "id": "B6-55",
    "bankCh": 6,
    "no": 55,
    "chapter": "6",
    "group": "STO",
    "question": "Vấn đề nghiêm trọng của chỉ mục đa mức tĩnh là gì?",
    "options": [
      "Không thể tìm kiếm theo khoảng giá trị",
      "Việc chèn và xóa mục chỉ mục rất tốn kém, vì mọi mức của chỉ mục đều là tập tin có thứ tự",
      "Chiếm nhiều không gian hơn tập tin dữ liệu",
      "Không áp dụng được cho trường khóa"
    ],
    "answer": "B",
    "explanation": "Đây chính là lý do các hệ thống thực tế dùng B-Tree/B<sup>+</sup>-Tree."
  },
  {
    "id": "B6-56",
    "bankCh": 6,
    "no": 56,
    "chapter": "6",
    "group": "STO",
    "question": "Trong cấu trúc B-Tree và B<sup>+</sup>-Tree, mỗi nút tương ứng với cái gì và được duy trì ở mức đầy ra sao?",
    "options": [
      "Mỗi nút là một bản ghi, luôn được lấp đầy hoàn toàn",
      "Mỗi nút tương ứng với một block đĩa, và luôn được giữ ở mức từ nửa đầy đến đầy hoàn toàn",
      "Mỗi nút là một track trên đĩa, luôn giữ dưới 50% dung lượng",
      "Mỗi nút là một bucket băm, giữ ở mức 70–80%"
    ],
    "answer": "B",
    "explanation": "Việc chừa chỗ trống trong nút chính là để chèn thêm mục chỉ mục mới hiệu quả."
  },
  {
    "id": "B6-57",
    "bankCh": 6,
    "no": 57,
    "chapter": "6",
    "group": "STO",
    "question": "Khi chèn vào một nút B<sup>+</sup>-Tree đã đầy thì điều gì xảy ra?",
    "options": [
      "Bản ghi mới bị từ chối",
      "Nút bị tách (split) thành hai nút, và việc tách này có thể lan truyền lên các mức cao hơn của cây",
      "Toàn bộ cây được xây dựng lại từ đầu",
      "Bản ghi mới được đưa vào tập tin overflow"
    ],
    "answer": "B"
  },
  {
    "id": "B6-58",
    "bankCh": 6,
    "no": 58,
    "chapter": "6",
    "group": "STO",
    "question": "Khi xóa làm cho một nút B<sup>+</sup>-Tree có ít hơn nửa số mục cho phép thì phải xử lý thế nào?",
    "options": [
      "Bỏ qua, cây vẫn hợp lệ",
      "Thử tái phân bố (mượn bớt từ nút anh em cùng cha); nếu không được thì trộn (merge) nút đó với nút anh em, việc trộn có thể lan lên tận gốc và làm giảm chiều cao cây",
      "Xóa luôn cả nút cha",
      "Chuyển toàn bộ cây sang cấu trúc băm"
    ],
    "answer": "B"
  },
  {
    "id": "B6-59",
    "bankCh": 6,
    "no": 59,
    "chapter": "6",
    "group": "STO",
    "question": "Khác biệt cốt lõi giữa B-Tree và B<sup>+</sup>-Tree là gì?",
    "options": [
      "B-Tree chứa con trỏ tới bản ghi dữ liệu ở mọi mức; B<sup>+</sup>-Tree chỉ chứa con trỏ dữ liệu ở các nút lá",
      "B-Tree chỉ chứa con trỏ ở nút lá; B<sup>+</sup>-Tree chứa ở mọi mức",
      "B-Tree luôn cân bằng, B<sup>+</sup>-Tree thì không",
      "B-Tree dùng cho chỉ mục, B<sup>+</sup>-Tree dùng cho tập tin băm"
    ],
    "answer": "A"
  },
  {
    "id": "B6-60",
    "bankCh": 6,
    "no": 60,
    "chapter": "6",
    "group": "STO",
    "question": "Vì sao B<sup>+</sup>-Tree thường có ít mức hơn B-Tree tương ứng?",
    "options": [
      "Vì B<sup>+</sup>-Tree cho phép nút rỗng",
      "Vì nút trong của B<sup>+</sup>-Tree không phải chứa con trỏ dữ liệu nên chứa được nhiều giá trị tìm kiếm hơn trong cùng một block",
      "Vì B<sup>+</sup>-Tree nén dữ liệu khóa",
      "Vì B<sup>+</sup>-Tree không cần cân bằng"
    ],
    "answer": "B"
  },
  {
    "id": "B6-61",
    "bankCh": 6,
    "no": 61,
    "chapter": "6",
    "group": "STO",
    "question": "Loại chỉ mục nào trong Oracle đảo ngược thứ tự các byte của khóa (ví dụ 103 được lưu thành 301) nhằm phân tán các thao tác chèn ra nhiều block?",
    "options": [
      "Descending index",
      "Reverse key index",
      "Bitmap index",
      "Function-based index"
    ],
    "answer": "B"
  },
  {
    "id": "B6-62",
    "bankCh": 6,
    "no": 62,
    "chapter": "6",
    "group": "STO",
    "question": "Index-organized table trong Oracle có đặc điểm gì?",
    "options": [
      "Bảng được lưu bằng hàm băm trên khóa chính",
      "Bản thân dữ liệu chính là chỉ mục – dữ liệu được lưu ngay trong cấu trúc chỉ mục",
      "Bảng chỉ chứa các cột được đánh chỉ mục",
      "Bảng được lưu theo thứ tự giảm dần của khóa"
    ],
    "answer": "B"
  },
  {
    "id": "B6-63",
    "bankCh": 6,
    "no": 63,
    "chapter": "6",
    "group": "STO",
    "question": "Bitmap index trong Oracle hoạt động thế nào?",
    "options": [
      "Mỗi mục chỉ mục trỏ tới đúng một dòng dữ liệu",
      "Mỗi mục chỉ mục dùng một bitmap để trỏ tới nhiều dòng dữ liệu; bitmap join index là bitmap index cho phép kết của hai hay nhiều bảng",
      "Chỉ dùng được cho cột kiểu số",
      "Là một dạng khác của reverse key index"
    ],
    "answer": "B"
  },
  {
    "id": "B6-64",
    "bankCh": 6,
    "no": 64,
    "chapter": "6",
    "group": "STO",
    "question": "Câu lệnh `CREATE INDEX emp_fname_idx ON EMPLOYEES ( UPPER(first_name) );` tạo ra loại chỉ mục nào?",
    "options": [
      "Reverse key index",
      "Function-based index",
      "Bitmap join index",
      "Descending index"
    ],
    "answer": "B",
    "explanation": "Chỉ mục dựa trên hàm có thể là B-tree hoặc bitmap."
  },
  {
    "id": "B6-65",
    "bankCh": 6,
    "no": 65,
    "chapter": "6",
    "group": "STO",
    "question": "Hướng dẫn nào sau đây KHÔNG phù hợp khi quyết định tạo chỉ mục?",
    "options": [
      "Tạo chỉ mục trên cột được dùng để kết (join) các bảng",
      "Tạo chỉ mục trên cột thường xuyên xuất hiện trong mệnh đề ORDER BY",
      "Cân nhắc chi phí ghi đĩa và chi phí bảo trì mà chỉ mục gây ra",
      "Tạo thêm chỉ mục trên khóa chính và khóa duy nhất để tăng tốc tìm kiếm"
    ],
    "answer": "D",
    "explanation": "Khóa chính và khóa duy nhất đã tự động có chỉ mục; điều nên cân nhắc là tạo chỉ mục trên khóa ngoại."
  },
  {
    "id": "B6-66",
    "bankCh": 6,
    "no": 66,
    "chapter": "6",
    "group": "STO",
    "question": "Cho tập tin gồm r = 5,000 bản ghi. Mỗi bản ghi gồm các trường: maNV (9 bytes), hoTen (30 bytes), ngaySinh (10 bytes), maPhong (13 bytes), luong (8 bytes). Kích thước khối B = 512 bytes, con trỏ khối P = 6 bytes. Số khối cần thiết lần lượt theo bốn cách lưu trữ Unspanned/Continuous, Unspanned/Non-continuous, Spanned/Continuous, Spanned/Non-continuous là:",
    "options": [
      "715, 715, 684, 692",
      "715, 684, 692, 715",
      "684, 692, 715, 715",
      "692, 715, 715, 684"
    ],
    "answer": "A",
    "explanation": "R = 9 + 30 + 10 + 13 + 8 = 70 bytes. Unspanned/Continuous: bfr = ⌊512/70⌋ = 7; b = ⌈5000/7⌉ = 715. Unspanned/Non-continuous: mỗi block chứa P bytes cho con trỏ ⇒ bfr = ⌊(512 − 6)/70⌋ = ⌊506/70⌋ = 7; b = ⌈5000/7⌉ = 715. Spanned/Continuous: b = ⌈(5000 × 70)/512⌉ = ⌈350000/512⌉ = ⌈683.6⌉ = 684. Spanned/Non-continuous: b = ⌈350000/506⌉ = ⌈691.7⌉ = 692."
  },
  {
    "id": "B6-67",
    "bankCh": 6,
    "no": 67,
    "chapter": "6",
    "group": "STO",
    "question": "Cho tập tin book có 30.000 bản ghi, mỗi bản ghi 73 bytes, B = 512 bytes, P = 6 bytes. Tập tin lưu ở dạng không phủ (unspanned) với cấp phát liên kết (linked allocation). Số khối cần để lưu trữ là:",
    "options": [
      "5000 khối",
      "4286 khối",
      "4285 khối",
      "4000 khối"
    ],
    "answer": "A",
    "explanation": "Cấp phát liên kết ⇒ mỗi block dành 6 bytes cho con trỏ: bfr = ⌊(512 − 6)/73⌋ = ⌊6.93⌋ = 6; b = ⌈30000/6⌉ = 5000."
  },
  {
    "id": "B6-68",
    "bankCh": 6,
    "no": 68,
    "chapter": "6",
    "group": "STO",
    "question": "Tập tin Employee tổ chức không phủ, hệ số phân khối 5 bản ghi/khối, hiện có 2.073 bản ghi. Số lần truy xuất khối trung bình của phép tìm kiếm tuyến tính trên tập tin này là:",
    "options": [
      "2.073 truy xuất khối",
      "1.037 truy xuất khối",
      "415 truy xuất khối",
      "208 truy xuất khối"
    ],
    "answer": "D",
    "explanation": "b = ⌈2073/5⌉ = 415 khối; tìm kiếm tuyến tính trung bình đọc b/2 = 207,5 ≈ 208 khối. (Trường hợp xấu nhất mới là 415 khối.)"
  },
  {
    "id": "B6-69",
    "bankCh": 6,
    "no": 69,
    "chapter": "6",
    "group": "STO",
    "question": "Nếu tập tin được sắp thứ tự (ordered file) theo trường khóa và dùng tìm kiếm nhị phân, số lần truy xuất khối trung bình để tìm một bản ghi là:",
    "options": [
      "7.500",
      "40",
      "13",
      "273"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: một tập tin có r = 300,000 bản ghi, kích thước mỗi bản ghi R = 100 bytes, lưu trữ không phủ (unspanned) trên đĩa có khối B = 4,096 bytes.",
    "explanation": "bfr = ⌊4096/100⌋ = 40; b = ⌈300000/40⌉ = 7500; ⌈log<sub>2</sub> 7500⌉ = 13."
  },
  {
    "id": "B6-70",
    "bankCh": 6,
    "no": 70,
    "chapter": "6",
    "group": "STO",
    "question": "Nếu tập tin trên được đánh primary index trên khóa có V = 9 bytes, con trỏ khối P = 6 bytes, số lần truy xuất khối trung bình để tìm một bản ghi là:",
    "options": [
      "6",
      "5",
      "13",
      "28"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: một tập tin có r = 300,000 bản ghi, kích thước mỗi bản ghi R = 100 bytes, lưu trữ không phủ (unspanned) trên đĩa có khối B = 4,096 bytes.",
    "explanation": "R<sub>i</sub> = 9 + 6 = 15; bfr<sub>i</sub> = ⌊4096/15⌋ = 273; số mục chỉ mục r<sub>i</sub> = b = 7500; b<sub>i</sub> = ⌈7500/273⌉ = 28; ⌈log<sub>2</sub> 28⌉ = 5, cộng 1 lần đọc block dữ liệu ⇒ 6."
  },
  {
    "id": "B6-71",
    "bankCh": 6,
    "no": 71,
    "chapter": "6",
    "group": "STO",
    "question": "Nếu thay vào đó tập tin không sắp thứ tự và ta đánh secondary index trên một trường khóa không sắp thứ tự có V = 9 bytes (P = 6 bytes), số lần truy xuất khối trung bình để tìm một bản ghi là:",
    "options": [
      "3.750",
      "6",
      "12",
      "28"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: một tập tin có r = 300,000 bản ghi, kích thước mỗi bản ghi R = 100 bytes, lưu trữ không phủ (unspanned) trên đĩa có khối B = 4,096 bytes.",
    "explanation": "Secondary index trên trường khóa là chỉ mục dense: r<sub>i</sub> = r = 300,000 mục. bfr<sub>i</sub> = 273 ⇒ b<sub>i</sub> = ⌈300000/273⌉ = 1099; ⌈log<sub>2</sub> 1099⌉ = 11, cộng 1 ⇒ 12. (So sánh: linear search trên tập tin không thứ tự cần trung bình 7500/2 = 3750 lần.)"
  },
  {
    "id": "B6-72",
    "bankCh": 6,
    "no": 72,
    "chapter": "6",
    "group": "STO",
    "question": "Một tập tin có r = 300,000 bản ghi được sắp thứ tự theo thuộc tính Zipcode, có tổng cộng 1.000 giá trị Zipcode phân biệt, B = 4,096 bytes. Một clustering index được tạo trên Zipcode, mỗi mục chỉ mục gồm 5 bytes Zipcode và 6 bytes con trỏ khối. Số khối của tập tin chỉ mục và số lần truy xuất khối trung bình để tìm một bản ghi là:",
    "options": [
      "3 khối, 3 lần truy xuất khối",
      "372 khối, 9 lần truy xuất khối",
      "1.000 khối, 10 lần truy xuất khối",
      "4 khối, 3 lần truy xuất khối"
    ],
    "answer": "A",
    "explanation": "R<sub>i</sub> = 5 + 6 = 11 ⇒ bfr<sub>i</sub> = ⌊4096/11⌋ = 372. Clustering index có một mục cho mỗi giá trị phân biệt ⇒ r<sub>i</sub> = 1000; b<sub>i</sub> = ⌈1000/372⌉ = 3; ⌈log<sub>2</sub> 3⌉ = 2, cộng 1 ⇒ 3."
  },
  {
    "id": "B6-73",
    "bankCh": 6,
    "no": 73,
    "chapter": "6",
    "group": "STO",
    "question": "Một tập tin chỉ mục mức một có b<sub>1</sub> = 1,099 khối, mỗi khối chỉ mục chứa bfr<sub>i</sub> = 273 mục. Xây dựng chỉ mục đa mức trên tập tin này. Số mức của chỉ mục và tổng số lần truy xuất khối trung bình để tìm một bản ghi là:",
    "options": [
      "3 mức, 4 lần truy xuất khối",
      "2 mức, 3 lần truy xuất khối",
      "4 mức, 5 lần truy xuất khối",
      "3 mức, 3 lần truy xuất khối"
    ],
    "answer": "A",
    "explanation": "b<sub>2</sub> = ⌈1099/273⌉ = 5; b<sub>3</sub> = ⌈5/273⌉ = 1 (mức trên cùng vừa một block) ⇒ t = 3 mức. Tổng: t + 1 = 4."
  },
  {
    "id": "B6-74",
    "bankCh": 6,
    "no": 74,
    "chapter": "6",
    "group": "STO",
    "question": "Cho B = 2048 bytes, con trỏ khối P = 6 bytes. Một tập tin gồm 5.000.000 bản ghi chiều dài cố định R = 80 bytes, lưu trữ không phủ, sắp thứ tự vật lý theo trường khóa ID có V = 12 bytes. Tập tin được đánh chỉ mục đa mức trên ID. Số lần truy xuất khối để tìm bản ghi với phép so sánh \"=\" trên ID là:",
    "options": [
      "3 lần",
      "4 lần",
      "5 lần",
      "12 lần"
    ],
    "answer": "B",
    "explanation": "bfr = ⌊2048/80⌋ = 25 ⇒ b = ⌈5000000/25⌉ = 200,000 khối dữ liệu. R<sub>i</sub> = 12 + 6 = 18 ⇒ bfr<sub>i</sub> = ⌊2048/18⌋ = 113. b<sub>1</sub> = ⌈200000/113⌉ = 1770; b<sub>2</sub> = ⌈1770/113⌉ = 16; b<sub>3</sub> = ⌈16/113⌉ = 1 ⇒ t = 3 mức. Tổng = t + 1 = 4."
  },
  {
    "id": "B6-75",
    "bankCh": 6,
    "no": 75,
    "chapter": "6",
    "group": "STO",
    "question": "Một tập tin có r = 90,000 bản ghi, hệ số phân khối bfr = 9. Các bản ghi được sắp thứ tự vật lý theo thuộc tính không khóa B, và B có 450 giá trị phân biệt. Phát biểu nào sau đây ĐÚNG?",
    "options": [
      "Chỉ mục lập trên B là clustering index và có 450 mục chỉ mục",
      "Chỉ mục lập trên B là secondary index và có 450 mục chỉ mục",
      "Chỉ mục lập trên B là clustering index và có 10.000 mục chỉ mục",
      "Chỉ mục lập trên B là primary index và có 90.000 mục chỉ mục"
    ],
    "answer": "A",
    "explanation": "Tập tin đã sắp thứ tự theo B và B là trường không khóa ⇒ clustering index; số mục chỉ mục = số giá trị phân biệt = 450. (Con số 10.000 chính là số block ⌈90000/9⌉ – đó mới là số mục của primary index.)"
  },
  {
    "id": "B6-76",
    "bankCh": 6,
    "no": 76,
    "chapter": "6",
    "group": "STO",
    "question": "Cần đánh chỉ mục trên các trường studentID, email, classID. Loại chỉ mục tương ứng lần lượt là:",
    "options": [
      "studentID: primary index; email: clustering index; classID: secondary index",
      "studentID: primary index; email: secondary index; classID: clustering index",
      "studentID: primary index; email: secondary index; classID: secondary index",
      "studentID: clustering index; email: primary index; classID: secondary index"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: B = 1024 bytes, con trỏ khối P = 6 bytes. Một tập tin gồm 40.000 bản ghi chiều dài cố định, lưu trữ không phủ và liên tục. Mỗi bản ghi gồm các trường: studentID (10 bytes), fullName (30 bytes), classID (8 bytes), email (25 bytes), enrollDate (10 bytes). Trong đó studentID là khóa chính, email là khóa dự tuyển. Các bản ghi được sắp xếp vật lý theo studentID.",
    "explanation": "Tập tin chỉ sắp thứ tự theo studentID (trường khóa) ⇒ primary index. email là khóa nhưng tập tin không sắp theo nó ⇒ secondary index trên trường khóa. classID không phải khóa và tập tin cũng không sắp theo nó ⇒ secondary index trên trường không khóa (không thể là clustering index vì clustering đòi hỏi tập tin phải sắp thứ tự theo chính trường đó)."
  },
  {
    "id": "B6-77",
    "bankCh": 6,
    "no": 77,
    "chapter": "6",
    "group": "STO",
    "question": "Hệ số phân khối của tập tin dữ liệu là:",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: B = 1024 bytes, con trỏ khối P = 6 bytes. Một tập tin gồm 40.000 bản ghi chiều dài cố định, lưu trữ không phủ và liên tục. Mỗi bản ghi gồm các trường: studentID (10 bytes), fullName (30 bytes), classID (8 bytes), email (25 bytes), enrollDate (10 bytes). Trong đó studentID là khóa chính, email là khóa dự tuyển. Các bản ghi được sắp xếp vật lý theo studentID.",
    "explanation": "R = 10 + 30 + 8 + 25 + 10 = 83 bytes; bfr = ⌊1024/83⌋ = ⌊12,34⌋ = 12."
  },
  {
    "id": "B6-78",
    "bankCh": 6,
    "no": 78,
    "chapter": "6",
    "group": "STO",
    "question": "Số khối của tập tin dữ liệu là:",
    "options": [
      "3.333",
      "3.334",
      "3.636",
      "4.000"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: B = 1024 bytes, con trỏ khối P = 6 bytes. Một tập tin gồm 40.000 bản ghi chiều dài cố định, lưu trữ không phủ và liên tục. Mỗi bản ghi gồm các trường: studentID (10 bytes), fullName (30 bytes), classID (8 bytes), email (25 bytes), enrollDate (10 bytes). Trong đó studentID là khóa chính, email là khóa dự tuyển. Các bản ghi được sắp xếp vật lý theo studentID.",
    "explanation": "b = ⌈40000/12⌉ = ⌈3333,33⌉ = 3334."
  },
  {
    "id": "B6-79",
    "bankCh": 6,
    "no": 79,
    "chapter": "6",
    "group": "STO",
    "question": "Giả sử đánh primary index trên studentID. Hệ số phân khối của tập tin chỉ mục là:",
    "options": [
      "48",
      "56",
      "64",
      "72"
    ],
    "answer": "C",
    "context": "Dữ kiện chung: B = 1024 bytes, con trỏ khối P = 6 bytes. Một tập tin gồm 40.000 bản ghi chiều dài cố định, lưu trữ không phủ và liên tục. Mỗi bản ghi gồm các trường: studentID (10 bytes), fullName (30 bytes), classID (8 bytes), email (25 bytes), enrollDate (10 bytes). Trong đó studentID là khóa chính, email là khóa dự tuyển. Các bản ghi được sắp xếp vật lý theo studentID.",
    "explanation": "R<sub>i</sub> = V + P = 10 + 6 = 16 bytes; bfr<sub>i</sub> = ⌊1024/16⌋ = 64."
  },
  {
    "id": "B6-80",
    "bankCh": 6,
    "no": 80,
    "chapter": "6",
    "group": "STO",
    "question": "Giả sử đánh primary index trên studentID. Số lần truy xuất khối trung bình để tìm một bản ghi theo giá trị studentID cho trước là:",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: B = 1024 bytes, con trỏ khối P = 6 bytes. Một tập tin gồm 40.000 bản ghi chiều dài cố định, lưu trữ không phủ và liên tục. Mỗi bản ghi gồm các trường: studentID (10 bytes), fullName (30 bytes), classID (8 bytes), email (25 bytes), enrollDate (10 bytes). Trong đó studentID là khóa chính, email là khóa dự tuyển. Các bản ghi được sắp xếp vật lý theo studentID.",
    "explanation": "Số mục chỉ mục r<sub>i</sub> = b = 3334; b<sub>i</sub> = ⌈3334/64⌉ = ⌈52,09⌉ = 53 khối; binary search: ⌈log<sub>2</sub> 53⌉ = 6; cộng 1 lần đọc block dữ liệu ⇒ 7."
  },
  {
    "id": "B7-1",
    "bankCh": 7,
    "no": 1,
    "chapter": "7",
    "group": "SEC",
    "question": "Các loại vấn đề an ninh (types of security) trong cơ sở dữ liệu bao gồm:",
    "options": [
      "Chỉ các vấn đề kỹ thuật liên quan tới hệ thống",
      "Vấn đề pháp lý và đạo đức, vấn đề chính sách, vấn đề liên quan tới hệ thống, và nhu cầu xác định nhiều mức bảo mật khác nhau",
      "Chỉ vấn đề mật khẩu và tài khoản người dùng",
      "Chỉ vấn đề mã hóa dữ liệu trên đường truyền"
    ],
    "answer": "B"
  },
  {
    "id": "B7-2",
    "bankCh": 7,
    "no": 2,
    "chapter": "7",
    "group": "SEC",
    "question": "Ba khái niệm cơ bản trong an ninh cơ sở dữ liệu là Authentication, Authorization và Access Control. Chọn phát biểu ĐÚNG:",
    "options": [
      "Authentication là cơ chế kiểm soát quyền truy cập vào từng đối tượng trong cơ sở dữ liệu",
      "Authorization là cơ chế xác minh xem người dùng có đúng là người mà họ tự nhận hay không",
      "Access Control là cơ chế của DBMS nhằm hạn chế truy cập vào cơ sở dữ liệu như một tổng thể, được thực hiện thông qua việc tạo tài khoản và mật khẩu",
      "Cả ba khái niệm về bản chất là như nhau"
    ],
    "answer": "C",
    "explanation": "Authentication mới là xác minh danh tính; Authorization là việc trao quyền/đặc quyền cho một chủ thể."
  },
  {
    "id": "B7-3",
    "bankCh": 7,
    "no": 3,
    "chapter": "7",
    "group": "SEC",
    "question": "Ba loại mối đe dọa chính đối với cơ sở dữ liệu là:",
    "options": [
      "Mất tài khoản, mất mật khẩu, mất kết nối",
      "Mất tính toàn vẹn (integrity), mất tính sẵn sàng (availability), mất tính bí mật (confidentiality)",
      "Mất hiệu năng, mất dung lượng, mất chỉ mục",
      "Mất khóa chính, mất khóa ngoại, mất ràng buộc"
    ],
    "answer": "B"
  },
  {
    "id": "B7-4",
    "bankCh": 7,
    "no": 4,
    "chapter": "7",
    "group": "SEC",
    "question": "Bốn nhóm biện pháp đối phó (countermeasures) để bảo vệ cơ sở dữ liệu trước các mối đe dọa là:",
    "options": [
      "Sao lưu, phục hồi, nhân bản, phân mảnh",
      "Access control, inference control, flow control, encryption",
      "Chuẩn hóa, đánh chỉ mục, phân quyền, kiểm toán",
      "Firewall, antivirus, VPN, backup"
    ],
    "answer": "B"
  },
  {
    "id": "B7-5",
    "bankCh": 7,
    "no": 5,
    "chapter": "7",
    "group": "SEC",
    "question": "Biện pháp inference control nhằm giải quyết vấn đề an ninh nào?",
    "options": [
      "Ngăn người dùng đăng nhập trái phép vào hệ thống",
      "Ngăn việc suy diễn ra thông tin cá nhân nhạy cảm từ cơ sở dữ liệu thống kê (statistical database) vốn chỉ cung cấp thông tin tổng hợp",
      "Ngăn dữ liệu bị đọc trộm trên đường truyền",
      "Ngăn việc ghi dữ liệu xuống mức bảo mật thấp hơn"
    ],
    "answer": "B"
  },
  {
    "id": "B7-6",
    "bankCh": 7,
    "no": 6,
    "chapter": "7",
    "group": "SEC",
    "question": "Trong flow control, các kênh cho phép thông tin chảy một cách ngầm ẩn theo cách vi phạm chính sách bảo mật của tổ chức được gọi là:",
    "options": [
      "Access paths",
      "Covert channels",
      "Audit trails",
      "Cryptosystems"
    ],
    "answer": "B"
  },
  {
    "id": "B7-7",
    "bankCh": 7,
    "no": 7,
    "chapter": "7",
    "group": "SEC",
    "question": "DBMS thường cung cấp hai loại cơ chế bảo mật cơ sở dữ liệu nào?",
    "options": [
      "Cơ chế sao lưu và cơ chế phục hồi",
      "Cơ chế bảo mật tùy quyền (discretionary) và cơ chế bảo mật bắt buộc (mandatory)",
      "Cơ chế mã hóa và cơ chế nén",
      "Cơ chế xác thực và cơ chế kiểm toán"
    ],
    "answer": "B"
  },
  {
    "id": "B7-8",
    "bankCh": 7,
    "no": 8,
    "chapter": "7",
    "group": "SEC",
    "question": "Vai trò chính của DBA (Database Administrator) trong an ninh cơ sở dữ liệu là gì?",
    "options": [
      "Chỉ viết truy vấn SQL giúp người dùng",
      "Là đầu mối trung tâm quản lý toàn bộ hệ thống: cấp đặc quyền cho người dùng, phân loại người dùng và dữ liệu theo chính sách của tổ chức, và chịu trách nhiệm về an ninh tổng thể",
      "Chỉ giám sát các tập tin log của hệ thống",
      "Chỉ thiết lập mật khẩu cho người dùng"
    ],
    "answer": "B"
  },
  {
    "id": "B7-9",
    "bankCh": 7,
    "no": 9,
    "chapter": "7",
    "group": "SEC",
    "question": "Tài khoản DBA (system/superuser account) cung cấp bốn năng lực: (1) tạo tài khoản, (2) cấp đặc quyền, (3) thu hồi đặc quyền, (4) gán mức bảo mật. Chúng thuộc loại cơ chế nào?",
    "options": [
      "Cả bốn đều thuộc cơ chế tùy quyền (discretionary)",
      "(1) là access control; (2) và (3) là cơ chế tùy quyền (discretionary); (4) dùng cho phân quyền bắt buộc (mandatory)",
      "(1) và (2) là mandatory; (3) và (4) là discretionary",
      "Cả bốn đều thuộc cơ chế bắt buộc (mandatory)"
    ],
    "answer": "B"
  },
  {
    "id": "B7-10",
    "bankCh": 7,
    "no": 10,
    "chapter": "7",
    "group": "SEC",
    "question": "Nhật ký hệ thống (system log) được dùng chủ yếu cho mục đích bảo mật thì được gọi là gì, và được dùng khi nào?",
    "options": [
      "Gọi là transaction log; dùng để tăng tốc truy vấn",
      "Gọi là audit trail; khi nghi ngờ có can thiệp trái phép, người ta thực hiện database audit bằng cách rà soát log để xem lại mọi truy cập và thao tác trong một khoảng thời gian",
      "Gọi là covert channel; dùng để phát hiện luồng thông tin ngầm",
      "Gọi là access matrix; dùng để lưu ma trận quyền"
    ],
    "answer": "B"
  },
  {
    "id": "B7-11",
    "bankCh": 7,
    "no": 11,
    "chapter": "7",
    "group": "SEC",
    "question": "Biện pháp nào có thể được áp dụng để bảo vệ an toàn cho cơ sở dữ liệu?",
    "options": [
      "Flow control",
      "Inference control",
      "Access control và Encryption",
      "Tất cả các câu trên đều đúng"
    ],
    "answer": "D"
  },
  {
    "id": "B7-12",
    "bankCh": 7,
    "no": 12,
    "chapter": "7",
    "group": "SEC",
    "question": "Trong bảo mật cơ sở dữ liệu, tính chất nào đòi hỏi dữ liệu phải được bảo vệ khỏi việc bị chỉnh sửa trái phép?",
    "options": [
      "Tính sẵn sàng (availability)",
      "Tính bí mật (confidentiality)",
      "Tính toàn vẹn (integrity)",
      "Tính không thể chối bỏ (non-repudiation)"
    ],
    "answer": "C"
  },
  {
    "id": "B7-13",
    "bankCh": 7,
    "no": 13,
    "chapter": "7",
    "group": "SEC",
    "question": "Nguyên tắc nền tảng của DAC là gì?",
    "options": [
      "Quyền truy cập được quyết định bởi nhãn bảo mật của dữ liệu",
      "Người dùng bảo vệ những gì mình sở hữu; chủ sở hữu có thể cấp quyền cho người khác và tự quyết định loại quyền (đọc/ghi/thực thi...) được cấp",
      "Quyền truy cập được gán cho vai trò, người dùng được gán vào vai trò",
      "Mọi quyền truy cập đều do DBA quyết định tập trung, người sở hữu không có tiếng nói"
    ],
    "answer": "B",
    "explanation": "Cách thực thi DAC điển hình trong hệ CSDL là dựa trên việc cấp (GRANT) và thu hồi (REVOKE) đặc quyền."
  },
  {
    "id": "B7-14",
    "bankCh": 7,
    "no": 14,
    "chapter": "7",
    "group": "SEC",
    "question": "Các mức phân quyền trong DAC bao gồm:",
    "options": [
      "Chỉ có mức tài khoản (account level)",
      "Chỉ có mức quan hệ/bảng (relation/table level)",
      "Cả mức tài khoản và mức quan hệ/bảng",
      "Chỉ có mức thuộc tính (attribute level)"
    ],
    "answer": "C"
  },
  {
    "id": "B7-15",
    "bankCh": 7,
    "no": 15,
    "chapter": "7",
    "group": "SEC",
    "question": "Đặc quyền nào sau đây thuộc mức tài khoản (account level) chứ không phải mức quan hệ?",
    "options": [
      "Quyền SELECT trên bảng EMPLOYEE",
      "Quyền CREATE SCHEMA / CREATE TABLE để tạo lược đồ hoặc quan hệ cơ sở",
      "Quyền REFERENCES trên bảng DEPARTMENT",
      "Quyền UPDATE trên cột SALARY của bảng EMPLOYEE"
    ],
    "answer": "B",
    "explanation": "Các đặc quyền mức tài khoản còn gồm CREATE VIEW, ALTER, DROP, MODIFY, SELECT xét ở phạm vi năng lực của chính tài khoản."
  },
  {
    "id": "B7-16",
    "bankCh": 7,
    "no": 16,
    "chapter": "7",
    "group": "SEC",
    "question": "Đặc quyền REFERENCES trên quan hệ R cho phép tài khoản làm gì?",
    "options": [
      "Đọc toàn bộ dữ liệu của R",
      "Tham chiếu tới R khi định nghĩa các ràng buộc toàn vẹn; đặc quyền này có thể giới hạn trên một số thuộc tính cụ thể của R",
      "Chèn, xóa, sửa các bộ của R",
      "Cấp lại quyền trên R cho tài khoản khác"
    ],
    "answer": "B"
  },
  {
    "id": "B7-17",
    "bankCh": 7,
    "no": 17,
    "chapter": "7",
    "group": "SEC",
    "question": "Đặc quyền nào có thể được chỉ định giới hạn trên từng thuộc tính cụ thể?",
    "options": [
      "SELECT và DELETE",
      "INSERT và UPDATE",
      "DELETE và DROP",
      "SELECT và UPDATE"
    ],
    "answer": "B",
    "explanation": "Ví dụ: `GRANT UPDATE ON EMPLOYEE (SALARY) TO A4;`. Các đặc quyền SELECT và DELETE không đặc tả theo thuộc tính."
  },
  {
    "id": "B7-18",
    "bankCh": 7,
    "no": 18,
    "chapter": "7",
    "group": "SEC",
    "question": "Trong mô hình Access Matrix, hàng, cột và mỗi ô của ma trận lần lượt đại diện cho gì?",
    "options": [
      "Hàng là đối tượng (objects), cột là chủ thể (subjects), ô chứa quyền truy cập",
      "Hàng là chủ thể (subjects: người dùng, tài khoản, chương trình), cột là đối tượng (objects: quan hệ, bản ghi, cột, view, thao tác), ô M(i, j) chứa loại quyền mà chủ thể i có trên đối tượng j",
      "Hàng là quyền truy cập, cột là chủ thể, ô chứa đối tượng",
      "Hàng và cột đều là chủ thể, ô chứa đối tượng mà họ sở hữu"
    ],
    "answer": "B"
  },
  {
    "id": "B7-19",
    "bankCh": 7,
    "no": 19,
    "chapter": "7",
    "group": "SEC",
    "question": "Vì sao cơ chế view được xem là một công cụ phân quyền tùy quyền quan trọng?",
    "options": [
      "Vì view lưu sẵn kết quả truy vấn nên chạy nhanh hơn",
      "Vì chủ sở hữu A có thể tạo một view chỉ gồm những cột (hoặc chỉ những dòng) mà A muốn cho B thấy, rồi cấp SELECT trên view đó cho B",
      "Vì view không thể bị thu hồi quyền",
      "Vì view tự động mã hóa dữ liệu nhạy cảm"
    ],
    "answer": "B"
  },
  {
    "id": "B7-20",
    "bankCh": 7,
    "no": 20,
    "chapter": "7",
    "group": "SEC",
    "question": "Để tạo được một view, tài khoản cần điều kiện gì?",
    "options": [
      "Phải là chủ sở hữu của ít nhất một bảng trong view",
      "Phải có đặc quyền SELECT trên tất cả các quan hệ tham gia vào định nghĩa của view",
      "Phải có đặc quyền ALTER trên các bảng liên quan",
      "Phải được DBA cấp GRANT OPTION"
    ],
    "answer": "B"
  },
  {
    "id": "B7-21",
    "bankCh": 7,
    "no": 21,
    "chapter": "7",
    "group": "SEC",
    "question": "Mệnh đề WITH GRANT OPTION có ý nghĩa gì và kéo theo hệ quả nào?",
    "options": [
      "Cấp quyền vĩnh viễn, không thể thu hồi",
      "Cho phép người được cấp tiếp tục cấp đặc quyền đó cho tài khoản khác; do đó đặc quyền có thể lan truyền mà chủ sở hữu không hay biết, và khi chủ sở hữu thu hồi thì mọi quyền đã lan truyền từ đó cũng bị hệ thống tự động thu hồi",
      "Chỉ cho phép cấp quyền trong cùng một phiên làm việc",
      "Chuyển quyền sở hữu quan hệ sang cho người được cấp"
    ],
    "answer": "B"
  },
  {
    "id": "B7-22",
    "bankCh": 7,
    "no": 22,
    "chapter": "7",
    "group": "SEC",
    "question": "Cho các tài khoản A1 (chủ sở hữu bảng EMP), A2, A3, A4, A5. A1 thực hiện:",
    "options": [
      "A2 vẫn còn quyền SELECT trên EMP, còn A3 mất quyền",
      "Quyền SELECT của A3 và A5 bị ảnh hưởng bởi lệnh REVOKE trên A2",
      "A2 mất quyền SELECT (kèm mọi quyền mà A2 đã lan truyền, nếu có); A3 và A5 vẫn giữ SELECT vì được A1 cấp trực tiếp; A4 vẫn giữ INSERT, DELETE",
      "Toàn bộ quyền của A2, A3, A4, A5 đều bị thu hồi"
    ],
    "answer": "C",
    "code": "GRANT SELECT ON EMP TO A2 WITH GRANT OPTION;\nGRANT SELECT ON EMP TO A3;\nGRANT INSERT, DELETE ON EMP TO A4;\nGRANT SELECT ON EMP TO A5;\nREVOKE SELECT ON EMP FROM A2;",
    "ask": "Chọn phát biểu ĐÚNG:"
  },
  {
    "id": "B7-23",
    "bankCh": 7,
    "no": 23,
    "chapter": "7",
    "group": "SEC",
    "question": "Xét đoạn lệnh sau (A1 là chủ sở hữu EMP):",
    "options": [
      "A2 mất quyền; A3 và A4 vẫn giữ quyền SELECT",
      "A2, A3, A4 đều mất quyền",
      "Tất cả các tài khoản đều giữ quyền",
      "Chỉ A2 và A4 mất quyền, A3 giữ quyền"
    ],
    "answer": "A",
    "code": "GRANT SELECT ON EMP TO A2 WITH GRANT OPTION;\nGRANT SELECT ON EMP TO A3;\nGRANT SELECT ON EMP TO A4;\nREVOKE SELECT ON EMP FROM A2;",
    "ask": "Sau lệnh REVOKE, quyền SELECT trên EMP sẽ như thế nào?",
    "explanation": "A3 và A4 nhận quyền trực tiếp từ A1 chứ không qua A2 nên không bị dây chuyền."
  },
  {
    "id": "B7-24",
    "bankCh": 7,
    "no": 24,
    "chapter": "7",
    "group": "SEC",
    "question": "A1 tạo bảng Dept và thực hiện chuỗi thao tác sau:",
    "options": [
      "A3 và A4 mất quyền SELECT, A2 vẫn còn quyền",
      "A3 mất quyền, A2 và A4 vẫn còn quyền",
      "Cả A2, A3 và A4 đều mất quyền SELECT trên Dept",
      "Tất cả các phát biểu trên đều sai"
    ],
    "answer": "C",
    "code": "-- A1 thuc hien:\nGRANT SELECT ON Dept TO A2 WITH GRANT OPTION;\n-- A2 thuc hien:\nGRANT SELECT ON A1.Dept TO A3 WITH GRANT OPTION;\n-- A3 thuc hien:\nGRANT SELECT ON A1.Dept TO A4;\n-- A1 thuc hien:\nREVOKE SELECT ON Dept FROM A2;",
    "ask": "Chọn phát biểu ĐÚNG:",
    "explanation": "Thu hồi quyền của A2 kéo theo việc thu hồi dây chuyền toàn bộ nhánh quyền do A2 lan truyền: A3 rồi tới A4."
  },
  {
    "id": "B7-25",
    "bankCh": 7,
    "no": 25,
    "chapter": "7",
    "group": "SEC",
    "question": "Nhược điểm cố hữu của DAC là gì?",
    "options": [
      "Chỉ áp dụng được cho bảng có kích thước lớn",
      "DAC không hạn chế được việc thông tin từ một đối tượng mà chủ thể được phép đọc lại bị ghi sang một đối tượng khác; điều này bị chương trình Trojan horse lợi dụng",
      "Không thể cấp đặc quyền SELECT",
      "Không có cơ chế thu hồi đặc quyền"
    ],
    "answer": "B"
  },
  {
    "id": "B7-26",
    "bankCh": 7,
    "no": 26,
    "chapter": "7",
    "group": "SEC",
    "question": "Một DBA thiết lập phân quyền trong DBMS như sau:\n• Bảng Invoice: select(user1), insert(user2), select(user3)\n• Bảng Customer: delete(user1), select(user2)\nCách phân quyền này là hiện thực của mô hình điều khiển truy cập nào?",
    "options": [
      "DAC (Discretionary Access Control)",
      "MAC (Mandatory Access Control)",
      "Mô hình no read-down, no write-up",
      "Mô hình no read-up, no write-down"
    ],
    "answer": "A",
    "explanation": "Quyền được gán trực tiếp cho từng tài khoản trên từng đối tượng ⇒ đúng bản chất ma trận truy cập của DAC."
  },
  {
    "id": "B7-27",
    "bankCh": 7,
    "no": 27,
    "chapter": "7",
    "group": "SEC",
    "question": "MAC cấp quyền truy cập dựa trên căn cứ nào?",
    "options": [
      "Dựa trên ý muốn của chủ sở hữu đối tượng",
      "Dựa trên mức thẩm quyền (clearance level) của người dùng và mức nhạy cảm (sensitivity level) của dữ liệu",
      "Dựa trên vai trò công việc của người dùng",
      "Dựa trên thời điểm người dùng đăng nhập"
    ],
    "answer": "B"
  },
  {
    "id": "B7-28",
    "bankCh": 7,
    "no": 28,
    "chapter": "7",
    "group": "SEC",
    "question": "Thứ tự các lớp bảo mật điển hình trong mô hình Bell–LaPadula là:",
    "options": [
      "TS ≥ S ≥ C ≥ U (Top Secret ≥ Secret ≥ Confidential ≥ Unclassified)",
      "U ≥ C ≥ S ≥ TS",
      "S ≥ TS ≥ U ≥ C",
      "Các lớp không có thứ tự, chỉ phân biệt theo tên"
    ],
    "answer": "A"
  },
  {
    "id": "B7-29",
    "bankCh": 7,
    "no": 29,
    "chapter": "7",
    "group": "SEC",
    "question": "Mô hình Bell–LaPadula áp dụng hai nguyên tắc nào?",
    "options": [
      "Người dùng chỉ đọc được dữ liệu ở mức thấp hơn hoặc bằng mức của mình, và ghi được xuống bất kỳ mức nào",
      "Người dùng chỉ đọc được dữ liệu ở mức thấp hơn hoặc bằng mức của mình (no read-up) và chỉ ghi được lên mức cao hơn hoặc bằng mức của mình (no write-down)",
      "Người dùng đọc và ghi tự do miễn là có quyền trong ma trận truy cập",
      "Người dùng chỉ ghi được xuống mức thấp hơn nhưng đọc được ở mọi mức"
    ],
    "answer": "B"
  },
  {
    "id": "B7-30",
    "bankCh": 7,
    "no": 30,
    "chapter": "7",
    "group": "SEC",
    "question": "Hai nguyên tắc của Bell–LaPadula được phát biểu hình thức như thế nào?",
    "options": [
      "Simple security property: chủ thể S chỉ được đọc đối tượng O nếu class(S) ≥ class(O). Star property: S chỉ được ghi vào O nếu class(S) ≤ class(O)",
      "Simple security property: class(S) ≤ class(O) cho đọc; Star property: class(S) ≥ class(O) cho ghi",
      "Cả hai đều yêu cầu class(S) = class(O)",
      "Simple security property áp dụng cho ghi, star property áp dụng cho đọc"
    ],
    "answer": "A"
  },
  {
    "id": "B7-31",
    "bankCh": 7,
    "no": 31,
    "chapter": "7",
    "group": "SEC",
    "question": "Nguyên lý Bell–LaPadula (no read-up & no write-down) và nguyên lý BiBa (no read-down & no write-up) lần lượt nhằm bảo vệ tính chất nào?",
    "options": [
      "Bell–LaPadula bảo vệ tính toàn vẹn; BiBa bảo vệ tính bí mật",
      "Bell–LaPadula bảo vệ tính bí mật (confidentiality); BiBa bảo vệ tính toàn vẹn (integrity)",
      "Bell–LaPadula bảo vệ tính sẵn sàng; BiBa bảo vệ tính liên tục",
      "Cả hai đều nhằm bảo vệ tính sẵn sàng của dữ liệu"
    ],
    "answer": "B"
  },
  {
    "id": "B7-32",
    "bankCh": 7,
    "no": 32,
    "chapter": "7",
    "group": "SEC",
    "question": "Lược đồ của một quan hệ đa mức (multilevel relation) có dạng R(A<sub>1</sub>, C<sub>1</sub>, A<sub>2</sub>, C<sub>2</sub>, ..., A<sub>n</sub>, C<sub>n</sub>, TC). Thuộc tính TC mang ý nghĩa gì?",
    "options": [
      "Tổng số thuộc tính được phân loại trong bộ",
      "Nhãn phân loại của cả bộ, bằng giá trị cao nhất trong các nhãn phân loại của mọi thuộc tính trong bộ đó",
      "Nhãn phân loại thấp nhất trong bộ",
      "Nhãn phân loại của khóa biểu kiến"
    ],
    "answer": "B"
  },
  {
    "id": "B7-33",
    "bankCh": 7,
    "no": 33,
    "chapter": "7",
    "group": "SEC",
    "question": "Khóa biểu kiến (apparent key) của một quan hệ đa mức là gì?",
    "options": [
      "Khóa được mã hóa để che giấu giá trị thật",
      "Tập thuộc tính lẽ ra đã tạo thành khóa chính nếu đây là một quan hệ thông thường (đơn mức)",
      "Thuộc tính TC của quan hệ",
      "Khóa được sinh tự động cho từng mức bảo mật"
    ],
    "answer": "B"
  },
  {
    "id": "B7-34",
    "bankCh": 7,
    "no": 34,
    "chapter": "7",
    "group": "SEC",
    "question": "Ràng buộc entity integrity trong quan hệ đa mức phát biểu rằng:",
    "options": [
      "Mọi thuộc tính trong bộ phải có cùng một nhãn phân loại",
      "Các thuộc tính thuộc khóa biểu kiến không được NULL và phải có cùng nhãn phân loại trong mỗi bộ; ngoài ra mọi thuộc tính khác trong bộ phải có nhãn lớn hơn hoặc bằng nhãn của khóa biểu kiến",
      "Khóa biểu kiến phải luôn có nhãn cao nhất trong bộ",
      "Mỗi bộ chỉ được xuất hiện ở đúng một mức bảo mật"
    ],
    "answer": "B",
    "explanation": "Ràng buộc này bảo đảm người dùng nhìn thấy được khóa nếu họ được phép nhìn thấy bất kỳ phần nào của bộ."
  },
  {
    "id": "B7-35",
    "bankCh": 7,
    "no": 35,
    "chapter": "7",
    "group": "SEC",
    "question": "Một user có mức bảo mật U thực hiện `SELECT * FROM Project` sẽ nhìn thấy:",
    "options": [
      "Một bộ: (Alpha, U) | (100, U) | (NULL, U) | TC = U",
      "Một bộ: (Alpha, U) | (NULL, U) | (NULL, U) | TC = U",
      "Hai bộ: (Alpha, U) | (100, U) | (NULL, U) | U và (Beta, U) | (NULL, U) | (NULL, U) | U",
      "Không nhìn thấy bộ nào (bảng rỗng)"
    ],
    "answer": "A",
    "context": "Dữ kiện chung: quan hệ đa mức Project dùng cơ chế MAC với quy ước nhãn S > C > U; ProjName là khóa biểu kiến. Mỗi giá trị kèm nhãn phân loại của nó:\n(Alpha, U) | (100, U) | (Active, C) | TC = C\n(Beta, C) | (250, S) | (Delayed, C) | TC = S",
    "explanation": "Bộ Beta có khóa biểu kiến ở mức C > U nên bị lọc bỏ hoàn toàn. Với bộ Alpha: Budget có nhãn U nên hiển thị giá trị 100; Status có nhãn C nên bị thay bằng NULL; TC hạ xuống U."
  },
  {
    "id": "B7-36",
    "bankCh": 7,
    "no": 36,
    "chapter": "7",
    "group": "SEC",
    "question": "Một user có mức bảo mật C thực hiện `SELECT * FROM Project` sẽ nhìn thấy giá trị Budget của hai dự án lần lượt là:",
    "options": [
      "100 và 250",
      "100 và NULL",
      "NULL và 250",
      "NULL và NULL"
    ],
    "answer": "B",
    "context": "Dữ kiện chung: quan hệ đa mức Project dùng cơ chế MAC với quy ước nhãn S > C > U; ProjName là khóa biểu kiến. Mỗi giá trị kèm nhãn phân loại của nó:\n(Alpha, U) | (100, U) | (Active, C) | TC = C\n(Beta, C) | (250, S) | (Delayed, C) | TC = S",
    "explanation": "User C thấy được Alpha (Budget nhãn U ≤ C) nhưng Budget của Beta có nhãn S > C nên bị che thành NULL. Cả hai bộ đều hiện ra vì khóa biểu kiến của chúng (U và C) đều ≤ C."
  },
  {
    "id": "B7-37",
    "bankCh": 7,
    "no": 37,
    "chapter": "7",
    "group": "SEC",
    "question": "Hiện tượng nhiều bộ có cùng giá trị khóa biểu kiến nhưng giá trị các thuộc tính khác lại khác nhau tùy theo mức bảo mật của người dùng được gọi là:",
    "options": [
      "Entity integrity",
      "Polyinstantiation",
      "Covert channel",
      "Inference control"
    ],
    "answer": "B"
  },
  {
    "id": "B7-38",
    "bankCh": 7,
    "no": 38,
    "chapter": "7",
    "group": "SEC",
    "question": "Vì sao polyinstantiation lại phát sinh? Xét tình huống: một user mức C thực hiện",
    "options": [
      "Hệ thống từ chối lệnh và báo lỗi vi phạm khóa chính",
      "Hệ thống không thể ghi đè lên dữ liệu mức S (user C không thấy nó), nên tạo thêm một bộ mới có cùng khóa biểu kiến Smith ở mức C ⇒ sinh ra polyinstantiation",
      "Hệ thống nâng mức bảo mật của user C lên S để thực hiện lệnh",
      "Hệ thống hạ nhãn của thuộc tính từ S xuống C"
    ],
    "answer": "B",
    "code": "UPDATE EMPLOYEE SET Job_performance = 'Excellent'\nWHERE Name = 'Smith';",
    "ask": "trong khi giá trị Job_performance hiện tại của Smith được phân loại ở mức S."
  },
  {
    "id": "B7-39",
    "bankCh": 7,
    "no": 39,
    "chapter": "7",
    "group": "SEC",
    "question": "So sánh DAC và MAC, phát biểu nào ĐÚNG?",
    "options": [
      "DAC bảo mật cao hơn MAC và chống được mọi Trojan horse",
      "MAC linh hoạt hơn DAC và phù hợp với hầu hết môi trường ứng dụng",
      "DAC linh hoạt, dễ áp dụng cho nhiều lĩnh vực nhưng dễ bị tấn công Trojan horse; MAC bảo vệ chặt chẽ (ngăn mọi luồng thông tin bất hợp pháp) nhưng quá cứng nhắc và chỉ dùng được trong môi trường hạn chế",
      "DAC và MAC có mức bảo mật và tính linh hoạt như nhau"
    ],
    "answer": "C",
    "explanation": "Trong nhiều tình huống thực tế, DAC vẫn được ưa chuộng vì cân bằng tốt hơn giữa bảo mật và khả năng áp dụng."
  },
  {
    "id": "B7-40",
    "bankCh": 7,
    "no": 40,
    "chapter": "7",
    "group": "SEC",
    "question": "Chọn phát biểu ĐÚNG:",
    "options": [
      "RBAC chỉ là tên gọi khác của DAC",
      "MAC dễ hiện thực hơn DAC",
      "MAC bảo đảm mức độ bảo mật cao hơn DAC",
      "DAC có thể ngăn chặn được các dạng tấn công Trojan horse"
    ],
    "answer": "C"
  },
  {
    "id": "B7-41",
    "bankCh": 7,
    "no": 41,
    "chapter": "7",
    "group": "SEC",
    "question": "Trong mô hình RBAC, việc phân quyền được thực hiện như thế nào?",
    "options": [
      "Quyền được gắn trực tiếp vào từng người dùng và người dùng có thể tự cấp cho người khác",
      "Quyền (permissions) được gắn với các vai trò (roles), và người dùng được gán vào những vai trò phù hợp với vị trí công việc của họ",
      "Quyền được quyết định dựa trên clearance của người dùng và nhãn của dữ liệu",
      "Quyền được xác định ngẫu nhiên mỗi lần đăng nhập"
    ],
    "answer": "B"
  },
  {
    "id": "B7-42",
    "bankCh": 7,
    "no": 42,
    "chapter": "7",
    "group": "SEC",
    "question": "Các lệnh nào được dùng để quản lý vai trò trong RBAC, và quyền được gán cho vai trò bằng cách nào?",
    "options": [
      "CREATE USER / DROP USER; gán quyền bằng ALTER",
      "CREATE ROLE / DESTROY ROLE; sau đó dùng chính GRANT và REVOKE của DAC để gán và thu hồi đặc quyền cho vai trò",
      "CREATE LABEL / DROP LABEL; gán quyền bằng nhãn bảo mật",
      "CREATE SCHEMA; gán quyền bằng view"
    ],
    "answer": "B"
  },
  {
    "id": "B7-43",
    "bankCh": 7,
    "no": 43,
    "chapter": "7",
    "group": "SEC",
    "question": "Role hierarchy (phân cấp vai trò) trong RBAC có ý nghĩa gì?",
    "options": [
      "Sắp xếp vai trò theo thứ tự bảng chữ cái để dễ tra cứu",
      "Là cách tự nhiên để tổ chức các vai trò sao cho phản ánh đúng các tuyến thẩm quyền và trách nhiệm trong tổ chức",
      "Là cách gán nhãn bảo mật cho từng vai trò",
      "Là cơ chế mã hóa quyền của vai trò"
    ],
    "answer": "B"
  },
  {
    "id": "B7-44",
    "bankCh": 7,
    "no": 44,
    "chapter": "7",
    "group": "SEC",
    "question": "Yếu tố nào sau đây cũng là một cân nhắc quan trọng trong hệ thống RBAC?",
    "options": [
      "Kích thước khối đĩa dùng để lưu bảng phân quyền",
      "Các ràng buộc thời gian trên vai trò: thời điểm và thời lượng kích hoạt vai trò, việc kích hoạt vai trò này kéo theo kích hoạt vai trò khác theo thời gian",
      "Số lượng chỉ mục được tạo trên bảng vai trò",
      "Thuật toán băm dùng để lưu mật khẩu"
    ],
    "answer": "B"
  },
  {
    "id": "B7-45",
    "bankCh": 7,
    "no": 45,
    "chapter": "7",
    "group": "SEC",
    "question": "Vì sao RBAC được xem là rất phù hợp cho các ứng dụng nền Web quy mô lớn?",
    "options": [
      "Vì RBAC không cần lưu trữ thông tin người dùng",
      "Vì RBAC đáp ứng tốt các yêu cầu bảo mật của doanh nghiệp quy mô lớn, trong khi DAC và MAC thiếu những năng lực cần thiết cho các yêu cầu này",
      "Vì RBAC tự động mã hóa mọi dữ liệu truyền trên mạng",
      "Vì RBAC thay thế hoàn toàn nhu cầu xác thực người dùng"
    ],
    "answer": "B"
  },
  {
    "id": "B7-46",
    "bankCh": 7,
    "no": 46,
    "chapter": "7",
    "group": "SEC",
    "question": "Phân biệt plaintext và ciphertext:",
    "options": [
      "Plaintext là nội dung gốc đọc được và cần được bảo vệ; ciphertext là kết quả sau khi mã hóa plaintext bằng một thuật toán, không đọc được",
      "Plaintext là dữ liệu đã mã hóa, ciphertext là dữ liệu gốc",
      "Plaintext là khóa mã hóa, ciphertext là khóa giải mã",
      "Cả hai đều chỉ nội dung đã được mã hóa, chỉ khác thuật toán"
    ],
    "answer": "A",
    "explanation": "Cryptosystem = thuật toán mã hóa + thuật toán giải mã, và cả hai đều cần khóa."
  },
  {
    "id": "B7-47",
    "bankCh": 7,
    "no": 47,
    "chapter": "7",
    "group": "SEC",
    "question": "Chọn phát biểu ĐÚNG về sự khác nhau giữa mã hóa đối xứng và bất đối xứng:",
    "options": [
      "Đối xứng dùng hai khóa khác nhau, bất đối xứng dùng một khóa duy nhất",
      "Đối xứng dùng cùng một khóa cho cả mã hóa và giải mã (K<sub>E</sub> = K<sub>D</sub>); bất đối xứng dùng cặp khóa công khai/riêng tư (K<sub>E</sub> ≠ K<sub>D</sub>)",
      "Cả hai đều dùng chung một khóa cho mã hóa và giải mã",
      "Mã hóa đối xứng chậm hơn mã hóa bất đối xứng"
    ],
    "answer": "B"
  },
  {
    "id": "B7-48",
    "bankCh": 7,
    "no": 48,
    "chapter": "7",
    "group": "SEC",
    "question": "So sánh hiệu năng và mức bảo mật của hai loại hệ mật:",
    "options": [
      "Mã hóa/giải mã đối xứng nhanh hơn, nhưng mức bảo mật thấp hơn so với hệ mật khóa công khai",
      "Mã hóa đối xứng vừa nhanh hơn vừa an toàn hơn",
      "Mã hóa bất đối xứng vừa nhanh hơn vừa an toàn hơn",
      "Hai loại có tốc độ và mức bảo mật tương đương"
    ],
    "answer": "A",
    "explanation": "Vì vậy trong thực tế thường kết hợp: dùng khóa công khai của người nhận để mã hóa khóa đối xứng, rồi dùng khóa đối xứng đó mã hóa dữ liệu."
  },
  {
    "id": "B7-49",
    "bankCh": 7,
    "no": 49,
    "chapter": "7",
    "group": "SEC",
    "question": "Cặp kỹ thuật nào lần lượt là đối xứng và bất đối xứng phổ biến nhất?",
    "options": [
      "Đối xứng: RSA, DSA; bất đối xứng: DES, AES",
      "Đối xứng: DES, AES; bất đối xứng: RSA, DSA",
      "Đối xứng: RSA, AES; bất đối xứng: DES, DSA",
      "Cả bốn thuật toán đều là đối xứng"
    ],
    "answer": "B"
  },
  {
    "id": "B7-50",
    "bankCh": 7,
    "no": 50,
    "chapter": "7",
    "group": "SEC",
    "question": "Thuật toán DES có các tham số nào?",
    "options": [
      "Chia thông điệp thành khối 128 bit, khóa 256 bit",
      "Chia thông điệp thành khối 64 bit, khóa 56 bit; có thể bị phá bằng tấn công vét cạn khóa trong vài giờ",
      "Chia thông điệp thành khối 56 bit, khóa 64 bit",
      "Kích thước khối và khóa đều thay đổi được"
    ],
    "answer": "B"
  },
  {
    "id": "B7-51",
    "bankCh": 7,
    "no": 51,
    "chapter": "7",
    "group": "SEC",
    "question": "Triple DES thực hiện mã hóa theo công thức nào và có tính chất gì?",
    "options": [
      "c ← E<sub>k1</sub>(D<sub>k2</sub>(E<sub>k1</sub>(m))); khi k<sub>1</sub> = k<sub>2</sub> thì tương thích ngược với DES, và cũng có thể dùng ba khóa khác nhau",
      "c ← E<sub>k1</sub>(E<sub>k2</sub>(E<sub>k3</sub>(m))) và bắt buộc ba khóa phải khác nhau",
      "c ← D<sub>k1</sub>(D<sub>k2</sub>(m)) với hai khóa",
      "Triple DES chỉ đơn giản là chạy DES ba lần với cùng một khóa"
    ],
    "answer": "A"
  },
  {
    "id": "B7-52",
    "bankCh": 7,
    "no": 52,
    "chapter": "7",
    "group": "SEC",
    "question": "AES (Rijndael) có đặc điểm gì?",
    "options": [
      "Kích thước khối cố định 64 bit, khóa cố định 56 bit",
      "Là mã khối có kích thước khối và kích thước khóa thay đổi được, có thể đặt độc lập ở 128, 192 hoặc 256 bit",
      "Là thuật toán bất đối xứng thay thế RSA",
      "Chỉ dùng cho chữ ký số, không dùng để mã hóa dữ liệu"
    ],
    "answer": "B",
    "explanation": "AES được NIST chọn để thay thế DES; Rijndael do hai nhà mật mã học người Bỉ là Daemen và Rijmen thiết kế."
  },
  {
    "id": "B7-53",
    "bankCh": 7,
    "no": 53,
    "chapter": "7",
    "group": "SEC",
    "question": "Trong hệ mật bất đối xứng, mục đích chính của public key là gì?",
    "options": [
      "Dùng để giải mã thông điệp nhận được",
      "Dùng để mã hóa thông điệp gửi cho người nhận, bảo đảm chỉ người nắm private key tương ứng mới giải mã được",
      "Dùng để tạo chữ ký số mà không cần private key",
      "Dùng để tăng tốc quá trình mã hóa dữ liệu"
    ],
    "answer": "B"
  },
  {
    "id": "B7-54",
    "bankCh": 7,
    "no": 54,
    "chapter": "7",
    "group": "SEC",
    "question": "Bob muốn gửi thông điệp m cho Alice sao cho chỉ Alice đọc được (bảo đảm tính bí mật). Bob nên dùng khóa nào để mã hóa?",
    "options": [
      "Khóa riêng tư của Bob",
      "Khóa công khai của Alice",
      "Khóa công khai của Bob",
      "Khóa riêng tư của Alice"
    ],
    "answer": "B",
    "explanation": "Chỉ Alice có private key tương ứng để giải mã."
  },
  {
    "id": "B7-55",
    "bankCh": 7,
    "no": 55,
    "chapter": "7",
    "group": "SEC",
    "question": "Ngược lại, Bob muốn Alice xác thực được rằng thông điệp đúng là do Bob gửi và không bị sửa đổi. Bob nên dùng khóa nào?",
    "options": [
      "Khóa công khai của Alice",
      "Khóa riêng tư của Alice",
      "Khóa riêng tư của Bob",
      "Khóa công khai của Bob"
    ],
    "answer": "C",
    "explanation": "Đây chính là nguyên lý của chữ ký số: chỉ Bob có private key của mình, và bất kỳ ai cũng có thể kiểm chứng bằng public key của Bob."
  },
  {
    "id": "B7-56",
    "bankCh": 7,
    "no": 56,
    "chapter": "7",
    "group": "SEC",
    "question": "Chữ ký số (digital signature) cần thỏa tính chất nào?",
    "options": [
      "Phải giống hệt nhau ở mọi lần ký để dễ đối chiếu",
      "Phải khác nhau ở mỗi lần sử dụng – điều này đạt được bằng cách làm cho chữ ký là một hàm của chính thông điệp được ký, kết hợp với nhãn thời gian (time stamp)",
      "Phải được tạo bằng kỹ thuật mã hóa đối xứng",
      "Phải do Certificate Authority tạo thay cho người ký"
    ],
    "answer": "B",
    "explanation": "Chữ ký số phải không thể giả mạo được: người khác có thể kiểm chứng rằng chữ ký thực sự đến từ người tạo ra nó."
  },
  {
    "id": "B7-57",
    "bankCh": 7,
    "no": 57,
    "chapter": "7",
    "group": "SEC",
    "question": "Vấn đề mà digital certificate giải quyết là gì?",
    "options": [
      "Làm cho quá trình mã hóa nhanh hơn",
      "Bảo đảm rằng bạn đang mã hóa bằng đúng public key của đúng người cần gửi – chứng thư số đóng vai trò như một dạng \"giấy tờ tùy thân\" đi kèm khóa công khai để xác nhận khóa đó hợp lệ",
      "Thay thế hoàn toàn nhu cầu dùng private key",
      "Cho phép giải mã dữ liệu mà không cần khóa"
    ],
    "answer": "B"
  },
  {
    "id": "B7-58",
    "bankCh": 7,
    "no": 58,
    "chapter": "7",
    "group": "SEC",
    "question": "Một digital certificate gồm những thành phần nào?",
    "options": [
      "Chỉ gồm khóa công khai",
      "Một khóa công khai, thông tin định danh của chủ thể (tên, ID...), và một hoặc nhiều chữ ký số",
      "Khóa công khai và khóa riêng tư của chủ thể",
      "Mật khẩu tài khoản và nhãn bảo mật của người dùng"
    ],
    "answer": "B"
  },
  {
    "id": "B7-59",
    "bankCh": 7,
    "no": 59,
    "chapter": "7",
    "group": "SEC",
    "question": "Trong hạ tầng khóa công khai (PKI), vai trò của Certificate Authority (CA) là gì?",
    "options": [
      "Lưu giữ khóa riêng tư của tất cả người dùng",
      "Là bên thứ ba tin cậy đứng ra cấp và xác nhận chứng thư số, nhờ đó Alice và Bob có thể tin rằng khóa công khai họ nhận được đúng là của nhau",
      "Mã hóa toàn bộ dữ liệu trao đổi giữa các bên",
      "Thay thế vai trò của DBA trong việc phân quyền"
    ],
    "answer": "B"
  },
  {
    "id": "B7-60",
    "bankCh": 7,
    "no": 60,
    "chapter": "7",
    "group": "SEC",
    "question": "Vì sao chứng thư số lại cần thiết trong thực tế?",
    "options": [
      "Vì thuật toán bất đối xứng không đủ mạnh",
      "Vì trong đa số trường hợp ta không thể trao đổi khóa công khai một cách thủ công (qua USB, đĩa...) nên cần một cơ chế để kiểm chứng khóa nhận được",
      "Vì luật pháp bắt buộc mọi thông điệp phải có chứng thư",
      "Vì chứng thư số giúp giảm kích thước ciphertext"
    ],
    "answer": "B"
  }
]

export default dbMockBank
