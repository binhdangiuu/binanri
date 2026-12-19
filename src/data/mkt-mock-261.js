// Ngân hàng câu hỏi Nguyên lý Marketing (IM1019) – 6 đề thi thử, song ngữ: mỗi câu có bản "vi" và "en" (cùng thứ tự đáp án)
const mktMock = [
{
"id": "E1-Q1",
"exam": 1,
"no": 1,
"chapter": "1",
"answer": "C",
"en": {
"question": "According to Philip Kotler and the IM1019 syllabus, what is the core definition of Marketing in the modern economy?",
"options": [
"A system of measures that applies psychological pressure to push consumers into unplanned purchases.",
"The art of retailing and optimizing mass-media advertising programs.",
"The process by which a company creates value for customers and builds strong customer relationships in order to capture value from customers in return.",
"The process of producing the perfect product at the lowest cost to maximize immediate revenue."
],
"explanation": "Kotler & Armstrong define marketing as creating customer value and building strong relationships to capture value back (revenue, profit, loyalty); the retail/advertising and production-cost options describe isolated functions only."
},
"vi": {
"question": "Theo Philip Kotler và đề cương IM1019, định nghĩa cốt lõi của Marketing trong nền kinh tế hiện đại là gì?",
"options": [
"Một hệ thống biện pháp gây áp lực tâm lý để đẩy người tiêu dùng mua hàng ngoài dự định.",
"Nghệ thuật bán lẻ và tối ưu các chương trình quảng cáo trên phương tiện truyền thông đại chúng.",
"Quá trình doanh nghiệp tạo ra giá trị cho khách hàng và xây dựng mối quan hệ bền chặt với khách hàng để đổi lại thu được giá trị từ khách hàng.",
"Quá trình sản xuất sản phẩm hoàn hảo với chi phí thấp nhất để tối đa hóa doanh thu trước mắt."
],
"explanation": "Kotler & Armstrong định nghĩa marketing là tạo giá trị cho khách hàng và xây dựng quan hệ bền chặt để thu lại giá trị (doanh thu, lợi nhuận, lòng trung thành); các phương án bán lẻ/quảng cáo hay chi phí sản xuất chỉ mô tả từng chức năng riêng lẻ."
}
},
{
"id": "E1-Q2",
"exam": 1,
"no": 2,
"chapter": "1",
"answer": "D",
"en": {
"question": "The term 'Marketing Myopia' used by Theodore Levitt and the Kotler textbook warns against which condition of a company?",
"options": [
"Focusing too much on competitors and forgetting to control production costs.",
"Focusing only on the domestic market and ignoring global export potential.",
"Failing to invest in research and development of new products.",
"Over-emphasizing the specific physical product while forgetting the customer's core needs, benefits and experience."
],
"explanation": "Myopia occurs when management looks narrowly at the existing physical product instead of the customer's deeper need (e.g., railroads thought they sold locomotives, not transportation)."
},
"vi": {
"question": "Thuật ngữ 'Thiển cận marketing' (Marketing Myopia) của Theodore Levitt và giáo trình Kotler cảnh báo doanh nghiệp về tình trạng nào?",
"options": [
"Quá tập trung vào đối thủ mà quên kiểm soát chi phí sản xuất.",
"Chỉ tập trung vào thị trường trong nước và bỏ qua tiềm năng xuất khẩu toàn cầu.",
"Không đầu tư vào nghiên cứu và phát triển sản phẩm mới.",
"Quá chú trọng vào sản phẩm vật chất cụ thể mà quên nhu cầu, lợi ích và trải nghiệm cốt lõi của khách hàng."
],
"explanation": "Thiển cận xảy ra khi nhà quản lý chỉ nhìn hẹp vào sản phẩm vật chất hiện có thay vì nhu cầu sâu xa của khách hàng (ví dụ: ngành đường sắt nghĩ mình bán đầu máy xe lửa chứ không phải bán dịch vụ vận chuyển)."
}
},
{
"id": "E1-Q3",
"exam": 1,
"no": 3,
"chapter": "1",
"answer": "C",
"en": {
"question": "An airline notices that short-haul holiday passengers are very price-sensitive, hunt only for cheap tickets during promotions, and switch immediately to another airline if its price is even 50,000 VND lower. Based on the Customer Relationship Groups matrix, which quadrant is this group in, and how should it be handled?",
"options": [
"True Friends – invest the maximum budget to maintain a long-term relationship.",
"Strangers – do not transact with them at all from the start.",
"Butterflies – harvest quick profit when possible, then stop investing in the relationship because expected loyalty is very low.",
"Barnacles – raise prices on ancillary services or stop serving them."
],
"explanation": "A group with high short-term profit potential but low loyalty is 'Butterflies'; exploit the transactions for quick profit and do not waste resources building long-term loyalty."
},
"vi": {
"question": "Một hãng hàng không nhận thấy khách du lịch chặng ngắn rất nhạy cảm về giá, chỉ săn vé rẻ mùa khuyến mãi và chuyển ngay sang hãng khác nếu giá rẻ hơn dù chỉ 50.000 đồng. Theo ma trận Nhóm quan hệ khách hàng, nhóm này thuộc ô nào và nên xử lý ra sao?",
"options": [
"True Friends (Bạn thật sự) – đầu tư ngân sách tối đa để duy trì quan hệ lâu dài.",
"Strangers (Người lạ) – không giao dịch với họ ngay từ đầu.",
"Butterflies (Bướm) – tận thu lợi nhuận nhanh khi có thể, rồi ngừng đầu tư vào quan hệ vì kỳ vọng trung thành rất thấp.",
"Barnacles (Hà bám) – tăng giá dịch vụ phụ trợ hoặc ngừng phục vụ."
],
"explanation": "Nhóm có tiềm năng lợi nhuận ngắn hạn cao nhưng trung thành thấp là 'Butterflies'; hãy khai thác giao dịch để thu lợi nhanh và đừng tốn nguồn lực xây dựng lòng trung thành lâu dài."
}
},
{
"id": "E1-Q4",
"exam": 1,
"no": 4,
"chapter": "1",
"answer": "D",
"en": {
"question": "Comparing 'Customer Lifetime Value' (CLV) and 'Customer Equity', which statement is MOST ACCURATE?",
"options": [
"CLV applies only to B2B markets, while Customer Equity applies only to B2C markets.",
"CLV reflects the customer's total existing assets, while Customer Equity is the total amount customers have paid in the past.",
"Customer Equity is always smaller than the CLV of the company's most loyal customer.",
"CLV measures the net present value of all purchase streams that one individual customer contributes over their lifetime, while Customer Equity is the sum of discounted CLVs of all current and potential customers of the company."
],
"explanation": "CLV is computed per individual customer; Customer Equity is the aggregate, strategic measure: the total lifetime value of all current and future customers."
},
"vi": {
"question": "So sánh 'Giá trị vòng đời khách hàng' (CLV) và 'Tài sản khách hàng' (Customer Equity), phát biểu nào CHÍNH XÁC NHẤT?",
"options": [
"CLV chỉ áp dụng cho thị trường B2B, còn Customer Equity chỉ áp dụng cho thị trường B2C.",
"CLV phản ánh tổng tài sản hiện có của khách hàng, còn Customer Equity là tổng số tiền khách hàng đã trả trong quá khứ.",
"Customer Equity luôn nhỏ hơn CLV của khách hàng trung thành nhất của công ty.",
"CLV đo giá trị hiện tại ròng của toàn bộ dòng mua hàng mà một khách hàng mang lại trong suốt vòng đời, còn Customer Equity là tổng các CLV đã chiết khấu của tất cả khách hàng hiện tại và tiềm năng của công ty."
],
"explanation": "CLV được tính cho từng khách hàng; Customer Equity là thước đo tổng hợp mang tính chiến lược: tổng giá trị vòng đời của tất cả khách hàng hiện tại và tương lai."
}
},
{
"id": "E1-Q5",
"exam": 1,
"no": 5,
"chapter": "2",
"answer": "B",
"en": {
"question": "In the Marketing Information Ecosystem (MIE), the three internal resources used to develop information for decision-making are:",
"options": [
"Expert opinions, press information and public social-media data.",
"Internal databases, Marketing intelligence and Marketing research.",
"PESTLE macro data, competitor surveys and balance sheets.",
"Financial reports, internal personnel and labor contracts."
],
"explanation": "Per Kotler's MIE diagram, developing needed information has exactly three components: internal databases, marketing intelligence (daily external scanning) and marketing research (systematic study of a specific situation)."
},
"vi": {
"question": "Trong Hệ sinh thái thông tin marketing (MIE), ba nguồn lực nội bộ dùng để phát triển thông tin phục vụ ra quyết định là:",
"options": [
"Ý kiến chuyên gia, thông tin báo chí và dữ liệu mạng xã hội công khai.",
"Cơ sở dữ liệu nội bộ, Tình báo marketing (Marketing intelligence) và Nghiên cứu marketing.",
"Dữ liệu vĩ mô PESTLE, khảo sát đối thủ và bảng cân đối kế toán.",
"Báo cáo tài chính, nhân sự nội bộ và hợp đồng lao động."
],
"explanation": "Theo sơ đồ MIE của Kotler, việc phát triển thông tin cần thiết gồm đúng ba thành phần: cơ sở dữ liệu nội bộ, tình báo marketing (quét môi trường bên ngoài hằng ngày) và nghiên cứu marketing (nghiên cứu có hệ thống cho một tình huống cụ thể)."
}
},
{
"id": "E1-Q6",
"exam": 1,
"no": 6,
"chapter": "2",
"answer": "C",
"en": {
"question": "What is the fundamental difference between 'Marketing Intelligence' and 'Marketing Research'?",
"options": [
"Intelligence is handled by the accounting department, while research is done by the marketing department.",
"Intelligence gathers only illegal secret information, while research uses public information.",
"Intelligence is the regular collection of publicly available information about the environment and competitors, whereas research is a systematic data-collection design for a specific marketing situation.",
"Intelligence uses only secondary data, while research must use qualitative data."
],
"explanation": "Intelligence is continuous daily scanning of public sources; research is a formal project to solve one specific problem (e.g., testing a new flavor, measuring brand awareness)."
},
"vi": {
"question": "Khác biệt cơ bản giữa 'Tình báo marketing' (Marketing Intelligence) và 'Nghiên cứu marketing' (Marketing Research) là gì?",
"options": [
"Tình báo do phòng kế toán phụ trách, còn nghiên cứu do phòng marketing thực hiện.",
"Tình báo chỉ thu thập thông tin bí mật bất hợp pháp, còn nghiên cứu dùng thông tin công khai.",
"Tình báo là thu thập thường xuyên thông tin công khai về môi trường và đối thủ, còn nghiên cứu là thiết kế thu thập dữ liệu có hệ thống cho một tình huống marketing cụ thể.",
"Tình báo chỉ dùng dữ liệu thứ cấp, còn nghiên cứu bắt buộc dùng dữ liệu định tính."
],
"explanation": "Tình báo là việc quét liên tục hằng ngày các nguồn công khai; nghiên cứu là một dự án chính thức để giải quyết một vấn đề cụ thể (ví dụ: thử hương vị mới, đo mức độ nhận biết thương hiệu)."
}
},
{
"id": "E1-Q7",
"exam": 1,
"no": 7,
"chapter": "2",
"answer": "A",
"en": {
"question": "A Vietnamese electronics retail chain wants to assess the impact of rearranging its display floor on washing-machine sales. Which primary quantitative research method is appropriate and the most scientifically reliable?",
"options": [
"Experimental research (A/B testing): change the layout in some test stores and compare against a control group of stores with the layout unchanged.",
"An email survey sent randomly to former customers.",
"A focus group of female homemakers.",
"Observational research that secretly tracks customers."
],
"explanation": "Experimental (causal) research best demonstrates cause and effect, by controlling external factors through test and control groups."
},
"vi": {
"question": "Một chuỗi bán lẻ điện máy Việt Nam muốn đánh giá tác động của việc sắp xếp lại khu trưng bày đến doanh số máy giặt. Phương pháp nghiên cứu định lượng sơ cấp nào phù hợp và đáng tin cậy nhất về mặt khoa học?",
"options": [
"Nghiên cứu thực nghiệm (A/B testing): thay đổi cách bố trí ở một số cửa hàng thử nghiệm và so sánh với nhóm cửa hàng đối chứng giữ nguyên bố trí.",
"Khảo sát qua email gửi ngẫu nhiên cho khách hàng cũ.",
"Nhóm tập trung (focus group) gồm các bà nội trợ.",
"Nghiên cứu quan sát bí mật theo dõi khách hàng."
],
"explanation": "Nghiên cứu thực nghiệm (nhân quả) chứng minh quan hệ nhân quả tốt nhất, nhờ kiểm soát các yếu tố bên ngoài bằng nhóm thử nghiệm và nhóm đối chứng."
}
},
{
"id": "E1-Q8",
"exam": 1,
"no": 8,
"chapter": "2",
"answer": "C",
"en": {
"question": "Considering the 6 microenvironment forces and the 6 macroenvironment forces, which factor is correctly classified in the company's MICROenvironment?",
"options": [
"Inflation rate and commercial bank lending interest rates.",
"Breakthroughs in artificial intelligence (AI) creating a global wave of automation.",
"Publics such as the media, government agencies and local consumer-protection organizations.",
"The nationwide demographic shift from rural to urban areas."
],
"explanation": "The microenvironment has 6 actors closely tied to the company: the company, suppliers, intermediaries, customers, competitors and publics. Inflation, demographics and AI belong to the macroenvironment."
},
"vi": {
"question": "Xét 6 lực lượng môi trường vi mô và 6 lực lượng môi trường vĩ mô, yếu tố nào được xếp ĐÚNG vào môi trường VI MÔ của doanh nghiệp?",
"options": [
"Tỷ lệ lạm phát và lãi suất cho vay của ngân hàng thương mại.",
"Đột phá về trí tuệ nhân tạo (AI) tạo ra làn sóng tự động hóa toàn cầu.",
"Các nhóm công chúng như báo chí, cơ quan nhà nước và tổ chức bảo vệ người tiêu dùng địa phương.",
"Sự dịch chuyển dân số từ nông thôn ra thành thị trên toàn quốc."
],
"explanation": "Môi trường vi mô có 6 tác nhân gắn chặt với doanh nghiệp: bản thân công ty, nhà cung cấp, trung gian, khách hàng, đối thủ cạnh tranh và công chúng. Lạm phát, nhân khẩu học và AI thuộc môi trường vĩ mô."
}
},
{
"id": "E1-Q9",
"exam": 1,
"no": 9,
"chapter": "3",
"answer": "C",
"en": {
"question": "In the Model of Buyer Behavior, the marketing stimuli that enter the 'buyer's black box' include:",
"options": [
"PESTLE factors (Political, Economic, Social, Technological).",
"Purchase responses such as brand choice and purchase timing.",
"The 4Ps: Product, Price, Place and Promotion.",
"The consumer's attitudes, motives and personal beliefs."
],
"explanation": "Marketing stimuli created by the company are the 4Ps. Other stimuli come from the macroenvironment. They enter the black box and produce buyer responses."
},
"vi": {
"question": "Trong Mô hình hành vi người mua, các tác nhân kích thích marketing đi vào 'hộp đen của người mua' gồm:",
"options": [
"Các yếu tố PESTLE (Chính trị, Kinh tế, Xã hội, Công nghệ).",
"Các phản ứng mua như chọn thương hiệu và thời điểm mua.",
"4P: Sản phẩm, Giá, Phân phối và Chiêu thị.",
"Thái độ, động cơ và niềm tin cá nhân của người tiêu dùng."
],
"explanation": "Tác nhân kích thích marketing do doanh nghiệp tạo ra là 4P. Các tác nhân khác đến từ môi trường vĩ mô. Chúng đi vào hộp đen và tạo ra phản ứng của người mua."
}
},
{
"id": "E1-Q10",
"exam": 1,
"no": 10,
"chapter": "3",
"answer": "D",
"en": {
"question": "The phenomenon of 'Selective distortion' in consumer psychology means:",
"options": [
"Customers remember only messages that support brands they like.",
"Customers shop only at familiar stores near home.",
"Customers tend to screen out and ignore most daily advertising information.",
"Customers tend to interpret and distort incoming information to fit their existing beliefs and prejudices."
],
"explanation": "Perception involves three filters: selective attention (screening out), selective distortion (interpreting by existing bias) and selective retention (keeping only what reinforces one's views)."
},
"vi": {
"question": "Hiện tượng 'Bóp méo có chọn lọc' (Selective distortion) trong tâm lý người tiêu dùng có nghĩa là:",
"options": [
"Khách hàng chỉ nhớ những thông điệp ủng hộ thương hiệu họ thích.",
"Khách hàng chỉ mua sắm ở các cửa hàng quen gần nhà.",
"Khách hàng có xu hướng sàng lọc và bỏ qua phần lớn thông tin quảng cáo hằng ngày.",
"Khách hàng có xu hướng diễn giải và bóp méo thông tin nhận được cho phù hợp với niềm tin và định kiến sẵn có."
],
"explanation": "Nhận thức đi qua ba bộ lọc: chú ý có chọn lọc (sàng lọc), bóp méo có chọn lọc (diễn giải theo định kiến) và ghi nhớ có chọn lọc (chỉ giữ lại những gì củng cố quan điểm của mình)."
}
},
{
"id": "E1-Q11",
"exam": 1,
"no": 11,
"chapter": "3",
"answer": "A",
"en": {
"question": "A customer buys a premium electric car worth 2 billion VND after months of comparing specifications and safety. Two weeks after delivery, they feel anxious about whether the decision was right after reading that a competitor just cut prices. What is this psychological phenomenon, and what should the marketer do?",
"options": [
"Cognitive dissonance (post-purchase); the marketer should send a congratulatory letter and provide material proving superior safety and excellent after-sales service to reinforce confidence.",
"Physiological need; the marketer should give free fuel vouchers.",
"Selective retention; the marketer should recall the car and refund immediately.",
"Consumer myopia; the marketer should cut the price for this customer."
],
"explanation": "Cognitive dissonance is the discomfort or regret after a high-value purchase involving big trade-offs; the marketer should use post-purchase communication to reassure the customer."
},
"vi": {
"question": "Một khách hàng mua xe điện cao cấp trị giá 2 tỷ đồng sau nhiều tháng so sánh thông số và độ an toàn. Hai tuần sau khi nhận xe, họ lo lắng không biết quyết định có đúng không khi đọc tin đối thủ vừa giảm giá. Đây là hiện tượng tâm lý gì và marketer nên làm gì?",
"options": [
"Bất hòa nhận thức (sau mua); marketer nên gửi thư chúc mừng và cung cấp tài liệu chứng minh độ an toàn vượt trội cùng dịch vụ hậu mãi xuất sắc để củng cố niềm tin.",
"Nhu cầu sinh lý; marketer nên tặng phiếu sạc/nhiên liệu miễn phí.",
"Ghi nhớ có chọn lọc; marketer nên thu hồi xe và hoàn tiền ngay.",
"Thiển cận của người tiêu dùng; marketer nên giảm giá cho khách hàng này."
],
"explanation": "Bất hòa nhận thức là cảm giác khó chịu hoặc hối tiếc sau một lần mua giá trị cao có nhiều đánh đổi; marketer nên dùng truyền thông sau mua để trấn an khách hàng."
}
},
{
"id": "E1-Q12",
"exam": 1,
"no": 12,
"chapter": "3",
"answer": "B",
"en": {
"question": "According to Everett Rogers' adopter categories, which group usually acts as the most important 'Opinion Leaders' for the market?",
"options": [
"Lagging Adopters (conservative laggards – 16%).",
"Early Adopters (13.5%).",
"Innovators (pioneers – 2.5%).",
"Early Mainstream (34%)."
],
"explanation": "Although Innovators buy first, they accept extreme risk. Early Adopters have high social credibility and act as opinion leaders who set the trend for the majority."
},
"vi": {
"question": "Theo phân loại người chấp nhận của Everett Rogers, nhóm nào thường đóng vai trò 'Người dẫn dắt dư luận' (Opinion Leaders) quan trọng nhất trên thị trường?",
"options": [
"Nhóm chấp nhận muộn nhất (bảo thủ – 16%).",
"Nhóm chấp nhận sớm (Early Adopters – 13,5%).",
"Nhóm đổi mới (người tiên phong – 2,5%).",
"Nhóm số đông sớm (Early Mainstream – 34%)."
],
"explanation": "Dù nhóm Đổi mới mua đầu tiên, họ chấp nhận rủi ro rất cao. Nhóm Chấp nhận sớm có uy tín xã hội cao và là người dẫn dắt dư luận, tạo xu hướng cho số đông."
}
},
{
"id": "E1-Q13",
"exam": 1,
"no": 13,
"chapter": "3",
"answer": "C",
"en": {
"question": "In the Assael & Kotler matrix of 4 buying behaviors, which behavior occurs when buyer involvement is HIGH but perceived brand differences are VERY FEW?",
"options": [
"Variety-seeking buying behavior.",
"Habitual buying behavior.",
"Dissonance-reducing buying behavior.",
"Complex buying behavior."
],
"explanation": "High involvement + significant differences = Complex; high involvement + few differences = Dissonance-reducing (e.g., carpets, floor tiles); low involvement + few differences = Habitual (salt); low involvement + significant differences = Variety-seeking."
},
"vi": {
"question": "Trong ma trận 4 kiểu hành vi mua của Assael & Kotler, hành vi nào xảy ra khi mức độ tham gia của người mua CAO nhưng khác biệt giữa các thương hiệu RẤT ÍT?",
"options": [
"Hành vi mua tìm kiếm sự đa dạng.",
"Hành vi mua theo thói quen.",
"Hành vi mua giảm bất hòa.",
"Hành vi mua phức tạp."
],
"explanation": "Tham gia cao + khác biệt lớn = Phức tạp; tham gia cao + ít khác biệt = Giảm bất hòa (ví dụ: thảm, gạch lát nền); tham gia thấp + ít khác biệt = Thói quen (muối); tham gia thấp + khác biệt lớn = Tìm kiếm sự đa dạng."
}
},
{
"id": "E1-Q14",
"exam": 1,
"no": 14,
"chapter": "3",
"answer": "B",
"en": {
"question": "When consumers buy a daily yogurt cup at the supermarket, they quickly pick a familiar brand without deliberating or searching for information. Which marketing strategy is best for the market leader in this category?",
"options": [
"Require customers to fill out a detailed information form before payment.",
"Dominate shelf space at the point of sale, avoid stock-outs, and run continuous reminder advertising.",
"Station personal-selling advisers beside the yogurt shelf to persuade each shopper.",
"Set a very high price so consumers believe the yogurt is of superior quality."
],
"explanation": "This is habitual buying behavior. The leader protects share by ensuring shelf coverage (so out-of-stocks do not push trial of other brands) and maintaining high-frequency advertising for passive familiarity."
},
"vi": {
"question": "Khi mua hộp sữa chua hằng ngày ở siêu thị, người tiêu dùng nhanh chóng chọn thương hiệu quen thuộc mà không cân nhắc hay tìm thông tin. Chiến lược marketing nào tốt nhất cho thương hiệu dẫn đầu ngành hàng này?",
"options": [
"Yêu cầu khách hàng điền phiếu thông tin chi tiết trước khi thanh toán.",
"Chiếm lĩnh không gian kệ tại điểm bán, tránh hết hàng và quảng cáo nhắc nhớ liên tục.",
"Bố trí nhân viên bán hàng cá nhân cạnh kệ sữa chua để thuyết phục từng người mua.",
"Đặt giá thật cao để người tiêu dùng tin rằng sữa chua có chất lượng vượt trội."
],
"explanation": "Đây là hành vi mua theo thói quen. Thương hiệu dẫn đầu bảo vệ thị phần bằng cách phủ kệ đầy đủ (để hết hàng không đẩy khách thử thương hiệu khác) và duy trì quảng cáo tần suất cao tạo sự quen thuộc thụ động."
}
},
{
"id": "E1-Q15",
"exam": 1,
"no": 15,
"chapter": "3",
"answer": "D",
"en": {
"question": "Patek Philippe runs the famous message: 'You never actually own a Patek Philippe. You merely look after it for the next generation.' Which highest level of Maslow's hierarchy does this message target?",
"options": [
"Social needs and family affection.",
"Safety needs and asset protection.",
"Physiological needs.",
"Self-actualization / esteem: the need for self-fulfillment and leaving an enduring legacy."
],
"explanation": "A luxury watch costing hundreds of thousands of dollars no longer serves the time-telling (physiological) function; it symbolizes supreme status and esteem and the aspiration to leave lasting value to the next generation."
},
"vi": {
"question": "Patek Philippe có thông điệp nổi tiếng: 'Bạn không bao giờ thực sự sở hữu một chiếc Patek Philippe. Bạn chỉ giữ gìn nó cho thế hệ tiếp theo.' Thông điệp này nhắm vào bậc cao nhất nào trong tháp nhu cầu Maslow?",
"options": [
"Nhu cầu xã hội và tình cảm gia đình.",
"Nhu cầu an toàn và bảo vệ tài sản.",
"Nhu cầu sinh lý.",
"Tự thể hiện / được tôn trọng: nhu cầu khẳng định bản thân và để lại di sản lâu bền."
],
"explanation": "Một chiếc đồng hồ xa xỉ giá hàng trăm nghìn đô la không còn phục vụ chức năng xem giờ (sinh lý); nó biểu tượng cho địa vị, sự tôn trọng tột bậc và khát vọng để lại giá trị lâu dài cho thế hệ sau."
}
},
{
"id": "E1-Q16",
"exam": 1,
"no": 16,
"chapter": "3",
"answer": "D",
"en": {
"question": "Comparing the 5 stages of the Adoption Process (Awareness -> Interest -> Evaluation -> Trial -> Adoption), what is the core role of marketing at the 'Trial' stage?",
"options": [
"Broadcast mass TV advertising to maximize brand reach.",
"Cut all promotion spending to optimize profit margin.",
"Force customers to sign a long-term purchase contract immediately.",
"Reduce the customer's perceived risk by offering sampling, free trials or small trial packs."
],
"explanation": "At Trial, customers want to test the product's real value on a small scale. Marketers should provide samples, free trials or convenient return policies to remove barriers."
},
"vi": {
"question": "Xét 5 giai đoạn của Tiến trình chấp nhận (Nhận biết → Quan tâm → Đánh giá → Dùng thử → Chấp nhận), vai trò cốt lõi của marketing ở giai đoạn 'Dùng thử' là gì?",
"options": [
"Phát quảng cáo truyền hình đại chúng để tối đa độ phủ thương hiệu.",
"Cắt toàn bộ chi phí khuyến mãi để tối ưu biên lợi nhuận.",
"Buộc khách hàng ký hợp đồng mua dài hạn ngay lập tức.",
"Giảm rủi ro cảm nhận của khách hàng bằng cách tặng mẫu thử, cho dùng thử miễn phí hoặc gói dùng thử nhỏ."
],
"explanation": "Ở giai đoạn Dùng thử, khách hàng muốn kiểm tra giá trị thực của sản phẩm ở quy mô nhỏ. Marketer nên cung cấp mẫu thử, dùng thử miễn phí hoặc chính sách đổi trả thuận tiện để gỡ bỏ rào cản."
}
},
{
"id": "E1-Q17",
"exam": 1,
"no": 17,
"chapter": "4",
"answer": "D",
"en": {
"question": "For a market segment to be effective and worth exploiting, it must meet the standard 5 criteria (MASDA). What does the second letter 'A' stand for?",
"options": [
"Accurate.",
"Automatic.",
"Aggressive.",
"Actionable (feasible: the firm can act to design marketing programs that attract it)."
],
"explanation": "Kotler's MASDA criteria: Measurable, Accessible, Substantial, Differentiable, Actionable."
},
"vi": {
"question": "Để một phân khúc thị trường hiệu quả và đáng khai thác, nó phải đáp ứng 5 tiêu chí chuẩn (MASDA). Chữ 'A' thứ hai là viết tắt của gì?",
"options": [
"Accurate (Chính xác).",
"Automatic (Tự động).",
"Aggressive (Quyết liệt).",
"Actionable (Khả thi: doanh nghiệp có thể hành động để thiết kế chương trình marketing thu hút phân khúc)."
],
"explanation": "Tiêu chí MASDA của Kotler: Measurable (Đo lường được), Accessible (Tiếp cận được), Substantial (Đủ lớn), Differentiable (Khác biệt được), Actionable (Khả thi)."
}
},
{
"id": "E1-Q18",
"exam": 1,
"no": 18,
"chapter": "4",
"answer": "A",
"en": {
"question": "InterContinental Hotels Group (IHG) owns 16 hotel brands: Holiday Inn (economy, essentials), Crowne Plaza (business travelers), InterContinental (luxury), Hotel Indigo (unique local style). This is a typical illustration of which target-market strategy?",
"options": [
"Differentiated (multi-segment) marketing.",
"Concentrated (niche) marketing.",
"Micromarketing (personalizing for each customer).",
"Undifferentiated (mass) marketing."
],
"explanation": "Differentiated marketing targets several segments and designs a separate product/brand for each, as IHG does with its 16 brands."
},
"vi": {
"question": "Tập đoàn InterContinental Hotels Group (IHG) sở hữu 16 thương hiệu khách sạn: Holiday Inn (bình dân, thiết yếu), Crowne Plaza (khách công tác), InterContinental (hạng sang), Hotel Indigo (phong cách địa phương độc đáo). Đây là minh họa điển hình cho chiến lược thị trường mục tiêu nào?",
"options": [
"Marketing phân biệt (đa phân khúc).",
"Marketing tập trung (ngách).",
"Marketing vi mô (cá nhân hóa cho từng khách hàng).",
"Marketing không phân biệt (đại trà)."
],
"explanation": "Marketing phân biệt nhắm vào nhiều phân khúc và thiết kế sản phẩm/thương hiệu riêng cho từng phân khúc, như IHG với 16 thương hiệu."
}
},
{
"id": "E1-Q19",
"exam": 1,
"no": 19,
"chapter": "4",
"answer": "A",
"en": {
"question": "FitMyFoot lets customers photograph their feet with a smartphone app, then 3D printing produces sandals that exactly fit that person's foot structure. Which level of target marketing is this?",
"options": [
"Individual marketing (mass customization).",
"Segment marketing.",
"Niche marketing.",
"Local marketing."
],
"explanation": "Individual marketing (one-to-one or mass customization) tailors products and messages to each single customer using personal data."
},
"vi": {
"question": "FitMyFoot cho khách hàng chụp ảnh bàn chân bằng ứng dụng điện thoại, sau đó in 3D đôi dép vừa khít cấu trúc bàn chân của người đó. Đây là cấp độ marketing mục tiêu nào?",
"options": [
"Marketing cá nhân (cá biệt hóa hàng loạt).",
"Marketing phân khúc.",
"Marketing ngách.",
"Marketing địa phương."
],
"explanation": "Marketing cá nhân (một-đối-một hay cá biệt hóa hàng loạt) điều chỉnh sản phẩm và thông điệp cho từng khách hàng dựa trên dữ liệu cá nhân."
}
},
{
"id": "E1-Q20",
"exam": 1,
"no": 20,
"chapter": "4",
"answer": "D",
"en": {
"question": "In the matrix of 5 value propositions (More for More, More for the Same, More for Less, The Same for Less, Less for Much Less), why is 'More for Less' usually NOT sustainable in the long run?",
"options": [
"Because the government will impose anti-dumping tax on every cheaply sold product.",
"Because consumers will automatically switch to imported luxury brands.",
"Because customers never trust high-quality products.",
"Because delivering superior quality requires high production and operating costs; keeping prices low at the same time erodes margins and the firm will be beaten by focused competitors."
],
"explanation": "In the short term More for Less can win share, but in the long run premium offerings cost a lot while low prices cannot cover operating costs, leading to heavy losses."
},
"vi": {
"question": "Trong ma trận 5 tuyên bố giá trị (Hơn mà giá cao hơn, Hơn mà giá như nhau, Hơn mà giá rẻ hơn, Như nhau mà giá rẻ hơn, Ít hơn mà giá rẻ hơn nhiều), vì sao 'Hơn mà giá rẻ hơn' (More for Less) thường KHÔNG bền vững về lâu dài?",
"options": [
"Vì nhà nước sẽ áp thuế chống bán phá giá lên mọi sản phẩm bán rẻ.",
"Vì người tiêu dùng sẽ tự động chuyển sang thương hiệu xa xỉ nhập khẩu.",
"Vì khách hàng không bao giờ tin sản phẩm chất lượng cao.",
"Vì cung cấp chất lượng vượt trội đòi hỏi chi phí sản xuất và vận hành cao; đồng thời giữ giá thấp sẽ bào mòn biên lợi nhuận và doanh nghiệp sẽ bị các đối thủ tập trung đánh bại."
],
"explanation": "Trong ngắn hạn 'Hơn mà giá rẻ hơn' có thể giành thị phần, nhưng về lâu dài sản phẩm cao cấp tốn nhiều chi phí trong khi giá thấp không bù đắp nổi chi phí vận hành, dẫn đến thua lỗ nặng."
}
},
{
"id": "E1-Q21",
"exam": 1,
"no": 21,
"chapter": "4",
"answer": "B",
"en": {
"question": "According to Kotler's academic structure, what components does a standard Positioning Statement contain?",
"options": [
"Suggested retail price, warranty period and distribution list.",
"Target segment and need, our brand, the concept/category, and the key point of difference.",
"Company name, charter capital, list of founding shareholders and profit commitment.",
"Next year's sales target and advertising cost quota."
],
"explanation": "Standard form: 'To [target segment and need], our [brand] is [concept] that [point of difference].'"
},
"vi": {
"question": "Theo cấu trúc học thuật của Kotler, một Tuyên bố định vị chuẩn gồm những thành phần nào?",
"options": [
"Giá bán lẻ đề xuất, thời gian bảo hành và danh sách nhà phân phối.",
"Phân khúc mục tiêu và nhu cầu, thương hiệu của chúng ta, khái niệm/ngành hàng, và điểm khác biệt chính.",
"Tên công ty, vốn điều lệ, danh sách cổ đông sáng lập và cam kết lợi nhuận.",
"Chỉ tiêu doanh số năm sau và định mức chi phí quảng cáo."
],
"explanation": "Mẫu chuẩn: 'Đối với [phân khúc mục tiêu và nhu cầu], [thương hiệu] của chúng tôi là [khái niệm] mà [điểm khác biệt].'"
}
},
{
"id": "E1-Q22",
"exam": 1,
"no": 22,
"chapter": "4",
"answer": "C",
"en": {
"question": "According to Philip Kotler, the four competitive positions are Market Leader, Market Challenger, Market Follower and Market Nicher. What is the vital core strategy of a successful Market Nicher?",
"options": [
"Copy 100% of the market leader's advertising campaign.",
"Launch an all-out price war across all of the Market Leader's distribution channels.",
"Specialize deeply in a narrow customer group, serving superbly the special needs that big companies overlook.",
"Expand factory scale to compete on economies of scale."
],
"explanation": "A nicher targets a niche too small to tempt the giants yet profitable for a small firm that specializes deeply (by customer, geography or special product)."
},
"vi": {
"question": "Theo Philip Kotler, bốn vị thế cạnh tranh là Dẫn đầu, Thách thức, Theo sau và Lấp chỗ trống (Nicher). Chiến lược cốt lõi sống còn của một Market Nicher thành công là gì?",
"options": [
"Sao chép 100% chiến dịch quảng cáo của doanh nghiệp dẫn đầu.",
"Phát động cuộc chiến giá toàn diện trên mọi kênh phân phối của doanh nghiệp dẫn đầu.",
"Chuyên môn hóa sâu vào một nhóm khách hàng hẹp, phục vụ xuất sắc những nhu cầu đặc biệt mà các công ty lớn bỏ qua.",
"Mở rộng quy mô nhà máy để cạnh tranh bằng lợi thế kinh tế theo quy mô."
],
"explanation": "Nicher nhắm vào một thị trường ngách quá nhỏ để các ông lớn quan tâm nhưng đủ sinh lời cho doanh nghiệp nhỏ chuyên môn hóa sâu (theo khách hàng, địa lý hoặc sản phẩm đặc thù)."
}
},
{
"id": "E1-Q23",
"exam": 1,
"no": 23,
"chapter": "4",
"answer": "A",
"en": {
"question": "A premium sports-car maker segments the market by an adventurous lifestyle and by upper-class buyers who like asserting power, personality and social status. Which type of segmentation is this?",
"options": [
"Psychographic segmentation (lifestyle and personality).",
"Geographic segmentation.",
"Demographic segmentation (purely age and gender).",
"Occasion segmentation."
],
"explanation": "Psychographic segmentation divides buyers by social class, lifestyle or personality characteristics."
},
"vi": {
"question": "Một hãng xe thể thao cao cấp phân khúc thị trường theo lối sống ưa phiêu lưu và theo nhóm khách thượng lưu thích khẳng định quyền lực, cá tính và địa vị xã hội. Đây là kiểu phân khúc nào?",
"options": [
"Phân khúc theo tâm lý (lối sống và tính cách).",
"Phân khúc theo địa lý.",
"Phân khúc theo nhân khẩu học (chỉ theo tuổi và giới tính).",
"Phân khúc theo dịp mua."
],
"explanation": "Phân khúc theo tâm lý chia người mua theo tầng lớp xã hội, lối sống hoặc đặc điểm tính cách."
}
},
{
"id": "E1-Q24",
"exam": 1,
"no": 24,
"chapter": "4",
"answer": "C",
"en": {
"question": "When building a Perceptual Positioning Map, what do the axes typically represent?",
"options": [
"Production cost on the horizontal axis and gross margin on the vertical axis.",
"Company revenue versus the largest competitor's absolute market share.",
"Consumers' perceptions of brands along important attribute dimensions (e.g., price and performance/quality) relative to competitors.",
"Number of distribution stores versus TV ad views."
],
"explanation": "Perceptual maps show consumer perceptions of competing brands on key buying attributes such as high/low price and performance/style."
},
"vi": {
"question": "Khi xây dựng Bản đồ định vị nhận thức (Perceptual Positioning Map), các trục thường thể hiện điều gì?",
"options": [
"Chi phí sản xuất ở trục hoành và biên lợi nhuận gộp ở trục tung.",
"Doanh thu công ty so với thị phần tuyệt đối của đối thủ lớn nhất.",
"Nhận thức của người tiêu dùng về các thương hiệu theo những thuộc tính quan trọng (ví dụ: giá và hiệu năng/chất lượng) so với đối thủ.",
"Số cửa hàng phân phối so với lượt xem quảng cáo truyền hình."
],
"explanation": "Bản đồ nhận thức thể hiện cảm nhận của người tiêu dùng về các thương hiệu cạnh tranh theo những thuộc tính mua quan trọng như giá cao/thấp và hiệu năng/phong cách."
}
},
{
"id": "E1-Q25",
"exam": 1,
"no": 25,
"chapter": "4",
"answer": "A",
"en": {
"question": "Highlands Coffee and Phúc Long both open stores at busy intersections in central districts of Ho Chi Minh City. Both target office workers, but Highlands focuses on a traditional, strong coffee taste with a conversational space, while Phúc Long differentiates with strong-tea-flavored milk tea. This is a strategy of creating competitive advantage through:",
"options": [
"Product differentiation.",
"Predatory pricing.",
"Services (delivery) differentiation.",
"Market divestment."
],
"explanation": "Both have similar distribution (Place), but Phúc Long creates its core difference in the product formula (a strong original tea taste) to counter Highlands' traditional coffee."
},
"vi": {
"question": "Highlands Coffee và Phúc Long đều mở cửa hàng ở các ngã tư đông đúc tại quận trung tâm TP.HCM. Cả hai cùng nhắm dân văn phòng, nhưng Highlands tập trung vào vị cà phê truyền thống đậm đà với không gian trò chuyện, còn Phúc Long khác biệt bằng trà sữa đậm vị trà. Đây là chiến lược tạo lợi thế cạnh tranh thông qua:",
"options": [
"Khác biệt hóa sản phẩm.",
"Định giá hủy diệt.",
"Khác biệt hóa dịch vụ (giao hàng).",
"Rút lui khỏi thị trường."
],
"explanation": "Hai bên có hệ thống phân phối (Place) tương tự, nhưng Phúc Long tạo khác biệt cốt lõi ở công thức sản phẩm (vị trà nguyên bản đậm) để đối trọng với cà phê truyền thống của Highlands."
}
},
{
"id": "E1-Q26",
"exam": 1,
"no": 26,
"chapter": "5",
"answer": "C",
"en": {
"question": "The Three Levels of Product model, from the inside out, consists of:",
"options": [
"Idea product -> Finished product -> Liquidated product.",
"Secondary packaging -> Label -> Primary package.",
"Core customer value -> Actual product -> Augmented product.",
"Production cost -> List price -> After-tax profit."
],
"explanation": "Per Kotler & Armstrong (Ch. 5): (1) Core customer value, (2) Actual product (features, design, quality, brand, packaging), (3) Augmented product (services and extra benefits)."
},
"vi": {
"question": "Mô hình Ba cấp độ sản phẩm, đi từ trong ra ngoài, gồm:",
"options": [
"Sản phẩm ý tưởng → Sản phẩm hoàn chỉnh → Sản phẩm thanh lý.",
"Bao bì thứ cấp → Nhãn → Bao bì sơ cấp.",
"Giá trị cốt lõi cho khách hàng → Sản phẩm thực tế → Sản phẩm gia tăng.",
"Chi phí sản xuất → Giá niêm yết → Lợi nhuận sau thuế."
],
"explanation": "Theo Kotler & Armstrong (Chương 5): (1) Giá trị cốt lõi cho khách hàng, (2) Sản phẩm thực tế (tính năng, kiểu dáng, chất lượng, thương hiệu, bao bì), (3) Sản phẩm gia tăng (dịch vụ và lợi ích bổ sung)."
}
},
{
"id": "E1-Q27",
"exam": 1,
"no": 27,
"chapter": "5",
"answer": "B",
"en": {
"question": "A consumer product bought frequently and immediately, with minimal comparison of price and quality across brands (such as toothpaste, soft drinks, tissues), is classified as:",
"options": [
"Shopping product.",
"Convenience product.",
"Specialty product.",
"Unsought product."
],
"explanation": "Convenience products are everyday goods on which customers spend little time and effort comparing; they require intensive distribution and low prices."
},
"vi": {
"question": "Một sản phẩm tiêu dùng được mua thường xuyên, ngay lập tức, gần như không so sánh giá và chất lượng giữa các thương hiệu (như kem đánh răng, nước ngọt, khăn giấy) được xếp vào loại:",
"options": [
"Sản phẩm mua có so sánh (shopping product).",
"Sản phẩm tiện lợi (convenience product).",
"Sản phẩm đặc biệt (specialty product).",
"Sản phẩm thụ động (unsought product)."
],
"explanation": "Sản phẩm tiện lợi là hàng dùng hằng ngày mà khách hàng tốn ít thời gian, công sức so sánh; cần phân phối rộng khắp và giá thấp."
}
},
{
"id": "E1-Q28",
"exam": 1,
"no": 28,
"chapter": "5",
"answer": "C",
"en": {
"question": "Services have 4 basic characteristics: Intangibility, Inseparability, Variability and Perishability. When a flight takes off with 20 empty seats, the revenue from those 20 seats is lost forever and cannot be stored for resale. This demonstrates which characteristic?",
"options": [
"Variability.",
"Inseparability.",
"Perishability.",
"Intangibility."
],
"explanation": "Perishability means services cannot be stored to sell tomorrow; an empty seat today or an empty hotel room tonight loses its revenue opportunity entirely."
},
"vi": {
"question": "Dịch vụ có 4 đặc tính cơ bản: Vô hình, Không tách rời, Không đồng nhất và Không lưu trữ được. Khi một chuyến bay cất cánh với 20 ghế trống, doanh thu của 20 ghế đó mất đi vĩnh viễn và không thể lưu lại để bán sau. Điều này thể hiện đặc tính nào?",
"options": [
"Không đồng nhất (Variability).",
"Không tách rời (Inseparability).",
"Không lưu trữ được (Perishability).",
"Vô hình (Intangibility)."
],
"explanation": "Không lưu trữ được nghĩa là dịch vụ không thể cất kho để bán ngày mai; một ghế trống hôm nay hay một phòng khách sạn trống đêm nay sẽ mất hẳn cơ hội doanh thu."
}
},
{
"id": "E1-Q29",
"exam": 1,
"no": 29,
"chapter": "5",
"answer": "D",
"en": {
"question": "In the Service Marketing Triangle, the marketing activity between the 'Company' and its 'Customer-contact Employees' is called:",
"options": [
"External marketing.",
"Interactive marketing.",
"Direct marketing.",
"Internal marketing."
],
"explanation": "Internal marketing is the company orienting, training and motivating frontline staff to serve customers well. External marketing is company-to-customer; interactive marketing is the moment of employee-customer contact."
},
"vi": {
"question": "Trong Tam giác marketing dịch vụ, hoạt động marketing giữa 'Công ty' và 'Nhân viên tiếp xúc khách hàng' được gọi là:",
"options": [
"Marketing bên ngoài (External marketing).",
"Marketing tương tác (Interactive marketing).",
"Marketing trực tiếp (Direct marketing).",
"Marketing nội bộ (Internal marketing)."
],
"explanation": "Marketing nội bộ là việc công ty định hướng, đào tạo và tạo động lực cho nhân viên tuyến đầu để phục vụ khách hàng tốt. Marketing bên ngoài là công ty với khách hàng; marketing tương tác là khoảnh khắc nhân viên tiếp xúc khách hàng."
}
},
{
"id": "E1-Q30",
"exam": 1,
"no": 30,
"chapter": "5",
"answer": "B",
"en": {
"question": "Toyota developed an entirely new brand called 'Lexus' for the luxury segment instead of naming it 'Toyota Luxury'. From the standpoint of product-line length management, what decision is this, and why?",
"options": [
"Line pruning to shrink the business.",
"Upward line stretching combined with brand separation to avoid diluting the parent brand's mass-market positioning.",
"Line filling.",
"Downward line stretching."
],
"explanation": "Toyota stretched its line upward, creating an independent brand so customers do not associate luxury models with the durable, affordable image of Toyota."
},
"vi": {
"question": "Toyota phát triển một thương hiệu hoàn toàn mới là 'Lexus' cho phân khúc hạng sang thay vì đặt tên 'Toyota Luxury'. Xét về quản lý độ dài dòng sản phẩm, đây là quyết định gì và vì sao?",
"options": [
"Cắt tỉa dòng sản phẩm để thu hẹp kinh doanh.",
"Kéo giãn dòng sản phẩm lên trên kết hợp tách thương hiệu để tránh làm loãng định vị đại chúng của thương hiệu mẹ.",
"Lấp đầy dòng sản phẩm.",
"Kéo giãn dòng sản phẩm xuống dưới."
],
"explanation": "Toyota kéo giãn dòng sản phẩm lên trên và tạo thương hiệu độc lập để khách hàng không liên tưởng các mẫu xe sang với hình ảnh bền bỉ, giá phải chăng của Toyota."
}
},
{
"id": "E1-Q31",
"exam": 1,
"no": 31,
"chapter": "5",
"answer": "B",
"en": {
"question": "When does 'Cannibalization' occur in product mix management?",
"options": [
"The company is acquired and merged by a competitor.",
"A company's new product takes sales and customers away from its own existing products rather than from competitors.",
"Input raw-material costs spike and reduce net profit.",
"Intermediary distributors refuse to stock the new product."
],
"explanation": "Cannibalization happens when a new product line attracts the very customers already buying the company's older products, reducing the net sales gain."
},
"vi": {
"question": "Khi nào xảy ra hiện tượng 'Tự ăn mòn' (Cannibalization) trong quản lý danh mục sản phẩm?",
"options": [
"Công ty bị đối thủ mua lại và sáp nhập.",
"Sản phẩm mới của công ty lấy mất doanh số và khách hàng từ chính các sản phẩm hiện có của công ty thay vì từ đối thủ.",
"Chi phí nguyên liệu đầu vào tăng vọt làm giảm lợi nhuận ròng.",
"Các nhà phân phối trung gian từ chối nhập sản phẩm mới."
],
"explanation": "Tự ăn mòn xảy ra khi dòng sản phẩm mới thu hút chính những khách hàng đang mua sản phẩm cũ của công ty, làm giảm mức tăng doanh số thực."
}
},
{
"id": "E1-Q32",
"exam": 1,
"no": 32,
"chapter": "5",
"answer": "B",
"en": {
"question": "In the 8-step New Product Development (NPD) process, what is the last gate at which a company can cheaply kill a bad idea before investing millions of dollars in machinery, molds and physical prototypes?",
"options": [
"Idea generation.",
"Business analysis.",
"Test marketing.",
"Commercialization."
],
"explanation": "Step 5, business analysis, is the financial screening gate (sales forecast, costs, break-even, ROI). If the numbers are not viable, the project stops here before manufacturing money is spent."
},
"vi": {
"question": "Trong quy trình phát triển sản phẩm mới (NPD) 8 bước, đâu là 'cửa ải' cuối cùng mà công ty có thể loại bỏ ý tưởng tồi với chi phí thấp trước khi đầu tư hàng triệu đô la vào máy móc, khuôn mẫu và nguyên mẫu vật lý?",
"options": [
"Hình thành ý tưởng.",
"Phân tích kinh doanh.",
"Thử nghiệm thị trường.",
"Thương mại hóa."
],
"explanation": "Bước 5, phân tích kinh doanh, là cửa sàng lọc tài chính (dự báo doanh số, chi phí, hòa vốn, ROI). Nếu các con số không khả thi, dự án dừng tại đây trước khi tốn tiền sản xuất."
}
},
{
"id": "E1-Q33",
"exam": 1,
"no": 33,
"chapter": "5",
"answer": "D",
"en": {
"question": "When a product enters the 'Growth' stage of the Product Life Cycle (PLC), what are the core marketing objective and the corresponding 4P strategy?",
"options": [
"Objective: maximize profit while defending share; Product: diversify models to stimulate brand switching.",
"Objective: minimize cost; Price: cut to the floor; Place: narrow to profitable outlets.",
"Objective: create initial awareness; Price: cost-plus; Promotion: very strong to stimulate trial.",
"Objective: maximize market share; Product: add features and extend warranty services; Place: expand to intensive distribution."
],
"explanation": "In Growth, sales surge and competitors enter quickly. The top objective is to maximize market share: quickly capture broad (intensive) distribution and add features."
},
"vi": {
"question": "Khi sản phẩm bước vào giai đoạn 'Tăng trưởng' của Chu kỳ sống sản phẩm (PLC), mục tiêu marketing cốt lõi và chiến lược 4P tương ứng là gì?",
"options": [
"Mục tiêu: tối đa lợi nhuận đồng thời bảo vệ thị phần; Sản phẩm: đa dạng hóa mẫu mã để kích thích chuyển đổi thương hiệu.",
"Mục tiêu: tối thiểu chi phí; Giá: giảm xuống mức sàn; Phân phối: thu hẹp về các điểm bán có lãi.",
"Mục tiêu: tạo nhận biết ban đầu; Giá: cộng chi phí; Chiêu thị: rất mạnh để kích thích dùng thử.",
"Mục tiêu: tối đa thị phần; Sản phẩm: thêm tính năng và mở rộng dịch vụ bảo hành; Phân phối: mở rộng sang phân phối rộng khắp."
],
"explanation": "Ở giai đoạn Tăng trưởng, doanh số tăng vọt và đối thủ nhanh chóng gia nhập. Mục tiêu hàng đầu là tối đa thị phần: nhanh chóng phủ kênh phân phối rộng khắp và bổ sung tính năng."
}
},
{
"id": "E1-Q34",
"exam": 1,
"no": 34,
"chapter": "5",
"answer": "D",
"en": {
"question": "The shoe brand Crocs does not keep launching expensive new shoe models; it keeps its classic shoe and sells decorative sticker accessories called 'Jibbitz' that attach to the shoe's holes. Which decision in product line management is this?",
"options": [
"Brand dilution.",
"Upward line stretching.",
"Downward line stretching.",
"Line filling (adding items within the current range of the line)."
],
"explanation": "Jibbitz is line filling (adding complementary items within the current range), extending the life and perceived value of Crocs without designing new molds."
},
"vi": {
"question": "Thương hiệu giày Crocs không liên tục tung mẫu giày mới đắt tiền mà giữ mẫu giày cổ điển và bán phụ kiện sticker trang trí 'Jibbitz' gắn vào lỗ giày. Đây là quyết định nào trong quản lý dòng sản phẩm?",
"options": [
"Pha loãng thương hiệu.",
"Kéo giãn dòng sản phẩm lên trên.",
"Kéo giãn dòng sản phẩm xuống dưới.",
"Lấp đầy dòng sản phẩm (thêm mặt hàng trong phạm vi hiện tại của dòng)."
],
"explanation": "Jibbitz là lấp đầy dòng sản phẩm (thêm mặt hàng bổ sung trong phạm vi hiện tại), kéo dài vòng đời và giá trị cảm nhận của Crocs mà không cần thiết kế khuôn mới."
}
},
{
"id": "E1-Q35",
"exam": 1,
"no": 35,
"chapter": "6",
"answer": "A",
"en": {
"question": "According to the basic Pricing Framework, which factors set the 'Price floor' and the 'Price ceiling'?",
"options": [
"The company's production costs set the floor (below it there is no profit); customers' perceptions of value set the ceiling (above it there is no demand).",
"Government regulation sets the floor; variable costs set the ceiling.",
"Competitors' prices set the floor; people's incomes set the ceiling.",
"Wholesale price sets the floor; retail price sets the ceiling."
],
"explanation": "The price floor is set by product costs (selling below cost loses money); the price ceiling is set by customer perceptions of value (above it, customers see no worth)."
},
"vi": {
"question": "Theo Khung định giá cơ bản, yếu tố nào quyết định 'Giá sàn' và 'Giá trần'?",
"options": [
"Chi phí sản xuất của công ty quyết định giá sàn (dưới mức này không có lợi nhuận); cảm nhận giá trị của khách hàng quyết định giá trần (trên mức này không có cầu).",
"Quy định nhà nước quyết định giá sàn; chi phí biến đổi quyết định giá trần.",
"Giá đối thủ quyết định giá sàn; thu nhập người dân quyết định giá trần.",
"Giá sỉ quyết định giá sàn; giá lẻ quyết định giá trần."
],
"explanation": "Giá sàn do chi phí sản phẩm quyết định (bán dưới chi phí sẽ lỗ); giá trần do cảm nhận giá trị của khách hàng quyết định (trên mức đó khách hàng không thấy đáng tiền)."
}
},
{
"id": "E1-Q36",
"exam": 1,
"no": 36,
"chapter": "6",
"answer": "D",
"en": {
"question": "What is the correct logical sequence of 'Customer value-based pricing'?",
"options": [
"Survey competitors' prices -> price 10% lower -> optimize the production line.",
"Design the product -> determine cost -> price based on cost -> persuade customers of value.",
"Compute fixed costs -> divide by output -> add 20% profit.",
"Assess customer needs and perceived value -> set a target price consistent with perceived value -> determine the maximum acceptable cost -> design the product to deliver value at the target price."
],
"explanation": "Cost-based pricing goes Product -> Cost -> Price -> Customer. Value-based pricing reverses it: Customer -> Target price -> Target cost (target costing) -> Product design."
},
"vi": {
"question": "Trình tự logic đúng của 'Định giá dựa trên giá trị khách hàng' là gì?",
"options": [
"Khảo sát giá đối thủ → định giá thấp hơn 10% → tối ưu dây chuyền sản xuất.",
"Thiết kế sản phẩm → xác định chi phí → định giá theo chi phí → thuyết phục khách hàng về giá trị.",
"Tính định phí → chia cho sản lượng → cộng 20% lợi nhuận.",
"Đánh giá nhu cầu và giá trị cảm nhận của khách hàng → đặt giá mục tiêu phù hợp với giá trị cảm nhận → xác định chi phí tối đa chấp nhận được → thiết kế sản phẩm mang lại giá trị ở mức giá mục tiêu."
],
"explanation": "Định giá theo chi phí đi theo thứ tự Sản phẩm → Chi phí → Giá → Khách hàng. Định giá theo giá trị đảo ngược lại: Khách hàng → Giá mục tiêu → Chi phí mục tiêu (target costing) → Thiết kế sản phẩm."
}
},
{
"id": "E1-Q37",
"exam": 1,
"no": 37,
"chapter": "6",
"answer": "A",
"en": {
"question": "When demand for a product is price elastic (|Ed| > 1), what happens to Total Revenue if the company decides to CUT the price?",
"options": [
"Total revenue will INCREASE, because the percentage gain in quantity sold exceeds the percentage price cut.",
"Total revenue is unchanged because the market is saturated.",
"Total revenue certainly decreases because the unit price is lower.",
"Net profit certainly doubles immediately."
],
"explanation": "When demand is elastic, consumers are very price-sensitive; a small cut triggers a strong rise in quantity, which more than offsets it and increases Total Revenue (P x Q). Revenue growth does not automatically mean profit growth."
},
"vi": {
"question": "Khi cầu của sản phẩm co giãn theo giá (|Ed| > 1), điều gì xảy ra với Tổng doanh thu nếu công ty quyết định GIẢM giá?",
"options": [
"Tổng doanh thu sẽ TĂNG, vì phần trăm tăng của lượng bán lớn hơn phần trăm giảm giá.",
"Tổng doanh thu không đổi vì thị trường đã bão hòa.",
"Tổng doanh thu chắc chắn giảm vì đơn giá thấp hơn.",
"Lợi nhuận ròng chắc chắn tăng gấp đôi ngay lập tức."
],
"explanation": "Khi cầu co giãn, người tiêu dùng rất nhạy cảm với giá; giảm giá một chút kéo theo lượng bán tăng mạnh, bù đắp dư và làm tăng Tổng doanh thu (P × Q). Doanh thu tăng không tự động có nghĩa là lợi nhuận tăng."
}
},
{
"id": "E1-Q38",
"exam": 1,
"no": 38,
"chapter": "6",
"answer": "A",
"en": {
"question": "Apple launches a new-generation iPhone at a very high price (1,200 USD) to harvest maximum revenue from affluent customers willing to pay, then lowers the price gradually after a few months or a year to reach lower segments. This strategy is:",
"options": [
"Market-skimming pricing.",
"Product bundle pricing.",
"Predatory pricing.",
"Market-penetration pricing."
],
"explanation": "Market skimming sets a high initial price to 'skim' successive layers of customers with the highest willingness to pay. It requires matching quality/image and high entry barriers."
},
"vi": {
"question": "Apple ra mắt iPhone thế hệ mới với giá rất cao (1.200 USD) để thu tối đa doanh thu từ khách hàng giàu có sẵn sàng chi trả, rồi giảm giá dần sau vài tháng hoặc một năm để tiếp cận các phân khúc thấp hơn. Chiến lược này là:",
"options": [
"Định giá hớt váng thị trường.",
"Định giá trọn gói sản phẩm.",
"Định giá hủy diệt.",
"Định giá thâm nhập thị trường."
],
"explanation": "Định giá hớt váng đặt giá ban đầu cao để 'hớt' lần lượt từng lớp khách hàng có mức sẵn lòng chi trả cao nhất. Chiến lược này đòi hỏi chất lượng/hình ảnh tương xứng và rào cản gia nhập cao."
}
},
{
"id": "E1-Q39",
"exam": 1,
"no": 39,
"chapter": "6",
"answer": "B",
"en": {
"question": "HP sells home printers at a very low price (even close to production cost) but prices genuine replacement ink cartridges very high with huge margins. Which product-mix pricing strategy is this?",
"options": [
"Optional-product pricing.",
"Captive-product pricing.",
"By-product pricing.",
"Product line pricing."
],
"explanation": "Captive-product pricing applies to products that must be used with the main product (razors and blades, printers and cartridges, game consoles and game discs)."
},
"vi": {
"question": "HP bán máy in gia đình với giá rất thấp (thậm chí gần giá thành) nhưng định giá hộp mực thay thế chính hãng rất cao với biên lợi nhuận khổng lồ. Đây là chiến lược định giá danh mục sản phẩm nào?",
"options": [
"Định giá sản phẩm tùy chọn.",
"Định giá sản phẩm bắt buộc (captive-product).",
"Định giá sản phẩm phụ (by-product).",
"Định giá dòng sản phẩm."
],
"explanation": "Định giá sản phẩm bắt buộc áp dụng cho các sản phẩm phải dùng kèm sản phẩm chính (dao cạo và lưỡi dao, máy in và hộp mực, máy chơi game và đĩa game)."
}
},
{
"id": "E1-Q40",
"exam": 1,
"no": 40,
"chapter": "6",
"answer": "B",
"en": {
"question": "The Grab ride-hailing app automatically doubles the fare when it rains heavily or during the evening rush hour at the Hàng Xanh intersection. Which pricing form is this?",
"options": [
"Captive-product pricing.",
"Dynamic and personalized pricing (real-time flexible pricing).",
"Cost-plus pricing.",
"Everyday low pricing (EDLP)."
],
"explanation": "Dynamic pricing continuously adjusts prices in real time according to fluctuations in supply and demand and specific circumstances."
},
"vi": {
"question": "Ứng dụng gọi xe Grab tự động tăng gấp đôi giá cước khi trời mưa to hoặc giờ cao điểm buổi tối ở ngã tư Hàng Xanh. Đây là hình thức định giá nào?",
"options": [
"Định giá sản phẩm bắt buộc.",
"Định giá động và cá nhân hóa (định giá linh hoạt theo thời gian thực).",
"Định giá cộng chi phí.",
"Định giá thấp mỗi ngày (EDLP)."
],
"explanation": "Định giá động liên tục điều chỉnh giá theo thời gian thực dựa trên biến động cung cầu và hoàn cảnh cụ thể."
}
},
{
"id": "E1-Q41",
"exam": 1,
"no": 41,
"chapter": "6",
"answer": "A",
"en": {
"question": "Distinguish 'Segmented pricing' (lawful) from 'Unlawful price discrimination'. What shows that a cinema's discounted movie tickets for students are lawful?",
"options": [
"The cinema applies clear, public segmentation criteria reflecting different willingness to pay, and is not aimed at destroying competitors or strangling the market.",
"The law requires businesses to give students free admission.",
"The cinema makes no profit from students.",
"Students are only allowed to watch the worst films."
],
"explanation": "Segmented pricing (selling the same product at different prices by customer, time or place) is lawful and standard marketing as long as it does not violate antitrust law and is not intended to harm competition."
},
"vi": {
"question": "Phân biệt 'Định giá phân khúc' (hợp pháp) với 'Phân biệt giá bất hợp pháp'. Điều gì cho thấy vé xem phim giảm giá cho sinh viên của rạp chiếu là hợp pháp?",
"options": [
"Rạp áp dụng tiêu chí phân khúc rõ ràng, công khai, phản ánh mức sẵn lòng chi trả khác nhau, và không nhằm tiêu diệt đối thủ hay bóp nghẹt thị trường.",
"Luật bắt buộc doanh nghiệp cho sinh viên vào cửa miễn phí.",
"Rạp không thu được lợi nhuận từ sinh viên.",
"Sinh viên chỉ được xem những phim dở nhất."
],
"explanation": "Định giá phân khúc (bán cùng sản phẩm với giá khác nhau theo khách hàng, thời gian hoặc địa điểm) là hợp pháp và là thực hành marketing chuẩn, miễn là không vi phạm luật chống độc quyền và không nhằm gây hại cho cạnh tranh."
}
},
{
"id": "E1-Q42",
"exam": 1,
"no": 42,
"chapter": "6",
"answer": "A",
"en": {
"question": "A cinema sells Small popcorn for 45,000 VND, Medium for 65,000 VND and Large for 69,000 VND. Customers see the 4,000 VND gap between Medium and Large and most choose Large. Which pricing psychology does this tactic exploit?",
"options": [
"Reference price and the Decoy effect.",
"Geographic price discrimination.",
"Pricing based on fixed production cost.",
"Market-skimming pricing."
],
"explanation": "The Medium size (65,000) acts as a 'decoy', creating a psychological reference price so that paying 4,000 more for Large feels like a great deal."
},
"vi": {
"question": "Một rạp chiếu phim bán bắp rang cỡ Nhỏ 45.000 đồng, Vừa 65.000 đồng và Lớn 69.000 đồng. Khách thấy chênh lệch 4.000 đồng giữa cỡ Vừa và Lớn nên đa số chọn cỡ Lớn. Chiến thuật này khai thác tâm lý định giá nào?",
"options": [
"Giá tham chiếu và Hiệu ứng mồi nhử (Decoy effect).",
"Phân biệt giá theo địa lý.",
"Định giá dựa trên định phí sản xuất.",
"Định giá hớt váng thị trường."
],
"explanation": "Cỡ Vừa (65.000) đóng vai trò 'mồi nhử', tạo ra giá tham chiếu tâm lý khiến việc trả thêm 4.000 đồng cho cỡ Lớn giống như một món hời."
}
},
{
"id": "E1-Q43",
"exam": 1,
"no": 43,
"chapter": "6",
"answer": "C",
"en": {
"question": "When a competitor suddenly announces a 15% price cut to grab market share, which response is considered the WORST for a company positioned on high quality?",
"options": [
"Hold the price and communicate superior value more strongly.",
"Hold the price and add value-added services to improve the experience.",
"Reflexively cut the price to match the competitor, turning the race into a price war.",
"Launch a separate low-end brand (fighter brand) to block the rival."
],
"explanation": "A reflex price cut is the worst mistake because it drags the company into a price war that only the lowest-cost firm survives, and it permanently damages the brand's quality image."
},
"vi": {
"question": "Khi đối thủ bất ngờ công bố giảm giá 15% để giành thị phần, phản ứng nào được xem là TỆ NHẤT đối với công ty định vị chất lượng cao?",
"options": [
"Giữ giá và truyền thông mạnh hơn về giá trị vượt trội.",
"Giữ giá và bổ sung dịch vụ gia tăng giá trị để cải thiện trải nghiệm.",
"Giảm giá theo phản xạ để bằng đối thủ, biến cuộc đua thành chiến tranh giá.",
"Tung một thương hiệu cấp thấp riêng (thương hiệu chiến đấu – fighter brand) để chặn đối thủ."
],
"explanation": "Giảm giá theo phản xạ là sai lầm tệ nhất vì kéo công ty vào chiến tranh giá mà chỉ doanh nghiệp có chi phí thấp nhất sống sót, và làm tổn hại vĩnh viễn hình ảnh chất lượng của thương hiệu."
}
},
{
"id": "E1-Q44",
"exam": 1,
"no": 44,
"chapter": "7",
"answer": "B",
"en": {
"question": "In the Value delivery network, 'Upstream partners' are defined as:",
"options": [
"Retail agents and e-commerce platforms selling directly to consumers.",
"Companies supplying the raw materials, components, finance and technical expertise needed to create the product.",
"Advertising companies and press/media agencies.",
"Loyal customers who take part in co-creation."
],
"explanation": "Upstream partners provide raw inputs, machinery, components and capital to make the product. Downstream partners are the distribution channels that bring it to customers."
},
"vi": {
"question": "Trong Mạng lưới chuyển giao giá trị, 'Đối tác thượng nguồn' (Upstream partners) được định nghĩa là:",
"options": [
"Đại lý bán lẻ và sàn thương mại điện tử bán trực tiếp cho người tiêu dùng.",
"Các công ty cung cấp nguyên liệu, linh kiện, tài chính và chuyên môn kỹ thuật cần thiết để tạo ra sản phẩm.",
"Công ty quảng cáo và cơ quan báo chí, truyền thông.",
"Khách hàng trung thành tham gia đồng sáng tạo."
],
"explanation": "Đối tác thượng nguồn cung cấp nguyên liệu, máy móc, linh kiện và vốn để làm ra sản phẩm. Đối tác hạ nguồn là các kênh phân phối đưa sản phẩm đến khách hàng."
}
},
{
"id": "E1-Q45",
"exam": 1,
"no": 45,
"chapter": "7",
"answer": "D",
"en": {
"question": "What problem between producer and consumer do the core functions of distribution intermediaries solve?",
"options": [
"They fully replace the producer's marketing department.",
"They let the producer fully control the final retail price in the market.",
"They eliminate all financial risk for the producer.",
"They reduce the number of transaction contacts and close the gaps of time, place and ownership."
],
"explanation": "Intermediaries cut the number of contacts (from the product N x M to the sum N + M) and transform the producer's assortments into baskets that suit consumer needs."
},
"vi": {
"question": "Các chức năng cốt lõi của trung gian phân phối giải quyết vấn đề gì giữa nhà sản xuất và người tiêu dùng?",
"options": [
"Thay thế hoàn toàn phòng marketing của nhà sản xuất.",
"Giúp nhà sản xuất kiểm soát hoàn toàn giá bán lẻ cuối cùng trên thị trường.",
"Loại bỏ mọi rủi ro tài chính cho nhà sản xuất.",
"Giảm số lượng giao dịch tiếp xúc và lấp đầy khoảng cách về thời gian, địa điểm và quyền sở hữu."
],
"explanation": "Trung gian giảm số lần tiếp xúc (từ tích N × M xuống tổng N + M) và chuyển đổi chủng loại hàng của nhà sản xuất thành giỏ hàng phù hợp nhu cầu người tiêu dùng."
}
},
{
"id": "E1-Q46",
"exam": 1,
"no": 46,
"chapter": "7",
"answer": "A",
"en": {
"question": "Hảo Hảo instant noodles or Coca-Cola soft drinks are sold in all supermarkets, convenience stores, corner grocery shops, school canteens and street-side eateries. Which distribution strategy is this?",
"options": [
"Intensive distribution.",
"Direct distribution (without intermediaries).",
"Selective distribution.",
"Exclusive distribution."
],
"explanation": "Intensive distribution places goods in as many retail outlets as possible and fits convenience products perfectly."
},
"vi": {
"question": "Mì Hảo Hảo hay nước ngọt Coca-Cola có mặt ở mọi siêu thị, cửa hàng tiện lợi, tạp hóa đầu hẻm, căng tin trường học và quán ăn vỉa hè. Đây là chiến lược phân phối nào?",
"options": [
"Phân phối rộng khắp (intensive).",
"Phân phối trực tiếp (không qua trung gian).",
"Phân phối chọn lọc (selective).",
"Phân phối độc quyền (exclusive)."
],
"explanation": "Phân phối rộng khắp đưa hàng vào càng nhiều điểm bán lẻ càng tốt và hoàn toàn phù hợp với sản phẩm tiện lợi."
}
},
{
"id": "E1-Q47",
"exam": 1,
"no": 47,
"chapter": "7",
"answer": "B",
"en": {
"question": "What is the most common form of a Contractual Vertical Marketing System (Contractual VMS) today?",
"options": [
"Unlicensed multi-level marketing.",
"Franchising.",
"A company owns all retail stores from the factory to the consumer.",
"A fragmented, independent conventional channel."
],
"explanation": "A Contractual VMS links independent members at different levels through legal contracts for scale efficiency; the franchise organization is its most successful and popular model."
},
"vi": {
"question": "Hình thức phổ biến nhất của Hệ thống marketing dọc theo hợp đồng (Contractual VMS) hiện nay là gì?",
"options": [
"Bán hàng đa cấp không giấy phép.",
"Nhượng quyền thương mại (Franchising).",
"Một công ty sở hữu toàn bộ cửa hàng bán lẻ từ nhà máy đến người tiêu dùng.",
"Kênh truyền thống độc lập, rời rạc."
],
"explanation": "VMS hợp đồng liên kết các thành viên độc lập ở các cấp khác nhau bằng hợp đồng pháp lý để đạt hiệu quả quy mô; tổ chức nhượng quyền là mô hình thành công và phổ biến nhất."
}
},
{
"id": "E1-Q48",
"exam": 1,
"no": 48,
"chapter": "7",
"answer": "A",
"en": {
"question": "When does horizontal conflict occur in a distribution system?",
"options": [
"Retailers at the same level (e.g., two Honda motorbike dealers in the same district) accuse each other of price dumping or encroaching on each other's sales territory.",
"A manufacturer dumps prices directly on its own website, angering retail dealers.",
"A wholesaler refuses to pay the factory for goods.",
"Customers complain about the attitude of the delivery staff."
],
"explanation": "Horizontal conflict happens between members at the SAME level of the channel. Conflict between manufacturer and retailer is vertical conflict."
},
"vi": {
"question": "Khi nào xảy ra xung đột ngang (horizontal conflict) trong hệ thống phân phối?",
"options": [
"Các nhà bán lẻ cùng cấp (ví dụ: hai đại lý xe máy Honda cùng quận) tố nhau phá giá hoặc lấn địa bàn bán hàng.",
"Nhà sản xuất bán phá giá trực tiếp trên website của mình, khiến đại lý bán lẻ tức giận.",
"Nhà bán sỉ từ chối thanh toán tiền hàng cho nhà máy.",
"Khách hàng phàn nàn về thái độ nhân viên giao hàng."
],
"explanation": "Xung đột ngang xảy ra giữa các thành viên CÙNG cấp trong kênh. Xung đột giữa nhà sản xuất và nhà bán lẻ là xung đột dọc."
}
},
{
"id": "E1-Q49",
"exam": 1,
"no": 49,
"chapter": "7",
"answer": "B",
"en": {
"question": "Comparing a Conventional marketing channel with a Vertical Marketing System (VMS), what is the greatest advantage of a VMS?",
"options": [
"The initial set-up cost is always zero.",
"Unified leadership, behavioral control and elimination of internal conflict to maximize the efficiency of the entire channel as one unit.",
"No written agreement needs to be signed.",
"Members are completely free to act for their own short-term profit."
],
"explanation": "Conventional channels consist of independent entities that maximize their local interests and so conflict and fragment. A VMS binds the levels into one unified whole with better control."
},
"vi": {
"question": "So sánh Kênh marketing truyền thống với Hệ thống marketing dọc (VMS), ưu điểm lớn nhất của VMS là gì?",
"options": [
"Chi phí thiết lập ban đầu luôn bằng 0.",
"Lãnh đạo thống nhất, kiểm soát hành vi và loại bỏ xung đột nội bộ để tối đa hiệu quả của toàn kênh như một thể thống nhất.",
"Không cần ký kết thỏa thuận bằng văn bản.",
"Các thành viên hoàn toàn tự do hành động vì lợi nhuận ngắn hạn của riêng mình."
],
"explanation": "Kênh truyền thống gồm các thực thể độc lập tối đa hóa lợi ích cục bộ nên dễ xung đột và rời rạc. VMS gắn kết các cấp thành một khối thống nhất với khả năng kiểm soát tốt hơn."
}
},
{
"id": "E1-Q50",
"exam": 1,
"no": 50,
"chapter": "7",
"answer": "D",
"en": {
"question": "The five flows in a marketing channel are: product flow, ownership flow, payment flow, information flow and promotion flow. Which flow moves BACKWARD (from the consumer back to the manufacturer)?",
"options": [
"The promotion flow.",
"The physical product flow.",
"The ownership flow.",
"The payment flow."
],
"explanation": "Product, ownership and promotion flows move forward from factory to consumer. The payment flow moves backward, from paying customers to the manufacturer."
},
"vi": {
"question": "Năm dòng chảy trong kênh marketing gồm: dòng sản phẩm, dòng sở hữu, dòng thanh toán, dòng thông tin và dòng chiêu thị. Dòng nào chảy NGƯỢC (từ người tiêu dùng về nhà sản xuất)?",
"options": [
"Dòng chiêu thị.",
"Dòng sản phẩm vật chất.",
"Dòng sở hữu.",
"Dòng thanh toán."
],
"explanation": "Dòng sản phẩm, dòng sở hữu và dòng chiêu thị chảy xuôi từ nhà máy đến người tiêu dùng. Dòng thanh toán chảy ngược, từ khách hàng trả tiền về nhà sản xuất."
}
},
{
"id": "E1-Q51",
"exam": 1,
"no": 51,
"chapter": "7",
"answer": "C",
"en": {
"question": "A fashion apparel manufacturer simultaneously uses 3 channels: retail at its own physical store chain, wholesale through private fashion shops, and sales through TikTok Shop livestreams. This model is called:",
"options": [
"A single zero-level channel.",
"Exclusive distribution.",
"A multichannel distribution system.",
"A pure Corporate VMS."
],
"explanation": "A multichannel (hybrid) system arises when a firm sets up two or more channels to reach one or more target customer segments."
},
"vi": {
"question": "Một nhà sản xuất thời trang đồng thời dùng 3 kênh: bán lẻ tại chuỗi cửa hàng của chính mình, bán sỉ qua các shop thời trang tư nhân và bán qua livestream TikTok Shop. Mô hình này gọi là:",
"options": [
"Một kênh cấp 0 duy nhất.",
"Phân phối độc quyền.",
"Hệ thống phân phối đa kênh.",
"Một VMS doanh nghiệp thuần túy."
],
"explanation": "Hệ thống đa kênh (lai) hình thành khi doanh nghiệp thiết lập từ hai kênh trở lên để tiếp cận một hoặc nhiều phân khúc khách hàng mục tiêu."
}
},
{
"id": "E1-Q52",
"exam": 1,
"no": 52,
"chapter": "8",
"answer": "A",
"en": {
"question": "The 5 tools that make up the Promotion Mix are:",
"options": [
"Advertising, Sales promotion, Public relations, Personal selling, and Direct & digital marketing.",
"Newspapers, Television, Radio, Outdoor billboards, Flyers.",
"The 4Ps: Product, Price, Place, Promotion.",
"Market surveys, Press conferences, Exhibitions, Installment sales, Discounts."
],
"explanation": "Kotler's standard definition (Ch. 8) lists the 5 Promotion Mix tools: advertising, sales promotion, public relations, personal selling, and direct & digital marketing."
},
"vi": {
"question": "5 công cụ cấu thành Hỗn hợp chiêu thị (Promotion Mix) là:",
"options": [
"Quảng cáo, Khuyến mãi, Quan hệ công chúng, Bán hàng cá nhân, và Marketing trực tiếp & kỹ thuật số.",
"Báo in, Truyền hình, Radio, Biển quảng cáo ngoài trời, Tờ rơi.",
"4P: Sản phẩm, Giá, Phân phối, Chiêu thị.",
"Khảo sát thị trường, Họp báo, Triển lãm, Bán trả góp, Giảm giá."
],
"explanation": "Định nghĩa chuẩn của Kotler (Chương 8) liệt kê 5 công cụ chiêu thị: quảng cáo, khuyến mãi, quan hệ công chúng, bán hàng cá nhân, và marketing trực tiếp & kỹ thuật số."
}
},
{
"id": "E1-Q53",
"exam": 1,
"no": 53,
"chapter": "8",
"answer": "D",
"en": {
"question": "What is the core essence of 'Integrated Marketing Communications' (IMC)?",
"options": [
"Spend 100% of the promotion budget on a single channel.",
"Make sure the TV ad is word-for-word identical to the outdoor billboard.",
"Outsource all communications to an advertising agency without review.",
"Carefully integrate and coordinate all communication channels to deliver a clear, consistent and compelling message about the organization and brand."
],
"explanation": "IMC requires every touchpoint (advertising, PR, sales force, social media) to blend harmoniously into one consistent message, avoiding contradictory messages that confuse customers."
},
"vi": {
"question": "Bản chất cốt lõi của 'Truyền thông marketing tích hợp' (IMC) là gì?",
"options": [
"Dồn 100% ngân sách chiêu thị vào một kênh duy nhất.",
"Đảm bảo quảng cáo truyền hình giống hệt từng chữ với biển quảng cáo ngoài trời.",
"Thuê ngoài toàn bộ truyền thông cho agency quảng cáo mà không kiểm duyệt.",
"Tích hợp và phối hợp cẩn thận mọi kênh truyền thông để truyền tải một thông điệp rõ ràng, nhất quán và thuyết phục về tổ chức và thương hiệu."
],
"explanation": "IMC đòi hỏi mọi điểm chạm (quảng cáo, PR, lực lượng bán hàng, mạng xã hội) hòa quyện thành một thông điệp nhất quán, tránh các thông điệp mâu thuẫn gây bối rối cho khách hàng."
}
},
{
"id": "E1-Q54",
"exam": 1,
"no": 54,
"chapter": "8",
"answer": "B",
"en": {
"question": "Comparing Advertising and Sales promotion, what is the fundamental difference in their action objective?",
"options": [
"Advertising costs nothing; sales promotion costs a lot of cash.",
"Advertising says 'Buy our product'; sales promotion says 'Buy it now!'.",
"Advertising increases immediate revenue; sales promotion builds long-term loyalty.",
"Advertising is only for the rich; sales promotion is only for the poor."
],
"explanation": "The Ch. 8 slide gives the classic maxim: 'Whereas advertising says, Buy our product, sales promotion says, Buy it now.' Promotions (discounts, gifts, vouchers) create short-term motivation to buy immediately."
},
"vi": {
"question": "So sánh Quảng cáo và Khuyến mãi, khác biệt cơ bản trong mục tiêu tác động của chúng là gì?",
"options": [
"Quảng cáo không tốn tiền; khuyến mãi tốn nhiều tiền mặt.",
"Quảng cáo nói 'Hãy mua sản phẩm của chúng tôi'; khuyến mãi nói 'Hãy mua ngay bây giờ!'.",
"Quảng cáo tăng doanh thu tức thì; khuyến mãi xây dựng lòng trung thành lâu dài.",
"Quảng cáo chỉ dành cho người giàu; khuyến mãi chỉ dành cho người nghèo."
],
"explanation": "Slide Chương 8 nêu câu kinh điển: 'Quảng cáo nói: Hãy mua sản phẩm của chúng tôi, còn khuyến mãi nói: Hãy mua ngay.' Khuyến mãi (giảm giá, quà tặng, voucher) tạo động lực ngắn hạn để mua ngay."
}
},
{
"id": "E1-Q55",
"exam": 1,
"no": 55,
"chapter": "8",
"answer": "A",
"en": {
"question": "The AIDA model of consumer response describes the psychological journey of receiving a communication message in 4 consecutive steps:",
"options": [
"Attention -> Interest -> Desire -> Action.",
"Action -> Interest -> Desire -> Attention.",
"Attitude -> Information -> Decision -> Assessment.",
"Awareness -> Identification -> Discount -> Acquisition."
],
"explanation": "Standard AIDA: Attention (initial attention) -> Interest (deeper interest) -> Desire (wanting to own) -> Action (the purchase behavior)."
},
"vi": {
"question": "Mô hình AIDA về phản ứng của người tiêu dùng mô tả hành trình tâm lý tiếp nhận thông điệp truyền thông qua 4 bước liên tiếp:",
"options": [
"Chú ý → Quan tâm → Mong muốn → Hành động.",
"Hành động → Quan tâm → Mong muốn → Chú ý.",
"Thái độ → Thông tin → Quyết định → Đánh giá.",
"Nhận biết → Nhận diện → Giảm giá → Mua hàng."
],
"explanation": "AIDA chuẩn: Attention (chú ý ban đầu) → Interest (quan tâm sâu hơn) → Desire (mong muốn sở hữu) → Action (hành vi mua)."
}
},
{
"id": "E1-Q56",
"exam": 1,
"no": 56,
"chapter": "8",
"answer": "C",
"en": {
"question": "Comparing 'Push strategy' and 'Pull strategy' in promotion, which statement is CORRECT?",
"options": [
"Pull strategy applies only to B2B industrial raw-material markets.",
"No company is allowed to combine both Push and Pull.",
"Push strategy uses the sales force and trade promotion to 'push' the product through wholesale/retail intermediaries; Pull strategy spends heavily on consumer advertising to create a demand vacuum that 'pulls' the product through the channel.",
"Push strategy uses mass advertising directly to consumers to create demand pull."
],
"explanation": "Push targets the channel (trade promotion and personal selling so dealers stock and resell). Pull targets end consumers directly (consumer advertising, PR) so they ask retailers for the product."
},
"vi": {
"question": "So sánh 'Chiến lược đẩy' (Push) và 'Chiến lược kéo' (Pull) trong chiêu thị, phát biểu nào ĐÚNG?",
"options": [
"Chiến lược kéo chỉ áp dụng cho thị trường nguyên liệu công nghiệp B2B.",
"Không công ty nào được phép kết hợp cả Đẩy và Kéo.",
"Chiến lược đẩy dùng lực lượng bán hàng và khuyến mãi thương mại để 'đẩy' sản phẩm qua các trung gian bán sỉ/bán lẻ; chiến lược kéo chi mạnh cho quảng cáo người tiêu dùng để tạo 'lực hút' cầu kéo sản phẩm qua kênh.",
"Chiến lược đẩy dùng quảng cáo đại chúng nhắm thẳng người tiêu dùng để tạo lực kéo cầu."
],
"explanation": "Đẩy nhắm vào kênh (khuyến mãi thương mại và bán hàng cá nhân để đại lý nhập hàng và bán lại). Kéo nhắm thẳng vào người tiêu dùng cuối (quảng cáo tiêu dùng, PR) để họ hỏi mua sản phẩm tại nhà bán lẻ."
}
},
{
"id": "E1-Q57",
"exam": 1,
"no": 57,
"chapter": "8",
"answer": "C",
"en": {
"question": "Among the 4 methods of setting the promotion budget, which is judged the most scientific, logical and truly strategic?",
"options": [
"Percentage-of-sales method.",
"Affordable method.",
"Objective-and-task method.",
"Competitive-parity method."
],
"explanation": "The objective-and-task method is the most scientific because it forces marketers to (1) define specific communication objectives, (2) define the tasks needed to reach them, and (3) estimate the cost of those tasks."
},
"vi": {
"question": "Trong 4 phương pháp xác định ngân sách chiêu thị, phương pháp nào được đánh giá là khoa học, logic và thực sự mang tính chiến lược nhất?",
"options": [
"Phương pháp phần trăm doanh số.",
"Phương pháp theo khả năng chi trả.",
"Phương pháp mục tiêu và nhiệm vụ.",
"Phương pháp ngang bằng cạnh tranh."
],
"explanation": "Phương pháp mục tiêu và nhiệm vụ khoa học nhất vì buộc marketer (1) xác định mục tiêu truyền thông cụ thể, (2) xác định các nhiệm vụ cần làm để đạt mục tiêu, và (3) ước tính chi phí của các nhiệm vụ đó."
}
},
{
"id": "E1-Q58",
"exam": 1,
"no": 58,
"chapter": "8",
"answer": "C",
"en": {
"question": "A life-insurance company trains financial advisers to meet each customer in person, listen to their family situation and design a suitable protection contract. Which promotion mix tool is this?",
"options": [
"Public relations.",
"Advertising.",
"Personal selling.",
"Sales promotion."
],
"explanation": "Personal selling is direct personal interaction between salesperson and customer to build engagement, advise on solutions, close orders and build lasting relationships."
},
"vi": {
"question": "Một công ty bảo hiểm nhân thọ đào tạo chuyên viên tư vấn tài chính gặp trực tiếp từng khách hàng, lắng nghe hoàn cảnh gia đình và thiết kế hợp đồng bảo vệ phù hợp. Đây là công cụ chiêu thị nào?",
"options": [
"Quan hệ công chúng.",
"Quảng cáo.",
"Bán hàng cá nhân.",
"Khuyến mãi."
],
"explanation": "Bán hàng cá nhân là tương tác trực tiếp giữa nhân viên bán hàng và khách hàng để tạo gắn kết, tư vấn giải pháp, chốt đơn và xây dựng quan hệ lâu dài."
}
},
{
"id": "E1-Q59",
"exam": 1,
"no": 59,
"chapter": "8",
"answer": "D",
"en": {
"question": "What is the greatest advantage of Public Relations (PR) over paid Advertising?",
"options": [
"Immediate purchase response within minutes.",
"Easy, absolutely precise measurement of financial ROI.",
"100% control over the timing and content of what is published in the media.",
"Much higher credibility, because the information is conveyed as news or objective third-party articles."
],
"explanation": "PR is 'favorable publicity' appearing as objective news, events or reports, so the public receives it with far higher credibility than paid advertising."
},
"vi": {
"question": "Ưu điểm lớn nhất của Quan hệ công chúng (PR) so với Quảng cáo trả phí là gì?",
"options": [
"Phản hồi mua hàng tức thì trong vài phút.",
"Dễ đo lường ROI tài chính tuyệt đối chính xác.",
"Kiểm soát 100% thời điểm và nội dung đăng tải trên báo chí.",
"Độ tin cậy cao hơn nhiều, vì thông tin được truyền tải dưới dạng tin tức hoặc bài viết khách quan của bên thứ ba."
],
"explanation": "PR là 'thông tin có lợi' xuất hiện dưới dạng tin tức, sự kiện hay phóng sự khách quan, nên công chúng đón nhận với độ tin cậy cao hơn nhiều so với quảng cáo trả phí."
}
},
{
"id": "E1-Q60",
"exam": 1,
"no": 60,
"chapter": "8",
"answer": "B",
"en": {
"question": "In the 9-element communication process (Sender -> Encoding -> Message/Media -> Decoding -> Receiver, plus Noise, Response, Feedback), where can 'Noise' come from?",
"options": [
"It appears only when a TV station loses its satellite signal.",
"Any interfering factor that makes the message decoded differently from the sender's intent, including thousands of competing ads, receiver distraction, or language/cultural barriers.",
"From the product price being known by competitors.",
"From customers having no money to pay for the order."
],
"explanation": "Noise is any random, unforeseen factor that interrupts, distorts or weakens the message during transmission and decoding, such as a noisy environment or competing messages."
},
"vi": {
"question": "Trong quá trình truyền thông 9 yếu tố (Người gửi → Mã hóa → Thông điệp/Phương tiện → Giải mã → Người nhận, cùng Nhiễu, Phản ứng, Phản hồi), 'Nhiễu' có thể đến từ đâu?",
"options": [
"Chỉ xuất hiện khi đài truyền hình mất tín hiệu vệ tinh.",
"Bất kỳ yếu tố gây nhiễu nào khiến thông điệp được giải mã khác với ý định của người gửi, gồm hàng nghìn quảng cáo cạnh tranh, sự xao nhãng của người nhận hoặc rào cản ngôn ngữ/văn hóa.",
"Từ việc giá sản phẩm bị đối thủ biết.",
"Từ việc khách hàng không có tiền thanh toán đơn hàng."
],
"explanation": "Nhiễu là bất kỳ yếu tố ngẫu nhiên, không lường trước nào làm gián đoạn, bóp méo hoặc làm yếu thông điệp trong quá trình truyền và giải mã, như môi trường ồn ào hay các thông điệp cạnh tranh."
}
},
{
"id": "E2-Q1",
"exam": 2,
"no": 1,
"chapter": "1",
"answer": "A",
"en": {
"question": "According to Philip Kotler's modern marketing view, what is the fundamental difference between 'Needs' and 'Wants'?",
"options": [
"Needs are states of felt deprivation, whereas wants are the form that human needs take as shaped by culture and individual personality.",
"Needs can be completely eliminated by competitors, whereas wants exist forever.",
"Needs appear only when there is purchasing power, whereas wants require no money.",
"Needs arise from advertising, whereas wants are inherent biological instincts."
],
"explanation": "Needs are basic states of deprivation (food, safety, belonging); when shaped by culture and personality they become wants."
},
"vi": {
"question": "Theo quan điểm marketing hiện đại của Philip Kotler, khác biệt cơ bản giữa 'Nhu cầu' (Needs) và 'Mong muốn' (Wants) là gì?",
"options": [
"Nhu cầu là trạng thái cảm thấy thiếu thốn, còn mong muốn là hình thức mà nhu cầu của con người mang lại khi được định hình bởi văn hóa và cá tính.",
"Nhu cầu có thể bị đối thủ xóa bỏ hoàn toàn, còn mong muốn tồn tại mãi mãi.",
"Nhu cầu chỉ xuất hiện khi có sức mua, còn mong muốn không cần tiền.",
"Nhu cầu sinh ra từ quảng cáo, còn mong muốn là bản năng sinh học bẩm sinh."
],
"explanation": "Nhu cầu là trạng thái thiếu thốn cơ bản (thức ăn, an toàn, được thuộc về); khi được văn hóa và cá tính định hình, chúng trở thành mong muốn."
}
},
{
"id": "E2-Q2",
"exam": 2,
"no": 2,
"chapter": "1",
"answer": "B",
"en": {
"question": "Kenya's Mahali Mzuri safari camp, named the world's number-one hotel, wins guests by staging an immersive, unforgettable stay rather than just renting a room. What does this show about 'market offerings' in Kotler's core marketplace concepts?",
"options": [
"A market offering is simply the company's seasonal price list published to customers.",
"Market offerings combine products, services, information or experiences; smart marketers create brand experiences, not just goods or services.",
"Experiences can be marketed only by nonprofit organizations, not by commercial businesses.",
"Market offerings include only physical goods; services and experiences lie outside the scope of marketing."
],
"explanation": "Kotler defines market offerings as some combination of products, services, information or experiences offered to satisfy a need or want. Focusing only on the physical product would be marketing myopia."
},
"vi": {
"question": "Khu cắm trại safari Mahali Mzuri ở Kenya, được bình chọn là khách sạn số một thế giới, thu hút khách bằng một kỳ nghỉ đắm chìm, khó quên chứ không chỉ cho thuê phòng. Điều này cho thấy gì về 'sản phẩm cung ứng thị trường' (market offerings) trong các khái niệm cốt lõi của Kotler?",
"options": [
"Sản phẩm cung ứng chỉ đơn giản là bảng giá theo mùa công ty công bố cho khách hàng.",
"Sản phẩm cung ứng là sự kết hợp sản phẩm, dịch vụ, thông tin hoặc trải nghiệm; marketer giỏi tạo ra trải nghiệm thương hiệu chứ không chỉ hàng hóa hay dịch vụ.",
"Chỉ tổ chức phi lợi nhuận mới được marketing trải nghiệm, doanh nghiệp thương mại thì không.",
"Sản phẩm cung ứng chỉ gồm hàng hóa vật chất; dịch vụ và trải nghiệm nằm ngoài phạm vi marketing."
],
"explanation": "Kotler định nghĩa sản phẩm cung ứng là sự kết hợp nào đó giữa sản phẩm, dịch vụ, thông tin hoặc trải nghiệm nhằm thỏa mãn một nhu cầu hay mong muốn. Chỉ tập trung vào sản phẩm vật chất là thiển cận marketing."
}
},
{
"id": "E2-Q3",
"exam": 2,
"no": 3,
"chapter": "1",
"answer": "C",
"en": {
"question": "Jeni's Splendid Ice Creams states its mission as: 'Make better ice cream, source sustainably from local farmers and foster community connection'. Which marketing management philosophy does this reflect?",
"options": [
"The Target Costing Concept.",
"The Production Concept.",
"The Societal Marketing Concept.",
"The Selling Concept."
],
"explanation": "The Societal Marketing Concept balances company profits, consumer want satisfaction and society's well-being."
},
"vi": {
"question": "Jeni's Splendid Ice Creams nêu sứ mệnh: 'Làm kem ngon hơn, thu mua bền vững từ nông dân địa phương và gắn kết cộng đồng'. Điều này phản ánh triết lý quản trị marketing nào?",
"options": [
"Quan điểm chi phí mục tiêu.",
"Quan điểm sản xuất.",
"Quan điểm marketing xã hội.",
"Quan điểm bán hàng."
],
"explanation": "Quan điểm marketing xã hội cân bằng lợi nhuận công ty, sự thỏa mãn mong muốn của người tiêu dùng và phúc lợi xã hội."
}
},
{
"id": "E2-Q4",
"exam": 2,
"no": 4,
"chapter": "1",
"answer": "A",
"en": {
"question": "In the Customer Relationship Groups matrix, which group has HIGH potential profitability AND HIGH projected loyalty, and what is the right relationship strategy?",
"options": [
"True Friends – make continuous relationship investments to delight, nurture, retain and grow them.",
"Barnacles – try to raise their spending, or let them go if serving them costs too much.",
"True Friends – reduce spending on them, because loyal customers will stay anyway.",
"Butterflies – enjoy them while they last, then stop investing when they move on."
],
"explanation": "True Friends are both profitable and loyal, with a strong fit between their needs and the offer. The firm should keep investing to delight them and turn them into advocates; cutting investment risks losing the most valuable group."
},
"vi": {
"question": "Trong ma trận Nhóm quan hệ khách hàng, nhóm nào có tiềm năng lợi nhuận CAO VÀ dự kiến trung thành CAO, và chiến lược quan hệ đúng là gì?",
"options": [
"True Friends – đầu tư quan hệ liên tục để làm hài lòng vượt mong đợi, nuôi dưỡng, giữ chân và phát triển họ.",
"Barnacles – tìm cách tăng chi tiêu của họ, hoặc để họ đi nếu chi phí phục vụ quá cao.",
"True Friends – giảm chi tiêu cho họ vì khách trung thành đằng nào cũng ở lại.",
"Butterflies – tận hưởng khi họ còn ở, rồi ngừng đầu tư khi họ rời đi."
],
"explanation": "True Friends vừa sinh lời vừa trung thành, nhu cầu của họ rất khớp với sản phẩm. Công ty nên tiếp tục đầu tư để làm họ hài lòng và biến họ thành người ủng hộ thương hiệu; cắt đầu tư có nguy cơ mất nhóm giá trị nhất."
}
},
{
"id": "E2-Q5",
"exam": 2,
"no": 5,
"chapter": "2",
"answer": "A",
"en": {
"question": "In the macroenvironment, what core aspect of the market does the 'Demographic' factor study?",
"options": [
"Size, density, location, age, gender, race, occupation and other statistics of the human population.",
"The legal system that regulates competitive behavior among businesses.",
"Disposable income and the distribution of wealth in the economy.",
"Core cultural values and religious beliefs of society."
],
"explanation": "Demography studies human populations through variables such as size, age structure, gender, ethnicity, occupation and geographic shifts."
},
"vi": {
"question": "Trong môi trường vĩ mô, yếu tố 'Nhân khẩu học' nghiên cứu khía cạnh cốt lõi nào của thị trường?",
"options": [
"Quy mô, mật độ, vị trí, độ tuổi, giới tính, chủng tộc, nghề nghiệp và các thống kê khác về dân số.",
"Hệ thống pháp luật điều chỉnh hành vi cạnh tranh giữa các doanh nghiệp.",
"Thu nhập khả dụng và phân phối của cải trong nền kinh tế.",
"Các giá trị văn hóa cốt lõi và tín ngưỡng tôn giáo của xã hội."
],
"explanation": "Nhân khẩu học nghiên cứu dân số qua các biến như quy mô, cơ cấu tuổi, giới tính, dân tộc, nghề nghiệp và sự dịch chuyển địa lý."
}
},
{
"id": "E2-Q6",
"exam": 2,
"no": 6,
"chapter": "2",
"answer": "A",
"en": {
"question": "What is the essential difference between 'Primary data' and 'Secondary data' in marketing research?",
"options": [
"Primary data is collected for the specific purpose at hand, whereas secondary data already exists, collected earlier for another purpose.",
"Secondary data is published only by governments, whereas primary data is bought by firms on the market.",
"Secondary data takes more time and cost to collect than primary data.",
"Primary data is always absolutely reliable, whereas secondary data has no academic value."
],
"explanation": "Secondary data already exists (internal reports, government data, syndicated studies); primary data is gathered fresh for the current problem."
},
"vi": {
"question": "Khác biệt bản chất giữa 'Dữ liệu sơ cấp' và 'Dữ liệu thứ cấp' trong nghiên cứu marketing là gì?",
"options": [
"Dữ liệu sơ cấp được thu thập cho mục đích cụ thể hiện tại, còn dữ liệu thứ cấp đã có sẵn, được thu thập trước đó cho mục đích khác.",
"Dữ liệu thứ cấp chỉ do nhà nước công bố, còn dữ liệu sơ cấp do doanh nghiệp mua trên thị trường.",
"Dữ liệu thứ cấp tốn nhiều thời gian và chi phí thu thập hơn dữ liệu sơ cấp.",
"Dữ liệu sơ cấp luôn tuyệt đối đáng tin cậy, còn dữ liệu thứ cấp không có giá trị học thuật."
],
"explanation": "Dữ liệu thứ cấp đã có sẵn (báo cáo nội bộ, số liệu nhà nước, nghiên cứu tổng hợp); dữ liệu sơ cấp được thu thập mới cho vấn đề hiện tại."
}
},
{
"id": "E2-Q7",
"exam": 2,
"no": 7,
"chapter": "2",
"answer": "D",
"en": {
"question": "The retailer IKEA sets up a 'Social Media Listening Hub' to scan and analyze millions of public social media conversations. It discovers that customers enjoy comparing its $0.99 FRAKTA bag with a luxury Balenciaga bag costing thousands of dollars. Which component of the Marketing Information System does this activity belong to?",
"options": [
"Causal experimental marketing.",
"Exploratory marketing research.",
"Internal transactional database.",
"Competitive Marketing Intelligence."
],
"explanation": "Systematically collecting and analyzing publicly available information about consumers, competitors and developments is competitive marketing intelligence."
},
"vi": {
"question": "Nhà bán lẻ IKEA lập 'Trung tâm lắng nghe mạng xã hội' để quét và phân tích hàng triệu cuộc trò chuyện công khai trên mạng xã hội. Họ phát hiện khách hàng thích so sánh túi FRAKTA 0,99 USD với túi Balenciaga xa xỉ giá hàng nghìn USD. Hoạt động này thuộc thành phần nào của Hệ thống thông tin marketing?",
"options": [
"Marketing thực nghiệm nhân quả.",
"Nghiên cứu marketing thăm dò.",
"Cơ sở dữ liệu giao dịch nội bộ.",
"Tình báo marketing cạnh tranh."
],
"explanation": "Thu thập và phân tích có hệ thống thông tin công khai về người tiêu dùng, đối thủ và các diễn biến thị trường chính là tình báo marketing cạnh tranh."
}
},
{
"id": "E2-Q8",
"exam": 2,
"no": 8,
"chapter": "2",
"answer": "D",
"en": {
"question": "Before planning a campaign, a milk-tea chain wants to measure what share of HCMC students buy milk tea weekly, how much they spend and which brands they choose. No cause-and-effect hypothesis is being tested. Which type of research objective is this?",
"options": [
"Exploratory research.",
"Causal research.",
"Competitive marketing intelligence.",
"Descriptive research."
],
"explanation": "Exploratory research gathers preliminary information to define a problem and suggest hypotheses; descriptive research describes things such as market potential, demographics and buying patterns; causal research tests cause-and-effect hypotheses."
},
"vi": {
"question": "Trước khi lập kế hoạch chiến dịch, một chuỗi trà sữa muốn đo tỷ lệ sinh viên TP.HCM mua trà sữa hằng tuần, mức chi tiêu và thương hiệu họ chọn. Không có giả thuyết nhân quả nào được kiểm định. Đây là loại mục tiêu nghiên cứu nào?",
"options": [
"Nghiên cứu thăm dò.",
"Nghiên cứu nhân quả.",
"Tình báo marketing cạnh tranh.",
"Nghiên cứu mô tả."
],
"explanation": "Nghiên cứu thăm dò thu thập thông tin sơ bộ để xác định vấn đề và gợi ý giả thuyết; nghiên cứu mô tả mô tả các yếu tố như tiềm năng thị trường, nhân khẩu học và hành vi mua; nghiên cứu nhân quả kiểm định giả thuyết nhân quả."
}
},
{
"id": "E2-Q9",
"exam": 2,
"no": 9,
"chapter": "3",
"answer": "C",
"en": {
"question": "What is the correct order of the 5 stages of the Buyer Decision Process?",
"options": [
"Marketing stimuli -> Buyer's black box -> Purchase behavior -> Product evaluation -> Brand loyalty.",
"Need recognition -> Evaluation of alternatives -> Information search -> Purchase decision -> Risk assessment.",
"Need recognition -> Information search -> Evaluation of alternatives -> Purchase decision -> Postpurchase behavior.",
"Information search -> Need recognition -> Evaluation of alternatives -> Purchase decision -> Postpurchase behavior."
],
"explanation": "Kotler's standard sequence: need recognition, information search, evaluation of alternatives, purchase decision, postpurchase behavior."
},
"vi": {
"question": "Thứ tự đúng của 5 giai đoạn trong Tiến trình quyết định mua là gì?",
"options": [
"Kích thích marketing → Hộp đen người mua → Hành vi mua → Đánh giá sản phẩm → Trung thành thương hiệu.",
"Nhận biết nhu cầu → Đánh giá phương án → Tìm kiếm thông tin → Quyết định mua → Đánh giá rủi ro.",
"Nhận biết nhu cầu → Tìm kiếm thông tin → Đánh giá phương án → Quyết định mua → Hành vi sau mua.",
"Tìm kiếm thông tin → Nhận biết nhu cầu → Đánh giá phương án → Quyết định mua → Hành vi sau mua."
],
"explanation": "Trình tự chuẩn của Kotler: nhận biết nhu cầu, tìm kiếm thông tin, đánh giá phương án, quyết định mua, hành vi sau mua."
}
},
{
"id": "E2-Q10",
"exam": 2,
"no": 10,
"chapter": "3",
"answer": "C",
"en": {
"question": "What does the term 'Cognitive Dissonance' refer to in consumer behavior?",
"options": [
"Customers' refusal to accept information from competing brands.",
"A contradiction between the TV advertising message and the actual product packaging.",
"The buyer's postpurchase discomfort, doubt and regret after deciding, caused by the trade-off with the advantages of rejected alternatives.",
"Conflict among family members when choosing a vacation destination."
],
"explanation": "Cognitive dissonance is the discomfort from postpurchase conflict; almost every major purchase involves some of it."
},
"vi": {
"question": "Thuật ngữ 'Bất hòa nhận thức' (Cognitive Dissonance) trong hành vi người tiêu dùng chỉ điều gì?",
"options": [
"Việc khách hàng từ chối tiếp nhận thông tin từ thương hiệu cạnh tranh.",
"Sự mâu thuẫn giữa thông điệp quảng cáo truyền hình và bao bì sản phẩm thực tế.",
"Sự khó chịu, nghi ngờ và hối tiếc của người mua sau khi quyết định, do phải đánh đổi những ưu điểm của các phương án đã từ chối.",
"Mâu thuẫn giữa các thành viên gia đình khi chọn điểm du lịch."
],
"explanation": "Bất hòa nhận thức là sự khó chịu do mâu thuẫn sau mua; hầu như mọi lần mua lớn đều có ít nhiều bất hòa."
}
},
{
"id": "E2-Q11",
"exam": 2,
"no": 11,
"chapter": "3",
"answer": "B",
"en": {
"question": "A shopper enters a supermarket to buy dishwashing liquid. Because it is a routine, low-value purchase and brands differ very little, the shopper immediately picks the familiar Sunlight bottle without comparing. What type of buying behavior is this?",
"options": [
"Dissonance-reducing buying behavior.",
"Habitual buying behavior.",
"Variety-seeking buying behavior.",
"Complex buying behavior."
],
"explanation": "With low involvement and few differences among brands, buyers act out of habit rather than deliberate evaluation."
},
"vi": {
"question": "Một người vào siêu thị mua nước rửa chén. Vì đây là lần mua thường lệ, giá trị thấp và các thương hiệu khác nhau rất ít, người này lập tức lấy chai Sunlight quen thuộc mà không so sánh. Đây là kiểu hành vi mua nào?",
"options": [
"Hành vi mua giảm bất hòa.",
"Hành vi mua theo thói quen.",
"Hành vi mua tìm kiếm sự đa dạng.",
"Hành vi mua phức tạp."
],
"explanation": "Khi mức độ tham gia thấp và các thương hiệu ít khác biệt, người mua hành động theo thói quen chứ không cân nhắc đánh giá."
}
},
{
"id": "E2-Q12",
"exam": 2,
"no": 12,
"chapter": "3",
"answer": "B",
"en": {
"question": "A customer buys a laptop worth 45 million VND for graphic design. Involvement is very high because of the large sum, but after researching, he finds that Dell, Asus and HP models in the same price range have nearly identical hardware. What is this buying behavior, and what is the greatest marketing risk?",
"options": [
"Complex buying behavior; the risk is that the customer gives up and does not buy a computer.",
"Dissonance-reducing buying behavior; the buyer decides fairly quickly on a good price or convenience, but easily suffers cognitive dissonance after purchase if the laptop has a minor problem.",
"Habitual buying behavior; the customer does not care about the warranty.",
"Variety-seeking buying behavior; the customer will change laptops every month."
],
"explanation": "High involvement with few perceived brand differences leads to dissonance-reducing behavior, so postpurchase communication must reassure the buyer."
},
"vi": {
"question": "Một khách hàng mua laptop 45 triệu đồng để thiết kế đồ họa. Mức độ tham gia rất cao vì số tiền lớn, nhưng sau khi tìm hiểu, anh thấy các mẫu Dell, Asus và HP cùng tầm giá có phần cứng gần như giống nhau. Đây là hành vi mua gì và rủi ro marketing lớn nhất là gì?",
"options": [
"Hành vi mua phức tạp; rủi ro là khách bỏ cuộc và không mua máy tính.",
"Hành vi mua giảm bất hòa; người mua quyết định khá nhanh dựa trên giá tốt hoặc sự tiện lợi, nhưng dễ bị bất hòa nhận thức sau mua nếu laptop gặp lỗi nhỏ.",
"Hành vi mua theo thói quen; khách hàng không quan tâm bảo hành.",
"Hành vi mua tìm kiếm sự đa dạng; khách hàng sẽ đổi laptop mỗi tháng."
],
"explanation": "Tham gia cao nhưng ít khác biệt giữa các thương hiệu dẫn đến hành vi giảm bất hòa, nên truyền thông sau mua phải trấn an người mua."
}
},
{
"id": "E2-Q13",
"exam": 2,
"no": 13,
"chapter": "3",
"answer": "D",
"en": {
"question": "The average person is exposed to thousands of ads a day yet notices only a few, mainly those related to a current need, such as laptop ads when planning to buy a laptop. Which perceptual process explains this?",
"options": [
"Selective distortion: interpreting information to support what one already believes.",
"Postpurchase cognitive dissonance: discomfort caused by postpurchase conflict.",
"Selective retention: remembering good points about favored brands and forgetting rivals' points.",
"Selective attention: the tendency to screen out most of the information people are exposed to."
],
"explanation": "Perception has three selective processes. Selective attention means people screen out most stimuli and are more likely to notice those related to a current need, so marketers must work hard to attract attention."
},
"vi": {
"question": "Một người bình thường tiếp xúc hàng nghìn quảng cáo mỗi ngày nhưng chỉ để ý vài cái, chủ yếu liên quan đến nhu cầu hiện tại, như quảng cáo laptop khi đang định mua laptop. Quá trình nhận thức nào giải thích điều này?",
"options": [
"Bóp méo có chọn lọc: diễn giải thông tin để ủng hộ điều mình đã tin.",
"Bất hòa nhận thức sau mua: khó chịu do mâu thuẫn sau mua.",
"Ghi nhớ có chọn lọc: nhớ điểm tốt của thương hiệu yêu thích và quên điểm của đối thủ.",
"Chú ý có chọn lọc: xu hướng sàng lọc bỏ phần lớn thông tin mà con người tiếp xúc."
],
"explanation": "Nhận thức có ba quá trình chọn lọc. Chú ý có chọn lọc nghĩa là con người sàng lọc bỏ phần lớn kích thích và dễ để ý những gì liên quan đến nhu cầu hiện tại, nên marketer phải nỗ lực thu hút sự chú ý."
}
},
{
"id": "E2-Q14",
"exam": 2,
"no": 14,
"chapter": "3",
"answer": "C",
"en": {
"question": "In Rogers' adopter categories, which group is skeptical and adopts an innovation only after a majority of people have already tried it?",
"options": [
"Early Mainstream (34%).",
"Early Adopters (13.5%).",
"Late Mainstream (34%).",
"Lagging Adopters (16%)."
],
"explanation": "The Early Mainstream is deliberate and adopts before the average person; the Late Mainstream is skeptical and adopts only after most people have tried it; Lagging Adopters are tradition-bound and adopt only when the innovation has become something of a tradition."
},
"vi": {
"question": "Theo phân loại người chấp nhận của Rogers, nhóm nào hoài nghi và chỉ chấp nhận đổi mới sau khi đa số đã dùng thử?",
"options": [
"Số đông sớm (34%).",
"Chấp nhận sớm (13,5%).",
"Số đông muộn (34%).",
"Chấp nhận muộn nhất (16%)."
],
"explanation": "Số đông sớm thận trọng và chấp nhận trước người bình thường; Số đông muộn hoài nghi, chỉ chấp nhận sau khi phần lớn đã thử; nhóm Chấp nhận muộn nhất gắn với truyền thống và chỉ chấp nhận khi đổi mới đã gần như trở thành truyền thống."
}
},
{
"id": "E2-Q15",
"exam": 2,
"no": 15,
"chapter": "3",
"answer": "A",
"en": {
"question": "Considering the 5 product characteristics that affect the rate of adoption of an innovation, a new accounting software forces accountants to change their entire working habits and is hard to test through a demo. Which 2 characteristics create barriers for this product?",
"options": [
"Poor Compatibility and low Trialability.",
"High relative advantage and high divisibility.",
"Low complexity and high trialability.",
"Low relative advantage and high observability."
],
"explanation": "The five characteristics are relative advantage, compatibility, complexity, trialability (divisibility) and communicability; here compatibility is poor and trialability is low."
},
"vi": {
"question": "Xét 5 đặc tính sản phẩm ảnh hưởng đến tốc độ chấp nhận đổi mới, một phần mềm kế toán mới buộc kế toán viên thay đổi toàn bộ thói quen làm việc và khó dùng thử qua bản demo. Hai đặc tính nào tạo rào cản cho sản phẩm này?",
"options": [
"Khả năng tương thích kém và khả năng dùng thử thấp.",
"Lợi thế tương đối cao và khả năng chia nhỏ cao.",
"Độ phức tạp thấp và khả năng dùng thử cao.",
"Lợi thế tương đối thấp và khả năng quan sát cao."
],
"explanation": "Năm đặc tính là lợi thế tương đối, khả năng tương thích, độ phức tạp, khả năng dùng thử (chia nhỏ) và khả năng truyền đạt; ở đây khả năng tương thích kém và khả năng dùng thử thấp."
}
},
{
"id": "E2-Q16",
"exam": 2,
"no": 16,
"chapter": "3",
"answer": "A",
"en": {
"question": "Luxury cosmetics brands often design heavy gold-plated glass packaging, set up showrooms in glamorous shopping centers and train consultants in elegant uniforms. From the standpoint of consumer psychology, which mechanism does this directly affect?",
"options": [
"It supplies tangible cues that shape the customer's Perception of luxury and superior quality.",
"It activates the self-actualization motive in Maslow's hierarchy of needs.",
"It converts needs from the subconscious to the conscious.",
"It minimizes the consumer's information-search costs."
],
"explanation": "Customers judge by perception, not chemistry; for hard-to-evaluate beauty products marketers use tangible cues to signal quality."
},
"vi": {
"question": "Các thương hiệu mỹ phẩm cao cấp thường thiết kế bao bì thủy tinh mạ vàng nặng tay, mở showroom ở trung tâm thương mại sang trọng và đào tạo nhân viên tư vấn mặc đồng phục thanh lịch. Xét về tâm lý người tiêu dùng, điều này tác động trực tiếp đến cơ chế nào?",
"options": [
"Cung cấp các tín hiệu hữu hình định hình Nhận thức của khách hàng về sự sang trọng và chất lượng vượt trội.",
"Kích hoạt động cơ tự thể hiện trong tháp nhu cầu Maslow.",
"Chuyển nhu cầu từ tiềm thức sang ý thức.",
"Giảm thiểu chi phí tìm kiếm thông tin của người tiêu dùng."
],
"explanation": "Khách hàng đánh giá bằng nhận thức chứ không bằng thành phần hóa học; với mỹ phẩm khó đánh giá, marketer dùng tín hiệu hữu hình để báo hiệu chất lượng."
}
},
{
"id": "E2-Q17",
"exam": 2,
"no": 17,
"chapter": "4",
"answer": "C",
"en": {
"question": "What is the correct logical order of the 4 core steps in designing a customer value-driven marketing strategy?",
"options": [
"Market research -> Product design -> Pricing -> Distribution.",
"Identification -> Selection -> Implementation -> Evaluation.",
"Segmentation -> Targeting -> Differentiation -> Positioning.",
"Positioning -> Targeting -> Differentiation -> Segmentation."
],
"explanation": "Kotler's model: segmentation and targeting answer 'whom will we serve?'; differentiation and positioning answer 'how do we serve them best?'."
},
"vi": {
"question": "Thứ tự logic đúng của 4 bước cốt lõi khi thiết kế chiến lược marketing hướng đến giá trị khách hàng là gì?",
"options": [
"Nghiên cứu thị trường → Thiết kế sản phẩm → Định giá → Phân phối.",
"Nhận diện → Lựa chọn → Triển khai → Đánh giá.",
"Phân khúc → Chọn thị trường mục tiêu → Khác biệt hóa → Định vị.",
"Định vị → Chọn thị trường mục tiêu → Khác biệt hóa → Phân khúc."
],
"explanation": "Mô hình của Kotler: phân khúc và chọn thị trường mục tiêu trả lời 'phục vụ ai?'; khác biệt hóa và định vị trả lời 'phục vụ họ tốt nhất bằng cách nào?'."
}
},
{
"id": "E2-Q18",
"exam": 2,
"no": 18,
"chapter": "4",
"answer": "C",
"en": {
"question": "For a market segment to be effective and exploitable, what does the 'Differentiable' criterion in the MASDA standard require?",
"options": [
"The company has enough financial resources to design a separate program for the segment.",
"The segment must have a population at least 1 million larger than others.",
"The segment must respond differently to different marketing mix elements and programs.",
"The segment can be reached and served through the existing distribution system."
],
"explanation": "MASDA: Measurable, Accessible, Substantial, Differentiable, Actionable; differentiable means segments respond differently to different marketing programs."
},
"vi": {
"question": "Để một phân khúc hiệu quả và khai thác được, tiêu chí 'Khác biệt được' (Differentiable) trong chuẩn MASDA đòi hỏi điều gì?",
"options": [
"Công ty có đủ nguồn lực tài chính để thiết kế chương trình riêng cho phân khúc.",
"Phân khúc phải có dân số lớn hơn các phân khúc khác ít nhất 1 triệu người.",
"Phân khúc phải phản ứng khác nhau với các yếu tố và chương trình marketing mix khác nhau.",
"Phân khúc có thể được tiếp cận và phục vụ qua hệ thống phân phối hiện có."
],
"explanation": "MASDA: Đo lường được, Tiếp cận được, Đủ lớn, Khác biệt được, Khả thi; khác biệt được nghĩa là các phân khúc phản ứng khác nhau với các chương trình marketing khác nhau."
}
},
{
"id": "E2-Q19",
"exam": 2,
"no": 19,
"chapter": "4",
"answer": "B",
"en": {
"question": "Rolls-Royce focuses only on an ultra-wealthy group (the top 0.01% of the population) with extremely expensive hand-customized cars, ignoring mass-market segments entirely. This target-market strategy is:",
"options": [
"Undifferentiated (mass) marketing.",
"Concentrated (niche) marketing.",
"Differentiated (segmented) marketing.",
"Multichannel mass marketing."
],
"explanation": "Concentrated marketing pursues a large share of one or a few small segments rather than a small share of a large market."
},
"vi": {
"question": "Rolls-Royce chỉ tập trung vào nhóm siêu giàu (0,01% dân số) với những chiếc xe đặt làm thủ công cực đắt, hoàn toàn bỏ qua các phân khúc đại chúng. Chiến lược thị trường mục tiêu này là:",
"options": [
"Marketing không phân biệt (đại trà).",
"Marketing tập trung (ngách).",
"Marketing phân biệt (phân khúc).",
"Marketing đại trà đa kênh."
],
"explanation": "Marketing tập trung theo đuổi thị phần lớn trong một hoặc vài phân khúc nhỏ thay vì thị phần nhỏ trong một thị trường lớn."
}
},
{
"id": "E2-Q20",
"exam": 2,
"no": 20,
"chapter": "4",
"answer": "D",
"en": {
"question": "Which of the following targeting practices raises the most serious social-responsibility concern, according to Kotler's discussion of socially responsible target marketing?",
"options": [
"Targeting students with discounted textbook bundles at the start of the semester.",
"Targeting gym members with protein snacks sold at the gym counter.",
"Targeting retirees with simple, large-button mobile phones.",
"Targeting young children with heavily sugared snacks promoted through cartoon characters and in-app games."
],
"explanation": "Smart targeting helps both firm and customers, but controversy arises when marketers target vulnerable or disadvantaged consumers, especially children, with potentially harmful products. Marketers must consider whether targeted consumers use products wisely."
},
"vi": {
"question": "Theo thảo luận của Kotler về marketing mục tiêu có trách nhiệm xã hội, cách nhắm mục tiêu nào gây lo ngại nghiêm trọng nhất về trách nhiệm xã hội?",
"options": [
"Nhắm sinh viên bằng combo giáo trình giảm giá đầu học kỳ.",
"Nhắm hội viên phòng gym bằng snack protein bán tại quầy gym.",
"Nhắm người về hưu bằng điện thoại đơn giản, nút bấm to.",
"Nhắm trẻ nhỏ bằng snack nhiều đường quảng bá qua nhân vật hoạt hình và trò chơi trong ứng dụng."
],
"explanation": "Nhắm mục tiêu thông minh giúp cả doanh nghiệp và khách hàng, nhưng tranh cãi nảy sinh khi marketer nhắm vào người tiêu dùng dễ tổn thương hoặc thiệt thòi, đặc biệt là trẻ em, bằng sản phẩm có thể gây hại. Marketer cần cân nhắc người tiêu dùng mục tiêu có dùng sản phẩm một cách khôn ngoan hay không."
}
},
{
"id": "E2-Q21",
"exam": 2,
"no": 21,
"chapter": "4",
"answer": "A",
"en": {
"question": "In the matrix of 5 value propositions, what is the strategic meaning of the 'More for the same' proposition?",
"options": [
"Attacking a rival's 'more for more' positioning by offering comparable quality and service at a price equal to ordinary products.",
"Launching a superior premium product at a higher price than rivals.",
"Offering low-quality products at a super-cheap price for low-income buyers.",
"Offering ordinary-quality products at a high price to create an illusion of luxury."
],
"explanation": "'More for the same' targets 'more for more' rivals (e.g., Lexus-type brands) by matching quality at a lower price."
},
"vi": {
"question": "Trong ma trận 5 tuyên bố giá trị, ý nghĩa chiến lược của tuyên bố 'Hơn mà giá như nhau' (More for the same) là gì?",
"options": [
"Tấn công định vị 'hơn mà giá cao hơn' của đối thủ bằng cách cung cấp chất lượng và dịch vụ tương đương với mức giá ngang sản phẩm thông thường.",
"Tung sản phẩm cao cấp vượt trội với giá cao hơn đối thủ.",
"Cung cấp sản phẩm chất lượng thấp với giá siêu rẻ cho người thu nhập thấp.",
"Cung cấp sản phẩm chất lượng thường với giá cao để tạo ảo giác sang trọng."
],
"explanation": "'Hơn mà giá như nhau' nhắm vào các đối thủ 'hơn mà giá cao hơn' (ví dụ kiểu thương hiệu Lexus) bằng cách sánh ngang chất lượng với giá thấp hơn."
}
},
{
"id": "E2-Q22",
"exam": 2,
"no": 22,
"chapter": "4",
"answer": "A",
"en": {
"question": "The fashion brand ZARA uses a high-speed logistics system and social media data to deliver collections that follow global trends to young people in more than 90 countries. This is a typical example of which form of segmentation?",
"options": [
"Intermarket (cross-market) segmentation.",
"Local marketing.",
"Exclusive niche segmentation.",
"Traditional income segmentation."
],
"explanation": "Intermarket segmentation groups consumers with similar needs and buying behavior even though they live in different countries."
},
"vi": {
"question": "Thương hiệu thời trang ZARA dùng hệ thống logistics tốc độ cao và dữ liệu mạng xã hội để đưa các bộ sưu tập theo xu hướng toàn cầu đến giới trẻ tại hơn 90 quốc gia. Đây là ví dụ điển hình của hình thức phân khúc nào?",
"options": [
"Phân khúc liên thị trường (xuyên quốc gia).",
"Marketing địa phương.",
"Phân khúc ngách độc quyền.",
"Phân khúc truyền thống theo thu nhập."
],
"explanation": "Phân khúc liên thị trường nhóm các người tiêu dùng có nhu cầu và hành vi mua tương tự dù họ sống ở các quốc gia khác nhau."
}
},
{
"id": "E2-Q23",
"exam": 2,
"no": 23,
"chapter": "4",
"answer": "C",
"en": {
"question": "When a business chooses a differentiating point to build brand positioning, what does the 'Preemptive' criterion require?",
"options": [
"The point must generate profit immediately in the first month.",
"Customers must be able to afford it.",
"The point cannot be easily copied or imitated by competitors in the short term.",
"The point must be communicated through mass television channels."
],
"explanation": "Kotler's criteria: important, distinctive, superior, communicable, preemptive (hard to copy), affordable and profitable."
},
"vi": {
"question": "Khi doanh nghiệp chọn điểm khác biệt để xây dựng định vị thương hiệu, tiêu chí 'Đi trước' (Preemptive) đòi hỏi điều gì?",
"options": [
"Điểm khác biệt phải sinh lời ngay trong tháng đầu tiên.",
"Khách hàng phải đủ khả năng chi trả cho nó.",
"Điểm khác biệt không thể dễ dàng bị đối thủ sao chép hay bắt chước trong ngắn hạn.",
"Điểm khác biệt phải được truyền thông qua các kênh truyền hình đại chúng."
],
"explanation": "Tiêu chí của Kotler: quan trọng, khác biệt, vượt trội, truyền đạt được, đi trước (khó sao chép), vừa túi tiền và có lợi nhuận."
}
},
{
"id": "E2-Q24",
"exam": 2,
"no": 24,
"chapter": "4",
"answer": "D",
"en": {
"question": "A supermarket chain's app tailors promotions and assortments to each store's neighborhood and tells the chosen store when a pickup customer is about to arrive so the order is ready. Which level of target marketing is this?",
"options": [
"Concentrated (niche) marketing.",
"Undifferentiated (mass) marketing.",
"Individual (one-to-one) marketing.",
"Local marketing, a form of micromarketing."
],
"explanation": "Micromarketing has two forms. Local marketing tailors brands and promotions to local customer segments such as cities, neighborhoods and stores; individual marketing tailors offers to each single customer."
},
"vi": {
"question": "Ứng dụng của một chuỗi siêu thị điều chỉnh khuyến mãi và cơ cấu hàng theo khu dân cư của từng cửa hàng, đồng thời báo cho cửa hàng được chọn khi khách đến lấy hàng sắp tới để chuẩn bị sẵn đơn. Đây là cấp độ marketing mục tiêu nào?",
"options": [
"Marketing tập trung (ngách).",
"Marketing không phân biệt (đại trà).",
"Marketing cá nhân (một-đối-một).",
"Marketing địa phương, một dạng của marketing vi mô."
],
"explanation": "Marketing vi mô có hai dạng. Marketing địa phương điều chỉnh thương hiệu và khuyến mãi theo phân khúc khách hàng địa phương như thành phố, khu dân cư, cửa hàng; marketing cá nhân điều chỉnh sản phẩm cho từng khách hàng."
}
},
{
"id": "E2-Q25",
"exam": 2,
"no": 25,
"chapter": "4",
"answer": "B",
"en": {
"question": "A perceptual positioning map shows consumers' perceptions of competing brands on key criteria. If two brands sit very close together on the map, what does this indicate strategically?",
"options": [
"The two brands have formed a distribution alliance.",
"Customers see the two brands as having equivalent attributes, leading to fierce head-to-head competition and a risk of a price war.",
"The two brands are managed by the same parent company.",
"The market at that position is saturated and withdrawal is mandatory."
],
"explanation": "Brands close together are seen as offering nearly identical price and benefits in buyers' minds, so they compete directly."
},
"vi": {
"question": "Bản đồ định vị nhận thức thể hiện cảm nhận của người tiêu dùng về các thương hiệu cạnh tranh theo những tiêu chí chính. Nếu hai thương hiệu nằm rất gần nhau trên bản đồ, điều này cho thấy gì về mặt chiến lược?",
"options": [
"Hai thương hiệu đã liên minh phân phối.",
"Khách hàng thấy hai thương hiệu có thuộc tính tương đương, dẫn đến cạnh tranh trực diện gay gắt và nguy cơ chiến tranh giá.",
"Hai thương hiệu được quản lý bởi cùng một công ty mẹ.",
"Thị trường ở vị trí đó đã bão hòa và bắt buộc phải rút lui."
],
"explanation": "Các thương hiệu nằm gần nhau được người mua xem là có giá và lợi ích gần như giống hệt, nên chúng cạnh tranh trực tiếp."
}
},
{
"id": "E2-Q26",
"exam": 2,
"no": 26,
"chapter": "5",
"answer": "C",
"en": {
"question": "A significant group of buyers will travel to the only authorized dealer in the city and wait months for one particular luxury watch brand, without comparing other brands. Which consumer product type is this, and which distribution fits it?",
"options": [
"Shopping product; selective distribution through fewer outlets with sales advice.",
"Unsought product; aggressive advertising and heavy personal selling.",
"Specialty product; exclusive distribution through one or a few outlets per market area.",
"Convenience product; intensive distribution in as many outlets as possible."
],
"explanation": "Specialty products have unique characteristics or brand identification for which buyers make a special purchase effort. Buyers do not compare brands; they search for the one brand they want, so exclusive distribution suits them."
},
"vi": {
"question": "Một nhóm khách hàng đáng kể sẵn sàng đến đại lý ủy quyền duy nhất trong thành phố và chờ hàng tháng trời để mua một thương hiệu đồng hồ xa xỉ cụ thể, không hề so sánh thương hiệu khác. Đây là loại sản phẩm tiêu dùng nào và kiểu phân phối nào phù hợp?",
"options": [
"Sản phẩm mua có so sánh; phân phối chọn lọc qua ít điểm bán có tư vấn.",
"Sản phẩm thụ động; quảng cáo mạnh và bán hàng cá nhân tích cực.",
"Sản phẩm đặc biệt; phân phối độc quyền qua một hoặc vài điểm bán mỗi khu vực thị trường.",
"Sản phẩm tiện lợi; phân phối rộng khắp ở càng nhiều điểm bán càng tốt."
],
"explanation": "Sản phẩm đặc biệt có đặc tính độc đáo hoặc nhận diện thương hiệu khiến người mua chịu bỏ công sức đặc biệt để mua. Họ không so sánh thương hiệu mà tìm đúng thương hiệu mình muốn, nên phân phối độc quyền là phù hợp."
}
},
{
"id": "E2-Q27",
"exam": 2,
"no": 27,
"chapter": "5",
"answer": "A",
"en": {
"question": "Which marketing management challenge results from the 'Inseparability' characteristic of services?",
"options": [
"Services are produced and consumed at the same time, so the service provider becomes a core part of the service product itself.",
"Customers cannot see or touch the service before paying.",
"Services cannot be stored for peak-demand periods.",
"Service quality always fluctuates depending on the provider's mood."
],
"explanation": "Production and consumption occur simultaneously (e.g., haircut, medical exam), so the provider's behavior shapes quality."
},
"vi": {
"question": "Thách thức quản trị marketing nào nảy sinh từ đặc tính 'Không tách rời' (Inseparability) của dịch vụ?",
"options": [
"Dịch vụ được sản xuất và tiêu dùng cùng lúc, nên người cung cấp dịch vụ trở thành một phần cốt lõi của chính sản phẩm dịch vụ.",
"Khách hàng không thể nhìn thấy hay chạm vào dịch vụ trước khi trả tiền.",
"Dịch vụ không thể lưu trữ cho các giai đoạn cao điểm.",
"Chất lượng dịch vụ luôn dao động theo tâm trạng của người cung cấp."
],
"explanation": "Sản xuất và tiêu dùng diễn ra đồng thời (ví dụ: cắt tóc, khám bệnh), nên hành vi của người cung cấp định hình chất lượng."
}
},
{
"id": "E2-Q28",
"exam": 2,
"no": 28,
"chapter": "5",
"answer": "D",
"en": {
"question": "Life insurance, funeral services and blood donation are classic examples of which consumer product type, and what marketing effort do they require?",
"options": [
"Shopping products; they need selective distribution and comparison displays.",
"Specialty products; they need exclusive outlets and very limited communication.",
"Convenience products; they need low prices and widespread outlets.",
"Unsought products; they need aggressive advertising, heavy personal selling and other strong marketing efforts."
],
"explanation": "Unsought products are ones consumers do not know about or do not normally think of buying. Awareness and interest are low, so they cannot sell themselves and require heavy advertising and personal selling."
},
"vi": {
"question": "Bảo hiểm nhân thọ, dịch vụ tang lễ và hiến máu là ví dụ kinh điển của loại sản phẩm tiêu dùng nào, và chúng đòi hỏi nỗ lực marketing ra sao?",
"options": [
"Sản phẩm mua có so sánh; cần phân phối chọn lọc và trưng bày so sánh.",
"Sản phẩm đặc biệt; cần điểm bán độc quyền và truyền thông rất hạn chế.",
"Sản phẩm tiện lợi; cần giá thấp và điểm bán rộng khắp.",
"Sản phẩm thụ động; cần quảng cáo mạnh, bán hàng cá nhân tích cực và các nỗ lực marketing mạnh khác."
],
"explanation": "Sản phẩm thụ động là những thứ người tiêu dùng không biết hoặc thường không nghĩ đến việc mua. Mức nhận biết và quan tâm thấp, nên chúng không tự bán được và cần quảng cáo mạnh cùng bán hàng cá nhân."
}
},
{
"id": "E2-Q29",
"exam": 2,
"no": 29,
"chapter": "5",
"answer": "C",
"en": {
"question": "What is the fundamental difference between 'Line Stretching' and 'Line Filling' decisions in product line management?",
"options": [
"Stretching adds models within the current price range; filling extends beyond the current price range.",
"Stretching always raises production costs; filling always cuts staff.",
"Stretching extends the line beyond its current range (upward, downward or both); filling adds items within the current range of the line.",
"Stretching applies only to services; filling applies only to physical goods."
],
"explanation": "Line stretching lengthens the line beyond its current range; line filling adds more items inside it."
},
"vi": {
"question": "Khác biệt cơ bản giữa quyết định 'Kéo giãn dòng sản phẩm' (Line Stretching) và 'Lấp đầy dòng sản phẩm' (Line Filling) là gì?",
"options": [
"Kéo giãn thêm mẫu trong khoảng giá hiện tại; lấp đầy mở rộng ra ngoài khoảng giá hiện tại.",
"Kéo giãn luôn làm tăng chi phí sản xuất; lấp đầy luôn cắt giảm nhân sự.",
"Kéo giãn mở rộng dòng ra ngoài phạm vi hiện tại (lên trên, xuống dưới hoặc cả hai); lấp đầy thêm mặt hàng trong phạm vi hiện tại của dòng.",
"Kéo giãn chỉ áp dụng cho dịch vụ; lấp đầy chỉ áp dụng cho hàng hóa vật chất."
],
"explanation": "Kéo giãn kéo dài dòng sản phẩm ra ngoài phạm vi hiện tại; lấp đầy bổ sung thêm mặt hàng bên trong phạm vi đó."
}
},
{
"id": "E2-Q30",
"exam": 2,
"no": 30,
"chapter": "5",
"answer": "D",
"en": {
"question": "Under the durability-and-tangibility classification, how should marketing for a nondurable good (such as shampoo) differ from marketing for a durable good (such as a refrigerator)?",
"options": [
"Nondurables: more personal selling and seller guarantees. Durables: small markup and availability in every corner store.",
"Nondurables need no advertising, while durables need only price promotions.",
"Both should be marketed identically, because durability does not affect buying behavior.",
"Nondurables: make them available in many locations, charge a small markup and advertise heavily. Durables: more personal selling and service, higher margins and more seller guarantees."
],
"explanation": "Nondurable goods are consumed in one or a few uses and bought often. Durable goods survive many uses, so buyers need more advice, service and guarantees, and sellers earn higher margins."
},
"vi": {
"question": "Theo cách phân loại theo độ bền và tính hữu hình, marketing hàng không bền (như dầu gội) nên khác marketing hàng lâu bền (như tủ lạnh) thế nào?",
"options": [
"Hàng không bền: nhiều bán hàng cá nhân và bảo đảm của người bán. Hàng lâu bền: biên lợi nhuận nhỏ và có mặt ở mọi tiệm tạp hóa.",
"Hàng không bền không cần quảng cáo, còn hàng lâu bền chỉ cần khuyến mãi giá.",
"Cả hai nên được marketing giống hệt nhau vì độ bền không ảnh hưởng hành vi mua.",
"Hàng không bền: có mặt ở nhiều nơi, biên lợi nhuận nhỏ và quảng cáo mạnh. Hàng lâu bền: nhiều bán hàng cá nhân và dịch vụ, biên lợi nhuận cao hơn và nhiều bảo đảm của người bán hơn."
],
"explanation": "Hàng không bền được dùng hết sau một hoặc vài lần và mua thường xuyên. Hàng lâu bền dùng được nhiều lần, nên người mua cần nhiều tư vấn, dịch vụ và bảo đảm hơn, và người bán thu biên lợi nhuận cao hơn."
}
},
{
"id": "E2-Q31",
"exam": 2,
"no": 31,
"chapter": "5",
"answer": "A",
"en": {
"question": "A perfume comes in a glass bottle, placed in a decorative cardboard box that is thrown away when the perfume is first used; 24 boxes travel together in a carton. The decorative cardboard box is the:",
"options": [
"Secondary package.",
"Label.",
"Primary package.",
"Shipping package."
],
"explanation": "Packaging usually has three layers: the primary package in direct contact with the product, the secondary package discarded when the product is first used, and the shipping package used for storage, identification and transport."
},
"vi": {
"question": "Một chai nước hoa thủy tinh được đặt trong hộp giấy trang trí, hộp này bị bỏ đi khi bắt đầu dùng nước hoa; 24 hộp được xếp chung trong một thùng carton. Hộp giấy trang trí là:",
"options": [
"Bao bì thứ cấp.",
"Nhãn.",
"Bao bì sơ cấp.",
"Bao bì vận chuyển."
],
"explanation": "Bao bì thường có ba lớp: bao bì sơ cấp tiếp xúc trực tiếp với sản phẩm, bao bì thứ cấp bị bỏ đi khi bắt đầu dùng sản phẩm, và bao bì vận chuyển dùng để lưu kho, nhận diện và vận chuyển."
}
},
{
"id": "E2-Q32",
"exam": 2,
"no": 32,
"chapter": "5",
"answer": "D",
"en": {
"question": "Among the 4 stages of the Product Life Cycle (Introduction, Growth, Maturity, Decline), which stage sees 'profits peak and then begin to decline because defensive costs to protect market share rise'?",
"options": [
"Introduction.",
"Growth.",
"Decline.",
"Maturity."
],
"explanation": "In maturity sales peak but profits level off and fall as heavy promotion and defense spending is needed."
},
"vi": {
"question": "Trong 4 giai đoạn của Chu kỳ sống sản phẩm (Giới thiệu, Tăng trưởng, Bão hòa, Suy thoái), giai đoạn nào có 'lợi nhuận đạt đỉnh rồi bắt đầu giảm vì chi phí phòng thủ để bảo vệ thị phần tăng lên'?",
"options": [
"Giới thiệu.",
"Tăng trưởng.",
"Suy thoái.",
"Bão hòa (Chín muồi)."
],
"explanation": "Ở giai đoạn bão hòa, doanh số đạt đỉnh nhưng lợi nhuận chững lại và giảm vì cần chi mạnh cho khuyến mãi và phòng thủ."
}
},
{
"id": "E2-Q33",
"exam": 2,
"no": 33,
"chapter": "5",
"answer": "B",
"en": {
"question": "When a product enters the Maturity stage, how can a marketer extend its life through the 'Modifying the Market' strategy?",
"options": [
"Change the packaging or improve product quality and features.",
"Find new user segments, new geographic markets, or stimulate more frequent use among current customers.",
"Cut all advertising costs and close inefficient distribution channels.",
"Double the product price to offset falling sales."
],
"explanation": "In maturity one can modify the market (new users, markets, more usage), the product, or the marketing mix."
},
"vi": {
"question": "Khi sản phẩm bước vào giai đoạn Bão hòa, marketer có thể kéo dài vòng đời sản phẩm bằng chiến lược 'Điều chỉnh thị trường' như thế nào?",
"options": [
"Thay đổi bao bì hoặc cải tiến chất lượng và tính năng sản phẩm.",
"Tìm phân khúc người dùng mới, thị trường địa lý mới, hoặc kích thích khách hàng hiện tại dùng thường xuyên hơn.",
"Cắt toàn bộ chi phí quảng cáo và đóng các kênh phân phối kém hiệu quả.",
"Tăng gấp đôi giá sản phẩm để bù doanh số giảm."
],
"explanation": "Ở giai đoạn bão hòa, có thể điều chỉnh thị trường (người dùng mới, thị trường mới, dùng nhiều hơn), điều chỉnh sản phẩm hoặc điều chỉnh marketing mix."
}
},
{
"id": "E2-Q34",
"exam": 2,
"no": 34,
"chapter": "5",
"answer": "A",
"en": {
"question": "What is the difference in pricing strategy between the Introduction stage and the Maturity stage of a product?",
"options": [
"Introduction uses cost-plus or skimming/penetration pricing; Maturity prices to match or beat competitors.",
"Introduction is left entirely to the market; Maturity applies monopoly pricing.",
"Both stages use identical, unchanging prices.",
"Introduction uses deep price cuts; Maturity uses skimming."
],
"explanation": "At introduction the goal is to recover development cost (cost-plus, skimming or penetration); at maturity the goal is to defend share against competitors."
},
"vi": {
"question": "Chiến lược giá ở giai đoạn Giới thiệu khác giai đoạn Bão hòa như thế nào?",
"options": [
"Giới thiệu dùng định giá cộng chi phí hoặc hớt váng/thâm nhập; Bão hòa định giá ngang bằng hoặc thấp hơn đối thủ.",
"Giới thiệu để thị trường tự quyết hoàn toàn; Bão hòa áp dụng định giá độc quyền.",
"Cả hai giai đoạn dùng giá giống hệt, không thay đổi.",
"Giới thiệu giảm giá sâu; Bão hòa dùng định giá hớt váng."
],
"explanation": "Ở giai đoạn giới thiệu, mục tiêu là thu hồi chi phí phát triển (cộng chi phí, hớt váng hoặc thâm nhập); ở giai đoạn bão hòa, mục tiêu là bảo vệ thị phần trước đối thủ."
}
},
{
"id": "E2-Q35",
"exam": 2,
"no": 35,
"chapter": "6",
"answer": "A",
"en": {
"question": "A supermarket chain charges a constant low price on its products with few or no temporary discounts, instead of higher everyday prices with frequent promotions on selected items. What is this pricing approach?",
"options": [
"Everyday low pricing (EDLP), a form of good-value pricing.",
"Market-skimming pricing.",
"Value-added pricing.",
"High-low pricing."
],
"explanation": "Good-value pricing offers the right combination of quality and service at a fair price. EDLP keeps prices constantly low; high-low pricing charges more every day but runs frequent promotions."
},
"vi": {
"question": "Một chuỗi siêu thị duy trì mức giá thấp ổn định cho sản phẩm, ít hoặc không có giảm giá tạm thời, thay vì giá hằng ngày cao hơn kèm khuyến mãi thường xuyên cho một số mặt hàng. Đây là cách định giá nào?",
"options": [
"Định giá thấp mỗi ngày (EDLP), một dạng định giá theo giá trị tốt.",
"Định giá hớt váng thị trường.",
"Định giá giá trị gia tăng.",
"Định giá cao–thấp (High-low)."
],
"explanation": "Định giá theo giá trị tốt cung cấp sự kết hợp đúng đắn giữa chất lượng và dịch vụ với giá hợp lý. EDLP giữ giá luôn thấp; định giá cao–thấp tính giá cao hơn hằng ngày nhưng khuyến mãi thường xuyên."
}
},
{
"id": "E2-Q36",
"exam": 2,
"no": 36,
"chapter": "6",
"answer": "B",
"en": {
"question": "Facing a rival's price cut, a premium gym keeps its membership fee but adds free personal-training sessions, a recovery spa and a progress-tracking app. Which pricing approach is this?",
"options": [
"Cost-plus pricing: adding a standard markup to unit cost.",
"Value-added pricing: attaching value-added features and services to differentiate the offer and support higher prices.",
"Market-penetration pricing: setting a low price to win share quickly.",
"Good-value pricing: offering the right combination of quality and service at a fair price."
],
"explanation": "Value-added pricing is the lecture's way out of a price war: instead of racing competitors to the bottom, the firm adds value to justify its price."
},
"vi": {
"question": "Trước việc đối thủ giảm giá, một phòng gym cao cấp giữ nguyên phí hội viên nhưng tặng thêm buổi tập PT miễn phí, spa phục hồi và ứng dụng theo dõi tiến độ. Đây là cách định giá nào?",
"options": [
"Định giá cộng chi phí: cộng một mức lời chuẩn vào giá thành đơn vị.",
"Định giá giá trị gia tăng: gắn thêm tính năng và dịch vụ giá trị gia tăng để khác biệt hóa và hỗ trợ mức giá cao hơn.",
"Định giá thâm nhập thị trường: đặt giá thấp để nhanh chóng giành thị phần.",
"Định giá theo giá trị tốt: cung cấp sự kết hợp đúng chất lượng và dịch vụ với giá hợp lý."
],
"explanation": "Định giá giá trị gia tăng là lối thoát khỏi chiến tranh giá theo bài giảng: thay vì đua xuống đáy với đối thủ, doanh nghiệp thêm giá trị để biện minh cho mức giá của mình."
}
},
{
"id": "E2-Q37",
"exam": 2,
"no": 37,
"chapter": "6",
"answer": "C",
"en": {
"question": "A coffee shop has fixed costs of 30 million VND per month. The variable cost per cup is 12,000 VND. If it sells at 27,000 VND per cup, what is its monthly break-even volume?",
"options": [
"3,000 cups.",
"2,500 cups.",
"2,000 cups.",
"1,500 cups."
],
"explanation": "Break-even = fixed cost / (price - unit variable cost) = 30,000,000 / (27,000 - 12,000) = 2,000 cups."
},
"vi": {
"question": "Một quán cà phê có định phí 30 triệu đồng/tháng. Biến phí mỗi ly là 12.000 đồng. Nếu bán 27.000 đồng/ly, sản lượng hòa vốn mỗi tháng là bao nhiêu?",
"options": [
"3.000 ly.",
"2.500 ly.",
"2.000 ly.",
"1.500 ly."
],
"explanation": "Hòa vốn = định phí / (giá − biến phí đơn vị) = 30.000.000 / (27.000 − 12.000) = 2.000 ly."
}
},
{
"id": "E2-Q38",
"exam": 2,
"no": 38,
"chapter": "6",
"answer": "C",
"en": {
"question": "A shop cuts the price of a drink from 30,000 to 27,000 VND (a 10% cut) and volume rises from 2,500 to 3,000 cups (a 20% increase). Variable cost is 12,000 VND per cup. What is the price elasticity, and what happens to total gross margin?",
"options": [
"Elasticity is 1 (unitary); revenue and gross margin are unchanged.",
"Elasticity is 0.5 (inelastic); revenue and gross margin both fall.",
"Elasticity is 2 (elastic); revenue rises by 6 million VND, but total gross margin stays at 45 million VND.",
"Elasticity is 2 (elastic); revenue and gross margin both rise by 6 million VND."
],
"explanation": "Elasticity = 20% / 10% = 2. Revenue goes from 75 to 81 million VND, but margin per cup falls from 18,000 to 15,000, so total margin is 2,500 x 18,000 = 3,000 x 15,000 = 45 million VND. Higher revenue does not mean higher profit."
},
"vi": {
"question": "Một cửa hàng giảm giá đồ uống từ 30.000 xuống 27.000 đồng (giảm 10%) và sản lượng tăng từ 2.500 lên 3.000 ly (tăng 20%). Biến phí 12.000 đồng/ly. Độ co giãn của cầu theo giá là bao nhiêu và tổng lãi gộp thay đổi thế nào?",
"options": [
"Độ co giãn bằng 1 (đơn vị); doanh thu và lãi gộp không đổi.",
"Độ co giãn bằng 0,5 (kém co giãn); doanh thu và lãi gộp đều giảm.",
"Độ co giãn bằng 2 (co giãn); doanh thu tăng 6 triệu đồng nhưng tổng lãi gộp vẫn là 45 triệu đồng.",
"Độ co giãn bằng 2 (co giãn); doanh thu và lãi gộp đều tăng 6 triệu đồng."
],
"explanation": "Độ co giãn = 20% / 10% = 2. Doanh thu từ 75 lên 81 triệu đồng, nhưng lãi mỗi ly giảm từ 18.000 xuống 15.000, nên tổng lãi gộp = 2.500 × 18.000 = 3.000 × 15.000 = 45 triệu đồng. Doanh thu cao hơn không có nghĩa là lợi nhuận cao hơn."
}
},
{
"id": "E2-Q39",
"exam": 2,
"no": 39,
"chapter": "6",
"answer": "D",
"en": {
"question": "A workshop has monthly fixed costs of 20,000,000 VND and expects to sell 4,000 units. Variable cost is 15,000 VND per unit. Using cost-plus pricing with a 25% markup on unit cost, what is the selling price?",
"options": [
"20,000 VND.",
"26,667 VND.",
"18,750 VND.",
"25,000 VND."
],
"explanation": "Fixed cost per unit = 20,000,000 / 4,000 = 5,000; unit cost = 5,000 + 15,000 = 20,000; price = 20,000 x 1.25 = 25,000 VND. Cost-plus is simple but ignores demand and competitors' prices."
},
"vi": {
"question": "Một xưởng có định phí 20.000.000 đồng/tháng và dự kiến bán 4.000 sản phẩm. Biến phí 15.000 đồng/sản phẩm. Dùng định giá cộng chi phí với mức lời 25% trên giá thành đơn vị, giá bán là bao nhiêu?",
"options": [
"20.000 đồng.",
"26.667 đồng.",
"18.750 đồng.",
"25.000 đồng."
],
"explanation": "Định phí mỗi sản phẩm = 20.000.000 / 4.000 = 5.000; giá thành đơn vị = 5.000 + 15.000 = 20.000; giá bán = 20.000 × 1,25 = 25.000 đồng. Định giá cộng chi phí đơn giản nhưng bỏ qua cầu và giá đối thủ."
}
},
{
"id": "E2-Q40",
"exam": 2,
"no": 40,
"chapter": "6",
"answer": "B",
"en": {
"question": "Market-penetration pricing is truly successful and sustainable ONLY when which prerequisite is met?",
"options": [
"The market is insensitive to price and customers have high brand loyalty.",
"Production and distribution cost per unit must fall sharply as cumulative volume grows (experience-curve effect).",
"The product is hard to make, so competitors cannot enter the market.",
"The company holds an exclusive 20-year technology patent."
],
"explanation": "Penetration works only if unit costs really fall with scale; otherwise selling more at a low price just increases losses."
},
"vi": {
"question": "Định giá thâm nhập thị trường CHỈ thực sự thành công và bền vững khi đáp ứng điều kiện tiên quyết nào?",
"options": [
"Thị trường không nhạy cảm về giá và khách hàng rất trung thành với thương hiệu.",
"Chi phí sản xuất và phân phối mỗi đơn vị phải giảm mạnh khi sản lượng tích lũy tăng (hiệu ứng đường cong kinh nghiệm).",
"Sản phẩm khó làm nên đối thủ không thể gia nhập thị trường.",
"Công ty nắm bằng sáng chế công nghệ độc quyền 20 năm."
],
"explanation": "Thâm nhập chỉ hiệu quả nếu chi phí đơn vị thực sự giảm theo quy mô; nếu không, bán nhiều hơn với giá thấp chỉ làm lỗ thêm."
}
},
{
"id": "E2-Q41",
"exam": 2,
"no": 41,
"chapter": "6",
"answer": "B",
"en": {
"question": "What does the concept of 'Reference prices' in psychological pricing refer to?",
"options": [
"The floor price below which the company may not sell.",
"The price buyers carry in their minds and use as a benchmark when considering a specific product.",
"The average price of the 5 nearest competitors.",
"The price listed in a government agency's official price list."
],
"explanation": "Reference prices are formed from past purchases, nearby products and display context, and marketers can influence them."
},
"vi": {
"question": "Khái niệm 'Giá tham chiếu' (Reference prices) trong định giá tâm lý chỉ điều gì?",
"options": [
"Mức giá sàn mà công ty không được bán thấp hơn.",
"Mức giá người mua ghi nhớ trong đầu và dùng làm chuẩn so sánh khi cân nhắc một sản phẩm cụ thể.",
"Giá trung bình của 5 đối thủ gần nhất.",
"Giá niêm yết trong bảng giá chính thức của cơ quan nhà nước."
],
"explanation": "Giá tham chiếu hình thành từ các lần mua trước, sản phẩm bày cạnh và bối cảnh trưng bày, và marketer có thể tác động đến nó."
}
},
{
"id": "E2-Q42",
"exam": 2,
"no": 42,
"chapter": "6",
"answer": "B",
"en": {
"question": "A cinema sells a 9 a.m. Tuesday showing for 50,000 VND, but sells the 7 p.m. Saturday showing of the same film in the same auditorium for 110,000 VND. Which pricing form is this?",
"options": [
"Location-based segmented pricing.",
"Time-based segmented pricing.",
"Predatory pricing.",
"Deceptive pricing."
],
"explanation": "Segmented pricing sells the same product at different prices not based on cost differences; varying by day or hour is time-based."
},
"vi": {
"question": "Một rạp chiếu phim bán suất 9 giờ sáng thứ Ba giá 50.000 đồng, nhưng suất 7 giờ tối thứ Bảy cùng phim, cùng phòng chiếu giá 110.000 đồng. Đây là hình thức định giá nào?",
"options": [
"Định giá phân khúc theo địa điểm.",
"Định giá phân khúc theo thời gian.",
"Định giá hủy diệt.",
"Định giá lừa dối."
],
"explanation": "Định giá phân khúc bán cùng sản phẩm với các mức giá khác nhau không dựa trên khác biệt chi phí; thay đổi theo ngày hoặc giờ là định giá theo thời gian."
}
},
{
"id": "E2-Q43",
"exam": 2,
"no": 43,
"chapter": "6",
"answer": "B",
"en": {
"question": "A company initiates a sharp price cut on its flagship phone model. According to the lecture, which buyer reaction is a key risk?",
"options": [
"Buyers always see a price cut as a pure bargain, so there is no downside.",
"Buyers may assume the model is about to be replaced or its quality has slipped, and may wait for further cuts; a price war may also start.",
"Buyers will automatically perceive the phone as more prestigious.",
"Competitors are legally forbidden from responding to the cut."
],
"explanation": "Firms cut prices because of excess capacity, falling share or a drive to dominate through lower costs. Buyers can read a cut as a signal of replacement or lower quality."
},
"vi": {
"question": "Một công ty chủ động giảm giá mạnh mẫu điện thoại chủ lực. Theo bài giảng, phản ứng nào của người mua là rủi ro chính?",
"options": [
"Người mua luôn xem giảm giá là món hời thuần túy nên không có mặt trái.",
"Người mua có thể nghĩ mẫu máy sắp bị thay thế hoặc chất lượng đã giảm, và có thể chờ giảm thêm; chiến tranh giá cũng có thể nổ ra.",
"Người mua sẽ tự động thấy điện thoại đẳng cấp hơn.",
"Luật cấm đối thủ phản ứng lại việc giảm giá."
],
"explanation": "Doanh nghiệp giảm giá vì dư công suất, mất thị phần hoặc muốn thống trị nhờ chi phí thấp hơn. Người mua có thể hiểu việc giảm giá là tín hiệu sản phẩm sắp bị thay thế hoặc chất lượng kém đi."
}
},
{
"id": "E2-Q44",
"exam": 2,
"no": 44,
"chapter": "7",
"answer": "D",
"en": {
"question": "A workshop sews a run of heavy jackets first and then looks for buyers, while a rival first researches that students want light sun jackets and only then orders that model. Which views do the two firms take?",
"options": [
"Both use a horizontal marketing system with competitors.",
"The first takes a demand-chain 'sense and respond' view; the second takes a supply-chain 'make and sell' view.",
"Both take a disintermediation view by cutting out retailers.",
"The first takes a supply-chain 'make and sell' view; the second takes a demand-chain 'sense and respond' view."
],
"explanation": "The supply chain implies a make-and-sell view starting from inputs and capacity. The demand chain implies a sense-and-respond view, where planning starts from the needs of target customers."
},
"vi": {
"question": "Một xưởng may một lô áo khoác dày trước rồi mới đi tìm người mua, trong khi đối thủ nghiên cứu trước thấy sinh viên muốn áo chống nắng mỏng nhẹ rồi mới đặt may mẫu đó. Hai công ty theo quan điểm nào?",
"options": [
"Cả hai dùng hệ thống marketing ngang với đối thủ.",
"Công ty đầu theo quan điểm chuỗi cầu 'cảm nhận và đáp ứng'; công ty sau theo quan điểm chuỗi cung 'sản xuất rồi bán'.",
"Cả hai theo quan điểm phi trung gian hóa bằng cách loại bỏ nhà bán lẻ.",
"Công ty đầu theo quan điểm chuỗi cung 'sản xuất rồi bán'; công ty sau theo quan điểm chuỗi cầu 'cảm nhận và đáp ứng'."
],
"explanation": "Chuỗi cung ứng hàm ý quan điểm sản xuất rồi bán, bắt đầu từ đầu vào và năng lực. Chuỗi cầu hàm ý quan điểm cảm nhận và đáp ứng, trong đó việc lập kế hoạch bắt đầu từ nhu cầu của khách hàng mục tiêu."
}
},
{
"id": "E2-Q45",
"exam": 2,
"no": 45,
"chapter": "7",
"answer": "B",
"en": {
"question": "What is a direct marketing channel (zero-level channel)?",
"options": [
"An exclusive channel through a chain of franchised stores.",
"A channel with no intermediary levels, in which the manufacturer sells directly to the final consumer.",
"A channel that uses e-commerce platforms as payment intermediaries.",
"A channel with at least one independent wholesaler."
],
"explanation": "Channel level counts layers of intermediaries; a direct channel is manufacturer to final consumer (e.g., Amway, Apple's own website)."
},
"vi": {
"question": "Kênh marketing trực tiếp (kênh cấp 0) là gì?",
"options": [
"Kênh độc quyền qua chuỗi cửa hàng nhượng quyền.",
"Kênh không có cấp trung gian nào, nhà sản xuất bán trực tiếp cho người tiêu dùng cuối.",
"Kênh dùng sàn thương mại điện tử làm trung gian thanh toán.",
"Kênh có ít nhất một nhà bán sỉ độc lập."
],
"explanation": "Cấp kênh đếm số lớp trung gian; kênh trực tiếp là nhà sản xuất đến người tiêu dùng cuối (ví dụ: Amway, website riêng của Apple)."
}
},
{
"id": "E2-Q46",
"exam": 2,
"no": 46,
"chapter": "7",
"answer": "D",
"en": {
"question": "Airlines such as Vietnam Airlines and Vietjet sell tickets directly to passengers via mobile apps and websites, causing many traditional intermediary ticket offices to lose heavy revenue or close. Which trend in distribution channels does this reflect?",
"options": [
"A vertical marketing system.",
"Horizontal channel conflict.",
"Exclusive distribution.",
"Disintermediation."
],
"explanation": "Disintermediation is the cutting out of traditional intermediaries so that producers sell directly to final buyers."
},
"vi": {
"question": "Các hãng bay như Vietnam Airlines và Vietjet bán vé trực tiếp cho hành khách qua ứng dụng di động và website, khiến nhiều phòng vé trung gian truyền thống mất doanh thu nặng hoặc đóng cửa. Điều này phản ánh xu hướng nào của kênh phân phối?",
"options": [
"Hệ thống marketing dọc.",
"Xung đột kênh ngang.",
"Phân phối độc quyền.",
"Phi trung gian hóa (Disintermediation)."
],
"explanation": "Phi trung gian hóa là việc loại bỏ các trung gian truyền thống để nhà sản xuất bán trực tiếp cho người mua cuối cùng."
}
},
{
"id": "E2-Q47",
"exam": 2,
"no": 47,
"chapter": "7",
"answer": "D",
"en": {
"question": "What is the fundamental difference between a Contractual VMS and a Corporate VMS?",
"options": [
"A contractual VMS applies only in retailing; a corporate VMS applies only in industrial manufacturing.",
"A contractual VMS links production and distribution under a single owner; a corporate VMS links through legal contracts.",
"A corporate VMS has no channel leader; a contractual VMS is run by the government.",
"A corporate VMS combines successive stages of production and distribution under single ownership; a contractual VMS consists of independent firms at different levels joined through legal contracts (typically franchising)."
],
"explanation": "Corporate VMS integrates stages under one owner (e.g., Zara from mills to stores); contractual VMS ties independent firms by contract, such as franchises."
},
"vi": {
"question": "Khác biệt cơ bản giữa VMS hợp đồng và VMS doanh nghiệp (Corporate VMS) là gì?",
"options": [
"VMS hợp đồng chỉ áp dụng trong bán lẻ; VMS doanh nghiệp chỉ áp dụng trong sản xuất công nghiệp.",
"VMS hợp đồng gắn sản xuất và phân phối dưới một chủ sở hữu; VMS doanh nghiệp liên kết bằng hợp đồng pháp lý.",
"VMS doanh nghiệp không có người lãnh đạo kênh; VMS hợp đồng do nhà nước điều hành.",
"VMS doanh nghiệp kết hợp các khâu sản xuất và phân phối liên tiếp dưới cùng một chủ sở hữu; VMS hợp đồng gồm các doanh nghiệp độc lập ở các cấp khác nhau liên kết bằng hợp đồng pháp lý (điển hình là nhượng quyền)."
],
"explanation": "VMS doanh nghiệp tích hợp các khâu dưới một chủ sở hữu (ví dụ: Zara từ nhà máy dệt đến cửa hàng); VMS hợp đồng ràng buộc các doanh nghiệp độc lập bằng hợp đồng, như nhượng quyền."
}
},
{
"id": "E2-Q48",
"exam": 2,
"no": 48,
"chapter": "7",
"answer": "A",
"en": {
"question": "A supermarket groups six bottles of water into one pack and places weekly orders with manufacturers to fit what shoppers want. Which channel function is it performing?",
"options": [
"Matching.",
"Contact.",
"Negotiation.",
"Information."
],
"explanation": "Matching means shaping offers to meet the buyer's needs, including sorting, assembling and packaging, and placing orders with manufacturers. The lecture lists eight channel functions."
},
"vi": {
"question": "Một siêu thị gom sáu chai nước thành một lốc và đặt hàng nhà sản xuất hằng tuần cho phù hợp với nhu cầu của người mua. Siêu thị đang thực hiện chức năng kênh nào?",
"options": [
"Phù hợp hóa (Matching).",
"Tiếp xúc (Contact).",
"Thương lượng (Negotiation).",
"Thông tin (Information)."
],
"explanation": "Phù hợp hóa là định hình sản phẩm cung ứng theo nhu cầu người mua, gồm phân loại, lắp ráp, đóng gói và đặt hàng nhà sản xuất. Bài giảng liệt kê tám chức năng của kênh."
}
},
{
"id": "E2-Q49",
"exam": 2,
"no": 49,
"chapter": "7",
"answer": "A",
"en": {
"question": "A motorbike dealer funds its own inventory and offers customers 0% instalment plans paid via bank transfer. Which channel function is it performing?",
"options": [
"Financing.",
"Risk taking.",
"Physical distribution.",
"Promotion."
],
"explanation": "Financing means acquiring and using funds to cover the cost of inventory and helping buyers pay. Risk taking means bearing the risks of the channel work, such as unsold stock."
},
"vi": {
"question": "Một đại lý xe máy tự tài trợ hàng tồn kho và cho khách trả góp 0% thanh toán qua chuyển khoản ngân hàng. Đại lý đang thực hiện chức năng kênh nào?",
"options": [
"Tài trợ (Financing).",
"Chia sẻ rủi ro (Risk taking).",
"Phân phối vật chất (Physical distribution).",
"Chiêu thị (Promotion)."
],
"explanation": "Tài trợ là huy động và sử dụng vốn để trang trải chi phí hàng tồn kho và giúp người mua thanh toán. Chia sẻ rủi ro là gánh các rủi ro của hoạt động kênh, như hàng không bán được."
}
},
{
"id": "E2-Q50",
"exam": 2,
"no": 50,
"chapter": "7",
"answer": "C",
"en": {
"question": "Among the five flows in a marketing channel, which flow moves in BOTH directions, carrying orders and sales data between the producer and customers?",
"options": [
"The promotion flow.",
"The product (physical) flow.",
"The information flow.",
"The ownership flow."
],
"explanation": "Product, ownership and promotion flows move forward; payment moves backward; information moves both ways."
},
"vi": {
"question": "Trong năm dòng chảy của kênh marketing, dòng nào chảy theo CẢ HAI chiều, mang đơn hàng và dữ liệu bán hàng giữa nhà sản xuất và khách hàng?",
"options": [
"Dòng chiêu thị.",
"Dòng sản phẩm (vật chất).",
"Dòng thông tin.",
"Dòng sở hữu."
],
"explanation": "Dòng sản phẩm, sở hữu và chiêu thị chảy xuôi; dòng thanh toán chảy ngược; dòng thông tin chảy cả hai chiều."
}
},
{
"id": "E2-Q51",
"exam": 2,
"no": 51,
"chapter": "7",
"answer": "D",
"en": {
"question": "A high-end fashion maker wants to maintain a luxurious brand image and tightly control retail prices and customer service attitudes. Which channel structure should it choose?",
"options": [
"A 3-level indirect channel with intensive distribution.",
"Delegating all pricing authority to independent wholesalers.",
"A mass distribution channel with no contractual ties.",
"A direct channel or exclusive distribution with the fewest possible intermediaries."
],
"explanation": "The more intermediary levels, the less control and the more complexity; maximum control calls for direct or exclusive channels."
},
"vi": {
"question": "Một hãng thời trang cao cấp muốn duy trì hình ảnh thương hiệu sang trọng và kiểm soát chặt giá bán lẻ cũng như thái độ phục vụ khách hàng. Nên chọn cấu trúc kênh nào?",
"options": [
"Kênh gián tiếp 3 cấp với phân phối rộng khắp.",
"Giao toàn quyền định giá cho các nhà bán sỉ độc lập.",
"Kênh phân phối đại trà không ràng buộc hợp đồng.",
"Kênh trực tiếp hoặc phân phối độc quyền với ít trung gian nhất có thể."
],
"explanation": "Càng nhiều cấp trung gian thì càng ít kiểm soát và càng phức tạp; muốn kiểm soát tối đa cần kênh trực tiếp hoặc độc quyền."
}
},
{
"id": "E2-Q52",
"exam": 2,
"no": 52,
"chapter": "8",
"answer": "C",
"en": {
"question": "A fashion brand sends each customer a personalized email whose offer changes according to what she clicks, and answers her questions in real time on chat. Which nature of direct and digital marketing does this show?",
"options": [
"It has the highest credibility because it appears as news.",
"It reaches masses of geographically dispersed buyers at a low cost per exposure.",
"It is targeted, immediate and personalized, and interactive, allowing a dialogue in which messages change with the consumer's response.",
"It offers a short-term incentive that says 'buy it now'."
],
"explanation": "Direct and digital marketing is well suited to highly targeted efforts, customer engagement and one-to-one relationships."
},
"vi": {
"question": "Một thương hiệu thời trang gửi email cá nhân hóa cho từng khách hàng với ưu đãi thay đổi theo những gì cô ấy nhấp vào, và trả lời câu hỏi của cô theo thời gian thực qua chat. Điều này thể hiện bản chất nào của marketing trực tiếp và kỹ thuật số?",
"options": [
"Có độ tin cậy cao nhất vì xuất hiện dưới dạng tin tức.",
"Tiếp cận số đông người mua phân tán về địa lý với chi phí thấp mỗi lần tiếp xúc.",
"Nhắm chọn lọc, tức thời, cá nhân hóa và tương tác, cho phép đối thoại trong đó thông điệp thay đổi theo phản hồi của người tiêu dùng.",
"Đưa ra ưu đãi ngắn hạn nói rằng 'mua ngay'."
],
"explanation": "Marketing trực tiếp và kỹ thuật số rất phù hợp cho các nỗ lực nhắm chọn lọc cao, tạo gắn kết với khách hàng và xây dựng quan hệ một-đối-một."
}
},
{
"id": "E2-Q53",
"exam": 2,
"no": 53,
"chapter": "8",
"answer": "B",
"en": {
"question": "What is the order of the 6 buyer-readiness stages that communicators must lead consumers through?",
"options": [
"Attention -> Interest -> Desire -> Action -> Loyalty -> Advocacy.",
"Awareness -> Knowledge -> Liking -> Preference -> Conviction -> Purchase.",
"Knowledge -> Awareness -> Preference -> Liking -> Conviction -> Purchase.",
"Need -> Search -> Evaluation -> Choice -> Purchase -> Retention."
],
"explanation": "The six stages are awareness, knowledge, liking, preference, conviction, purchase."
},
"vi": {
"question": "Thứ tự 6 giai đoạn sẵn sàng của người mua mà người truyền thông phải dẫn dắt người tiêu dùng đi qua là gì?",
"options": [
"Chú ý → Quan tâm → Mong muốn → Hành động → Trung thành → Ủng hộ.",
"Nhận biết → Hiểu biết → Thích → Ưa chuộng → Tin chắc → Mua.",
"Hiểu biết → Nhận biết → Ưa chuộng → Thích → Tin chắc → Mua.",
"Nhu cầu → Tìm kiếm → Đánh giá → Lựa chọn → Mua → Giữ chân."
],
"explanation": "Sáu giai đoạn là nhận biết, hiểu biết, thích, ưa chuộng, tin chắc, mua."
}
},
{
"id": "E2-Q54",
"exam": 2,
"no": 54,
"chapter": "8",
"answer": "D",
"en": {
"question": "In August 2025, a US restaurant chain replaced its old logo (an old man leaning on a barrel) with a plain wordmark to signal modernity. Loyal customers read it as abandoning the brand's heritage, and the company restored the old logo a week later. In the communication process, where did the breakdown mainly occur?",
"options": [
"Noise: a technical signal failure blocked the message.",
"Feedback: the company never received any reaction from customers.",
"Media: the new logo was never shown to customers.",
"Decoding: customers' field of experience led them to give the message a different meaning from the one the sender encoded."
],
"explanation": "Communication works best when the sender's and receiver's fields of experience overlap. The sender encoded 'modern', but the receiver decoded 'lost heritage'."
},
"vi": {
"question": "Tháng 8/2025, một chuỗi nhà hàng Mỹ thay logo cũ (ông lão tựa vào thùng gỗ) bằng logo chữ đơn giản để thể hiện sự hiện đại. Khách hàng trung thành hiểu đó là từ bỏ di sản thương hiệu, và công ty khôi phục logo cũ chỉ một tuần sau. Trong quá trình truyền thông, sự đổ vỡ chủ yếu xảy ra ở đâu?",
"options": [
"Nhiễu: lỗi tín hiệu kỹ thuật chặn thông điệp.",
"Phản hồi: công ty không nhận được bất kỳ phản ứng nào của khách hàng.",
"Phương tiện: logo mới chưa bao giờ được cho khách hàng xem.",
"Giải mã: trường kinh nghiệm của khách hàng khiến họ gán cho thông điệp một ý nghĩa khác với ý nghĩa người gửi đã mã hóa."
],
"explanation": "Truyền thông hiệu quả nhất khi trường kinh nghiệm của người gửi và người nhận trùng nhau. Người gửi mã hóa 'hiện đại', nhưng người nhận giải mã thành 'mất di sản'."
}
},
{
"id": "E2-Q55",
"exam": 2,
"no": 55,
"chapter": "8",
"answer": "C",
"en": {
"question": "A pharmaceutical company sends medical representatives directly to pharmacies and hospitals, offering large trade discounts and gifts to pharmacists to encourage them to stock the drugs and sell them to patients. Which promotion strategy is the company pursuing?",
"options": [
"PR strategy.",
"Viral strategy.",
"Push strategy.",
"Pull strategy."
],
"explanation": "A push strategy uses personal selling and trade promotion aimed at intermediaries to push the product through the channel."
},
"vi": {
"question": "Một công ty dược cử trình dược viên đến trực tiếp nhà thuốc và bệnh viện, đưa ra chiết khấu thương mại lớn và quà tặng cho dược sĩ để khuyến khích họ nhập thuốc và bán cho bệnh nhân. Công ty đang theo đuổi chiến lược chiêu thị nào?",
"options": [
"Chiến lược PR.",
"Chiến lược lan truyền (viral).",
"Chiến lược đẩy.",
"Chiến lược kéo."
],
"explanation": "Chiến lược đẩy dùng bán hàng cá nhân và khuyến mãi thương mại nhắm vào trung gian để đẩy sản phẩm đi qua kênh."
}
},
{
"id": "E2-Q56",
"exam": 2,
"no": 56,
"chapter": "8",
"answer": "B",
"en": {
"question": "In the nine-element communication process, what is the difference between 'response' and 'feedback'?",
"options": [
"They are identical terms for the same element.",
"Response is the receiver's reaction after exposure to the message; feedback is the part of that response communicated back to the sender.",
"Response is unplanned distortion; feedback is the encoding of the message.",
"Response is sent by the sender; feedback is created by the media."
],
"explanation": "The elements are sender, encoding, message, media, decoding, receiver, response, feedback and noise. Feedback lets the sender know how the message was received."
},
"vi": {
"question": "Trong quá trình truyền thông chín yếu tố, khác biệt giữa 'phản ứng' (response) và 'phản hồi' (feedback) là gì?",
"options": [
"Hai thuật ngữ giống hệt nhau, cùng chỉ một yếu tố.",
"Phản ứng là hành động của người nhận sau khi tiếp xúc thông điệp; phản hồi là phần phản ứng được truyền ngược lại cho người gửi.",
"Phản ứng là sự bóp méo ngoài kế hoạch; phản hồi là việc mã hóa thông điệp.",
"Phản ứng do người gửi phát đi; phản hồi do phương tiện truyền thông tạo ra."
],
"explanation": "Các yếu tố gồm người gửi, mã hóa, thông điệp, phương tiện, giải mã, người nhận, phản ứng, phản hồi và nhiễu. Phản hồi cho người gửi biết thông điệp được tiếp nhận ra sao."
}
},
{
"id": "E2-Q57",
"exam": 2,
"no": 57,
"chapter": "8",
"answer": "A",
"en": {
"question": "What is the main conceptual flaw of the percentage-of-sales method of setting the promotion budget?",
"options": [
"It wrongly treats sales as the cause of promotion rather than its result, so the budget falls when sales fall, just when more promotion may be needed.",
"It sets the budget to match competitors' outlays.",
"It ignores what the company can afford.",
"It is too complex, because it requires listing every communication task."
],
"explanation": "The method is easy to use and links spending to sales and price, but it bases the budget on the availability of funds rather than on opportunities."
},
"vi": {
"question": "Sai lầm khái niệm chính của phương pháp phần trăm doanh số khi xác định ngân sách chiêu thị là gì?",
"options": [
"Phương pháp này xem sai doanh số là nguyên nhân của chiêu thị thay vì kết quả, nên ngân sách giảm khi doanh số giảm, đúng lúc có thể cần chiêu thị nhiều hơn.",
"Phương pháp này đặt ngân sách bằng mức chi của đối thủ.",
"Phương pháp này bỏ qua khả năng chi trả của công ty.",
"Phương pháp này quá phức tạp vì phải liệt kê mọi nhiệm vụ truyền thông."
],
"explanation": "Phương pháp này dễ dùng và gắn chi tiêu với doanh số và giá, nhưng dựa ngân sách vào khả năng có tiền thay vì cơ hội."
}
},
{
"id": "E2-Q58",
"exam": 2,
"no": 58,
"chapter": "8",
"answer": "D",
"en": {
"question": "The Ad Council's traffic-safety campaign carries the message: 'Whoever you are, never text while driving, because you endanger your own life and those around you.' Which type of message appeal does this use?",
"options": [
"Appeal based on economic value and price discounts.",
"Appeal based on a glamorous lifestyle.",
"Rational appeal based on car technical specifications.",
"Emotional and moral appeal directed at social responsibility and fear of accidents."
],
"explanation": "The 'stop the texts, stop the wrecks' type of message evokes fear of accidents (emotional) and conscience and responsibility (moral)."
},
"vi": {
"question": "Chiến dịch an toàn giao thông của Ad Council mang thông điệp: 'Dù bạn là ai, đừng bao giờ nhắn tin khi lái xe, vì bạn đang đe dọa tính mạng của chính mình và những người xung quanh.' Đây là kiểu lời kêu gọi (appeal) nào?",
"options": [
"Lời kêu gọi dựa trên giá trị kinh tế và giảm giá.",
"Lời kêu gọi dựa trên lối sống hào nhoáng.",
"Lời kêu gọi lý trí dựa trên thông số kỹ thuật xe.",
"Lời kêu gọi cảm xúc và đạo đức hướng đến trách nhiệm xã hội và nỗi sợ tai nạn."
],
"explanation": "Thông điệp kiểu 'dừng nhắn tin, dừng tai nạn' khơi gợi nỗi sợ tai nạn (cảm xúc) và lương tâm, trách nhiệm (đạo đức)."
}
},
{
"id": "E2-Q59",
"exam": 2,
"no": 59,
"chapter": "8",
"answer": "B",
"en": {
"question": "A company constantly runs '50% Flash Sale' discounts and weekly promotional vouchers. This brings an immediate spike in sales, but what is the greatest long-term strategic risk?",
"options": [
"It permanently disrupts the supply to the distribution channel.",
"It erodes brand equity over time, lowers buyers' reference prices and trains customers to buy only when there is a discount.",
"Customers will boycott the brand entirely and switch to imported goods.",
"It makes competitors stop advertising."
],
"explanation": "Sales promotion says 'buy it now'; overuse trains customers to wait for deals and weakens brand value."
},
"vi": {
"question": "Một công ty liên tục chạy 'Flash Sale 50%' và voucher khuyến mãi hằng tuần. Điều này làm doanh số tăng vọt tức thì, nhưng rủi ro chiến lược dài hạn lớn nhất là gì?",
"options": [
"Làm gián đoạn vĩnh viễn nguồn hàng cho kênh phân phối.",
"Bào mòn tài sản thương hiệu theo thời gian, hạ giá tham chiếu của người mua và tập cho khách hàng chỉ mua khi có giảm giá.",
"Khách hàng sẽ tẩy chay hoàn toàn thương hiệu và chuyển sang hàng nhập khẩu.",
"Khiến đối thủ ngừng quảng cáo."
],
"explanation": "Khuyến mãi nói 'mua ngay'; lạm dụng sẽ tập cho khách hàng chờ ưu đãi và làm yếu giá trị thương hiệu."
}
},
{
"id": "E2-Q60",
"exam": 2,
"no": 60,
"chapter": "8",
"answer": "C",
"en": {
"question": "In B2B selling of complex industrial production lines worth millions of dollars, which promotion tool plays the 'most decisive and effective role in closing the contract and building the relationship'?",
"options": [
"Prime-time advertising on national television.",
"A viral marketing campaign on TikTok.",
"Personal selling through a team of professional sales engineers.",
"Offering 10% discount coupons at consumer-goods trade fairs."
],
"explanation": "Personal selling is most effective in the later buying stages (preference, conviction, closing), especially in B2B."
},
"vi": {
"question": "Trong bán hàng B2B các dây chuyền sản xuất công nghiệp phức tạp trị giá hàng triệu đô la, công cụ chiêu thị nào đóng 'vai trò quyết định và hiệu quả nhất trong việc chốt hợp đồng và xây dựng quan hệ'?",
"options": [
"Quảng cáo giờ vàng trên truyền hình quốc gia.",
"Chiến dịch marketing lan truyền trên TikTok.",
"Bán hàng cá nhân thông qua đội ngũ kỹ sư bán hàng chuyên nghiệp.",
"Tặng phiếu giảm giá 10% tại hội chợ hàng tiêu dùng."
],
"explanation": "Bán hàng cá nhân hiệu quả nhất ở các giai đoạn mua sau (ưa chuộng, tin chắc, chốt đơn), đặc biệt trong B2B."
}
},
{
"id": "E3-Q1",
"exam": 3,
"no": 1,
"chapter": "1",
"answer": "C",
"en": {
"question": "According to Philip Kotler's modern marketing view, what is the most accurate definition of 'Demands'?",
"options": [
"Human needs shaped by culture, society and individual personality.",
"A state of felt deprivation of a basic physiological or psychological need.",
"Wants for specific products that are BACKED BY BUYING POWER.",
"The total volume of products that all suppliers are able to bring to market in a period."
],
"explanation": "Needs are felt deprivation; wants are needs shaped by culture and personality; wants backed by buying power become demands."
},
"vi": {
"question": "Theo quan điểm marketing hiện đại của Philip Kotler, định nghĩa chính xác nhất của 'Nhu cầu có khả năng thanh toán' (Demands) là gì?",
"options": [
"Nhu cầu của con người được định hình bởi văn hóa, xã hội và cá tính.",
"Trạng thái cảm thấy thiếu thốn một nhu cầu sinh lý hoặc tâm lý cơ bản.",
"Mong muốn về những sản phẩm cụ thể ĐƯỢC HẬU THUẪN BỞI SỨC MUA.",
"Tổng khối lượng sản phẩm mà tất cả nhà cung cấp có thể đưa ra thị trường trong một thời kỳ."
],
"explanation": "Nhu cầu (needs) là cảm giác thiếu thốn; mong muốn (wants) là nhu cầu được văn hóa và cá tính định hình; mong muốn có sức mua hậu thuẫn trở thành nhu cầu có khả năng thanh toán (demands)."
}
},
{
"id": "E3-Q2",
"exam": 3,
"no": 2,
"chapter": "1",
"answer": "A",
"en": {
"question": "The 'Societal Marketing Concept' requires a company's marketing decisions to balance which three factors simultaneously?",
"options": [
"Company profits, consumer want satisfaction, and society's long-run well-being.",
"Shareholder interests, worker productivity, and tax obligations to the government.",
"Minimum production cost, most competitive selling price, and maximum company market share.",
"Superior technical quality, wide distribution coverage, and short-term sales."
],
"explanation": "Kotler's three-corner model: company (profits), consumers (want satisfaction) and society (human welfare, long-run interests)."
},
"vi": {
"question": "'Quan điểm marketing xã hội' đòi hỏi các quyết định marketing của doanh nghiệp phải cân bằng đồng thời ba yếu tố nào?",
"options": [
"Lợi nhuận công ty, sự thỏa mãn mong muốn của người tiêu dùng, và phúc lợi lâu dài của xã hội.",
"Lợi ích cổ đông, năng suất người lao động và nghĩa vụ thuế với nhà nước.",
"Chi phí sản xuất tối thiểu, giá bán cạnh tranh nhất và thị phần tối đa của công ty.",
"Chất lượng kỹ thuật vượt trội, độ phủ phân phối rộng và doanh số ngắn hạn."
],
"explanation": "Mô hình ba góc của Kotler: công ty (lợi nhuận), người tiêu dùng (thỏa mãn mong muốn) và xã hội (phúc lợi con người, lợi ích lâu dài)."
}
},
{
"id": "E3-Q3",
"exam": 3,
"no": 3,
"chapter": "1",
"answer": "B",
"en": {
"question": "The Stew Leonard's grocery chain is famous for the philosophy carved on a granite rock at its entrance: 'Rule 1: The customer is always right. Rule 2: If the customer is ever wrong, reread Rule 1.' Its willingness to refund immediately and without questions aims to maximize which marketing metric?",
"options": [
"Total inventory cleared in a day.",
"Customer Lifetime Value (CLV) over decades of loyalty.",
"Immediate profit on each individual retail sale.",
"Short-term return on investment (ROI) of a promotion."
],
"explanation": "The case illustrates CLV: losing a customer over a $2 carton of sour milk means losing a lifetime of purchases."
},
"vi": {
"question": "Chuỗi cửa hàng tạp hóa Stew Leonard's nổi tiếng với triết lý khắc trên tảng đá granite ở lối vào: 'Quy tắc 1: Khách hàng luôn đúng. Quy tắc 2: Nếu khách hàng có lúc sai, hãy đọc lại Quy tắc 1.' Việc sẵn sàng hoàn tiền ngay lập tức không cần hỏi lý do nhằm tối đa hóa chỉ số marketing nào?",
"options": [
"Tổng lượng hàng tồn kho bán hết trong ngày.",
"Giá trị vòng đời khách hàng (CLV) qua hàng chục năm trung thành.",
"Lợi nhuận tức thì trên từng giao dịch bán lẻ.",
"Tỷ suất hoàn vốn (ROI) ngắn hạn của một đợt khuyến mãi."
],
"explanation": "Tình huống minh họa CLV: mất một khách hàng vì hộp sữa chua 2 USD nghĩa là mất cả một đời mua hàng của họ."
}
},
{
"id": "E3-Q4",
"exam": 3,
"no": 4,
"chapter": "1",
"answer": "B",
"en": {
"question": "What is the fundamental difference between 'Market Share' and 'Share of Customer'?",
"options": [
"Market share applies only to B2B markets; share of customer applies only to B2C retail.",
"Market share is the company's sales as a percentage of the whole industry; share of customer is the portion of one customer's spending in the category that goes to the company's brand.",
"Market share measures the number of shoppers; share of customer measures the amount of discounts.",
"Market share is always inversely related to share of customer in every business cycle."
],
"explanation": "Share of customer is raised through cross-selling and up-selling to existing customers."
},
"vi": {
"question": "Khác biệt cơ bản giữa 'Thị phần' (Market Share) và 'Thị phần khách hàng' (Share of Customer) là gì?",
"options": [
"Thị phần chỉ áp dụng cho thị trường B2B; thị phần khách hàng chỉ áp dụng cho bán lẻ B2C.",
"Thị phần là doanh số của công ty tính theo phần trăm toàn ngành; thị phần khách hàng là phần chi tiêu của một khách hàng trong ngành hàng dành cho thương hiệu của công ty.",
"Thị phần đo số lượng người mua; thị phần khách hàng đo mức giảm giá.",
"Thị phần luôn tỷ lệ nghịch với thị phần khách hàng trong mọi chu kỳ kinh doanh."
],
"explanation": "Thị phần khách hàng được nâng lên nhờ bán chéo (cross-selling) và bán gia tăng (up-selling) cho khách hàng hiện tại."
}
},
{
"id": "E3-Q5",
"exam": 3,
"no": 5,
"chapter": "2",
"answer": "C",
"en": {
"question": "A start-up uses a 2019 industry report found online to size today's Vietnamese e-scooter market for an investor pitch. According to Kotler, what must it check before relying on this secondary data?",
"options": [
"That the data were collected by its own sales force specifically for this pitch.",
"Nothing, because secondary data are always more reliable than primary data.",
"That the data are relevant, accurate, current and impartial, because secondary data were collected for another purpose.",
"Only that the report was free, since low cost is the sole criterion for secondary data."
],
"explanation": "Secondary data are cheap and quick but were gathered for another purpose, so they may not be relevant, accurate, current or impartial. A 2019 report may be out of date for today's market."
},
"vi": {
"question": "Một start-up dùng báo cáo ngành năm 2019 tìm được trên mạng để ước tính quy mô thị trường xe máy điện Việt Nam hiện nay cho buổi gọi vốn. Theo Kotler, họ phải kiểm tra gì trước khi dựa vào dữ liệu thứ cấp này?",
"options": [
"Dữ liệu có phải do chính lực lượng bán hàng của họ thu thập riêng cho buổi gọi vốn không.",
"Không cần kiểm tra gì, vì dữ liệu thứ cấp luôn đáng tin hơn dữ liệu sơ cấp.",
"Dữ liệu có phù hợp, chính xác, cập nhật và khách quan không, vì dữ liệu thứ cấp được thu thập cho mục đích khác.",
"Chỉ cần kiểm tra báo cáo có miễn phí không, vì chi phí thấp là tiêu chí duy nhất của dữ liệu thứ cấp."
],
"explanation": "Dữ liệu thứ cấp rẻ và nhanh nhưng được thu thập cho mục đích khác, nên có thể không phù hợp, chính xác, cập nhật hay khách quan. Báo cáo năm 2019 có thể đã lỗi thời so với thị trường hiện nay."
}
},
{
"id": "E3-Q6",
"exam": 3,
"no": 6,
"chapter": "2",
"answer": "D",
"en": {
"question": "A researcher must interview exactly 100 men and 100 women in each of three age groups, choosing whoever is easiest to reach within each category, with no random selection. Which sampling method is this?",
"options": [
"Stratified random sample (probability).",
"Simple random sample (probability).",
"Cluster (area) sample (probability).",
"Quota sample (nonprobability)."
],
"explanation": "A quota sample finds and interviews a prescribed number of people in each of several categories without random selection. A stratified random sample would draw random samples from each group."
},
"vi": {
"question": "Một nhà nghiên cứu phải phỏng vấn đúng 100 nam và 100 nữ ở mỗi nhóm trong ba nhóm tuổi, chọn bất kỳ ai dễ tiếp cận nhất trong từng nhóm, không chọn ngẫu nhiên. Đây là phương pháp chọn mẫu nào?",
"options": [
"Mẫu ngẫu nhiên phân tầng (xác suất).",
"Mẫu ngẫu nhiên đơn giản (xác suất).",
"Mẫu theo cụm (khu vực) (xác suất).",
"Mẫu định ngạch (quota) (phi xác suất)."
],
"explanation": "Mẫu định ngạch tìm và phỏng vấn một số lượng người định sẵn trong mỗi nhóm mà không chọn ngẫu nhiên. Mẫu ngẫu nhiên phân tầng sẽ rút mẫu ngẫu nhiên từ mỗi nhóm."
}
},
{
"id": "E3-Q7",
"exam": 3,
"no": 7,
"chapter": "2",
"answer": "A",
"en": {
"question": "The financial software company Intuit runs a 'Follow-me-home' program, sending engineers and marketers to customers' homes or offices to observe them using accounting software in their real environment. This is a typical example of which research method?",
"options": [
"Ethnographic research, a form of observational research.",
"A closed-ended questionnaire survey by email.",
"A simulated laboratory experiment.",
"Secondary internet data mining."
],
"explanation": "Ethnographic research sends observers to watch customers in their natural setting."
},
"vi": {
"question": "Công ty phần mềm tài chính Intuit có chương trình 'Follow-me-home', cử kỹ sư và marketer đến nhà hoặc văn phòng khách hàng để quan sát họ dùng phần mềm kế toán trong môi trường thực. Đây là ví dụ điển hình của phương pháp nghiên cứu nào?",
"options": [
"Nghiên cứu dân tộc học (ethnographic), một dạng nghiên cứu quan sát.",
"Khảo sát bảng hỏi đóng qua email.",
"Thí nghiệm mô phỏng trong phòng lab.",
"Khai thác dữ liệu thứ cấp trên internet."
],
"explanation": "Nghiên cứu dân tộc học cử người quan sát theo dõi khách hàng trong môi trường tự nhiên của họ."
}
},
{
"id": "E3-Q8",
"exam": 3,
"no": 8,
"chapter": "2",
"answer": "D",
"en": {
"question": "When facing changes in macroenvironmental forces (such as economic shifts or new regulations), what is the difference between a 'Proactive stance' and a 'Reactive stance'?",
"options": [
"Reactive firms always forecast every change five years ahead and never face risk.",
"There is no difference, because all firms must fully obey macro forces.",
"Proactive firms see the environment as unavoidable and quietly cut production costs.",
"Proactive firms take positive actions (lobbying, forming alliances, technological innovation) to shape and influence the environment rather than merely observing and adapting."
],
"explanation": "Reactive firms treat the environment as uncontrollable and adjust afterwards; proactive firms act to shape it."
},
"vi": {
"question": "Khi đối mặt với thay đổi của các lực lượng vĩ mô (như biến động kinh tế hay quy định mới), khác biệt giữa 'Thái độ chủ động' (Proactive) và 'Thái độ phản ứng' (Reactive) là gì?",
"options": [
"Doanh nghiệp phản ứng luôn dự báo mọi thay đổi trước năm năm và không bao giờ gặp rủi ro.",
"Không có khác biệt, vì mọi doanh nghiệp đều phải tuân thủ hoàn toàn các lực lượng vĩ mô.",
"Doanh nghiệp chủ động xem môi trường là không thể tránh và âm thầm cắt giảm chi phí sản xuất.",
"Doanh nghiệp chủ động hành động tích cực (vận động chính sách, liên minh, đổi mới công nghệ) để định hình và tác động đến môi trường thay vì chỉ quan sát và thích nghi."
],
"explanation": "Doanh nghiệp phản ứng xem môi trường là không kiểm soát được và điều chỉnh sau; doanh nghiệp chủ động hành động để định hình môi trường."
}
},
{
"id": "E3-Q9",
"exam": 3,
"no": 9,
"chapter": "3",
"answer": "D",
"en": {
"question": "Among the psychological factors that influence buyer behavior, 'Learning' occurs through the interplay of which five elements?",
"options": [
"Physiological, safety, social, esteem and self-actualization needs.",
"Culture, subculture, social class, reference groups and family.",
"Selective attention, selective distortion and selective retention.",
"Drives, Stimuli, Cues, Responses and Reinforcement."
],
"explanation": "Learning arises from the interplay of drives, stimuli, cues, responses and reinforcement."
},
"vi": {
"question": "Trong các yếu tố tâm lý ảnh hưởng đến hành vi người mua, 'Học hỏi' (Learning) diễn ra qua sự tương tác của năm yếu tố nào?",
"options": [
"Nhu cầu sinh lý, an toàn, xã hội, được tôn trọng và tự thể hiện.",
"Văn hóa, nhánh văn hóa, tầng lớp xã hội, nhóm tham khảo và gia đình.",
"Chú ý có chọn lọc, bóp méo có chọn lọc và ghi nhớ có chọn lọc.",
"Sự thôi thúc (Drives), Tác nhân kích thích (Stimuli), Gợi ý (Cues), Phản ứng (Responses) và Củng cố (Reinforcement)."
],
"explanation": "Học hỏi hình thành từ sự tương tác giữa thôi thúc, tác nhân kích thích, gợi ý, phản ứng và củng cố."
}
},
{
"id": "E3-Q10",
"exam": 3,
"no": 10,
"chapter": "3",
"answer": "B",
"en": {
"question": "A young family is buying its first car worth 700 million VND. Involvement is very high, and the brands differ significantly in safety, fuel economy and features. Which buying behavior is this, and what should marketers do?",
"options": [
"Variety-seeking buying behavior; encourage brand switching with low prices, deals and free samples.",
"Complex buying behavior; help buyers learn about the product class and its attributes, and differentiate the brand's features.",
"Habitual buying behavior; run frequent reminder ads and dominate shelf space.",
"Dissonance-reducing buying behavior; focus only on reassurance after the purchase."
],
"explanation": "High involvement plus significant brand differences gives complex buying behavior. The buyer goes through a learning process, so marketers must help them learn about attributes and their importance and set the brand apart."
},
"vi": {
"question": "Một gia đình trẻ mua chiếc ô tô đầu tiên trị giá 700 triệu đồng. Mức độ tham gia rất cao, và các thương hiệu khác nhau đáng kể về an toàn, tiết kiệm nhiên liệu và tính năng. Đây là hành vi mua nào và marketer nên làm gì?",
"options": [
"Hành vi mua tìm kiếm sự đa dạng; khuyến khích đổi thương hiệu bằng giá thấp, ưu đãi và mẫu thử miễn phí.",
"Hành vi mua phức tạp; giúp người mua tìm hiểu về loại sản phẩm và các thuộc tính, đồng thời làm nổi bật tính năng khác biệt của thương hiệu.",
"Hành vi mua theo thói quen; quảng cáo nhắc nhớ thường xuyên và chiếm lĩnh kệ hàng.",
"Hành vi mua giảm bất hòa; chỉ tập trung trấn an sau khi mua."
],
"explanation": "Tham gia cao cộng khác biệt thương hiệu lớn tạo ra hành vi mua phức tạp. Người mua trải qua quá trình học hỏi, nên marketer phải giúp họ hiểu các thuộc tính và tầm quan trọng của chúng, đồng thời làm thương hiệu nổi bật."
}
},
{
"id": "E3-Q11",
"exam": 3,
"no": 11,
"chapter": "3",
"answer": "D",
"en": {
"question": "According to Henry Assael's four types of buying behavior, under which conditions does 'Variety-seeking buying behavior' occur?",
"options": [
"High consumer involvement but few perceived differences among brands.",
"Low consumer involvement and almost no perceived differences among brands.",
"High consumer involvement and large perceived differences among brands.",
"Low consumer involvement but significant perceived differences among brands."
],
"explanation": "Variety-seeking means low involvement with significant brand differences (e.g., cookies, instant noodles), switching for novelty rather than dissatisfaction."
},
"vi": {
"question": "Theo bốn kiểu hành vi mua của Henry Assael, 'Hành vi mua tìm kiếm sự đa dạng' xảy ra trong điều kiện nào?",
"options": [
"Mức độ tham gia cao nhưng ít khác biệt cảm nhận giữa các thương hiệu.",
"Mức độ tham gia thấp và gần như không có khác biệt cảm nhận giữa các thương hiệu.",
"Mức độ tham gia cao và khác biệt cảm nhận giữa các thương hiệu lớn.",
"Mức độ tham gia thấp nhưng có khác biệt cảm nhận đáng kể giữa các thương hiệu."
],
"explanation": "Tìm kiếm sự đa dạng là tham gia thấp với khác biệt thương hiệu đáng kể (ví dụ: bánh quy, mì gói), đổi thương hiệu vì muốn mới lạ chứ không phải vì không hài lòng."
}
},
{
"id": "E3-Q12",
"exam": 3,
"no": 12,
"chapter": "3",
"answer": "D",
"en": {
"question": "When choosing a new phone, a student sees many ads and retailer displays but ends up trusting her friends' opinions most. According to Kotler, what is the typical role of commercial versus personal information sources?",
"options": [
"Commercial sources are the most effective at persuading, while personal sources only inform.",
"Experiential sources apply only to services, not to physical products.",
"Public sources are the only ones consumers trust, so personal sources play no role.",
"Commercial sources normally inform the buyer, while personal sources legitimize or evaluate products for the buyer."
],
"explanation": "Consumers get information from personal, commercial, public and experiential sources. Most information comes from commercial (marketer-controlled) sources, but the most effective sources tend to be personal ones, which legitimize or evaluate products."
},
"vi": {
"question": "Khi chọn điện thoại mới, một sinh viên xem nhiều quảng cáo và trưng bày ở cửa hàng nhưng cuối cùng tin ý kiến bạn bè nhất. Theo Kotler, vai trò điển hình của nguồn thông tin thương mại so với nguồn thông tin cá nhân là gì?",
"options": [
"Nguồn thương mại thuyết phục hiệu quả nhất, còn nguồn cá nhân chỉ cung cấp thông tin.",
"Nguồn kinh nghiệm chỉ áp dụng cho dịch vụ, không áp dụng cho sản phẩm vật chất.",
"Nguồn công cộng là nguồn duy nhất người tiêu dùng tin, nên nguồn cá nhân không có vai trò gì.",
"Nguồn thương mại thường cung cấp thông tin cho người mua, còn nguồn cá nhân hợp thức hóa hoặc đánh giá sản phẩm cho người mua."
],
"explanation": "Người tiêu dùng lấy thông tin từ nguồn cá nhân, thương mại, công cộng và kinh nghiệm. Phần lớn thông tin đến từ nguồn thương mại (do marketer kiểm soát), nhưng nguồn hiệu quả nhất thường là nguồn cá nhân, vốn hợp thức hóa hoặc đánh giá sản phẩm."
}
},
{
"id": "E3-Q13",
"exam": 3,
"no": 13,
"chapter": "3",
"answer": "C",
"en": {
"question": "The Quaker company decided to rename and refresh its 130-year-old syrup and pancake mix brand 'Aunt Jemima' as 'Pearl Milling Company' to remove outdated historical stereotypes. Which factor in consumer behavior does this marketing decision reflect adaptation to?",
"options": [
"The occupation and recession-hit economic situation of customers.",
"The unconscious physiological drives described by Sigmund Freud.",
"The Cultural factor and changing social norms about equality and inclusion.",
"The age and life-cycle stage of pancake buyers."
],
"explanation": "Quaker responded to calls for racial equity and cultural inclusion, i.e., shifting cultural values."
},
"vi": {
"question": "Công ty Quaker quyết định đổi tên và làm mới thương hiệu siro và bột làm bánh pancake 130 năm tuổi 'Aunt Jemima' thành 'Pearl Milling Company' để xóa bỏ định kiến lịch sử lỗi thời. Quyết định marketing này phản ánh sự thích nghi với yếu tố nào trong hành vi người tiêu dùng?",
"options": [
"Nghề nghiệp và hoàn cảnh kinh tế suy thoái của khách hàng.",
"Các thôi thúc sinh lý vô thức theo mô tả của Sigmund Freud.",
"Yếu tố Văn hóa và các chuẩn mực xã hội đang thay đổi về bình đẳng và hòa nhập.",
"Tuổi tác và giai đoạn vòng đời của người mua bánh pancake."
],
"explanation": "Quaker đáp lại lời kêu gọi về công bằng chủng tộc và hòa nhập văn hóa, tức là sự thay đổi của các giá trị văn hóa."
}
},
{
"id": "E3-Q14",
"exam": 3,
"no": 14,
"chapter": "3",
"answer": "B",
"en": {
"question": "Among the 5 product characteristics affecting Rogers' rate of diffusion of innovations, which factors explain why apps such as Spotify or Duolingo are adopted far faster than electric cars?",
"options": [
"Very high complexity requiring users to study a lot.",
"High trialability (free freemium model) and high observability of value.",
"Total conflict with existing traditional cultural values (low compatibility).",
"Extremely costly and inconvenient switching to another brand."
],
"explanation": "Rogers' characteristics: relative advantage, compatibility, complexity, trialability, observability; freemium apps are easy to try and their value is visible quickly."
},
"vi": {
"question": "Trong 5 đặc tính sản phẩm ảnh hưởng đến tốc độ lan tỏa đổi mới của Rogers, yếu tố nào giải thích vì sao các ứng dụng như Spotify hay Duolingo được chấp nhận nhanh hơn nhiều so với ô tô điện?",
"options": [
"Độ phức tạp rất cao, buộc người dùng phải học nhiều.",
"Khả năng dùng thử cao (mô hình freemium miễn phí) và khả năng quan sát giá trị cao.",
"Xung đột hoàn toàn với các giá trị văn hóa truyền thống hiện có (khả năng tương thích thấp).",
"Chuyển sang thương hiệu khác cực kỳ tốn kém và bất tiện."
],
"explanation": "Các đặc tính của Rogers: lợi thế tương đối, khả năng tương thích, độ phức tạp, khả năng dùng thử, khả năng quan sát; ứng dụng freemium dễ dùng thử và giá trị của chúng thấy được nhanh chóng."
}
},
{
"id": "E3-Q15",
"exam": 3,
"no": 15,
"chapter": "3",
"answer": "A",
"en": {
"question": "Smart door locks spread slowly in many Vietnamese homes: people see little improvement over an ordinary key and find installation and app setup difficult to understand. Which two product characteristics are slowing adoption?",
"options": [
"Low relative advantage and high complexity.",
"Low complexity and high communicability.",
"High compatibility and high trialability.",
"High observability and high relative advantage."
],
"explanation": "Rate of adoption rises with relative advantage, compatibility, trialability and observability, and falls with complexity. A product that seems no better than what people have and is hard to use spreads slowly."
},
"vi": {
"question": "Khóa cửa thông minh lan tỏa chậm trong nhiều gia đình Việt Nam: mọi người thấy nó chẳng hơn chìa khóa thường bao nhiêu và thấy việc lắp đặt, cài đặt ứng dụng khó hiểu. Hai đặc tính sản phẩm nào đang làm chậm việc chấp nhận?",
"options": [
"Lợi thế tương đối thấp và độ phức tạp cao.",
"Độ phức tạp thấp và khả năng truyền đạt cao.",
"Khả năng tương thích cao và khả năng dùng thử cao.",
"Khả năng quan sát cao và lợi thế tương đối cao."
],
"explanation": "Tốc độ chấp nhận tăng theo lợi thế tương đối, khả năng tương thích, khả năng dùng thử và khả năng quan sát, và giảm theo độ phức tạp. Sản phẩm có vẻ không hơn những gì người ta đang có và khó dùng thì lan tỏa chậm."
}
},
{
"id": "E3-Q16",
"exam": 3,
"no": 16,
"chapter": "3",
"answer": "C",
"en": {
"question": "The first stage of the consumer buying decision process is 'Need recognition'. Which of the following is an example of a need triggered by 'External stimuli'?",
"options": [
"A student feels intense hunger and thirst after playing sports at 11 a.m.",
"A severe headache appears after 8 straight hours at a computer screen.",
"An office worker smells fragrant coffee from a shop by the road and sees a sign advertising a breakfast-combo discount.",
"Tiredness and sleepiness after staying up late studying for an exam."
],
"explanation": "Internal stimuli are natural physiological needs (hunger, thirst, pain, fatigue); external stimuli come from the surrounding environment such as smells and ads."
},
"vi": {
"question": "Giai đoạn đầu tiên của tiến trình quyết định mua là 'Nhận biết nhu cầu'. Ví dụ nào sau đây là nhu cầu được kích hoạt bởi 'Tác nhân kích thích bên ngoài'?",
"options": [
"Một sinh viên thấy rất đói và khát sau khi chơi thể thao lúc 11 giờ trưa.",
"Cơn đau đầu dữ dội xuất hiện sau 8 tiếng liên tục trước màn hình máy tính.",
"Một nhân viên văn phòng ngửi thấy mùi cà phê thơm từ quán ven đường và thấy biển quảng cáo giảm giá combo bữa sáng.",
"Mệt mỏi, buồn ngủ sau khi thức khuya ôn thi."
],
"explanation": "Tác nhân bên trong là nhu cầu sinh lý tự nhiên (đói, khát, đau, mệt); tác nhân bên ngoài đến từ môi trường xung quanh như mùi hương và quảng cáo."
}
},
{
"id": "E3-Q17",
"exam": 3,
"no": 17,
"chapter": "4",
"answer": "D",
"en": {
"question": "Behavioral segmentation of consumer markets divides buyers into groups based on which variables?",
"options": [
"Age, gender, family size, income and education.",
"Social class, lifestyle and personality characteristics.",
"Geographic region, city size, population density and climate.",
"Occasions, benefits sought, user status and usage rate."
],
"explanation": "The four bases: geographic, demographic, psychographic and behavioral; behavioral covers occasions, benefits, user status and usage rate."
},
"vi": {
"question": "Phân khúc theo hành vi trong thị trường tiêu dùng chia người mua thành các nhóm dựa trên những biến nào?",
"options": [
"Tuổi, giới tính, quy mô gia đình, thu nhập và học vấn.",
"Tầng lớp xã hội, lối sống và đặc điểm tính cách.",
"Vùng địa lý, quy mô thành phố, mật độ dân số và khí hậu.",
"Dịp mua, lợi ích tìm kiếm, tình trạng người dùng và mức độ sử dụng."
],
"explanation": "Bốn cơ sở phân khúc: địa lý, nhân khẩu học, tâm lý và hành vi; phân khúc theo hành vi bao gồm dịp mua, lợi ích, tình trạng người dùng và mức độ sử dụng."
}
},
{
"id": "E3-Q18",
"exam": 3,
"no": 18,
"chapter": "4",
"answer": "A",
"en": {
"question": "On a standard positioning (perceptual) map (such as the large luxury SUV illustration in the textbook), what does the diameter of each circle represent?",
"options": [
"The brand's relative market share in the segment under consideration.",
"The average selling price of that car brand.",
"Customer satisfaction with warranty service.",
"The brand's TV advertising budget."
],
"explanation": "A circle's position shows customer perception on two attribute axes; its size shows the brand's relative market share."
},
"vi": {
"question": "Trên một bản đồ định vị (nhận thức) chuẩn (như hình minh họa xe SUV hạng sang cỡ lớn trong giáo trình), đường kính của mỗi vòng tròn thể hiện điều gì?",
"options": [
"Thị phần tương đối của thương hiệu trong phân khúc đang xét.",
"Giá bán trung bình của thương hiệu xe đó.",
"Mức hài lòng của khách hàng với dịch vụ bảo hành.",
"Ngân sách quảng cáo truyền hình của thương hiệu."
],
"explanation": "Vị trí vòng tròn thể hiện nhận thức của khách hàng trên hai trục thuộc tính; kích thước vòng tròn thể hiện thị phần tương đối của thương hiệu."
}
},
{
"id": "E3-Q19",
"exam": 3,
"no": 19,
"chapter": "4",
"answer": "B",
"en": {
"question": "Kotler lists several factors for choosing a targeting strategy (company resources, product variability, life-cycle stage, market variability, competitors' strategies). For relatively uniform products such as steel or grapefruit, which strategy is usually more suited?",
"options": [
"Individual marketing.",
"Undifferentiated marketing.",
"Local marketing.",
"Differentiated marketing."
],
"explanation": "Undifferentiated marketing suits uniform products. Products that vary in design, such as cameras and cars, suit differentiated or concentrated marketing; limited resources favor concentrated marketing."
},
"vi": {
"question": "Kotler liệt kê một số yếu tố khi chọn chiến lược thị trường mục tiêu (nguồn lực công ty, mức độ biến đổi của sản phẩm, giai đoạn vòng đời, mức độ biến đổi của thị trường, chiến lược đối thủ). Với các sản phẩm khá đồng nhất như thép hay bưởi, chiến lược nào thường phù hợp hơn?",
"options": [
"Marketing cá nhân.",
"Marketing không phân biệt.",
"Marketing địa phương.",
"Marketing phân biệt."
],
"explanation": "Marketing không phân biệt phù hợp với sản phẩm đồng nhất. Sản phẩm đa dạng về thiết kế, như máy ảnh và ô tô, phù hợp với marketing phân biệt hoặc tập trung; nguồn lực hạn chế thì nên chọn marketing tập trung."
}
},
{
"id": "E3-Q20",
"exam": 3,
"no": 20,
"chapter": "4",
"answer": "B",
"en": {
"question": "Land Rover positions the new-generation Defender by combining its legendary heritage off-road capability with cutting-edge electronics and luxurious comfort on the road. Which positioning strategy does this demonstrate?",
"options": [
"Lowest-cost positioning in the whole industry.",
"Positioning on multiple competitive advantages.",
"De-positioning that blurs product boundaries.",
"Positioning that avoids all competition."
],
"explanation": "The Defender combines off-road performance with on-road luxury and electronics, a unique position that is hard for rivals to match."
},
"vi": {
"question": "Land Rover định vị dòng Defender thế hệ mới bằng cách kết hợp khả năng off-road huyền thoại với công nghệ điện tử tiên tiến và sự tiện nghi sang trọng trên đường phố. Điều này thể hiện chiến lược định vị nào?",
"options": [
"Định vị chi phí thấp nhất toàn ngành.",
"Định vị dựa trên nhiều lợi thế cạnh tranh.",
"Phi định vị làm mờ ranh giới sản phẩm.",
"Định vị né tránh mọi cạnh tranh."
],
"explanation": "Defender kết hợp hiệu năng off-road với sự sang trọng và công nghệ trên đường phố, một vị trí độc đáo mà đối thủ khó sánh kịp."
}
},
{
"id": "E3-Q21",
"exam": 3,
"no": 21,
"chapter": "4",
"answer": "D",
"en": {
"question": "The standard positioning statement in Kotler's textbook has the structure: 'To (target segment and need) our (brand) is (concept) that (point of difference).' In Public Goods' statement: 'For consumers seeking a healthy lifestyle, Public Goods is an online consumer-goods retailer offering sustainable, safe essentials at fair prices.' What is the 'Point of difference'?",
"options": [
"Public Goods.",
"For consumers seeking a healthy lifestyle.",
"An online consumer-goods retailer.",
"Sustainable, safe essentials at fair prices."
],
"explanation": "Target segment: healthy-lifestyle seekers; brand: Public Goods; concept: online retailer; point of difference: sustainable, safe essentials at fair prices."
},
"vi": {
"question": "Tuyên bố định vị chuẩn trong giáo trình Kotler có cấu trúc: 'Đối với (phân khúc mục tiêu và nhu cầu), (thương hiệu) của chúng tôi là (khái niệm) mà (điểm khác biệt).' Trong tuyên bố của Public Goods: 'Đối với người tiêu dùng theo đuổi lối sống lành mạnh, Public Goods là nhà bán lẻ hàng tiêu dùng trực tuyến cung cấp các nhu yếu phẩm bền vững, an toàn với giá hợp lý.' Đâu là 'Điểm khác biệt'?",
"options": [
"Public Goods.",
"Đối với người tiêu dùng theo đuổi lối sống lành mạnh.",
"Nhà bán lẻ hàng tiêu dùng trực tuyến.",
"Nhu yếu phẩm bền vững, an toàn với giá hợp lý."
],
"explanation": "Phân khúc mục tiêu: người theo đuổi lối sống lành mạnh; thương hiệu: Public Goods; khái niệm: nhà bán lẻ trực tuyến; điểm khác biệt: nhu yếu phẩm bền vững, an toàn với giá hợp lý."
}
},
{
"id": "E3-Q22",
"exam": 3,
"no": 22,
"chapter": "4",
"answer": "B",
"en": {
"question": "A discount retailer sells the same national brands found in department stores but at much lower prices, based on superior purchasing power and lower operating costs. Which value proposition is it using?",
"options": [
"More for more.",
"The same for less.",
"More for less.",
"Less for much less."
],
"explanation": "'The same for less' is a powerful value proposition: everyone likes a good deal. Discount stores offer the same brands at deep discounts thanks to buying power and lean operations."
},
"vi": {
"question": "Một nhà bán lẻ giảm giá bán cùng các thương hiệu quốc gia có ở trung tâm thương mại nhưng với giá thấp hơn nhiều, nhờ sức mua vượt trội và chi phí vận hành thấp hơn. Họ đang dùng tuyên bố giá trị nào?",
"options": [
"Hơn mà giá cao hơn (More for more).",
"Như nhau mà giá rẻ hơn (The same for less).",
"Hơn mà giá rẻ hơn (More for less).",
"Ít hơn mà giá rẻ hơn nhiều (Less for much less)."
],
"explanation": "'Như nhau mà giá rẻ hơn' là tuyên bố giá trị mạnh: ai cũng thích mua được giá hời. Cửa hàng giảm giá bán cùng thương hiệu với chiết khấu sâu nhờ sức mua lớn và vận hành tinh gọn."
}
},
{
"id": "E3-Q23",
"exam": 3,
"no": 23,
"chapter": "4",
"answer": "C",
"en": {
"question": "Burger King offered deeply discounted Whoppers only to app users located within 600 feet of a McDonald's restaurant. Which segmentation variable was the core of this campaign?",
"options": [
"Behavioral segmentation by loyalty status.",
"Psychographic segmentation by personality.",
"Geographic (hyperlocal) segmentation.",
"Demographic segmentation by income."
],
"explanation": "Geographic segmentation divides the market into units such as nations, regions, cities or even neighborhoods. The Whopper Detour used a hyperlocal geographic boundary around rival stores."
},
"vi": {
"question": "Burger King bán Whopper giảm giá sâu chỉ cho người dùng ứng dụng đang ở trong bán kính 600 feet quanh một nhà hàng McDonald's. Biến phân khúc nào là cốt lõi của chiến dịch này?",
"options": [
"Phân khúc theo hành vi dựa trên mức độ trung thành.",
"Phân khúc theo tâm lý dựa trên tính cách.",
"Phân khúc theo địa lý (siêu địa phương).",
"Phân khúc theo nhân khẩu học dựa trên thu nhập."
],
"explanation": "Phân khúc theo địa lý chia thị trường thành các đơn vị như quốc gia, vùng, thành phố hay thậm chí khu dân cư. Whopper Detour dùng ranh giới địa lý siêu địa phương quanh cửa hàng đối thủ."
}
},
{
"id": "E3-Q24",
"exam": 3,
"no": 24,
"chapter": "4",
"answer": "D",
"en": {
"question": "When evaluating 'Segment structural attractiveness', which of the following factors does a marketer NOT consider?",
"options": [
"The bargaining power of suppliers and the power of buyers.",
"The existence of actual or potential substitute products.",
"The degree of competition and number of strong existing competitors in the segment.",
"The marketing director's personal preference for packaging color."
],
"explanation": "Structural attractiveness follows Porter's forces (rivals, entry barriers, substitutes, buyers, suppliers); personal preference is irrelevant."
},
"vi": {
"question": "Khi đánh giá 'Mức hấp dẫn về cấu trúc của phân khúc', marketer KHÔNG xem xét yếu tố nào sau đây?",
"options": [
"Quyền thương lượng của nhà cung cấp và quyền lực của người mua.",
"Sự tồn tại của sản phẩm thay thế hiện có hoặc tiềm năng.",
"Mức độ cạnh tranh và số đối thủ mạnh hiện có trong phân khúc.",
"Sở thích cá nhân của giám đốc marketing về màu bao bì."
],
"explanation": "Mức hấp dẫn về cấu trúc theo các lực lượng của Porter (đối thủ, rào cản gia nhập, sản phẩm thay thế, người mua, nhà cung cấp); sở thích cá nhân không liên quan."
}
},
{
"id": "E3-Q25",
"exam": 3,
"no": 25,
"chapter": "4",
"answer": "C",
"en": {
"question": "A low-cost airline discovers a group of customers: scientific researchers who want to fly weekly to Antarctica for surveys. The segment is measurable, accessible and differentiable, but the airline decides NOT to serve it. Which MASDA criteria does this violate?",
"options": [
"Measurable.",
"Brand awareness.",
"Substantial (large and profitable enough) and Actionable (feasible with resources).",
"Accessible."
],
"explanation": "A few scientists are too few to cover the cost of special aircraft and exceed the airline's capabilities."
},
"vi": {
"question": "Một hãng hàng không giá rẻ phát hiện một nhóm khách hàng: các nhà nghiên cứu khoa học muốn bay hằng tuần đến Nam Cực để khảo sát. Phân khúc này đo lường được, tiếp cận được và khác biệt được, nhưng hãng quyết định KHÔNG phục vụ. Phân khúc vi phạm tiêu chí MASDA nào?",
"options": [
"Đo lường được.",
"Mức nhận biết thương hiệu.",
"Đủ lớn (đủ quy mô và lợi nhuận) và Khả thi (làm được với nguồn lực hiện có).",
"Tiếp cận được."
],
"explanation": "Vài nhà khoa học là quá ít để bù chi phí máy bay chuyên dụng và vượt quá năng lực của hãng."
}
},
{
"id": "E3-Q26",
"exam": 3,
"no": 26,
"chapter": "5",
"answer": "A",
"en": {
"question": "When analyzing the three levels of a product, where do factors such as 'warranty', '24/7 technical support', 'home installation policy' and '0% installment service' belong?",
"options": [
"Augmented product.",
"Future potential product.",
"Core customer value.",
"Actual product."
],
"explanation": "Augmented product comprises added services and benefits beyond the actual product (warranty, delivery, installation, credit, after-sales)."
},
"vi": {
"question": "Khi phân tích ba cấp độ sản phẩm, các yếu tố như 'bảo hành', 'hỗ trợ kỹ thuật 24/7', 'chính sách lắp đặt tại nhà' và 'dịch vụ trả góp 0%' thuộc về cấp độ nào?",
"options": [
"Sản phẩm gia tăng.",
"Sản phẩm tiềm năng tương lai.",
"Giá trị cốt lõi cho khách hàng.",
"Sản phẩm thực tế."
],
"explanation": "Sản phẩm gia tăng gồm các dịch vụ và lợi ích bổ sung ngoài sản phẩm thực tế (bảo hành, giao hàng, lắp đặt, tín dụng, hậu mãi)."
}
},
{
"id": "E3-Q27",
"exam": 3,
"no": 27,
"chapter": "5",
"answer": "D",
"en": {
"question": "What is the fundamental difference between 'Performance quality' and 'Conformance quality'?",
"options": [
"Performance quality applies only to services; conformance quality applies only to industrial goods.",
"Performance quality is judged by customers; conformance quality is certified by the state.",
"Performance quality can never be measured; conformance quality is always measured in USD.",
"Performance quality is how well a product carries out its functions; conformance quality is freedom from defects and consistency in delivering the promised level of performance."
],
"explanation": "Performance quality: a Rolls-Royce rides more smoothly than a small car; conformance quality: units reliably match the promised specification."
},
"vi": {
"question": "Khác biệt cơ bản giữa 'Chất lượng hiệu năng' (Performance quality) và 'Chất lượng tuân thủ' (Conformance quality) là gì?",
"options": [
"Chất lượng hiệu năng chỉ áp dụng cho dịch vụ; chất lượng tuân thủ chỉ áp dụng cho hàng công nghiệp.",
"Chất lượng hiệu năng do khách hàng đánh giá; chất lượng tuân thủ do nhà nước chứng nhận.",
"Chất lượng hiệu năng không bao giờ đo được; chất lượng tuân thủ luôn đo bằng USD.",
"Chất lượng hiệu năng là mức độ sản phẩm thực hiện tốt chức năng; chất lượng tuân thủ là không có lỗi và nhất quán trong việc mang lại mức hiệu năng đã hứa."
],
"explanation": "Chất lượng hiệu năng: Rolls-Royce chạy êm hơn xe nhỏ; chất lượng tuân thủ: các sản phẩm đều đáp ứng đúng thông số đã cam kết."
}
},
{
"id": "E3-Q28",
"exam": 3,
"no": 28,
"chapter": "5",
"answer": "B",
"en": {
"question": "Two branches of the same spa chain deliver very different massage quality depending on which therapist is on duty and when. Which service characteristic is this, and how should the firm respond?",
"options": [
"Intangibility; add tangible cues such as uniforms and décor.",
"Variability; standardize the service process, train staff carefully and track customer satisfaction.",
"Inseparability; let customers serve themselves to avoid contact.",
"Perishability; set different prices for peak and off-peak hours."
],
"explanation": "Variability means service quality depends on who provides it and when, where and how. Process design, training and satisfaction tracking reduce the variation."
},
"vi": {
"question": "Hai chi nhánh của cùng một chuỗi spa cung cấp chất lượng massage rất khác nhau tùy kỹ thuật viên nào trực và vào lúc nào. Đây là đặc tính dịch vụ nào và doanh nghiệp nên làm gì?",
"options": [
"Vô hình; thêm các tín hiệu hữu hình như đồng phục và trang trí.",
"Không đồng nhất; chuẩn hóa quy trình dịch vụ, đào tạo nhân viên kỹ lưỡng và theo dõi sự hài lòng của khách hàng.",
"Không tách rời; để khách tự phục vụ nhằm tránh tiếp xúc.",
"Không lưu trữ được; đặt giá khác nhau cho giờ cao điểm và thấp điểm."
],
"explanation": "Không đồng nhất nghĩa là chất lượng dịch vụ phụ thuộc vào ai cung cấp, khi nào, ở đâu và như thế nào. Thiết kế quy trình, đào tạo và theo dõi sự hài lòng giúp giảm sự dao động."
}
},
{
"id": "E3-Q29",
"exam": 3,
"no": 29,
"chapter": "5",
"answer": "A",
"en": {
"question": "In the service-profit chain, which link comes FIRST, inside the company, before customer satisfaction and profits?",
"options": [
"Internal service quality, which leads to satisfied and productive service employees.",
"Greater service value delivered to customers.",
"Satisfied and loyal customers.",
"Healthy service profits and growth."
],
"explanation": "The chain runs: internal service quality, satisfied and productive employees, greater service value, satisfied and loyal customers, then healthy profits and growth. Staff cannot delight customers while they themselves are treated badly."
},
"vi": {
"question": "Trong chuỗi dịch vụ – lợi nhuận (service-profit chain), mắt xích nào đứng ĐẦU TIÊN, bên trong công ty, trước sự hài lòng của khách hàng và lợi nhuận?",
"options": [
"Chất lượng dịch vụ nội bộ, dẫn đến nhân viên dịch vụ hài lòng và năng suất.",
"Giá trị dịch vụ lớn hơn mang đến cho khách hàng.",
"Khách hàng hài lòng và trung thành.",
"Lợi nhuận dịch vụ lành mạnh và tăng trưởng."
],
"explanation": "Chuỗi đi theo thứ tự: chất lượng dịch vụ nội bộ, nhân viên hài lòng và năng suất, giá trị dịch vụ lớn hơn, khách hàng hài lòng và trung thành, rồi lợi nhuận lành mạnh và tăng trưởng. Nhân viên không thể làm khách hàng hài lòng vượt mong đợi khi chính họ bị đối xử tệ."
}
},
{
"id": "E3-Q30",
"exam": 3,
"no": 30,
"chapter": "5",
"answer": "C",
"en": {
"question": "Unilever operates 4 product groups: Beauty Care, Home Care, Foods and Refreshment (ice cream). If Unilever decides to add a fifth group, 'Health care pharmaceuticals', which dimension of its Product Mix will change?",
"options": [
"It will increase the absolute Consistency of production technology.",
"It will decrease the Length of the whole product mix.",
"It will increase the Width of the product mix.",
"It will increase the Depth of individual products."
],
"explanation": "Width is the number of different product lines; length is the total number of items; depth is the versions of each item; consistency is how closely lines are related."
},
"vi": {
"question": "Unilever có 4 nhóm sản phẩm: Chăm sóc sắc đẹp, Chăm sóc gia đình, Thực phẩm và Giải khát (kem). Nếu Unilever thêm nhóm thứ năm là 'Dược phẩm chăm sóc sức khỏe', chiều nào của Danh mục sản phẩm sẽ thay đổi?",
"options": [
"Tăng tính Nhất quán tuyệt đối về công nghệ sản xuất.",
"Giảm Chiều dài của toàn danh mục sản phẩm.",
"Tăng Chiều rộng của danh mục sản phẩm.",
"Tăng Chiều sâu của từng sản phẩm."
],
"explanation": "Chiều rộng là số dòng sản phẩm khác nhau; chiều dài là tổng số mặt hàng; chiều sâu là số phiên bản của mỗi mặt hàng; tính nhất quán là mức độ liên quan giữa các dòng."
}
},
{
"id": "E3-Q31",
"exam": 3,
"no": 31,
"chapter": "5",
"answer": "A",
"en": {
"question": "When a luxury car brand decides on 'Downward Line Stretching' by launching a low-priced model to capture the young-customer segment, what is the most serious marketing risk it faces?",
"options": [
"Cannibalization of existing premium models and erosion of the brand's exclusive luxury image in the minds of loyal customers.",
"Retail dealers will refuse to accept commissions on car sales.",
"The entire automated production line stops immediately.",
"The R&D cost of developing a new engine is too cheap."
],
"explanation": "Toyota created Lexus as a separate brand to avoid diluting Toyota; stretching down under the parent brand risks cannibalization and image damage."
},
"vi": {
"question": "Khi một thương hiệu ô tô hạng sang quyết định 'Kéo dài dòng sản phẩm xuống dưới' bằng cách tung ra một mẫu xe giá thấp để chiếm phân khúc khách hàng trẻ, rủi ro marketing nghiêm trọng nhất mà họ phải đối mặt là gì?",
"options": [
"Ăn mòn doanh số các mẫu cao cấp hiện có và làm xói mòn hình ảnh sang trọng độc quyền của thương hiệu trong tâm trí khách hàng trung thành.",
"Các đại lý bán lẻ sẽ từ chối nhận hoa hồng bán xe.",
"Toàn bộ dây chuyền sản xuất tự động dừng ngay lập tức.",
"Chi phí R&D để phát triển động cơ mới quá rẻ."
],
"explanation": "Toyota tạo ra Lexus thành thương hiệu riêng để tránh làm loãng Toyota; kéo dài xuống dưới dưới thương hiệu mẹ có rủi ro ăn mòn doanh số và tổn hại hình ảnh."
}
},
{
"id": "E3-Q32",
"exam": 3,
"no": 32,
"chapter": "5",
"answer": "A",
"en": {
"question": "During idea screening, a bubble-tea chain applies the R-W-W framework to an idea that has a real market, but the company has neither a sustainable advantage nor the resources to execute it. Which R-W-W question does the idea fail?",
"options": [
"'Can we win?'",
"'Is it real?'",
"'Is it worth doing?'",
"'Is it legal?'"
],
"explanation": "R-W-W asks: Is it real (do the market and product exist)? Can we win (sustainable advantage and resources)? Is it worth doing (adequate return and strategic fit)? Lacking advantage and resources fails 'Can we win?'."
},
"vi": {
"question": "Trong giai đoạn sàng lọc ý tưởng, một chuỗi trà sữa áp dụng khung R-W-W cho một ý tưởng có thị trường thực, nhưng công ty không có lợi thế bền vững lẫn nguồn lực để thực hiện. Ý tưởng không vượt qua câu hỏi R-W-W nào?",
"options": [
"'Chúng ta có thắng được không?' (Can we win?)",
"'Nó có thật không?' (Is it real?)",
"'Có đáng làm không?' (Is it worth doing?)",
"'Nó có hợp pháp không?'"
],
"explanation": "R-W-W hỏi: Có thật không (thị trường và sản phẩm có tồn tại)? Có thắng được không (lợi thế bền vững và nguồn lực)? Có đáng làm không (lợi nhuận đủ và phù hợp chiến lược)? Thiếu lợi thế và nguồn lực là không vượt qua câu 'Có thắng được không?'."
}
},
{
"id": "E3-Q33",
"exam": 3,
"no": 33,
"chapter": "5",
"answer": "C",
"en": {
"question": "A company's classic feature-phone line is in the Decline stage of the Product Life Cycle (PLC). The marketing director decides to keep the product unchanged, cut 100% of advertising and R&D spending, and keep distribution only in a few rural outlets to extract the maximum remaining cash flow. Which strategy is the company applying?",
"options": [
"Repositioning the product into the ultra-luxury segment.",
"Divesting (dropping) the product immediately.",
"Harvesting the product.",
"Maintaining the brand."
],
"explanation": "In decline a firm can maintain, harvest (cut costs and squeeze out cash) or drop the product."
},
"vi": {
"question": "Dòng điện thoại phổ thông cổ điển của một công ty đang ở giai đoạn Suy thoái trong Chu kỳ sống sản phẩm (PLC). Giám đốc marketing quyết định giữ nguyên sản phẩm, cắt 100% chi phí quảng cáo và R&D, chỉ duy trì phân phối ở vài điểm bán nông thôn để thu tối đa dòng tiền còn lại. Công ty đang áp dụng chiến lược nào?",
"options": [
"Tái định vị sản phẩm vào phân khúc siêu sang.",
"Loại bỏ sản phẩm ngay lập tức.",
"Thu hoạch (vắt sữa) sản phẩm.",
"Duy trì thương hiệu."
],
"explanation": "Ở giai đoạn suy thoái, doanh nghiệp có thể duy trì, thu hoạch (cắt chi phí và thu tiền) hoặc loại bỏ sản phẩm."
}
},
{
"id": "E3-Q34",
"exam": 3,
"no": 34,
"chapter": "5",
"answer": "B",
"en": {
"question": "How does the marketing mix (4Ps) strategy change between the Growth stage and the Maturity stage of the Product Life Cycle?",
"options": [
"Growth focuses on deep price cuts; Maturity focuses on cost-plus pricing.",
"Growth focuses on widening distribution and mass-awareness advertising; Maturity focuses on diversifying models and heavy promotion to induce brand switching and defend market share.",
"Growth has no competitors; Maturity sees the number of competitors jump tenfold.",
"Growth has negative profit; Maturity has record negative profit."
],
"explanation": "Growth aims to maximize market share; maturity aims to maximize profit while defending share."
},
"vi": {
"question": "Chiến lược marketing mix (4P) thay đổi thế nào giữa giai đoạn Tăng trưởng và giai đoạn Bão hòa của Chu kỳ sống sản phẩm?",
"options": [
"Tăng trưởng tập trung giảm giá sâu; Bão hòa tập trung định giá cộng chi phí.",
"Tăng trưởng tập trung mở rộng phân phối và quảng cáo tạo nhận biết đại chúng; Bão hòa tập trung đa dạng hóa mẫu mã và khuyến mãi mạnh để lôi kéo khách đổi thương hiệu và bảo vệ thị phần.",
"Tăng trưởng không có đối thủ; Bão hòa số đối thủ tăng gấp mười.",
"Tăng trưởng có lợi nhuận âm; Bão hòa có lợi nhuận âm kỷ lục."
],
"explanation": "Tăng trưởng nhằm tối đa hóa thị phần; bão hòa nhằm tối đa hóa lợi nhuận trong khi bảo vệ thị phần."
}
},
{
"id": "E3-Q35",
"exam": 3,
"no": 35,
"chapter": "6",
"answer": "B",
"en": {
"question": "A supermarket sells eggs below cost every weekend to draw shoppers into the store, hoping they will buy other full-margin items. What is this, and what is the risk if it is overused?",
"options": [
"Segmented pricing by time; overuse makes it illegal discrimination.",
"Promotional pricing (loss leaders); overuse trains customers to wait for discounts and erodes the brand's value.",
"Captive-product pricing; overuse raises ink and blade prices.",
"Market-skimming pricing; overuse attracts too many premium buyers."
],
"explanation": "Promotional pricing temporarily prices products below list price, sometimes below cost, to increase short-run sales. Overuse creates deal-prone customers."
},
"vi": {
"question": "Một siêu thị bán trứng dưới giá vốn mỗi cuối tuần để kéo khách vào cửa hàng, hy vọng họ mua thêm các mặt hàng có biên lợi nhuận đầy đủ. Đây là gì và rủi ro nếu lạm dụng là gì?",
"options": [
"Định giá phân khúc theo thời gian; lạm dụng khiến nó thành phân biệt đối xử bất hợp pháp.",
"Định giá khuyến mãi (sản phẩm mồi – loss leader); lạm dụng khiến khách quen chờ giảm giá và làm xói mòn giá trị thương hiệu.",
"Định giá sản phẩm bắt buộc; lạm dụng làm tăng giá mực in và lưỡi dao cạo.",
"Định giá hớt váng; lạm dụng thu hút quá nhiều khách cao cấp."
],
"explanation": "Định giá khuyến mãi tạm thời đặt giá dưới giá niêm yết, đôi khi dưới giá vốn, để tăng doanh số ngắn hạn. Lạm dụng tạo ra những khách hàng chỉ săn khuyến mãi."
}
},
{
"id": "E3-Q36",
"exam": 3,
"no": 36,
"chapter": "6",
"answer": "B",
"en": {
"question": "A new independent coffee shop opens next to a large chain. Under competition-based pricing as taught in the lecture, how should it set its price?",
"options": [
"Always price exactly 10% below the chain, because small firms must be cheaper.",
"Compare the value its offer gives customers with the rival's: charge more if it delivers greater value, charge less or improve value if it delivers less. Small firms need not always price below large ones.",
"Copy the chain's price exactly, whatever the difference in offer.",
"Ignore the chain completely and set price only by its own cost plus a markup."
],
"explanation": "Competition-based pricing sets prices based on competitors' strategies, costs, prices and offers. The key question is whether our offer is stronger or weaker on customer value."
},
"vi": {
"question": "Một quán cà phê độc lập mới mở cạnh một chuỗi lớn. Theo định giá dựa trên cạnh tranh như trong bài giảng, quán nên định giá thế nào?",
"options": [
"Luôn đặt giá thấp hơn đúng 10% so với chuỗi, vì doanh nghiệp nhỏ phải rẻ hơn.",
"So sánh giá trị mà sản phẩm của mình mang lại cho khách với đối thủ: nếu giá trị cao hơn thì đặt giá cao hơn, nếu thấp hơn thì đặt giá thấp hơn hoặc nâng giá trị. Doanh nghiệp nhỏ không nhất thiết luôn rẻ hơn doanh nghiệp lớn.",
"Sao chép y nguyên giá của chuỗi, bất kể khác biệt về sản phẩm.",
"Bỏ qua hoàn toàn chuỗi và chỉ định giá theo chi phí của mình cộng mức lời."
],
"explanation": "Định giá dựa trên cạnh tranh căn cứ vào chiến lược, chi phí, giá và sản phẩm của đối thủ. Câu hỏi cốt lõi là sản phẩm của ta mạnh hơn hay yếu hơn về giá trị cho khách hàng."
}
},
{
"id": "E3-Q37",
"exam": 3,
"no": 37,
"chapter": "6",
"answer": "A",
"en": {
"question": "Why is each firm's freedom to set prices greatly limited in an 'Oligopolistic competition' market (e.g., the Viettel, VNPT and MobiFone telecom industry or the fuel market)?",
"options": [
"Because only a few sellers dominate, each is highly sensitive to rivals' strategies, and any price cut immediately triggers a matching response from the others.",
"Because the firms' products are completely different and not substitutable.",
"Because customers do not care about service fees at all.",
"Because there are millions of small sellers, so no one can influence the price."
],
"explanation": "In an oligopoly there are few sellers, each highly sensitive to the others' pricing, so every move triggers a response."
},
"vi": {
"question": "Vì sao quyền tự do định giá của mỗi doanh nghiệp bị hạn chế rất nhiều trong thị trường 'Cạnh tranh độc quyền nhóm' (ví dụ ngành viễn thông Viettel, VNPT, MobiFone hoặc thị trường xăng dầu)?",
"options": [
"Vì chỉ có vài người bán chi phối, mỗi bên rất nhạy cảm với chiến lược của đối thủ, và bất kỳ lần giảm giá nào cũng lập tức kéo theo phản ứng tương ứng từ các bên khác.",
"Vì sản phẩm của các doanh nghiệp hoàn toàn khác nhau và không thay thế được.",
"Vì khách hàng hoàn toàn không quan tâm đến phí dịch vụ.",
"Vì có hàng triệu người bán nhỏ nên không ai tác động được đến giá."
],
"explanation": "Trong độc quyền nhóm có ít người bán, mỗi bên rất nhạy cảm với cách định giá của bên khác, nên mọi động thái đều kéo theo phản ứng."
}
},
{
"id": "E3-Q38",
"exam": 3,
"no": 38,
"chapter": "6",
"answer": "D",
"en": {
"question": "A Vietnamese coffee brand sells the same 250 g bag for 120,000 VND at home but at a much higher price in Japan, after considering local economic conditions, competition, laws and distribution costs. Which price adjustment strategy is this?",
"options": [
"FOB-origin geographical pricing.",
"Dynamic and personalized pricing.",
"Psychological pricing.",
"International pricing."
],
"explanation": "International pricing adjusts prices for international markets according to local economic conditions, competitive situations, laws and the development of the wholesaling and retailing system."
},
"vi": {
"question": "Một thương hiệu cà phê Việt Nam bán cùng túi 250 g với giá 120.000 đồng trong nước nhưng với giá cao hơn nhiều ở Nhật Bản, sau khi xem xét điều kiện kinh tế, cạnh tranh, luật pháp và chi phí phân phối tại đó. Đây là chiến lược điều chỉnh giá nào?",
"options": [
"Định giá theo địa lý FOB tại nơi xuất xứ.",
"Định giá động và cá nhân hóa.",
"Định giá tâm lý.",
"Định giá quốc tế."
],
"explanation": "Định giá quốc tế điều chỉnh giá cho thị trường nước ngoài theo điều kiện kinh tế, tình hình cạnh tranh, luật pháp và mức phát triển của hệ thống bán buôn, bán lẻ tại đó."
}
},
{
"id": "E3-Q39",
"exam": 3,
"no": 39,
"chapter": "6",
"answer": "D",
"en": {
"question": "A car buyer can add an optional pack with navigation, premium audio and a sunroof for an extra charge. Which product-mix pricing situation is this, and what separates it from captive-product pricing?",
"options": [
"Product bundle pricing; all options are always included at a discount.",
"By-product pricing; the options are leftovers from producing the car.",
"Captive-product pricing; the options must be bought for the car to run.",
"Optional-product pricing; the options are not required for the main product to work, whereas captive products must be used with it."
],
"explanation": "Optional-product pricing covers optional or accessory products sold with the main product. Captive products such as cartridges and blades must be used with the main product."
},
"vi": {
"question": "Người mua ô tô có thể thêm gói tùy chọn gồm định vị, âm thanh cao cấp và cửa sổ trời với chi phí bổ sung. Đây là tình huống định giá danh mục sản phẩm nào, và điều gì phân biệt nó với định giá sản phẩm bắt buộc?",
"options": [
"Định giá trọn gói; mọi tùy chọn luôn được bao gồm với giá ưu đãi.",
"Định giá sản phẩm phụ; các tùy chọn là phần dư thừa từ quá trình sản xuất ô tô.",
"Định giá sản phẩm bắt buộc; phải mua các tùy chọn thì xe mới chạy được.",
"Định giá sản phẩm tùy chọn; các tùy chọn không bắt buộc để sản phẩm chính hoạt động, còn sản phẩm bắt buộc phải dùng kèm sản phẩm chính."
],
"explanation": "Định giá sản phẩm tùy chọn áp dụng cho sản phẩm tùy chọn hoặc phụ kiện bán kèm sản phẩm chính. Sản phẩm bắt buộc như hộp mực, lưỡi dao cạo phải dùng kèm sản phẩm chính."
}
},
{
"id": "E3-Q40",
"exam": 3,
"no": 40,
"chapter": "6",
"answer": "A",
"en": {
"question": "A shirt workshop has fixed costs of 60 million VND per month and a variable cost of 100,000 VND per shirt. At a price of 200,000 VND, break-even volume is 600 shirts; at 300,000 VND it falls to 300 shirts. What risk does the break-even paradox warn marketers about when raising the price to 300,000 VND?",
"options": [
"The higher price lowers break-even volume mathematically but also reduces actual market demand; if sales fall below 300 shirts the workshop will lose money.",
"The workshop's fixed cost will automatically double to 120 million VND.",
"The market will immediately turn into a pure monopoly.",
"The variable cost per shirt will automatically fall to 0 VND."
],
"explanation": "A higher price lowers break-even volume but also lowers demand, so break-even analysis alone is not enough."
},
"vi": {
"question": "Một xưởng áo sơ mi có định phí 60 triệu đồng/tháng và biến phí 100.000 đồng/áo. Ở giá 200.000 đồng, sản lượng hòa vốn là 600 áo; ở giá 300.000 đồng, con số này giảm còn 300 áo. Nghịch lý hòa vốn cảnh báo marketer rủi ro gì khi tăng giá lên 300.000 đồng?",
"options": [
"Giá cao hơn làm giảm sản lượng hòa vốn về mặt toán học nhưng cũng làm giảm nhu cầu thực tế; nếu bán dưới 300 áo, xưởng sẽ lỗ.",
"Định phí của xưởng sẽ tự động tăng gấp đôi lên 120 triệu đồng.",
"Thị trường lập tức trở thành độc quyền thuần túy.",
"Biến phí mỗi áo sẽ tự động giảm về 0 đồng."
],
"explanation": "Giá cao hơn làm giảm sản lượng hòa vốn nhưng cũng làm giảm cầu, nên chỉ phân tích hòa vốn thôi là chưa đủ."
}
},
{
"id": "E3-Q41",
"exam": 3,
"no": 41,
"chapter": "6",
"answer": "B",
"en": {
"question": "Which of the following is NOT a prerequisite for successfully applying 'Market-skimming pricing'?",
"options": [
"The cost of producing a small initial volume must not cancel out the advantage of the high price.",
"The market must be extremely price-sensitive and production costs must fall very quickly with cumulative volume.",
"There must be enough buyers willing to purchase at that high price.",
"Product quality and image must support the premium price."
],
"explanation": "A highly price-sensitive market with costs falling quickly as volume grows is the condition for penetration pricing, the opposite of skimming."
},
"vi": {
"question": "Điều nào sau đây KHÔNG phải là điều kiện tiên quyết để áp dụng thành công 'Định giá hớt váng thị trường'?",
"options": [
"Chi phí sản xuất một lượng nhỏ ban đầu không được triệt tiêu lợi thế của giá cao.",
"Thị trường phải cực kỳ nhạy cảm với giá và chi phí sản xuất phải giảm rất nhanh theo sản lượng tích lũy.",
"Phải có đủ người mua sẵn sàng mua ở mức giá cao đó.",
"Chất lượng và hình ảnh sản phẩm phải tương xứng với mức giá cao."
],
"explanation": "Thị trường rất nhạy cảm với giá và chi phí giảm nhanh khi sản lượng tăng là điều kiện của định giá thâm nhập, ngược với hớt váng."
}
},
{
"id": "E3-Q42",
"exam": 3,
"no": 42,
"chapter": "6",
"answer": "A",
"en": {
"question": "A brick factory quotes the same ex-factory price to every buyer, and each customer pays the actual freight from the factory to its site, so distant buyers pay more in total. Which geographical pricing form is this?",
"options": [
"FOB-origin pricing.",
"Basing-point pricing.",
"Uniform-delivered pricing.",
"Zone pricing."
],
"explanation": "With FOB-origin pricing, goods are placed free on board a carrier and the customer pays freight from the factory. Uniform-delivered pricing charges everyone the same price plus freight; zone pricing charges the same total within each zone."
},
"vi": {
"question": "Một nhà máy gạch báo cùng một giá xuất xưởng cho mọi người mua, và mỗi khách trả cước vận chuyển thực tế từ nhà máy đến công trình của mình, nên khách ở xa trả tổng tiền nhiều hơn. Đây là hình thức định giá theo địa lý nào?",
"options": [
"Định giá FOB tại nơi xuất xứ.",
"Định giá theo điểm chuẩn.",
"Định giá giao hàng đồng nhất.",
"Định giá theo vùng."
],
"explanation": "Với định giá FOB tại nơi xuất xứ, hàng được giao lên phương tiện vận chuyển miễn phí và khách trả cước từ nhà máy. Định giá giao hàng đồng nhất tính cho mọi người cùng một giá cộng cước; định giá theo vùng tính cùng tổng giá trong mỗi vùng."
}
},
{
"id": "E3-Q43",
"exam": 3,
"no": 43,
"chapter": "6",
"answer": "C",
"en": {
"question": "According to the lecture, what are the usual reasons for initiating a price increase, and what is its main risk?",
"options": [
"Reasons: to reduce demand permanently. Risk: revenue always doubles.",
"Reasons: to punish a competitor. Risk: the law forbids any price increase.",
"Reasons: cost inflation or demand exceeding supply. Risk: buyers may see the company as price gouging and switch to competitors.",
"Reasons: excess capacity and falling share. Risk: buyers think quality has slipped."
],
"explanation": "When a rise is unavoidable, firms can also shrink the pack, drop features, use cheaper materials or unbundle services, but each costs trust if not done openly."
},
"vi": {
"question": "Theo bài giảng, những lý do thường gặp để chủ động tăng giá là gì, và rủi ro chính là gì?",
"options": [
"Lý do: giảm cầu vĩnh viễn. Rủi ro: doanh thu luôn tăng gấp đôi.",
"Lý do: trừng phạt đối thủ. Rủi ro: luật cấm mọi hình thức tăng giá.",
"Lý do: lạm phát chi phí hoặc cầu vượt cung. Rủi ro: người mua có thể xem công ty là chặt chém và chuyển sang đối thủ.",
"Lý do: dư thừa công suất và thị phần giảm. Rủi ro: người mua nghĩ chất lượng đã giảm."
],
"explanation": "Khi buộc phải tăng giá, doanh nghiệp còn có thể giảm kích cỡ gói, bớt tính năng, dùng vật liệu rẻ hơn hoặc tách dịch vụ, nhưng mỗi cách đều làm mất lòng tin nếu không minh bạch."
}
},
{
"id": "E3-Q44",
"exam": 3,
"no": 44,
"chapter": "7",
"answer": "D",
"en": {
"question": "A factory sells instant noodles to a wholesaler, who sells to neighborhood grocery stores, which sell to consumers. How many intermediary levels does this channel have?",
"options": [
"Zero levels (a direct channel).",
"Three levels.",
"One level.",
"Two levels (an indirect channel)."
],
"explanation": "A channel level is a layer of intermediaries. Producer and consumer are not counted; the wholesaler and the retailer form two levels."
},
"vi": {
"question": "Một nhà máy bán mì gói cho nhà bán buôn, nhà bán buôn bán cho các tiệm tạp hóa trong khu dân cư, và tiệm tạp hóa bán cho người tiêu dùng. Kênh này có bao nhiêu cấp trung gian?",
"options": [
"Không cấp (kênh trực tiếp).",
"Ba cấp.",
"Một cấp.",
"Hai cấp (kênh gián tiếp)."
],
"explanation": "Một cấp kênh là một tầng trung gian. Nhà sản xuất và người tiêu dùng không được tính; nhà bán buôn và nhà bán lẻ tạo thành hai cấp."
}
},
{
"id": "E3-Q45",
"exam": 3,
"no": 45,
"chapter": "7",
"answer": "B",
"en": {
"question": "What is the greatest characteristic of a 'Conventional marketing channel' that makes it prone to conflict and inefficiency?",
"options": [
"The channel sells only through the internet.",
"Each member (manufacturer, wholesaler, retailer) is an independent business that tries to maximize its own profit even at the expense of the whole channel system's profit.",
"All members are owned by a single parent corporation.",
"The channel uses no cash in transactions."
],
"explanation": "A conventional channel has independent members and no central leadership, so each looks at its own short-term gain, producing conflict."
},
"vi": {
"question": "Đặc điểm lớn nhất khiến 'Kênh marketing truyền thống' (Conventional marketing channel) dễ xảy ra xung đột và kém hiệu quả là gì?",
"options": [
"Kênh chỉ bán qua internet.",
"Mỗi thành viên (nhà sản xuất, bán buôn, bán lẻ) là một doanh nghiệp độc lập cố gắng tối đa hóa lợi nhuận riêng, kể cả khi làm hại lợi nhuận của toàn hệ thống kênh.",
"Tất cả thành viên đều thuộc sở hữu của một tập đoàn mẹ duy nhất.",
"Kênh không dùng tiền mặt trong giao dịch."
],
"explanation": "Kênh truyền thống có các thành viên độc lập và không có lãnh đạo trung tâm, nên mỗi bên chỉ nhìn vào lợi ích ngắn hạn của mình, dẫn đến xung đột."
}
},
{
"id": "E3-Q46",
"exam": 3,
"no": 46,
"chapter": "7",
"answer": "C",
"en": {
"question": "In business marketing channels, which structure is a two-level indirect channel?",
"options": [
"Manufacturer, then industrial distributor, then business customer.",
"Manufacturer, then wholesaler, then retailer, then final consumer.",
"Manufacturer, then manufacturer's representative or sales branch, then industrial distributor, then business customer.",
"Manufacturer directly to the business customer."
],
"explanation": "Business channels can be direct (zero levels), have one level (industrial distributor), or two levels (manufacturer's representative or sales branch plus industrial distributor)."
},
"vi": {
"question": "Trong kênh marketing doanh nghiệp (B2B), cấu trúc nào là kênh gián tiếp hai cấp?",
"options": [
"Nhà sản xuất, rồi nhà phân phối công nghiệp, rồi khách hàng doanh nghiệp.",
"Nhà sản xuất, rồi nhà bán buôn, rồi nhà bán lẻ, rồi người tiêu dùng cuối cùng.",
"Nhà sản xuất, rồi đại diện nhà sản xuất hoặc chi nhánh bán hàng, rồi nhà phân phối công nghiệp, rồi khách hàng doanh nghiệp.",
"Nhà sản xuất bán trực tiếp cho khách hàng doanh nghiệp."
],
"explanation": "Kênh B2B có thể là trực tiếp (không cấp), một cấp (nhà phân phối công nghiệp), hoặc hai cấp (đại diện nhà sản xuất hoặc chi nhánh bán hàng cộng nhà phân phối công nghiệp)."
}
},
{
"id": "E3-Q47",
"exam": 3,
"no": 47,
"chapter": "7",
"answer": "C",
"en": {
"question": "A grocery app considers promising 15-minute delivery in every district, but doing so would force it to charge very high prices. Which principle of analyzing consumer needs in channel design applies?",
"options": [
"The firm should always offer the maximum service level, whatever the cost.",
"The firm should copy exactly the service levels of its largest competitor.",
"The fastest delivery, widest assortment and most services may not be possible, practical or wanted; the firm must balance service needs against cost and customers' price preferences.",
"Consumer needs can be ignored once the channel objectives are set."
],
"explanation": "Channel design starts by analyzing consumer needs, setting channel objectives, identifying alternatives and evaluating them. Service levels must be weighed against costs and price."
},
"vi": {
"question": "Một ứng dụng đi chợ cân nhắc cam kết giao hàng trong 15 phút ở mọi quận, nhưng làm vậy buộc họ phải tính giá rất cao. Nguyên tắc phân tích nhu cầu người tiêu dùng trong thiết kế kênh nào được áp dụng ở đây?",
"options": [
"Doanh nghiệp luôn phải cung cấp mức dịch vụ tối đa, bất kể chi phí.",
"Doanh nghiệp nên sao chép y nguyên mức dịch vụ của đối thủ lớn nhất.",
"Giao hàng nhanh nhất, chủng loại rộng nhất và nhiều dịch vụ nhất có thể không khả thi, không thực tế hoặc không được mong muốn; doanh nghiệp phải cân bằng nhu cầu dịch vụ với chi phí và mức giá khách hàng ưa thích.",
"Có thể bỏ qua nhu cầu người tiêu dùng một khi đã đặt mục tiêu kênh."
],
"explanation": "Thiết kế kênh bắt đầu bằng phân tích nhu cầu người tiêu dùng, đặt mục tiêu kênh, xác định các phương án và đánh giá chúng. Mức dịch vụ phải được cân nhắc với chi phí và giá."
}
},
{
"id": "E3-Q48",
"exam": 3,
"no": 48,
"chapter": "7",
"answer": "D",
"en": {
"question": "When evaluating channel alternatives, a firm worries that a 5-year exclusive contract with one distributor would leave little flexibility if the market shifts online. Which evaluation criterion is this concern about?",
"options": [
"Economic criteria.",
"Legal recourse.",
"Control issues.",
"Adaptive criteria."
],
"explanation": "Alternatives are evaluated on economic, control and adaptive criteria. Channels often involve long-term commitments, so the firm wants to keep flexibility to adapt to change."
},
"vi": {
"question": "Khi đánh giá các phương án kênh, một doanh nghiệp lo rằng hợp đồng độc quyền 5 năm với một nhà phân phối sẽ khiến họ khó linh hoạt nếu thị trường chuyển sang trực tuyến. Mối lo này thuộc tiêu chí đánh giá nào?",
"options": [
"Tiêu chí kinh tế.",
"Biện pháp pháp lý.",
"Vấn đề kiểm soát.",
"Tiêu chí thích nghi."
],
"explanation": "Các phương án được đánh giá theo tiêu chí kinh tế, kiểm soát và thích nghi. Kênh thường gắn với cam kết dài hạn, nên doanh nghiệp muốn giữ sự linh hoạt để thích ứng với thay đổi."
}
},
{
"id": "E3-Q49",
"exam": 3,
"no": 49,
"chapter": "7",
"answer": "A",
"en": {
"question": "For shopping products (such as TVs, refrigerators and home furniture), which distribution strategy is the most suitable?",
"options": [
"Selective distribution through a few carefully chosen retailers capable of advising customers and providing warranty service.",
"Selling only through multi-level marketing.",
"Exclusive distribution with only one store for the whole country.",
"Intensive distribution in every sidewalk grocery shop."
],
"explanation": "Convenience goods suit intensive distribution, shopping goods selective distribution, and specialty goods exclusive distribution."
},
"vi": {
"question": "Với sản phẩm mua có cân nhắc (shopping products) như TV, tủ lạnh và nội thất gia đình, chiến lược phân phối nào phù hợp nhất?",
"options": [
"Phân phối chọn lọc qua một số nhà bán lẻ được chọn kỹ, có khả năng tư vấn khách hàng và cung cấp dịch vụ bảo hành.",
"Chỉ bán qua kinh doanh đa cấp.",
"Phân phối độc quyền với duy nhất một cửa hàng cho cả nước.",
"Phân phối rộng rãi ở mọi tiệm tạp hóa vỉa hè."
],
"explanation": "Hàng tiện lợi phù hợp phân phối rộng rãi, hàng mua có cân nhắc phù hợp phân phối chọn lọc, và hàng đặc biệt phù hợp phân phối độc quyền."
}
},
{
"id": "E3-Q50",
"exam": 3,
"no": 50,
"chapter": "7",
"answer": "C",
"en": {
"question": "When a manufacturer lengthens its distribution channel by adding more intermediary levels (3-level channel: factory -> master distributor -> wholesaler -> retailer -> consumer), what is the core negative impact on the manufacturer?",
"options": [
"Consumers will completely boycott the product.",
"The company must switch to a non-profit business model.",
"Control over the final selling price and product display is greatly reduced, and the information gap with end customers widens.",
"The factory's production cost automatically doubles."
],
"explanation": "More levels mean less control and greater channel complexity."
},
"vi": {
"question": "Khi nhà sản xuất kéo dài kênh phân phối bằng cách thêm cấp trung gian (kênh 3 cấp: nhà máy -> tổng phân phối -> bán buôn -> bán lẻ -> người tiêu dùng), tác động tiêu cực cốt lõi đối với nhà sản xuất là gì?",
"options": [
"Người tiêu dùng sẽ tẩy chay hoàn toàn sản phẩm.",
"Công ty phải chuyển sang mô hình kinh doanh phi lợi nhuận.",
"Khả năng kiểm soát giá bán cuối cùng và cách trưng bày sản phẩm giảm mạnh, và khoảng cách thông tin với khách hàng cuối nới rộng.",
"Chi phí sản xuất của nhà máy tự động tăng gấp đôi."
],
"explanation": "Càng nhiều cấp thì càng ít kiểm soát và kênh càng phức tạp."
}
},
{
"id": "E3-Q51",
"exam": 3,
"no": 51,
"chapter": "7",
"answer": "B",
"en": {
"question": "A fashion retailer agrees to follow all of Apple's strict display and pricing standards simply because it feels proud and prestigious to be recognized as an 'Apple Authorized Reseller'. Which source of channel power does this show?",
"options": [
"Reward power based on commissions.",
"Referent power (brand prestige).",
"Legitimate power under an economic contract.",
"Coercive power based on the threat of fines."
],
"explanation": "Referent power rests on the pride members feel in being associated with a prestigious brand."
},
"vi": {
"question": "Một nhà bán lẻ thời trang đồng ý tuân theo mọi tiêu chuẩn trưng bày và giá nghiêm ngặt của Apple chỉ vì cảm thấy tự hào và danh giá khi được công nhận là 'Đại lý ủy quyền của Apple'. Điều này thể hiện nguồn quyền lực kênh nào?",
"options": [
"Quyền lực khen thưởng dựa trên hoa hồng.",
"Quyền lực tham chiếu (uy tín thương hiệu).",
"Quyền lực hợp pháp theo hợp đồng kinh tế.",
"Quyền lực cưỡng chế dựa trên đe dọa phạt."
],
"explanation": "Quyền lực tham chiếu dựa trên niềm tự hào của thành viên khi được gắn với một thương hiệu danh giá."
}
},
{
"id": "E3-Q52",
"exam": 3,
"no": 52,
"chapter": "8",
"answer": "A",
"en": {
"question": "Why is identifying the target audience the first step in developing effective marketing communication?",
"options": [
"Because the target audience heavily affects decisions on what will be said, how, when, where and by whom.",
"Because the promotion budget method depends only on audience size.",
"Because the law requires every message to name its audience.",
"Because the audience determines the product's manufacturing cost."
],
"explanation": "The six steps are: identify the target audience, determine objectives, design the message, choose media, select the message source and collect feedback."
},
"vi": {
"question": "Vì sao xác định công chúng mục tiêu là bước đầu tiên trong phát triển truyền thông marketing hiệu quả?",
"options": [
"Vì công chúng mục tiêu ảnh hưởng mạnh đến quyết định nói gì, nói thế nào, khi nào, ở đâu và ai nói.",
"Vì phương pháp xác định ngân sách truyền thông chỉ phụ thuộc vào quy mô công chúng.",
"Vì luật yêu cầu mọi thông điệp phải ghi rõ công chúng.",
"Vì công chúng quyết định chi phí sản xuất sản phẩm."
],
"explanation": "Sáu bước là: xác định công chúng mục tiêu, xác định mục tiêu, thiết kế thông điệp, chọn phương tiện, chọn nguồn thông điệp và thu thập phản hồi."
}
},
{
"id": "E3-Q53",
"exam": 3,
"no": 53,
"chapter": "8",
"answer": "C",
"en": {
"question": "In the AIDA message model, what is the main objective of the 'Desire' stage?",
"options": [
"Providing information so the customer understands and becomes interested in the product (Interest).",
"Providing an online payment link or an order hotline (Action).",
"Moving emotion from 'liking the product' to a strong 'wanting to own it'.",
"Capturing the customer's first glance among thousands of messages (Attention)."
],
"explanation": "AIDA: Attention, Interest, Desire (from liking to wanting), Action."
},
"vi": {
"question": "Trong mô hình thông điệp AIDA, mục tiêu chính của giai đoạn 'Desire' (Mong muốn) là gì?",
"options": [
"Cung cấp thông tin để khách hiểu và quan tâm đến sản phẩm (Interest).",
"Cung cấp đường link thanh toán trực tuyến hoặc hotline đặt hàng (Action).",
"Chuyển cảm xúc từ 'thích sản phẩm' sang 'muốn sở hữu nó' mạnh mẽ.",
"Thu hút ánh nhìn đầu tiên của khách giữa hàng nghìn thông điệp (Attention)."
],
"explanation": "AIDA: Chú ý (Attention), Quan tâm (Interest), Mong muốn (Desire – từ thích đến muốn), Hành động (Action)."
}
},
{
"id": "E3-Q54",
"exam": 3,
"no": 54,
"chapter": "8",
"answer": "D",
"en": {
"question": "A baby-diaper advertisement stresses: 'Made from 100% natural organic bamboo fiber, biodegradable in 90 days, protecting the environmental future of our children's generation.' Which type of appeal does it use?",
"options": [
"Negative fear appeal.",
"Purely rational appeal about the lowest price.",
"Humorous emotional appeal.",
"Moral appeal to ethics and social responsibility."
],
"explanation": "Moral appeals are directed at the audience's sense of what is right and proper, such as environmental protection and responsibility to future generations."
},
"vi": {
"question": "Một quảng cáo tã em bé nhấn mạnh: 'Làm từ 100% sợi tre hữu cơ tự nhiên, phân hủy sinh học trong 90 ngày, bảo vệ tương lai môi trường cho thế hệ con em chúng ta.' Quảng cáo dùng kiểu lời kêu gọi nào?",
"options": [
"Lời kêu gọi gây sợ hãi tiêu cực.",
"Lời kêu gọi lý tính thuần túy về giá thấp nhất.",
"Lời kêu gọi cảm xúc hài hước.",
"Lời kêu gọi đạo đức về trách nhiệm xã hội."
],
"explanation": "Lời kêu gọi đạo đức hướng đến ý thức của công chúng về điều đúng đắn, như bảo vệ môi trường và trách nhiệm với thế hệ tương lai."
}
},
{
"id": "E3-Q55",
"exam": 3,
"no": 55,
"chapter": "8",
"answer": "D",
"en": {
"question": "A cosmetics company sends its new skincare product to 50 famous beauty bloggers and makeup artists, inviting them to try it first and share genuine impressions on their own pages to create natural community buzz. What is this activity called?",
"options": [
"Selling through traditional paper catalogs.",
"Aggressive personal selling.",
"Mass broadcast advertising.",
"Cultivating opinion leaders and buzz marketing."
],
"explanation": "Buzz marketing cultivates opinion leaders and gets them to spread information about a product or service."
},
"vi": {
"question": "Một công ty mỹ phẩm gửi sản phẩm dưỡng da mới cho 50 beauty blogger và chuyên gia trang điểm nổi tiếng, mời họ dùng thử trước và chia sẻ cảm nhận thật trên trang của mình để tạo hiệu ứng lan truyền tự nhiên trong cộng đồng. Hoạt động này gọi là gì?",
"options": [
"Bán hàng qua catalogue giấy truyền thống.",
"Bán hàng cá nhân hung hăng.",
"Quảng cáo đại chúng trên truyền hình.",
"Nuôi dưỡng người dẫn dắt dư luận và marketing lan truyền (buzz marketing)."
],
"explanation": "Buzz marketing nuôi dưỡng những người dẫn dắt dư luận và khiến họ lan truyền thông tin về sản phẩm hoặc dịch vụ."
}
},
{
"id": "E3-Q56",
"exam": 3,
"no": 56,
"chapter": "8",
"answer": "C",
"en": {
"question": "A beverage company spends 80% of its communication budget on programs: cash rewards for supermarket staff who build attractive displays, 15% discounts for wholesalers, and sponsored signs for grocery stalls to encourage them to push the product to consumers. Which promotion strategy is the company applying?",
"options": [
"Standalone public relations strategy.",
"Pull strategy.",
"Push strategy.",
"One-to-one direct marketing strategy."
],
"explanation": "A push strategy uses the sales force and trade promotion to push the product through channel members to final consumers."
},
"vi": {
"question": "Một công ty nước giải khát dành 80% ngân sách truyền thông cho các chương trình: thưởng tiền mặt cho nhân viên siêu thị trưng bày đẹp, chiết khấu 15% cho nhà bán buôn, và tài trợ biển hiệu cho các sạp tạp hóa để khuyến khích họ đẩy sản phẩm đến người tiêu dùng. Công ty đang áp dụng chiến lược truyền thông nào?",
"options": [
"Chiến lược quan hệ công chúng độc lập.",
"Chiến lược kéo.",
"Chiến lược đẩy.",
"Chiến lược marketing trực tiếp một-một."
],
"explanation": "Chiến lược đẩy dùng lực lượng bán hàng và khuyến mãi thương mại để đẩy sản phẩm qua các thành viên kênh đến người tiêu dùng cuối cùng."
}
},
{
"id": "E3-Q57",
"exam": 3,
"no": 57,
"chapter": "8",
"answer": "A",
"en": {
"question": "A firm sets its promotion budget to match competitors' spending. What is this method, and its main weakness?",
"options": [
"Competitive-parity method; there is no reason to believe competitors know better what to spend, and companies differ in needs and opportunities.",
"Percentage-of-sales method; it treats sales as the cause of promotion.",
"Affordable method; it ignores the effect of promotion on sales.",
"Objective-and-task method; it requires too much calculation."
],
"explanation": "Competitive parity is said to prevent promotion wars, but it assumes competitors' budgets reflect the industry's wisdom, and there is no evidence that matching avoids wars."
},
"vi": {
"question": "Một doanh nghiệp đặt ngân sách truyền thông ngang bằng mức chi của đối thủ. Đây là phương pháp nào và điểm yếu chính là gì?",
"options": [
"Phương pháp ngang bằng cạnh tranh; không có lý do gì để tin đối thủ biết rõ hơn nên chi bao nhiêu, và mỗi công ty có nhu cầu, cơ hội khác nhau.",
"Phương pháp phần trăm doanh số; xem doanh số là nguyên nhân của truyền thông.",
"Phương pháp theo khả năng; bỏ qua tác động của truyền thông đến doanh số.",
"Phương pháp mục tiêu – nhiệm vụ; đòi hỏi quá nhiều tính toán."
],
"explanation": "Ngang bằng cạnh tranh được cho là giúp tránh chiến tranh truyền thông, nhưng nó giả định ngân sách đối thủ phản ánh trí tuệ của ngành, và không có bằng chứng rằng chi ngang bằng giúp tránh chiến tranh."
}
},
{
"id": "E3-Q58",
"exam": 3,
"no": 58,
"chapter": "8",
"answer": "C",
"en": {
"question": "Based on the comparison of the 5 promotion mix tools in Chapter 8, which tool has the characteristic 'highest cost per contact but strongest ability to close sales and build personal relationships'?",
"options": [
"Sales promotion for immediate purchase stimulation.",
"Public relations.",
"Personal selling.",
"Advertising."
],
"explanation": "Personal selling has the highest cost per contact (sales force, travel, commissions) but is strongest at closing and relationship building."
},
"vi": {
"question": "Dựa trên so sánh 5 công cụ phối thức truyền thông ở Chương 8, công cụ nào có đặc điểm 'chi phí trên mỗi lần tiếp xúc cao nhất nhưng khả năng chốt đơn và xây dựng quan hệ cá nhân mạnh nhất'?",
"options": [
"Khuyến mãi để kích thích mua ngay.",
"Quan hệ công chúng.",
"Bán hàng cá nhân.",
"Quảng cáo."
],
"explanation": "Bán hàng cá nhân có chi phí trên mỗi lần tiếp xúc cao nhất (lực lượng bán hàng, đi lại, hoa hồng) nhưng mạnh nhất về chốt đơn và xây dựng quan hệ."
}
},
{
"id": "E3-Q59",
"exam": 3,
"no": 59,
"chapter": "8",
"answer": "A",
"en": {
"question": "An electronics supermarket runs a loud ad: '65-inch Smart TV super-sale, only 3 million VND'. When hundreds of customers crowd in, staff announce that the model 'sold out just 5 minutes ago' and immediately push customers to buy another model priced at 18 million VND. What is this unethical communication practice called under the law?",
"options": [
"Bait-and-switch advertising.",
"Market-penetration pricing.",
"Consultative personal selling.",
"Digital word-of-mouth marketing."
],
"explanation": "Sellers must avoid bait-and-switch advertising that attracts buyers under false pretenses; it is illegal deception."
},
"vi": {
"question": "Một siêu thị điện máy chạy quảng cáo rầm rộ: 'Siêu sale Smart TV 65 inch, chỉ 3 triệu đồng'. Khi hàng trăm khách kéo đến, nhân viên thông báo mẫu đó 'vừa hết hàng 5 phút trước' và lập tức mời khách mua mẫu khác giá 18 triệu đồng. Hành vi truyền thông phi đạo đức này theo luật gọi là gì?",
"options": [
"Quảng cáo mồi nhử – đánh tráo (bait-and-switch).",
"Định giá thâm nhập thị trường.",
"Bán hàng cá nhân tư vấn.",
"Marketing truyền miệng kỹ thuật số."
],
"explanation": "Người bán phải tránh quảng cáo mồi nhử – đánh tráo, thu hút người mua bằng thông tin sai lệch; đây là hành vi lừa dối bất hợp pháp."
}
},
{
"id": "E3-Q60",
"exam": 3,
"no": 60,
"chapter": "8",
"answer": "B",
"en": {
"question": "Among nonpersonal communication channels, what is the core marketing purpose of 'Atmospheres' as designed by brands such as Starbucks, Apple Store or Highlands Coffee?",
"options": [
"Preventing customers from using free wifi.",
"Creating a deliberately designed physical environment (music, scent, lighting, furnishings) that creates or reinforces customers' leaning toward buying the product.",
"Completely replacing service staff at the counter.",
"Minimizing electricity consumption in the store."
],
"explanation": "Atmospheres are designed environments that create or reinforce the buyer's leanings toward buying a product."
},
"vi": {
"question": "Trong các kênh truyền thông phi cá nhân, mục đích marketing cốt lõi của 'Bầu không khí' (Atmospheres) do các thương hiệu như Starbucks, Apple Store hay Highlands Coffee thiết kế là gì?",
"options": [
"Ngăn khách hàng dùng wifi miễn phí.",
"Tạo môi trường vật lý được thiết kế có chủ đích (âm nhạc, mùi hương, ánh sáng, nội thất) nhằm tạo ra hoặc củng cố khuynh hướng mua sản phẩm của khách hàng.",
"Thay thế hoàn toàn nhân viên phục vụ tại quầy.",
"Giảm tối đa lượng điện tiêu thụ trong cửa hàng."
],
"explanation": "Bầu không khí là môi trường được thiết kế để tạo ra hoặc củng cố khuynh hướng mua sản phẩm của người mua."
}
},
{
"id": "E4-Q1",
"exam": 4,
"no": 1,
"chapter": "1",
"answer": "B",
"en": {
"question": "In Kotler's five-step model of the marketing process, how are the steps divided between creating and capturing value?",
"options": [
"The first step captures value from customers; the remaining four steps create value for them.",
"The first four steps create value for customers and build relationships; the fifth step captures value from customers in return (sales, profits, customer equity).",
"The first two steps design the 4Ps; the last three steps are devoted to marketing research.",
"All five steps focus on advertising and personal selling to push existing products."
],
"explanation": "The steps are: understand the marketplace and customer needs; design a customer value-driven strategy; construct an integrated marketing program (4Ps); engage customers and build profitable relationships; and finally capture value from customers."
},
"vi": {
"question": "Trong mô hình năm bước của tiến trình marketing theo Kotler, các bước được phân chia giữa tạo giá trị và thu nhận giá trị như thế nào?",
"options": [
"Bước đầu tiên thu nhận giá trị từ khách hàng; bốn bước còn lại tạo giá trị cho họ.",
"Bốn bước đầu tạo giá trị cho khách hàng và xây dựng quan hệ; bước thứ năm thu nhận lại giá trị từ khách hàng (doanh số, lợi nhuận, tài sản khách hàng).",
"Hai bước đầu thiết kế 4P; ba bước cuối dành cho nghiên cứu marketing.",
"Cả năm bước đều tập trung vào quảng cáo và bán hàng cá nhân để đẩy sản phẩm hiện có."
],
"explanation": "Các bước gồm: hiểu thị trường và nhu cầu khách hàng; thiết kế chiến lược hướng đến giá trị khách hàng; xây dựng chương trình marketing tích hợp (4P); gắn kết khách hàng và xây dựng quan hệ có lợi; cuối cùng là thu nhận giá trị từ khách hàng."
}
},
{
"id": "E4-Q2",
"exam": 4,
"no": 2,
"chapter": "1",
"answer": "B",
"en": {
"question": "A life-insurance company concentrates all its resources on recruiting thousands of agents, training aggressive deal-closing skills and imposing weekly sales quotas, instead of studying customers' real needs. Which marketing management philosophy is it following?",
"options": [
"The Production Concept.",
"The Selling Concept.",
"The Marketing Concept.",
"The Societal Marketing Concept."
],
"explanation": "The selling concept starts from the factory, focuses on existing products and relies on aggressive selling and promotion."
},
"vi": {
"question": "Một công ty bảo hiểm nhân thọ dồn toàn bộ nguồn lực vào tuyển hàng nghìn đại lý, đào tạo kỹ năng chốt đơn hung hăng và áp chỉ tiêu doanh số hằng tuần, thay vì nghiên cứu nhu cầu thực của khách hàng. Công ty đang theo triết lý quản trị marketing nào?",
"options": [
"Quan điểm sản xuất.",
"Quan điểm bán hàng.",
"Quan điểm marketing.",
"Quan điểm marketing xã hội."
],
"explanation": "Quan điểm bán hàng bắt đầu từ nhà máy, tập trung vào sản phẩm hiện có và dựa vào bán hàng, khuyến mãi mạnh tay."
}
},
{
"id": "E4-Q3",
"exam": 4,
"no": 3,
"chapter": "1",
"answer": "B",
"en": {
"question": "Figure 1.3 contrasts the Selling Concept with the Marketing Concept. Which description of the two is correct?",
"options": [
"Selling focuses on society's long-run welfare, while marketing focuses on aggressive promotion and hard selling.",
"Selling: inside-out, starting from the factory and existing products, profits through sales volume. Marketing: outside-in, starting from a well-defined market and customer needs, profits through customer value and satisfaction.",
"Both start from the factory; the only difference is that the marketing concept spends more on advertising.",
"Selling: outside-in, starting from customer needs. Marketing: inside-out, starting from the factory and existing products."
],
"explanation": "The selling concept takes an inside-out view (factory, existing products, selling and promoting, profits through sales volume). The marketing concept takes an outside-in view (market, customer needs, integrated marketing, profits through customer relationships)."
},
"vi": {
"question": "Hình 1.3 so sánh Quan điểm bán hàng với Quan điểm marketing. Mô tả nào về hai quan điểm là đúng?",
"options": [
"Bán hàng tập trung vào phúc lợi lâu dài của xã hội, còn marketing tập trung vào khuyến mãi mạnh và bán hàng ép buộc.",
"Bán hàng: từ trong ra ngoài, bắt đầu từ nhà máy và sản phẩm hiện có, lợi nhuận qua doanh số. Marketing: từ ngoài vào trong, bắt đầu từ thị trường xác định rõ và nhu cầu khách hàng, lợi nhuận qua giá trị và sự hài lòng của khách hàng.",
"Cả hai đều bắt đầu từ nhà máy; khác biệt duy nhất là quan điểm marketing chi nhiều hơn cho quảng cáo.",
"Bán hàng: từ ngoài vào trong, bắt đầu từ nhu cầu khách hàng. Marketing: từ trong ra ngoài, bắt đầu từ nhà máy và sản phẩm hiện có."
],
"explanation": "Quan điểm bán hàng nhìn từ trong ra ngoài (nhà máy, sản phẩm hiện có, bán và khuyến mãi, lợi nhuận qua doanh số). Quan điểm marketing nhìn từ ngoài vào trong (thị trường, nhu cầu khách hàng, marketing tích hợp, lợi nhuận qua quan hệ khách hàng)."
}
},
{
"id": "E4-Q4",
"exam": 4,
"no": 4,
"chapter": "1",
"answer": "C",
"en": {
"question": "In the Customer Relationship Groups matrix, what characterizes the 'Barnacles' group, and how should the company handle it?",
"options": [
"No loyalty and low profit; invest no resources at all.",
"High profit but short-term loyalty; maximize immediate profit, then stop investing.",
"Long-term loyalty but very low profitability; find ways to raise spending, or cut ties if the cost to serve exceeds revenue.",
"Both high profit and long-term loyalty; the most valuable asset, to be retained at all costs."
],
"explanation": "Barnacles are loyal but barely profitable (e.g., small-balance bank customers who visit tellers weekly)."
},
"vi": {
"question": "Trong ma trận Nhóm quan hệ khách hàng, nhóm 'Barnacles' (con hà bám) có đặc điểm gì và công ty nên xử lý thế nào?",
"options": [
"Không trung thành và lợi nhuận thấp; không đầu tư nguồn lực nào.",
"Lợi nhuận cao nhưng trung thành ngắn hạn; tối đa hóa lợi nhuận tức thì rồi ngừng đầu tư.",
"Trung thành lâu dài nhưng khả năng sinh lời rất thấp; tìm cách tăng chi tiêu của họ, hoặc cắt quan hệ nếu chi phí phục vụ vượt doanh thu.",
"Vừa lợi nhuận cao vừa trung thành lâu dài; tài sản quý nhất, phải giữ bằng mọi giá."
],
"explanation": "Barnacles trung thành nhưng hầu như không sinh lời (ví dụ khách hàng ngân hàng số dư nhỏ nhưng ra quầy giao dịch hằng tuần)."
}
},
{
"id": "E4-Q5",
"exam": 4,
"no": 5,
"chapter": "2",
"answer": "D",
"en": {
"question": "During an economic downturn, consumers adopt a frugal, back-to-basics spending pattern, and a large retailer responds by stressing the 'pay less' side of its value proposition. Which macroenvironmental force does this illustrate?",
"options": [
"The natural environment: shortages of raw materials and rising pollution.",
"The cultural environment: core beliefs passed on from parents to children.",
"The demographic environment: changes in population age structure.",
"The economic environment: factors that affect consumer purchasing power and spending patterns."
],
"explanation": "The economic environment consists of factors such as income, prices, savings and credit that affect purchasing power and spending. When buyers become frugal, marketers emphasize value for money."
},
"vi": {
"question": "Trong thời kỳ suy thoái kinh tế, người tiêu dùng chuyển sang chi tiêu tằn tiện, quay về những thứ cơ bản, và một nhà bán lẻ lớn đáp lại bằng cách nhấn mạnh vế 'trả ít hơn' trong tuyên bố giá trị. Điều này minh họa lực lượng vĩ mô nào?",
"options": [
"Môi trường tự nhiên: thiếu hụt nguyên liệu và ô nhiễm gia tăng.",
"Môi trường văn hóa: niềm tin cốt lõi truyền từ cha mẹ sang con cái.",
"Môi trường nhân khẩu học: thay đổi cơ cấu tuổi dân số.",
"Môi trường kinh tế: các yếu tố ảnh hưởng đến sức mua và cách chi tiêu của người tiêu dùng."
],
"explanation": "Môi trường kinh tế gồm các yếu tố như thu nhập, giá cả, tiết kiệm và tín dụng ảnh hưởng đến sức mua và chi tiêu. Khi người mua trở nên tằn tiện, marketer nhấn mạnh giá trị tương xứng đồng tiền."
}
},
{
"id": "E4-Q6",
"exam": 4,
"no": 6,
"chapter": "2",
"answer": "C",
"en": {
"question": "Why is relying only on 'Internal databases' NOT enough for effective long-term strategic marketing decisions?",
"options": [
"Because internal data has no accuracy at all and is the most expensive to collect.",
"Because internal data violates laws on protecting customers' personal information.",
"Because internal data is usually collected for accounting or operating purposes, reflects past behavior and can quickly become outdated amid external market changes.",
"Because internal data only gives information about competitors and none about customers."
],
"explanation": "Internal data is cheap and quick to access but is created for daily operations and often lacks forward-looking, external insight."
},
"vi": {
"question": "Vì sao chỉ dựa vào 'Cơ sở dữ liệu nội bộ' là KHÔNG đủ cho các quyết định marketing chiến lược dài hạn hiệu quả?",
"options": [
"Vì dữ liệu nội bộ hoàn toàn không chính xác và tốn kém nhất để thu thập.",
"Vì dữ liệu nội bộ vi phạm luật bảo vệ thông tin cá nhân khách hàng.",
"Vì dữ liệu nội bộ thường được thu thập cho mục đích kế toán hay vận hành, phản ánh hành vi quá khứ và có thể nhanh chóng lỗi thời trước những thay đổi của thị trường bên ngoài.",
"Vì dữ liệu nội bộ chỉ cho thông tin về đối thủ mà không có gì về khách hàng."
],
"explanation": "Dữ liệu nội bộ rẻ và truy cập nhanh nhưng được tạo ra cho vận hành hằng ngày, thường thiếu góc nhìn hướng tới tương lai và bên ngoài."
}
},
{
"id": "E4-Q7",
"exam": 4,
"no": 7,
"chapter": "2",
"answer": "D",
"en": {
"question": "The North Face runs a program called 'Clothes the Loop' that collects used clothing for reuse and recycling. Which macroenvironmental force and trend best explain programs like this?",
"options": [
"The demographic environment: increasing population diversity and geographic shifts.",
"The technological environment: the most dramatic force, creating new products and opportunities.",
"The political environment: legislation that protects companies from one another.",
"The natural environment: shortages of raw materials, increased pollution and government intervention push firms toward environmental sustainability."
],
"explanation": "The natural environment covers natural resources needed as inputs or affected by marketing. Its trends include raw-material shortages, pollution, government intervention and strategies that support environmental sustainability."
},
"vi": {
"question": "The North Face có chương trình 'Clothes the Loop' thu gom quần áo cũ để tái sử dụng và tái chế. Lực lượng vĩ mô và xu hướng nào giải thích rõ nhất những chương trình như vậy?",
"options": [
"Môi trường nhân khẩu học: dân số ngày càng đa dạng và dịch chuyển địa lý.",
"Môi trường công nghệ: lực lượng biến động mạnh nhất, tạo ra sản phẩm và cơ hội mới.",
"Môi trường chính trị: luật bảo vệ các công ty khỏi nhau.",
"Môi trường tự nhiên: thiếu hụt nguyên liệu, ô nhiễm gia tăng và sự can thiệp của chính phủ thúc đẩy doanh nghiệp hướng tới bền vững môi trường."
],
"explanation": "Môi trường tự nhiên gồm tài nguyên thiên nhiên cần làm đầu vào hoặc bị ảnh hưởng bởi marketing. Các xu hướng gồm thiếu hụt nguyên liệu, ô nhiễm, can thiệp của chính phủ và chiến lược hỗ trợ bền vững môi trường."
}
},
{
"id": "E4-Q8",
"exam": 4,
"no": 8,
"chapter": "2",
"answer": "B",
"en": {
"question": "Kotler distinguishes core beliefs from secondary beliefs. Which of the following is a SECONDARY belief that marketers have a realistic chance to change?",
"options": [
"People should work hard to earn a living.",
"People should get married early in life.",
"People should get married.",
"Children should respect their parents."
],
"explanation": "Core beliefs are persistent, passed from parents to children and reinforced by schools, churches, businesses and government; marketers have little chance of changing them. Secondary beliefs, such as when to marry, are more open to change."
},
"vi": {
"question": "Kotler phân biệt niềm tin cốt lõi với niềm tin thứ yếu. Điều nào sau đây là niềm tin THỨ YẾU mà marketer có cơ hội thực tế để thay đổi?",
"options": [
"Con người nên làm việc chăm chỉ để kiếm sống.",
"Con người nên kết hôn sớm.",
"Con người nên kết hôn.",
"Con cái nên kính trọng cha mẹ."
],
"explanation": "Niềm tin cốt lõi bền vững, truyền từ cha mẹ sang con cái và được trường học, nhà thờ, doanh nghiệp, chính phủ củng cố; marketer khó thay đổi được. Niềm tin thứ yếu, như kết hôn khi nào, dễ thay đổi hơn."
}
},
{
"id": "E4-Q9",
"exam": 4,
"no": 9,
"chapter": "3",
"answer": "C",
"en": {
"question": "In the Buyer's Black Box model, which two core components lie inside the black box?",
"options": [
"Marketing stimuli (4Ps) and economic and technological environmental stimuli.",
"Company sales and market share.",
"Buyer characteristics and the buyer decision process.",
"Repeat-purchase behavior and brand-loyal attitudes."
],
"explanation": "The model runs: stimuli, then the buyer's black box (characteristics and decision process), then buyer responses."
},
"vi": {
"question": "Trong mô hình Hộp đen người mua, hai thành phần cốt lõi nào nằm bên trong hộp đen?",
"options": [
"Các tác nhân marketing (4P) và các tác nhân môi trường kinh tế, công nghệ.",
"Doanh số và thị phần của công ty.",
"Đặc điểm người mua và tiến trình quyết định của người mua.",
"Hành vi mua lặp lại và thái độ trung thành thương hiệu."
],
"explanation": "Mô hình đi theo thứ tự: các tác nhân kích thích, rồi hộp đen người mua (đặc điểm và tiến trình quyết định), rồi phản ứng của người mua."
}
},
{
"id": "E4-Q10",
"exam": 4,
"no": 10,
"chapter": "3",
"answer": "D",
"en": {
"question": "A consumer tends to notice and remember only advertising messages that support existing beliefs and to forget contrary information entirely. Which psychological process is this?",
"options": [
"Freudian unconscious motivation.",
"Selective distortion.",
"Selective attention.",
"Selective retention."
],
"explanation": "Perception involves selective attention (filtering stimuli), selective distortion (twisting information) and selective retention (remembering what supports one's beliefs)."
},
"vi": {
"question": "Một người tiêu dùng có xu hướng chỉ chú ý và ghi nhớ các thông điệp quảng cáo ủng hộ niềm tin sẵn có và quên hẳn thông tin trái chiều. Đây là quá trình tâm lý nào?",
"options": [
"Động cơ vô thức theo Freud.",
"Bóp méo có chọn lọc.",
"Chú ý có chọn lọc.",
"Ghi nhớ có chọn lọc."
],
"explanation": "Nhận thức gồm chú ý có chọn lọc (lọc tác nhân kích thích), bóp méo có chọn lọc (diễn giải lệch thông tin) và ghi nhớ có chọn lọc (nhớ những gì ủng hộ niềm tin của mình)."
}
},
{
"id": "E4-Q11",
"exam": 4,
"no": 11,
"chapter": "3",
"answer": "A",
"en": {
"question": "According to Kotler, what determines whether a buyer is satisfied or dissatisfied after a purchase, and what does this imply for sellers?",
"options": [
"The gap between the consumer's expectations and the product's perceived performance; sellers should promise only what they can deliver, then aim to delight.",
"The number of brands considered; sellers should reduce the choices available.",
"The amount of advertising seen before purchase; sellers should simply advertise more.",
"The price paid compared with competitors' prices; sellers should always be the cheapest."
],
"explanation": "If performance falls short of expectations the consumer is disappointed; if it meets them, satisfied; if it exceeds them, delighted. Over-promising widens the gap, so marketers should make promises they can keep."
},
"vi": {
"question": "Theo Kotler, điều gì quyết định người mua hài lòng hay không hài lòng sau khi mua, và điều này hàm ý gì cho người bán?",
"options": [
"Khoảng cách giữa kỳ vọng của người tiêu dùng và hiệu năng cảm nhận của sản phẩm; người bán chỉ nên hứa những gì làm được, rồi hướng tới làm khách hàng vui sướng.",
"Số thương hiệu được cân nhắc; người bán nên giảm số lựa chọn có sẵn.",
"Lượng quảng cáo đã xem trước khi mua; người bán chỉ cần quảng cáo nhiều hơn.",
"Giá đã trả so với giá của đối thủ; người bán luôn phải rẻ nhất."
],
"explanation": "Nếu hiệu năng thấp hơn kỳ vọng, người tiêu dùng thất vọng; bằng kỳ vọng thì hài lòng; vượt kỳ vọng thì vui sướng. Hứa quá mức làm khoảng cách nới rộng, nên marketer chỉ nên hứa những gì giữ được."
}
},
{
"id": "E4-Q12",
"exam": 4,
"no": 12,
"chapter": "3",
"answer": "D",
"en": {
"question": "A newly promoted bank branch director buys a premium suit and books business-class flights for conferences, saying his position requires it. Which social factor of buyer behavior does this best reflect?",
"options": [
"Subculture: shared values based on common life experiences.",
"Learning: changes in behavior arising from drives, cues and reinforcement.",
"Selective retention: remembering only the good points of a favored brand.",
"Roles and status: people choose products appropriate to their roles and that communicate their status in society."
],
"explanation": "A person's position in each group can be defined by role and status. People often choose products that communicate their role and status, and family remains the most important consumer-buying organization in society."
},
"vi": {
"question": "Một giám đốc chi nhánh ngân hàng mới được thăng chức mua bộ vest cao cấp và đặt vé hạng thương gia khi đi hội nghị, nói rằng vị trí của mình đòi hỏi vậy. Điều này phản ánh rõ nhất yếu tố xã hội nào của hành vi người mua?",
"options": [
"Nhánh văn hóa: giá trị chung dựa trên trải nghiệm sống chung.",
"Học hỏi: thay đổi hành vi xuất phát từ thôi thúc, gợi ý và củng cố.",
"Ghi nhớ có chọn lọc: chỉ nhớ điểm tốt của thương hiệu ưa thích.",
"Vai trò và địa vị: con người chọn sản phẩm phù hợp với vai trò và thể hiện địa vị của mình trong xã hội."
],
"explanation": "Vị trí của một người trong mỗi nhóm được xác định bởi vai trò và địa vị. Con người thường chọn sản phẩm thể hiện vai trò và địa vị của mình, và gia đình vẫn là tổ chức mua tiêu dùng quan trọng nhất trong xã hội."
}
},
{
"id": "E4-Q13",
"exam": 4,
"no": 13,
"chapter": "3",
"answer": "D",
"en": {
"question": "A consumer plans to buy a Dell laptop after carefully researching specifications. Just before ordering, he reads sharp negative feedback from a respected tech expert on a forum and hears a close colleague advise choosing a MacBook. Which factor intervened between 'purchase intention' and 'purchase decision'?",
"options": [
"Unexpected situational factors.",
"A decline in Maslow's hierarchy of needs.",
"A sudden change in personal physiological drives.",
"Attitudes of others."
],
"explanation": "Two factors can intervene between intention and action: attitudes of others and unexpected situational factors."
},
"vi": {
"question": "Một người tiêu dùng dự định mua laptop Dell sau khi nghiên cứu kỹ thông số. Ngay trước khi đặt hàng, anh đọc phản hồi tiêu cực gay gắt của một chuyên gia công nghệ uy tín trên diễn đàn và nghe đồng nghiệp thân khuyên chọn MacBook. Yếu tố nào đã xen vào giữa 'ý định mua' và 'quyết định mua'?",
"options": [
"Các yếu tố tình huống bất ngờ.",
"Sự suy giảm trong tháp nhu cầu Maslow.",
"Sự thay đổi đột ngột của thôi thúc sinh lý cá nhân.",
"Thái độ của người khác."
],
"explanation": "Hai yếu tố có thể xen vào giữa ý định và hành động: thái độ của người khác và các yếu tố tình huống bất ngờ."
}
},
{
"id": "E4-Q14",
"exam": 4,
"no": 14,
"chapter": "3",
"answer": "C",
"en": {
"question": "In the Diffusion of Innovations, how does the 'Early Mainstream' group fundamentally differ from the 'Early Adopters' group?",
"options": [
"Early Mainstream represents the first 2.5% of buyers; Early Adopters represents the next 34%.",
"Early Mainstream are risk-takers who try risky things; Early Adopters are skeptical and highly conservative.",
"Early Adopters are opinion leaders who adopt new technology on its innovative value; Early Mainstream are rarely opinion leaders and adopt only after others have proven it in practice.",
"Early Mainstream buys only when the product has entered the decline stage."
],
"explanation": "Rogers' groups: Innovators 2.5%, Early Adopters 13.5% (opinion leaders), Early Mainstream 34% (deliberate, wait for proof)."
},
"vi": {
"question": "Trong lý thuyết Lan tỏa đổi mới, nhóm 'Số đông sớm' (Early Mainstream) khác cơ bản với nhóm 'Người chấp nhận sớm' (Early Adopters) như thế nào?",
"options": [
"Số đông sớm là 2,5% người mua đầu tiên; Người chấp nhận sớm là 34% tiếp theo.",
"Số đông sớm là người dám liều, thử những thứ rủi ro; Người chấp nhận sớm hoài nghi và rất bảo thủ.",
"Người chấp nhận sớm là người dẫn dắt dư luận, chấp nhận công nghệ mới vì giá trị đổi mới; Số đông sớm hiếm khi là người dẫn dắt dư luận và chỉ chấp nhận sau khi người khác đã chứng minh trong thực tế.",
"Số đông sớm chỉ mua khi sản phẩm đã vào giai đoạn suy thoái."
],
"explanation": "Các nhóm của Rogers: Người đổi mới 2,5%, Người chấp nhận sớm 13,5% (người dẫn dắt dư luận), Số đông sớm 34% (thận trọng, chờ bằng chứng)."
}
},
{
"id": "E4-Q15",
"exam": 4,
"no": 15,
"chapter": "3",
"answer": "D",
"en": {
"question": "A consumer who buys cookies frequently switches brands from Oreo to Danisa to Cosy, not out of dissatisfaction but just to experience new tastes. What is the most appropriate marketing strategy for the MARKET-LEADING brand in this situation?",
"options": [
"Cut the marketing budget because consumers will switch brands anyway.",
"Cut the price below production cost to eliminate all small competitors.",
"Offer many deep discount coupons and encourage free trials to lure competitors' customers.",
"Dominate supermarket shelf space, never run out of stock and run frequent reminder ads to reinforce habitual buying behavior."
],
"explanation": "In variety-seeking, the leader encourages habitual buying through shelf dominance, availability and reminder advertising; challengers use deals and free samples."
},
"vi": {
"question": "Một người tiêu dùng mua bánh quy thường xuyên đổi thương hiệu từ Oreo sang Danisa rồi Cosy, không phải vì không hài lòng mà chỉ để trải nghiệm vị mới. Chiến lược marketing phù hợp nhất cho thương hiệu DẪN ĐẦU THỊ TRƯỜNG trong tình huống này là gì?",
"options": [
"Cắt ngân sách marketing vì người tiêu dùng đằng nào cũng đổi thương hiệu.",
"Giảm giá dưới giá thành để loại bỏ mọi đối thủ nhỏ.",
"Phát nhiều phiếu giảm giá sâu và khuyến khích dùng thử miễn phí để lôi kéo khách của đối thủ.",
"Chiếm lĩnh kệ hàng siêu thị, không bao giờ để hết hàng và quảng cáo nhắc nhớ thường xuyên để củng cố hành vi mua theo thói quen."
],
"explanation": "Trong hành vi tìm kiếm sự đa dạng, thương hiệu dẫn đầu khuyến khích mua theo thói quen bằng cách chiếm kệ, luôn có hàng và quảng cáo nhắc nhớ; thương hiệu thách thức dùng ưu đãi và mẫu thử miễn phí."
}
},
{
"id": "E4-Q16",
"exam": 4,
"no": 16,
"chapter": "3",
"answer": "D",
"en": {
"question": "Which characteristic of a new product reflects 'the degree to which the results or benefits of using the product can be clearly seen or described to others', thereby speeding its spread?",
"options": [
"Divisibility / Trialability.",
"Compatibility.",
"Complexity.",
"Communicability / Observability."
],
"explanation": "The five characteristics are relative advantage, compatibility, complexity, trialability and observability (communicability)."
},
"vi": {
"question": "Đặc tính nào của sản phẩm mới phản ánh 'mức độ mà kết quả hoặc lợi ích của việc sử dụng sản phẩm có thể được nhìn thấy rõ hoặc mô tả cho người khác', từ đó giúp lan tỏa nhanh hơn?",
"options": [
"Khả năng chia nhỏ / Khả năng dùng thử.",
"Khả năng tương thích.",
"Độ phức tạp.",
"Khả năng truyền đạt / Khả năng quan sát."
],
"explanation": "Năm đặc tính là lợi thế tương đối, khả năng tương thích, độ phức tạp, khả năng dùng thử và khả năng quan sát (truyền đạt)."
}
},
{
"id": "E4-Q17",
"exam": 4,
"no": 17,
"chapter": "4",
"answer": "B",
"en": {
"question": "A brand discovers a promising segment of young consumers in remote mountain villages, but no distribution channel or media vehicle can reach and serve them effectively. Which requirement for effective segmentation does this segment fail?",
"options": [
"Measurable.",
"Accessible.",
"Substantial.",
"Differentiable."
],
"explanation": "Accessible means the segment can be effectively reached and served. A segment the firm cannot reach through channels or media is not useful, however attractive it looks."
},
"vi": {
"question": "Một thương hiệu phát hiện một phân khúc đầy hứa hẹn gồm người tiêu dùng trẻ ở các bản làng miền núi xa xôi, nhưng không có kênh phân phối hay phương tiện truyền thông nào tiếp cận và phục vụ họ hiệu quả. Phân khúc này không đạt yêu cầu nào của phân khúc hiệu quả?",
"options": [
"Đo lường được.",
"Tiếp cận được.",
"Đủ lớn.",
"Khác biệt được."
],
"explanation": "Tiếp cận được nghĩa là phân khúc có thể được tiếp cận và phục vụ hiệu quả. Phân khúc mà doanh nghiệp không tiếp cận được qua kênh hay phương tiện truyền thông thì không hữu ích, dù trông hấp dẫn đến đâu."
}
},
{
"id": "E4-Q18",
"exam": 4,
"no": 18,
"chapter": "4",
"answer": "A",
"en": {
"question": "What is the fundamental difference between 'Differentiated (segmented) marketing' and 'Concentrated (niche) marketing'?",
"options": [
"Differentiated marketing targets several segments with separate 4P programs for each; concentrated marketing seeks a large share of one or a few specialized niche segments.",
"Concentrated marketing always costs more to manage than differentiated marketing.",
"Differentiated marketing applies only to startups with very limited capital.",
"Differentiated marketing targets the whole market with one message; concentrated marketing targets individuals."
],
"explanation": "Undifferentiated: one offer for the whole market; differentiated: separate programs for several segments; concentrated: a large share of a niche."
},
"vi": {
"question": "Khác biệt cơ bản giữa 'Marketing phân biệt (theo phân khúc)' và 'Marketing tập trung (ngách)' là gì?",
"options": [
"Marketing phân biệt nhắm nhiều phân khúc với chương trình 4P riêng cho từng phân khúc; marketing tập trung tìm thị phần lớn trong một hoặc vài phân khúc ngách chuyên biệt.",
"Marketing tập trung luôn tốn chi phí quản lý hơn marketing phân biệt.",
"Marketing phân biệt chỉ áp dụng cho start-up có vốn rất hạn chế.",
"Marketing phân biệt nhắm toàn thị trường với một thông điệp; marketing tập trung nhắm từng cá nhân."
],
"explanation": "Không phân biệt: một sản phẩm cho toàn thị trường; phân biệt: chương trình riêng cho nhiều phân khúc; tập trung: thị phần lớn trong một thị trường ngách."
}
},
{
"id": "E4-Q19",
"exam": 4,
"no": 19,
"chapter": "4",
"answer": "A",
"en": {
"question": "Meta owns four social platforms: Facebook (multigenerational friend connection), Instagram (artistic photo sharing for young people), WhatsApp (encrypted messaging for work and personal use) and Messenger. Meta's target-market strategy is:",
"options": [
"Differentiated marketing.",
"Undifferentiated marketing.",
"Niche marketing.",
"Individual marketing per user."
],
"explanation": "Meta identifies segments with different social-communication needs and designs a separate platform for each."
},
"vi": {
"question": "Meta sở hữu bốn nền tảng mạng xã hội: Facebook (kết nối bạn bè đa thế hệ), Instagram (chia sẻ ảnh nghệ thuật cho giới trẻ), WhatsApp (nhắn tin mã hóa cho công việc và cá nhân) và Messenger. Chiến lược thị trường mục tiêu của Meta là:",
"options": [
"Marketing phân biệt.",
"Marketing không phân biệt.",
"Marketing ngách.",
"Marketing cá nhân cho từng người dùng."
],
"explanation": "Meta xác định các phân khúc có nhu cầu giao tiếp xã hội khác nhau và thiết kế nền tảng riêng cho từng phân khúc."
}
},
{
"id": "E4-Q20",
"exam": 4,
"no": 20,
"chapter": "4",
"answer": "B",
"en": {
"question": "Singapore Airlines is famous for carefully selecting and training its flight attendants, who have become a core part of the brand's appeal. Which line of differentiation is this?",
"options": [
"Channel differentiation.",
"People differentiation.",
"Image differentiation.",
"Product differentiation."
],
"explanation": "Firms can differentiate along product, services, channels, people and image. People differentiation means hiring and training better people than competitors."
},
"vi": {
"question": "Singapore Airlines nổi tiếng với việc tuyển chọn và đào tạo tiếp viên kỹ lưỡng, những người đã trở thành một phần cốt lõi trong sức hút của thương hiệu. Đây là hướng khác biệt hóa nào?",
"options": [
"Khác biệt hóa kênh.",
"Khác biệt hóa con người.",
"Khác biệt hóa hình ảnh.",
"Khác biệt hóa sản phẩm."
],
"explanation": "Doanh nghiệp có thể khác biệt hóa theo sản phẩm, dịch vụ, kênh, con người và hình ảnh. Khác biệt hóa con người là tuyển và đào tạo nhân sự tốt hơn đối thủ."
}
},
{
"id": "E4-Q21",
"exam": 4,
"no": 21,
"chapter": "4",
"answer": "C",
"en": {
"question": "In the matrix of 5 value propositions, why is 'Less for much less' extremely successful for retailers such as discount stores or low-cost airlines like Vietjet Air and Southwest Airlines?",
"options": [
"Because firms dump below cost to monopolize the market.",
"Because the cost of serving a low-price service is always higher than a premium one.",
"Because many customer segments need only the core basic function and are willing to give up luxury extras in exchange for the lowest possible price.",
"Because customers always prioritize the highest quality regardless of price."
],
"explanation": "'Less for much less' serves customers who do not need or cannot afford extras (no hot meals, no free checked baggage)."
},
"vi": {
"question": "Trong ma trận 5 tuyên bố giá trị, vì sao 'Ít hơn mà rẻ hơn nhiều' (Less for much less) cực kỳ thành công với các nhà bán lẻ như cửa hàng giảm giá hay hãng bay giá rẻ như Vietjet Air và Southwest Airlines?",
"options": [
"Vì doanh nghiệp bán phá giá dưới giá thành để độc chiếm thị trường.",
"Vì chi phí phục vụ dịch vụ giá rẻ luôn cao hơn dịch vụ cao cấp.",
"Vì nhiều phân khúc khách hàng chỉ cần chức năng cơ bản cốt lõi và sẵn sàng bỏ qua các tiện ích xa xỉ để đổi lấy mức giá thấp nhất có thể.",
"Vì khách hàng luôn ưu tiên chất lượng cao nhất bất kể giá."
],
"explanation": "'Ít hơn mà rẻ hơn nhiều' phục vụ khách hàng không cần hoặc không đủ khả năng chi trả cho tiện ích thêm (không suất ăn nóng, không hành lý ký gửi miễn phí)."
}
},
{
"id": "E4-Q22",
"exam": 4,
"no": 22,
"chapter": "4",
"answer": "C",
"en": {
"question": "In analyzing competitive position, how does the core strategy of a 'Market Challenger' differ from that of a 'Market Follower'?",
"options": [
"A challenger competes only through price cuts.",
"A challenger always has a larger market share than the leader.",
"A challenger actively attacks the leader to seize market share; a follower learns from the leader's successful model but avoids head-on conflict to keep a stable share.",
"A follower always concentrates on niches the leader ignores."
],
"explanation": "Kotler: leaders expand and defend the market; challengers attack the leader or others; followers imitate and avoid confrontation; nichers specialize."
},
"vi": {
"question": "Khi phân tích vị thế cạnh tranh, chiến lược cốt lõi của 'Người thách thức thị trường' khác với 'Người theo sau thị trường' như thế nào?",
"options": [
"Người thách thức chỉ cạnh tranh bằng giảm giá.",
"Người thách thức luôn có thị phần lớn hơn người dẫn đầu.",
"Người thách thức chủ động tấn công người dẫn đầu để giành thị phần; người theo sau học hỏi mô hình thành công của người dẫn đầu nhưng tránh đối đầu trực diện để giữ thị phần ổn định.",
"Người theo sau luôn tập trung vào các thị trường ngách mà người dẫn đầu bỏ qua."
],
"explanation": "Kotler: người dẫn đầu mở rộng và bảo vệ thị trường; người thách thức tấn công người dẫn đầu hoặc đối thủ khác; người theo sau bắt chước và tránh đối đầu; người lấp chỗ trống chuyên môn hóa."
}
},
{
"id": "E4-Q23",
"exam": 4,
"no": 23,
"chapter": "4",
"answer": "A",
"en": {
"question": "A bank designs separate account packages for new graduates, young parents with children and retirees. Which segmentation basis is it applying?",
"options": [
"Demographic segmentation by age and life-cycle stage.",
"Geographic segmentation by region.",
"Psychographic segmentation by personality.",
"Behavioral segmentation by usage rate."
],
"explanation": "Demographic segmentation uses variables such as age, life-cycle stage, gender, income, occupation, education and generation. Needs change as people move through life stages."
},
"vi": {
"question": "Một ngân hàng thiết kế các gói tài khoản riêng cho sinh viên mới tốt nghiệp, bố mẹ trẻ có con nhỏ và người về hưu. Ngân hàng đang áp dụng cơ sở phân khúc nào?",
"options": [
"Phân khúc nhân khẩu học theo tuổi và giai đoạn vòng đời.",
"Phân khúc địa lý theo vùng.",
"Phân khúc tâm lý theo tính cách.",
"Phân khúc hành vi theo mức độ sử dụng."
],
"explanation": "Phân khúc nhân khẩu học dùng các biến như tuổi, giai đoạn vòng đời, giới tính, thu nhập, nghề nghiệp, học vấn và thế hệ. Nhu cầu thay đổi khi con người chuyển qua các giai đoạn cuộc đời."
}
},
{
"id": "E4-Q24",
"exam": 4,
"no": 24,
"chapter": "4",
"answer": "C",
"en": {
"question": "An energy-drink company segments its consumer market into 'high-intensity athletes', 'students pulling all-nighters before exams' and 'long-haul drivers'. Which main segmentation basis is it applying?",
"options": [
"Geographic segmentation.",
"Demographic segmentation.",
"Behavioral segmentation: occasions and benefits sought.",
"Pure social-class segmentation."
],
"explanation": "Behavioral segmentation divides buyers by knowledge, attitudes, use or response; sport, study and driving describe usage occasions and benefits sought."
},
"vi": {
"question": "Một công ty nước tăng lực phân khúc thị trường tiêu dùng thành 'vận động viên cường độ cao', 'sinh viên thức trắng ôn thi' và 'tài xế đường dài'. Công ty đang áp dụng cơ sở phân khúc chính nào?",
"options": [
"Phân khúc địa lý.",
"Phân khúc nhân khẩu học.",
"Phân khúc hành vi: dịp sử dụng và lợi ích tìm kiếm.",
"Phân khúc thuần túy theo tầng lớp xã hội."
],
"explanation": "Phân khúc hành vi chia người mua theo hiểu biết, thái độ, cách sử dụng hoặc phản ứng; thể thao, học tập và lái xe mô tả dịp sử dụng và lợi ích tìm kiếm."
}
},
{
"id": "E4-Q25",
"exam": 4,
"no": 25,
"chapter": "4",
"answer": "A",
"en": {
"question": "When a company chooses a positioning strategy, which criterion confirms that a 'Point of Difference' (POD) is truly worth investing in?",
"options": [
"The difference delivers real value to the target customers, is distinctive, hard for rivals to copy and profitable for the company.",
"The difference exists only on the packaging, not in product features.",
"The cost of creating the difference is higher than any rival's.",
"The difference is entirely novel, but current customers have no need to use it."
],
"explanation": "A worthwhile difference is important, distinctive, superior, communicable, preemptive, affordable and profitable."
},
"vi": {
"question": "Khi công ty chọn chiến lược định vị, tiêu chí nào xác nhận một 'Điểm khác biệt' (POD) thực sự đáng đầu tư?",
"options": [
"Điểm khác biệt mang lại giá trị thực cho khách hàng mục tiêu, nổi bật, khó bị đối thủ sao chép và có lợi nhuận cho công ty.",
"Điểm khác biệt chỉ nằm trên bao bì, không ở tính năng sản phẩm.",
"Chi phí tạo ra điểm khác biệt cao hơn mọi đối thủ.",
"Điểm khác biệt hoàn toàn mới lạ, nhưng khách hàng hiện tại không có nhu cầu dùng."
],
"explanation": "Một điểm khác biệt đáng giá phải quan trọng, nổi bật, vượt trội, truyền đạt được, đi trước, vừa khả năng chi trả và có lợi nhuận."
}
},
{
"id": "E4-Q26",
"exam": 4,
"no": 26,
"chapter": "5",
"answer": "B",
"en": {
"question": "For a plastics factory, an injection-moulding machine and a can of machine lubricant belong to which industrial product groups, respectively?",
"options": [
"Capital item; materials and parts.",
"Capital item; supplies and services.",
"Materials and parts; capital item.",
"Supplies and services; materials and parts."
],
"explanation": "Industrial products are bought for further processing or for running a business. Capital items aid production (installations, equipment); supplies and services include operating supplies such as lubricants. The same item can be consumer or industrial depending on purpose."
},
"vi": {
"question": "Với một nhà máy nhựa, máy ép phun và một can dầu bôi trơn máy lần lượt thuộc nhóm sản phẩm công nghiệp nào?",
"options": [
"Tư liệu sản xuất (capital item); nguyên vật liệu và phụ tùng.",
"Tư liệu sản xuất; vật tư và dịch vụ.",
"Nguyên vật liệu và phụ tùng; tư liệu sản xuất.",
"Vật tư và dịch vụ; nguyên vật liệu và phụ tùng."
],
"explanation": "Sản phẩm công nghiệp được mua để chế biến tiếp hoặc phục vụ hoạt động kinh doanh. Tư liệu sản xuất hỗ trợ sản xuất (công trình lắp đặt, thiết bị); vật tư và dịch vụ gồm vật tư vận hành như dầu bôi trơn. Cùng một món có thể là hàng tiêu dùng hay hàng công nghiệp tùy mục đích."
}
},
{
"id": "E4-Q27",
"exam": 4,
"no": 27,
"chapter": "5",
"answer": "A",
"en": {
"question": "Why does marketing 'services' require combining all three types of marketing: external, internal and interactive?",
"options": [
"Because services are intangible, variable and inseparable; perceived service quality depends directly on the capability and satisfaction of front-line employees interacting with customers.",
"Because service marketing costs are always higher than the production costs of tangible goods.",
"Because service marketing may not use traditional advertising tools.",
"Because service customers never compare prices before deciding to buy."
],
"explanation": "The service triangle: external (company's promise), internal (training and motivating staff) and interactive (employee delivers the promise)."
},
"vi": {
"question": "Vì sao marketing 'dịch vụ' đòi hỏi kết hợp cả ba loại marketing: bên ngoài, nội bộ và tương tác?",
"options": [
"Vì dịch vụ vô hình, không đồng nhất và không tách rời; chất lượng dịch vụ cảm nhận phụ thuộc trực tiếp vào năng lực và sự hài lòng của nhân viên tuyến đầu tương tác với khách hàng.",
"Vì chi phí marketing dịch vụ luôn cao hơn chi phí sản xuất hàng hữu hình.",
"Vì marketing dịch vụ không được dùng công cụ quảng cáo truyền thống.",
"Vì khách hàng dịch vụ không bao giờ so sánh giá trước khi mua."
],
"explanation": "Tam giác dịch vụ: bên ngoài (lời hứa của công ty), nội bộ (đào tạo và tạo động lực cho nhân viên) và tương tác (nhân viên thực hiện lời hứa)."
}
},
{
"id": "E4-Q28",
"exam": 4,
"no": 28,
"chapter": "5",
"answer": "B",
"en": {
"question": "In the Duolingo versus Baemin comparison for the Vietnamese market in the Chapter 5 lecture, what fundamental cause explains Duolingo's success versus Baemin's withdrawal?",
"options": [
"Duolingo priced its service far higher than Baemin.",
"Duolingo designed a digital service that scales at near-zero marginal cost and fits learners' daily habits, whereas Baemin bore a huge physical-delivery cost on each order and relied on an unsustainable promotional cash-burn war.",
"Baemin had no mobile app; Duolingo operated only as a desktop website.",
"Baemin was banned by the government from operating transport businesses."
],
"explanation": "Duolingo won through daily gamified habit at very low marginal cost; Baemin's physical delivery economics and subsidy war were unsustainable."
},
"vi": {
"question": "Trong phần so sánh Duolingo và Baemin tại thị trường Việt Nam ở bài giảng Chương 5, nguyên nhân cơ bản nào giải thích thành công của Duolingo so với việc Baemin rút lui?",
"options": [
"Duolingo định giá dịch vụ cao hơn Baemin rất nhiều.",
"Duolingo thiết kế dịch vụ số mở rộng với chi phí biên gần bằng 0 và phù hợp thói quen hằng ngày của người học, trong khi Baemin gánh chi phí giao hàng vật lý rất lớn trên mỗi đơn và dựa vào cuộc chiến đốt tiền khuyến mãi không bền vững.",
"Baemin không có ứng dụng di động; Duolingo chỉ hoạt động dưới dạng website trên máy tính.",
"Baemin bị chính phủ cấm kinh doanh vận tải."
],
"explanation": "Duolingo thắng nhờ thói quen hằng ngày được game hóa với chi phí biên rất thấp; mô hình kinh tế giao hàng vật lý và cuộc chiến trợ giá của Baemin không bền vững."
}
},
{
"id": "E4-Q29",
"exam": 4,
"no": 29,
"chapter": "5",
"answer": "D",
"en": {
"question": "How is the 'Depth of product mix' defined?",
"options": [
"The degree of similarity in end use among the product lines.",
"The total number of all items in the entire product assortment.",
"The total number of different product lines the company carries.",
"The number of different versions (sizes, flavors, colors, configurations) of each specific item within a product line."
],
"explanation": "Product mix dimensions: width (lines), length (total items), depth (versions per item) and consistency (relatedness)."
},
"vi": {
"question": "'Chiều sâu của danh mục sản phẩm' được định nghĩa thế nào?",
"options": [
"Mức độ tương đồng về mục đích sử dụng cuối cùng giữa các dòng sản phẩm.",
"Tổng số mặt hàng trong toàn bộ danh mục sản phẩm.",
"Tổng số dòng sản phẩm khác nhau mà công ty kinh doanh.",
"Số phiên bản khác nhau (kích cỡ, hương vị, màu sắc, cấu hình) của mỗi mặt hàng cụ thể trong một dòng sản phẩm."
],
"explanation": "Các chiều của danh mục sản phẩm: chiều rộng (số dòng), chiều dài (tổng số mặt hàng), chiều sâu (số phiên bản mỗi mặt hàng) và tính nhất quán (mức độ liên quan)."
}
},
{
"id": "E4-Q30",
"exam": 4,
"no": 30,
"chapter": "5",
"answer": "D",
"en": {
"question": "At which stage of new product development does the company write an initial plan describing the target market, planned value proposition, first-year price, distribution and marketing budget, and long-run sales and profit goals?",
"options": [
"Concept development and testing.",
"Commercialization.",
"Business analysis.",
"Marketing strategy development."
],
"explanation": "Marketing strategy development is stage 4 and is based on the product concept. Business analysis (stage 5) then reviews the sales, cost and profit projections."
},
"vi": {
"question": "Ở giai đoạn nào của phát triển sản phẩm mới, công ty viết bản kế hoạch ban đầu mô tả thị trường mục tiêu, tuyên bố giá trị dự kiến, giá năm đầu, phân phối và ngân sách marketing, cùng mục tiêu doanh số và lợi nhuận dài hạn?",
"options": [
"Phát triển và thử nghiệm khái niệm.",
"Thương mại hóa.",
"Phân tích kinh doanh.",
"Phát triển chiến lược marketing."
],
"explanation": "Phát triển chiến lược marketing là giai đoạn 4 và dựa trên khái niệm sản phẩm. Sau đó, phân tích kinh doanh (giai đoạn 5) xem xét các dự báo doanh số, chi phí và lợi nhuận."
}
},
{
"id": "E4-Q31",
"exam": 4,
"no": 31,
"chapter": "5",
"answer": "A",
"en": {
"question": "In the new product development (NPD) process, what is the difference between a 'Product idea', a 'Product concept' and a 'Product image'?",
"options": [
"A product idea is a possible product the company might offer; a product concept is a detailed version of the idea stated in meaningful consumer terms; a product image is the way consumers actually perceive the product.",
"A product idea appears only after the product has been commercialized.",
"A product concept is the first physical prototype built by the R&D department.",
"An idea is a detailed engineering drawing; a concept is the proposed selling price; an image is the brand logo."
],
"explanation": "Idea: a possible product; concept: the idea expressed in consumer benefits; image: how consumers actually see the real or potential product."
},
"vi": {
"question": "Trong tiến trình phát triển sản phẩm mới (NPD), khác biệt giữa 'Ý tưởng sản phẩm', 'Khái niệm sản phẩm' và 'Hình ảnh sản phẩm' là gì?",
"options": [
"Ý tưởng sản phẩm là một sản phẩm khả dĩ mà công ty có thể cung cấp; khái niệm sản phẩm là phiên bản chi tiết của ý tưởng được diễn đạt bằng ngôn ngữ có ý nghĩa với người tiêu dùng; hình ảnh sản phẩm là cách người tiêu dùng thực sự cảm nhận sản phẩm.",
"Ý tưởng sản phẩm chỉ xuất hiện sau khi sản phẩm đã được thương mại hóa.",
"Khái niệm sản phẩm là nguyên mẫu vật lý đầu tiên do bộ phận R&D chế tạo.",
"Ý tưởng là bản vẽ kỹ thuật chi tiết; khái niệm là giá bán đề xuất; hình ảnh là logo thương hiệu."
],
"explanation": "Ý tưởng: một sản phẩm khả dĩ; khái niệm: ý tưởng được diễn đạt bằng lợi ích cho người tiêu dùng; hình ảnh: cách người tiêu dùng thực sự nhìn nhận sản phẩm thực tế hoặc tiềm năng."
}
},
{
"id": "E4-Q32",
"exam": 4,
"no": 32,
"chapter": "5",
"answer": "D",
"en": {
"question": "In the Maturity stage of the product life cycle (PLC), what are the central marketing objective and the optimal distribution strategy?",
"options": [
"Objective: maximize market share; distribution: start building intensive distribution.",
"Objective: build awareness and stimulate trial; distribution: limited selective.",
"Objective: cut costs and milk the brand; distribution: prune unprofitable dealers.",
"Objective: maximize profit while defending market share; distribution: build even more intensive distribution."
],
"explanation": "At maturity sales peak and competition is fierce; the aim is to maximize profit while defending share."
},
"vi": {
"question": "Ở giai đoạn Bão hòa của chu kỳ sống sản phẩm (PLC), mục tiêu marketing trọng tâm và chiến lược phân phối tối ưu là gì?",
"options": [
"Mục tiêu: tối đa hóa thị phần; phân phối: bắt đầu xây dựng phân phối rộng rãi.",
"Mục tiêu: tạo nhận biết và kích thích dùng thử; phân phối: chọn lọc hạn chế.",
"Mục tiêu: cắt giảm chi phí và vắt sữa thương hiệu; phân phối: loại bỏ đại lý không sinh lời.",
"Mục tiêu: tối đa hóa lợi nhuận trong khi bảo vệ thị phần; phân phối: xây dựng phân phối rộng rãi hơn nữa."
],
"explanation": "Ở giai đoạn bão hòa, doanh số đạt đỉnh và cạnh tranh gay gắt; mục tiêu là tối đa hóa lợi nhuận trong khi bảo vệ thị phần."
}
},
{
"id": "E4-Q33",
"exam": 4,
"no": 33,
"chapter": "5",
"answer": "C",
"en": {
"question": "According to the lecture, in what order should a company design its product support services?",
"options": [
"First remove all support services to lower cost; then reintroduce them as paid options.",
"First copy all of the main competitor's services; then cut prices to match.",
"First survey customers periodically to assess the value of current services and gather ideas; then fix problems and add new services that delight customers and are profitable.",
"First add as many new services as possible; then survey customers later if complaints rise."
],
"explanation": "Support services belong to the augmented product. Adding new services while existing ones are still broken disappoints customers, so assessment comes first."
},
"vi": {
"question": "Theo bài giảng, công ty nên thiết kế dịch vụ hỗ trợ sản phẩm theo thứ tự nào?",
"options": [
"Trước hết bỏ hết dịch vụ hỗ trợ để giảm chi phí; sau đó đưa lại thành tùy chọn trả phí.",
"Trước hết sao chép mọi dịch vụ của đối thủ chính; sau đó giảm giá cho bằng.",
"Trước hết khảo sát khách hàng định kỳ để đánh giá giá trị của dịch vụ hiện tại và thu thập ý tưởng; sau đó khắc phục vấn đề và thêm dịch vụ mới làm khách hàng vui sướng và có lợi nhuận.",
"Trước hết thêm càng nhiều dịch vụ mới càng tốt; khảo sát khách hàng sau nếu phàn nàn tăng."
],
"explanation": "Dịch vụ hỗ trợ thuộc sản phẩm gia tăng. Thêm dịch vụ mới khi dịch vụ hiện có vẫn còn lỗi sẽ làm khách hàng thất vọng, nên phải đánh giá trước."
}
},
{
"id": "E4-Q34",
"exam": 4,
"no": 34,
"chapter": "5",
"answer": "D",
"en": {
"question": "Why is the 'Test marketing' step of new product development sometimes skipped by companies?",
"options": [
"Because test marketing is illegal for fast-moving consumer goods.",
"Because consumers never respond honestly in test markets.",
"Because test marketing applies only to B2B industrial goods, not B2C consumer goods.",
"Because it is costly and slow and risks tipping off competitors who may copy and launch first, especially when the company is already very confident from concept testing."
],
"explanation": "Test marketing measures real market response before large investments, but it costs money, takes time and alerts rivals."
},
"vi": {
"question": "Vì sao bước 'Thử nghiệm thị trường' trong phát triển sản phẩm mới đôi khi bị các công ty bỏ qua?",
"options": [
"Vì thử nghiệm thị trường là bất hợp pháp với hàng tiêu dùng nhanh.",
"Vì người tiêu dùng không bao giờ phản hồi trung thực ở thị trường thử nghiệm.",
"Vì thử nghiệm thị trường chỉ áp dụng cho hàng công nghiệp B2B, không cho hàng tiêu dùng B2C.",
"Vì nó tốn kém, chậm và có nguy cơ để lộ cho đối thủ sao chép và tung ra trước, nhất là khi công ty đã rất tự tin nhờ thử nghiệm khái niệm."
],
"explanation": "Thử nghiệm thị trường đo phản ứng thực của thị trường trước khi đầu tư lớn, nhưng nó tốn tiền, mất thời gian và báo động cho đối thủ."
}
},
{
"id": "E4-Q35",
"exam": 4,
"no": 35,
"chapter": "6",
"answer": "D",
"en": {
"question": "In the broad definition of modern marketing, 'Price' is understood as:",
"options": [
"The total accounting cost to produce and store one unit of product.",
"The amount of money shown on the product's label at the checkout counter.",
"The market-closing price set by the government price regulator.",
"The sum of all the values that consumers give up (money, time, search effort and psychological risk) to gain the benefits of owning or using a product or service."
],
"explanation": "Narrowly, price is the money charged; broadly, it is the sum of all values customers give up in exchange for the benefits of having or using the product."
},
"vi": {
"question": "Theo định nghĩa rộng của marketing hiện đại, 'Giá' được hiểu là:",
"options": [
"Tổng chi phí kế toán để sản xuất và lưu kho một đơn vị sản phẩm.",
"Số tiền ghi trên nhãn sản phẩm tại quầy thanh toán.",
"Giá đóng cửa thị trường do cơ quan quản lý giá của nhà nước ấn định.",
"Tổng tất cả giá trị mà người tiêu dùng bỏ ra (tiền, thời gian, công sức tìm kiếm và rủi ro tâm lý) để có được lợi ích từ việc sở hữu hoặc sử dụng sản phẩm, dịch vụ."
],
"explanation": "Theo nghĩa hẹp, giá là số tiền phải trả; theo nghĩa rộng, giá là tổng mọi giá trị khách hàng bỏ ra để đổi lấy lợi ích từ việc có hoặc dùng sản phẩm."
}
},
{
"id": "E4-Q36",
"exam": 4,
"no": 36,
"chapter": "6",
"answer": "A",
"en": {
"question": "Thousands of farmers sell a uniform commodity, raw paddy rice, in the same market. How much pricing freedom does each farmer have?",
"options": [
"Almost none: in pure competition the market sets the price, so marketing research, pricing and advertising play little role.",
"Limited, because a few large sellers watch each other's every move.",
"Very wide, because each farmer can differentiate its rice with branding.",
"Wide in theory but constrained by government regulation, as for a single seller."
],
"explanation": "Pure competition has many buyers and sellers trading a uniform commodity; no single seller has much effect on the going market price."
},
"vi": {
"question": "Hàng nghìn nông dân bán một mặt hàng đồng nhất là lúa thô trên cùng một thị trường. Mỗi nông dân có bao nhiêu quyền tự do định giá?",
"options": [
"Gần như không có: trong cạnh tranh hoàn hảo, thị trường quyết định giá, nên nghiên cứu marketing, định giá và quảng cáo đóng vai trò rất nhỏ.",
"Hạn chế, vì vài người bán lớn theo dõi từng động thái của nhau.",
"Rất rộng, vì mỗi nông dân có thể khác biệt hóa lúa của mình bằng thương hiệu.",
"Rộng về lý thuyết nhưng bị quy định nhà nước ràng buộc, như với người bán độc quyền."
],
"explanation": "Cạnh tranh hoàn hảo có nhiều người mua và người bán trao đổi một mặt hàng đồng nhất; không người bán nào ảnh hưởng nhiều đến giá thị trường."
}
},
{
"id": "E4-Q37",
"exam": 4,
"no": 37,
"chapter": "6",
"answer": "A",
"en": {
"question": "A shop has monthly fixed costs of 40,000,000 VND, a unit price of 50,000 VND and a unit variable cost of 30,000 VND. It wants a monthly profit of 20,000,000 VND. How many units must it sell?",
"options": [
"3,000 units.",
"2,000 units.",
"6,000 units.",
"1,200 units."
],
"explanation": "Target-return volume = (fixed cost + target profit) / (price - unit variable cost) = (40M + 20M) / 20,000 = 3,000 units. Break-even alone would be 40M / 20,000 = 2,000 units."
},
"vi": {
"question": "Một cửa hàng có định phí hằng tháng 40.000.000 đồng, giá bán mỗi đơn vị 50.000 đồng và biến phí mỗi đơn vị 30.000 đồng. Cửa hàng muốn lợi nhuận 20.000.000 đồng/tháng. Phải bán bao nhiêu đơn vị?",
"options": [
"3.000 đơn vị.",
"2.000 đơn vị.",
"6.000 đơn vị.",
"1.200 đơn vị."
],
"explanation": "Sản lượng đạt lợi nhuận mục tiêu = (định phí + lợi nhuận mục tiêu) / (giá − biến phí đơn vị) = (40 triệu + 20 triệu) / 20.000 = 3.000 đơn vị. Chỉ hòa vốn thì cần 40 triệu / 20.000 = 2.000 đơn vị."
}
},
{
"id": "E4-Q38",
"exam": 4,
"no": 38,
"chapter": "6",
"answer": "C",
"en": {
"question": "A cheese maker sells the leftover whey to animal-feed producers and uses this income to make the price of its main cheese more competitive. Which product-mix pricing situation is this?",
"options": [
"Optional-product pricing.",
"Product line pricing.",
"By-product pricing.",
"Captive-product pricing."
],
"explanation": "By-product pricing sets a price for by-products to make the main product's price more competitive, common in food processing and chemicals."
},
"vi": {
"question": "Một nhà sản xuất phô mai bán phần váng sữa (whey) còn thừa cho các nhà sản xuất thức ăn chăn nuôi và dùng khoản thu này để giá phô mai chính cạnh tranh hơn. Đây là tình huống định giá danh mục sản phẩm nào?",
"options": [
"Định giá sản phẩm tùy chọn.",
"Định giá dòng sản phẩm.",
"Định giá sản phẩm phụ (by-product).",
"Định giá sản phẩm bắt buộc."
],
"explanation": "Định giá sản phẩm phụ đặt giá cho phụ phẩm để giá sản phẩm chính cạnh tranh hơn, phổ biến trong chế biến thực phẩm và hóa chất."
}
},
{
"id": "E4-Q39",
"exam": 4,
"no": 39,
"chapter": "6",
"answer": "B",
"en": {
"question": "A fast-food restaurant offers a combo of burger, fries and drink at a lower price than buying the three items separately. Which product-mix pricing situation is this?",
"options": [
"Captive-product pricing.",
"Product bundle pricing.",
"By-product pricing.",
"Optional-product pricing."
],
"explanation": "Product bundle pricing combines several products and offers the bundle at a reduced price, promoting sales of items buyers might not otherwise buy."
},
"vi": {
"question": "Một nhà hàng thức ăn nhanh bán combo burger, khoai tây chiên và nước uống với giá thấp hơn mua lẻ ba món. Đây là tình huống định giá danh mục sản phẩm nào?",
"options": [
"Định giá sản phẩm bắt buộc.",
"Định giá trọn gói.",
"Định giá sản phẩm phụ.",
"Định giá sản phẩm tùy chọn."
],
"explanation": "Định giá trọn gói kết hợp nhiều sản phẩm và bán cả gói với giá giảm, thúc đẩy bán những món người mua có thể không mua nếu đứng riêng."
}
},
{
"id": "E4-Q40",
"exam": 4,
"no": 40,
"chapter": "6",
"answer": "B",
"en": {
"question": "A supplier's invoice states '2/10, net 30'. What does this mean?",
"options": [
"A seasonal discount of 2% for orders placed in the 10th month.",
"A cash discount: payment is due within 30 days, but the buyer may deduct 2% if paying within 10 days.",
"A quantity discount of 2% for orders of 10 to 30 units.",
"A functional discount of 2% for retailers who store goods for 30 days."
],
"explanation": "Discount and allowance pricing rewards customer responses such as paying early. A cash discount improves the seller's cash position and reduces bad debts."
},
"vi": {
"question": "Hóa đơn của nhà cung cấp ghi '2/10, net 30'. Điều này có nghĩa gì?",
"options": [
"Chiết khấu theo mùa 2% cho đơn đặt vào tháng 10.",
"Chiết khấu tiền mặt: hạn thanh toán là 30 ngày, nhưng người mua được trừ 2% nếu thanh toán trong vòng 10 ngày.",
"Chiết khấu số lượng 2% cho đơn từ 10 đến 30 đơn vị.",
"Chiết khấu chức năng 2% cho nhà bán lẻ lưu kho hàng 30 ngày."
],
"explanation": "Định giá chiết khấu và trợ giá thưởng cho các phản ứng của khách như thanh toán sớm. Chiết khấu tiền mặt cải thiện dòng tiền của người bán và giảm nợ xấu."
}
},
{
"id": "E4-Q41",
"exam": 4,
"no": 41,
"chapter": "6",
"answer": "A",
"en": {
"question": "An air-conditioner maker offers retailers a lower price on orders placed during the winter months. Which type of discount is this?",
"options": [
"Seasonal discount.",
"Functional (trade) discount.",
"Quantity discount.",
"Trade-in allowance."
],
"explanation": "A seasonal discount rewards buying out of season, letting the seller keep production steady. Functional discounts reward channel members for performing functions; quantity discounts reward large volumes."
},
"vi": {
"question": "Một nhà sản xuất máy lạnh bán giá thấp hơn cho nhà bán lẻ đặt hàng trong các tháng mùa đông. Đây là loại chiết khấu nào?",
"options": [
"Chiết khấu theo mùa.",
"Chiết khấu chức năng (thương mại).",
"Chiết khấu số lượng.",
"Trợ giá đổi cũ lấy mới."
],
"explanation": "Chiết khấu theo mùa thưởng cho việc mua trái mùa, giúp người bán duy trì sản xuất ổn định. Chiết khấu chức năng thưởng cho thành viên kênh thực hiện chức năng; chiết khấu số lượng thưởng cho mua khối lượng lớn."
}
},
{
"id": "E4-Q42",
"exam": 4,
"no": 42,
"chapter": "6",
"answer": "A",
"en": {
"question": "A supermarket lists a premium cookware set at 1,990,000 VND instead of 2,000,000 VND. Which consumer psychological mechanism does this exploit?",
"options": [
"Reading numbers left to right, so the buyer perceives the price as in the 1-million range rather than a round 2 million (psychological odd pricing).",
"Thrifty bulk-pack buying.",
"Avoiding warranty risk.",
"Brand prestige."
],
"explanation": "Psychological pricing uses odd prices ($0.99, 199,000 VND); the first digit anchors the perceived price."
},
"vi": {
"question": "Một siêu thị niêm yết bộ nồi cao cấp giá 1.990.000 đồng thay vì 2.000.000 đồng. Điều này khai thác cơ chế tâm lý nào của người tiêu dùng?",
"options": [
"Đọc số từ trái sang phải, nên người mua cảm nhận giá ở mức 1 triệu thay vì tròn 2 triệu (định giá lẻ tâm lý).",
"Thói quen tiết kiệm mua gói lớn.",
"Tránh rủi ro bảo hành.",
"Uy tín thương hiệu."
],
"explanation": "Định giá tâm lý dùng giá lẻ (0,99 USD, 199.000 đồng); chữ số đầu tiên neo mức giá cảm nhận."
}
},
{
"id": "E4-Q43",
"exam": 4,
"no": 43,
"chapter": "6",
"answer": "C",
"en": {
"question": "A phone retailer takes a customer's old phone and reduces the price of the new phone by 3,000,000 VND. What is this called?",
"options": [
"Segmented pricing by location.",
"A cash discount.",
"A trade-in allowance.",
"A promotional allowance paid to dealers."
],
"explanation": "Allowances are another type of reduction from the list price. Trade-in allowances are given for turning in an old item when buying a new one; promotional allowances reward dealers for joining advertising and sales-support programs."
},
"vi": {
"question": "Một cửa hàng điện thoại nhận điện thoại cũ của khách và giảm giá điện thoại mới 3.000.000 đồng. Điều này gọi là gì?",
"options": [
"Định giá phân khúc theo địa điểm.",
"Chiết khấu tiền mặt.",
"Trợ giá đổi cũ lấy mới (trade-in allowance).",
"Trợ giá khuyến mãi trả cho đại lý."
],
"explanation": "Trợ giá là một dạng giảm trừ khác so với giá niêm yết. Trợ giá đổi cũ lấy mới dành cho việc nộp lại món cũ khi mua món mới; trợ giá khuyến mãi thưởng cho đại lý tham gia chương trình quảng cáo và hỗ trợ bán hàng."
}
},
{
"id": "E4-Q44",
"exam": 4,
"no": 44,
"chapter": "7",
"answer": "D",
"en": {
"question": "In the supply chain, who are the 'Downstream' partners?",
"options": [
"The factory's product-development engineers.",
"Plastic-resin suppliers, tea farms and lending banks.",
"Independent government quality-inspection agencies.",
"Intermediary organizations facing the final customer, including wholesalers, distributors and retailers."
],
"explanation": "Upstream partners supply materials, components, information and finance; downstream partners are the marketing channels linking the company to customers."
},
"vi": {
"question": "Trong chuỗi cung ứng, các đối tác 'Hạ nguồn' (Downstream) là ai?",
"options": [
"Các kỹ sư phát triển sản phẩm của nhà máy.",
"Nhà cung cấp hạt nhựa, nông trại trà và ngân hàng cho vay.",
"Các cơ quan kiểm định chất lượng độc lập của nhà nước.",
"Các tổ chức trung gian hướng về khách hàng cuối, gồm nhà bán buôn, nhà phân phối và nhà bán lẻ."
],
"explanation": "Đối tác thượng nguồn cung cấp nguyên liệu, linh kiện, thông tin và tài chính; đối tác hạ nguồn là các kênh marketing kết nối công ty với khách hàng."
}
},
{
"id": "E4-Q45",
"exam": 4,
"no": 45,
"chapter": "7",
"answer": "B",
"en": {
"question": "Why do perishable products such as fresh seafood and cut flowers usually require shorter, more direct channels?",
"options": [
"Perishable products always carry the highest margins, so intermediaries refuse them.",
"Channel objectives are shaped by product characteristics; perishable products need more direct marketing to avoid delays and too much handling.",
"The law forbids wholesalers from handling perishable goods.",
"Short channels are always cheaper for every product type."
],
"explanation": "Channel objectives are influenced by the company, the product, intermediaries, competitors and the environment. Bulky products need short hauls; perishable goods need direct marketing."
},
"vi": {
"question": "Vì sao các sản phẩm dễ hư hỏng như hải sản tươi và hoa cắt cành thường cần kênh ngắn, trực tiếp hơn?",
"options": [
"Sản phẩm dễ hư hỏng luôn có biên lợi nhuận cao nhất nên trung gian từ chối nhận.",
"Mục tiêu kênh chịu ảnh hưởng bởi đặc điểm sản phẩm; sản phẩm dễ hư hỏng cần marketing trực tiếp hơn để tránh chậm trễ và bốc dỡ quá nhiều.",
"Luật cấm nhà bán buôn kinh doanh hàng dễ hư hỏng.",
"Kênh ngắn luôn rẻ hơn cho mọi loại sản phẩm."
],
"explanation": "Mục tiêu kênh chịu ảnh hưởng của công ty, sản phẩm, trung gian, đối thủ và môi trường. Sản phẩm cồng kềnh cần quãng vận chuyển ngắn; hàng dễ hư hỏng cần marketing trực tiếp."
}
},
{
"id": "E4-Q46",
"exam": 4,
"no": 46,
"chapter": "7",
"answer": "B",
"en": {
"question": "A manufacturer and its dealers agree on price lists and discounts, payment terms and warranties, which dealer sells in which area, and joint advertising and training. These four elements are the:",
"options": [
"Eight functions of channel members.",
"Responsibilities of channel members: price policy, conditions of sale, territorial rights and specific services.",
"Five flows of the marketing channel.",
"Methods of managing channel conflict."
],
"explanation": "When identifying channel alternatives, producer and intermediaries must agree on terms and responsibilities so that each member knows its role."
},
"vi": {
"question": "Một nhà sản xuất và các đại lý thống nhất về bảng giá và chiết khấu, điều khoản thanh toán và bảo hành, đại lý nào bán ở khu vực nào, và quảng cáo, đào tạo chung. Bốn yếu tố này là:",
"options": [
"Tám chức năng của thành viên kênh.",
"Trách nhiệm của thành viên kênh: chính sách giá, điều kiện bán hàng, quyền lãnh thổ và các dịch vụ cụ thể.",
"Năm dòng chảy của kênh marketing.",
"Các phương pháp quản lý xung đột kênh."
],
"explanation": "Khi xác định các phương án kênh, nhà sản xuất và trung gian phải thống nhất điều khoản và trách nhiệm để mỗi thành viên biết vai trò của mình."
}
},
{
"id": "E4-Q47",
"exam": 4,
"no": 47,
"chapter": "7",
"answer": "C",
"en": {
"question": "A soft-drink maker threatens to withdraw its cooler and trade support from any grocery that refuses to place the cooler by the door. Which type of channel power is it using?",
"options": [
"Reward power.",
"Legitimate power.",
"Coercive power.",
"Expert power."
],
"explanation": "Channel power is the ability to alter members' behavior. Coercive power threatens to withdraw support; reward power offers extra benefits; legitimate power rests on contract terms; expert power on valued knowledge; referent power on pride in the brand."
},
"vi": {
"question": "Một hãng nước ngọt đe dọa rút tủ mát và hỗ trợ thương mại khỏi bất kỳ tiệm tạp hóa nào không chịu đặt tủ mát cạnh cửa ra vào. Hãng đang dùng loại quyền lực kênh nào?",
"options": [
"Quyền lực khen thưởng.",
"Quyền lực hợp pháp.",
"Quyền lực cưỡng chế.",
"Quyền lực chuyên môn."
],
"explanation": "Quyền lực kênh là khả năng thay đổi hành vi của thành viên. Quyền lực cưỡng chế đe dọa rút hỗ trợ; quyền lực khen thưởng đưa thêm lợi ích; quyền lực hợp pháp dựa trên điều khoản hợp đồng; quyền lực chuyên môn dựa trên kiến thức có giá trị; quyền lực tham chiếu dựa trên niềm tự hào về thương hiệu."
}
},
{
"id": "E4-Q48",
"exam": 4,
"no": 48,
"chapter": "7",
"answer": "C",
"en": {
"question": "A phone maker opens an online sales channel on its own website at a 5% discount below the list price at traditional retail dealers, making dealers angry enough to boycott and stop displaying its products. This is a typical example of:",
"options": [
"Horizontal conflict.",
"A unified franchise distribution system.",
"Vertical conflict.",
"Voluntary multichannel cooperation."
],
"explanation": "Vertical conflict occurs between different levels of the same channel, such as manufacturer and dealers."
},
"vi": {
"question": "Một hãng điện thoại mở kênh bán trực tuyến trên website riêng với giá thấp hơn 5% so với giá niêm yết tại các đại lý bán lẻ truyền thống, khiến đại lý tức giận đến mức tẩy chay và ngừng trưng bày sản phẩm. Đây là ví dụ điển hình của:",
"options": [
"Xung đột ngang.",
"Hệ thống phân phối nhượng quyền thống nhất.",
"Xung đột dọc.",
"Hợp tác đa kênh tự nguyện."
],
"explanation": "Xung đột dọc xảy ra giữa các cấp khác nhau trong cùng một kênh, như giữa nhà sản xuất và đại lý."
}
},
{
"id": "E4-Q49",
"exam": 4,
"no": 49,
"chapter": "7",
"answer": "B",
"en": {
"question": "A giant retailer, without owning its suppliers or signing franchise contracts with them, uses its sheer size and power to dictate display, pricing and delivery terms across the channel. Which channel organization is this?",
"options": [
"A contractual VMS.",
"An administered VMS.",
"A corporate VMS.",
"A conventional marketing channel."
],
"explanation": "In an administered VMS, leadership comes from the size and power of one or a few dominant members rather than from ownership (corporate VMS) or contracts (contractual VMS)."
},
"vi": {
"question": "Một nhà bán lẻ khổng lồ, không sở hữu nhà cung cấp và không ký hợp đồng nhượng quyền với họ, dùng quy mô và sức mạnh của mình để áp đặt điều kiện trưng bày, giá và giao hàng trên toàn kênh. Đây là tổ chức kênh nào?",
"options": [
"VMS hợp đồng.",
"VMS được quản lý (administered VMS).",
"VMS tập đoàn.",
"Kênh marketing truyền thống."
],
"explanation": "Trong VMS được quản lý, quyền lãnh đạo đến từ quy mô và sức mạnh của một hoặc vài thành viên chi phối, chứ không từ quyền sở hữu (VMS tập đoàn) hay hợp đồng (VMS hợp đồng)."
}
},
{
"id": "E4-Q50",
"exam": 4,
"no": 50,
"chapter": "7",
"answer": "A",
"en": {
"question": "Which set of standards should a producer use to regularly evaluate its intermediaries?",
"options": [
"Performance against sales quota, average inventory levels, delivery time, treatment of damaged and lost goods, and cooperation in promotion and training.",
"Only the dealer's number of years in business and its owner's reputation.",
"The dealer's share price and its personal relationships with competitors.",
"Only the number of advertising impressions the dealer buys each month."
],
"explanation": "Channel management involves selecting, managing, motivating and evaluating members. Evaluation checks performance against these standards and rewards or corrects members."
},
"vi": {
"question": "Nhà sản xuất nên dùng bộ tiêu chuẩn nào để đánh giá định kỳ các trung gian của mình?",
"options": [
"Kết quả so với chỉ tiêu doanh số, mức tồn kho trung bình, thời gian giao hàng, cách xử lý hàng hư hỏng và thất lạc, và mức hợp tác trong khuyến mãi và đào tạo.",
"Chỉ số năm kinh doanh của đại lý và uy tín của chủ đại lý.",
"Giá cổ phiếu của đại lý và quan hệ cá nhân của họ với đối thủ.",
"Chỉ số lượt hiển thị quảng cáo mà đại lý mua mỗi tháng."
],
"explanation": "Quản lý kênh gồm chọn lựa, quản lý, tạo động lực và đánh giá thành viên. Việc đánh giá kiểm tra kết quả theo các tiêu chuẩn này rồi khen thưởng hoặc điều chỉnh thành viên."
}
},
{
"id": "E4-Q51",
"exam": 4,
"no": 51,
"chapter": "7",
"answer": "A",
"en": {
"question": "To resolve channel conflict arising when an online (e-commerce) channel opens alongside the physical dealer network, how is the 'Dual compensation' solution carried out?",
"options": [
"Pay commission or share part of the profit from online orders to the traditional dealer who manages the geographic area where the customer ordered.",
"Forbid traditional dealers from selling the company's flagship products.",
"Cut product prices on both channels to the lowest level.",
"Close the online channel entirely to please dealers."
],
"explanation": "Channel-conflict remedies include strategic justification, dual compensation and shared programs."
},
"vi": {
"question": "Để giải quyết xung đột kênh khi mở kênh trực tuyến (thương mại điện tử) song song với mạng lưới đại lý truyền thống, giải pháp 'Trả thù lao kép' (Dual compensation) được thực hiện thế nào?",
"options": [
"Trả hoa hồng hoặc chia một phần lợi nhuận từ đơn hàng trực tuyến cho đại lý truyền thống quản lý khu vực địa lý nơi khách đặt hàng.",
"Cấm đại lý truyền thống bán sản phẩm chủ lực của công ty.",
"Giảm giá sản phẩm trên cả hai kênh xuống mức thấp nhất.",
"Đóng hẳn kênh trực tuyến để làm hài lòng đại lý."
],
"explanation": "Các biện pháp xử lý xung đột kênh gồm giải thích chiến lược, trả thù lao kép và chương trình chung."
}
},
{
"id": "E4-Q52",
"exam": 4,
"no": 52,
"chapter": "8",
"answer": "D",
"en": {
"question": "Which changes in the communication environment led to the new marketing communications model and the rise of IMC?",
"options": [
"Governments now require all firms to use a single advertising agency.",
"Television advertising has become cheaper and more effective than ever.",
"Consumers have stopped using digital media altogether.",
"Consumers are better informed and more communication-empowered, mass markets have fragmented, and digital technology has changed how firms and customers communicate."
],
"explanation": "As mass markets fragment, marketers shift away from mass marketing. IMC integrates the many channels to deliver one clear, consistent and compelling message."
},
"vi": {
"question": "Những thay đổi nào trong môi trường truyền thông đã dẫn đến mô hình truyền thông marketing mới và sự trỗi dậy của IMC?",
"options": [
"Chính phủ hiện yêu cầu mọi doanh nghiệp dùng chung một công ty quảng cáo.",
"Quảng cáo truyền hình đã trở nên rẻ và hiệu quả hơn bao giờ hết.",
"Người tiêu dùng đã ngừng hẳn việc dùng phương tiện số.",
"Người tiêu dùng hiểu biết hơn và có nhiều quyền chủ động truyền thông hơn, thị trường đại chúng phân mảnh, và công nghệ số đã thay đổi cách doanh nghiệp và khách hàng giao tiếp."
],
"explanation": "Khi thị trường đại chúng phân mảnh, marketer rời bỏ marketing đại chúng. IMC tích hợp nhiều kênh để truyền tải một thông điệp rõ ràng, nhất quán và thuyết phục."
}
},
{
"id": "E4-Q53",
"exam": 4,
"no": 53,
"chapter": "8",
"answer": "A",
"en": {
"question": "After a campaign, a communicator asks the audience whether they remember the content and how often they saw it, how they feel about it, and how many of them bought. Step 6, collecting feedback, is measuring:",
"options": [
"Recall, attitudes and behavior.",
"Awareness, knowledge and liking.",
"Attention, interest and desire.",
"Encoding, decoding and noise."
],
"explanation": "Feedback research asks whether the audience remembers the content, how they felt about it and about the brand, and what behavior resulted."
},
"vi": {
"question": "Sau một chiến dịch, người truyền thông hỏi công chúng có nhớ nội dung không và thấy bao nhiêu lần, họ cảm thấy thế nào về nó, và bao nhiêu người đã mua. Bước 6, thu thập phản hồi, đang đo:",
"options": [
"Mức ghi nhớ, thái độ và hành vi.",
"Nhận biết, hiểu biết và yêu thích.",
"Chú ý, quan tâm và mong muốn.",
"Mã hóa, giải mã và nhiễu."
],
"explanation": "Nghiên cứu phản hồi hỏi công chúng có nhớ nội dung không, họ cảm thấy thế nào về nội dung và thương hiệu, và hành vi nào đã diễn ra."
}
},
{
"id": "E4-Q54",
"exam": 4,
"no": 54,
"chapter": "8",
"answer": "C",
"en": {
"question": "An advertising message for mouthwash focuses on scientifically proving that the product contains an active ingredient that kills 99.9% of bacteria, preventing cavities and gum inflammation. Which type of message appeal does it use?",
"options": [
"Emotional appeal.",
"Humorous appeal.",
"Rational appeal.",
"Moral appeal."
],
"explanation": "Rational appeals address the audience's self-interest by showing features, quality and economic value."
},
"vi": {
"question": "Một thông điệp quảng cáo nước súc miệng tập trung chứng minh khoa học rằng sản phẩm chứa hoạt chất diệt 99,9% vi khuẩn, ngừa sâu răng và viêm nướu. Thông điệp dùng kiểu lời kêu gọi nào?",
"options": [
"Lời kêu gọi cảm xúc.",
"Lời kêu gọi hài hước.",
"Lời kêu gọi lý tính.",
"Lời kêu gọi đạo đức."
],
"explanation": "Lời kêu gọi lý tính hướng đến lợi ích bản thân của công chúng bằng cách trình bày tính năng, chất lượng và giá trị kinh tế."
}
},
{
"id": "E4-Q55",
"exam": 4,
"no": 55,
"chapter": "8",
"answer": "D",
"en": {
"question": "A consumer goods company runs a program giving away free shampoo samples at universities and handing out 20,000 VND coupons for the next purchase at supermarkets. Which promotion mix tool is this?",
"options": [
"Personal selling.",
"Mass advertising.",
"Public relations.",
"Sales promotion."
],
"explanation": "Sales promotion offers short-term incentives such as samples, coupons, discounts and gifts to encourage purchase."
},
"vi": {
"question": "Một công ty hàng tiêu dùng tổ chức phát mẫu dầu gội miễn phí ở các trường đại học và tặng phiếu giảm 20.000 đồng cho lần mua tiếp theo tại siêu thị. Đây là công cụ nào trong phối thức truyền thông?",
"options": [
"Bán hàng cá nhân.",
"Quảng cáo đại chúng.",
"Quan hệ công chúng.",
"Khuyến mãi (sales promotion)."
],
"explanation": "Khuyến mãi đưa ra các ưu đãi ngắn hạn như mẫu thử, phiếu giảm giá, giảm giá và quà tặng để khuyến khích mua hàng."
}
},
{
"id": "E4-Q56",
"exam": 4,
"no": 56,
"chapter": "8",
"answer": "A",
"en": {
"question": "A small company sets its promotion budget at whatever level management thinks it can afford after other costs. What is the main weakness of this method?",
"options": [
"It ignores the effect of promotion on sales and leads to an uncertain annual budget, making long-range planning difficult.",
"It always produces the largest possible budget.",
"It copies competitors' budgets too closely.",
"It requires defining objectives and tasks in great detail."
],
"explanation": "The affordable method is common among small businesses. It places promotion last among spending priorities, even when promotion is critical to success."
},
"vi": {
"question": "Một công ty nhỏ đặt ngân sách truyền thông ở mức ban lãnh đạo nghĩ là chi trả được sau các chi phí khác. Điểm yếu chính của phương pháp này là gì?",
"options": [
"Nó bỏ qua tác động của truyền thông đến doanh số và dẫn đến ngân sách hằng năm không chắc chắn, gây khó cho hoạch định dài hạn.",
"Nó luôn tạo ra ngân sách lớn nhất có thể.",
"Nó sao chép ngân sách của đối thủ quá sát.",
"Nó đòi hỏi xác định mục tiêu và nhiệm vụ rất chi tiết."
],
"explanation": "Phương pháp theo khả năng phổ biến ở doanh nghiệp nhỏ. Nó đặt truyền thông ở cuối danh sách ưu tiên chi tiêu, kể cả khi truyền thông là yếu tố then chốt để thành công."
}
},
{
"id": "E4-Q57",
"exam": 4,
"no": 57,
"chapter": "8",
"answer": "B",
"en": {
"question": "The Ad Council's campaign 'Text and Whatever, Just Don't Text and Drive', which aims to awaken young drivers not to use phones while driving to protect their own lives and the community, is an example of:",
"options": [
"High-pressure hard-selling marketing.",
"Marketing of ideas and social causes.",
"E-commerce app marketing.",
"Fast-moving consumer goods marketing."
],
"explanation": "The campaign illustrates marketing of ideas and social causes rather than a commercial product."
},
"vi": {
"question": "Chiến dịch 'Text and Whatever, Just Don't Text and Drive' của Ad Council, nhằm thức tỉnh tài xế trẻ không dùng điện thoại khi lái xe để bảo vệ tính mạng bản thân và cộng đồng, là ví dụ của:",
"options": [
"Marketing bán hàng ép buộc áp lực cao.",
"Marketing ý tưởng và vấn đề xã hội.",
"Marketing ứng dụng thương mại điện tử.",
"Marketing hàng tiêu dùng nhanh."
],
"explanation": "Chiến dịch minh họa marketing ý tưởng và vấn đề xã hội chứ không phải một sản phẩm thương mại."
}
},
{
"id": "E4-Q58",
"exam": 4,
"no": 58,
"chapter": "8",
"answer": "B",
"en": {
"question": "According to the lecture, at which stages of the buying process is personal selling the most effective promotion tool?",
"options": [
"Only at the awareness stage, before buyers know the product.",
"Building buyers' preferences, convictions and actions.",
"Creating mass awareness among dispersed buyers at a low cost per exposure.",
"Only after the purchase, to handle complaints."
],
"explanation": "Personal selling involves interaction, so each side can adjust quickly, relationships can grow, and the buyer feels a greater need to listen and respond. It is also the most expensive tool per contact."
},
"vi": {
"question": "Theo bài giảng, bán hàng cá nhân là công cụ truyền thông hiệu quả nhất ở những giai đoạn nào của tiến trình mua?",
"options": [
"Chỉ ở giai đoạn nhận biết, trước khi người mua biết sản phẩm.",
"Xây dựng sự ưa thích, niềm tin và hành động của người mua.",
"Tạo nhận biết đại chúng với người mua phân tán ở chi phí thấp cho mỗi lần tiếp xúc.",
"Chỉ sau khi mua, để xử lý khiếu nại."
],
"explanation": "Bán hàng cá nhân có tương tác, nên hai bên điều chỉnh nhanh, quan hệ có thể phát triển, và người mua cảm thấy cần lắng nghe và phản hồi hơn. Đây cũng là công cụ đắt nhất trên mỗi lần tiếp xúc."
}
},
{
"id": "E4-Q59",
"exam": 4,
"no": 59,
"chapter": "8",
"answer": "C",
"en": {
"question": "A salesperson tells a hospital's purchasing manager that a rival's equipment 'often catches fire', which is untrue, and offers the manager a personal gift to sign the contract. Which rules of socially responsible personal selling are broken?",
"options": [
"Not using deceptive pricing.",
"No rule is broken; this is normal competition.",
"Not disparaging competitors with untrue claims, and not offering bribes to purchasing agents.",
"Not using bait-and-switch advertising."
],
"explanation": "Salespeople must follow the rules of fair competition: no bribes, no industrial espionage and no disparaging competitors or their products with untrue suggestions."
},
"vi": {
"question": "Một nhân viên bán hàng nói với trưởng phòng mua sắm của bệnh viện rằng thiết bị của đối thủ 'hay bị cháy', điều không đúng sự thật, và tặng trưởng phòng một món quà cá nhân để ký hợp đồng. Những quy tắc nào của bán hàng cá nhân có trách nhiệm xã hội bị vi phạm?",
"options": [
"Không dùng định giá lừa dối.",
"Không vi phạm quy tắc nào; đây là cạnh tranh bình thường.",
"Không bôi nhọ đối thủ bằng thông tin sai sự thật, và không hối lộ nhân viên mua hàng.",
"Không dùng quảng cáo mồi nhử – đánh tráo."
],
"explanation": "Nhân viên bán hàng phải tuân thủ quy tắc cạnh tranh lành mạnh: không hối lộ, không gián điệp công nghiệp và không bôi nhọ đối thủ hay sản phẩm của họ bằng ám chỉ sai sự thật."
}
},
{
"id": "E4-Q60",
"exam": 4,
"no": 60,
"chapter": "8",
"answer": "C",
"en": {
"question": "A brand hires a famous singer as its spokesperson. Weeks later the singer is caught up in a scandal and the brand's image suffers. What does this show about selecting the message source?",
"options": [
"The message source matters only for personal selling, not advertising.",
"Any well-known person is equally suitable for any brand.",
"Highly credible or popular sources are more persuasive, but picking the wrong spokesperson can bring embarrassment and a tarnished image.",
"Celebrities never influence consumers, so they should never be used."
],
"explanation": "Step 5 is selecting the message source, such as celebrities or professionals. Choosing the right celebrity for the brand matters more than ever."
},
"vi": {
"question": "Một thương hiệu thuê ca sĩ nổi tiếng làm người đại diện. Vài tuần sau ca sĩ dính scandal và hình ảnh thương hiệu bị ảnh hưởng. Điều này cho thấy gì về việc chọn nguồn thông điệp?",
"options": [
"Nguồn thông điệp chỉ quan trọng với bán hàng cá nhân, không với quảng cáo.",
"Bất kỳ người nổi tiếng nào cũng phù hợp như nhau với mọi thương hiệu.",
"Nguồn có uy tín hoặc được yêu thích cao thì thuyết phục hơn, nhưng chọn sai người đại diện có thể gây xấu hổ và làm hoen ố hình ảnh.",
"Người nổi tiếng không bao giờ ảnh hưởng đến người tiêu dùng, nên không bao giờ nên dùng."
],
"explanation": "Bước 5 là chọn nguồn thông điệp, như người nổi tiếng hoặc chuyên gia. Chọn đúng người nổi tiếng cho thương hiệu ngày càng quan trọng."
}
},
{
"id": "E5-Q1",
"exam": 5,
"no": 1,
"chapter": "1",
"answer": "A",
"en": {
"question": "A customer chooses a 35,000 VND bowl of phở at a familiar street stall over a 70,000 VND bowl at a mall restaurant, judging that the stall gives more for what she pays. After eating, the taste exactly matches what she expected. Which pair of concepts describes these two moments?",
"options": [
"Customer-perceived value guides the choice (benefits versus costs compared with rival offers); customer satisfaction follows the purchase (perceived performance versus expectations).",
"Demand guides the choice; need recognition happens after the purchase.",
"Customer equity guides the choice; customer lifetime value is measured after eating.",
"Share of customer guides the choice; market share is measured after eating."
],
"explanation": "Customer-perceived value is the customer's evaluation of the difference between all the benefits and all the costs of an offer relative to competitors. Customer satisfaction is the extent to which perceived performance matches the buyer's expectations."
},
"vi": {
"question": "Một khách hàng chọn bát phở 35.000 đồng ở quán quen ven đường thay vì bát 70.000 đồng ở nhà hàng trong trung tâm thương mại, vì đánh giá quán quen cho nhiều hơn so với số tiền bỏ ra. Ăn xong, hương vị đúng như cô kỳ vọng. Cặp khái niệm nào mô tả hai thời điểm này?",
"options": [
"Giá trị khách hàng cảm nhận dẫn dắt lựa chọn (lợi ích so với chi phí, đặt cạnh các lựa chọn của đối thủ); sự hài lòng của khách hàng đến sau khi mua (hiệu năng cảm nhận so với kỳ vọng).",
"Nhu cầu có khả năng thanh toán dẫn dắt lựa chọn; nhận biết nhu cầu xảy ra sau khi mua.",
"Tài sản khách hàng dẫn dắt lựa chọn; giá trị vòng đời khách hàng được đo sau khi ăn.",
"Thị phần khách hàng dẫn dắt lựa chọn; thị phần được đo sau khi ăn."
],
"explanation": "Giá trị khách hàng cảm nhận là đánh giá của khách hàng về chênh lệch giữa tổng lợi ích và tổng chi phí của một sản phẩm so với đối thủ. Sự hài lòng là mức độ hiệu năng cảm nhận khớp với kỳ vọng của người mua."
}
},
{
"id": "E5-Q2",
"exam": 5,
"no": 2,
"chapter": "1",
"answer": "D",
"en": {
"question": "Among the 5 marketing management philosophies, which one holds that consumers will favor products that are widely available and low-priced, so management should focus on improving production and distribution efficiency?",
"options": [
"The Societal Marketing Concept.",
"The Selling Concept.",
"The Product Concept.",
"The Production Concept."
],
"explanation": "The production concept assumes consumers prefer available, affordable products, so management concentrates on production and distribution efficiency."
},
"vi": {
"question": "Trong 5 triết lý quản trị marketing, triết lý nào cho rằng người tiêu dùng sẽ ưa chuộng sản phẩm sẵn có rộng rãi và giá thấp, nên ban lãnh đạo phải tập trung cải thiện hiệu quả sản xuất và phân phối?",
"options": [
"Quan điểm marketing xã hội.",
"Quan điểm bán hàng.",
"Quan điểm sản phẩm.",
"Quan điểm sản xuất."
],
"explanation": "Quan điểm sản xuất giả định người tiêu dùng ưa sản phẩm sẵn có, giá vừa phải, nên ban lãnh đạo tập trung vào hiệu quả sản xuất và phân phối."
}
},
{
"id": "E5-Q3",
"exam": 5,
"no": 3,
"chapter": "1",
"answer": "A",
"en": {
"question": "Heinz invited people on five continents to 'draw ketchup'. Most drew a Heinz bottle, and many sketches were featured in an online video and on digital billboards. Which relationship-building trend does this illustrate?",
"options": [
"Consumer-generated marketing: brand exchanges and content created by consumers themselves.",
"Undifferentiated mass advertising produced entirely by the agency without consumer involvement.",
"Customer lifetime value management: calculating each buyer's stream of future purchases.",
"Partner relationship management: working closely with suppliers and other departments to deliver value."
],
"explanation": "Consumer-generated marketing lets consumers shape brand experiences by creating content. It sits alongside customer-engagement marketing and partner relationship management among today's relationship tools."
},
"vi": {
"question": "Heinz mời mọi người trên năm châu lục 'vẽ tương cà'. Đa số vẽ một chai Heinz, và nhiều bản phác thảo được đưa vào video trực tuyến và biển quảng cáo kỹ thuật số. Điều này minh họa xu hướng xây dựng quan hệ nào?",
"options": [
"Marketing do người tiêu dùng tạo ra: trao đổi về thương hiệu và nội dung do chính người tiêu dùng tạo ra.",
"Quảng cáo đại chúng không phân biệt do công ty quảng cáo sản xuất hoàn toàn, không có người tiêu dùng tham gia.",
"Quản trị giá trị vòng đời khách hàng: tính dòng mua hàng tương lai của từng người mua.",
"Quản trị quan hệ đối tác: hợp tác chặt chẽ với nhà cung cấp và các phòng ban khác để mang lại giá trị."
],
"explanation": "Marketing do người tiêu dùng tạo ra để người tiêu dùng định hình trải nghiệm thương hiệu bằng cách sáng tạo nội dung. Nó đứng cạnh marketing gắn kết khách hàng và quản trị quan hệ đối tác trong các công cụ xây dựng quan hệ ngày nay."
}
},
{
"id": "E5-Q4",
"exam": 5,
"no": 4,
"chapter": "1",
"answer": "C",
"en": {
"question": "In the Customer Relationship Groups matrix, what characterizes the 'Strangers' group, and what marketing strategy should the company use?",
"options": [
"High profitability but short-term loyalty; maximize profit while they stay.",
"High profitability and long-term loyalty; invest continually to turn them into brand ambassadors.",
"Low profitability and low expected loyalty (very weak fit between needs and offer); the strategy is not to invest in them and to earn profit on each individual transaction if any.",
"Low profitability and long-term loyalty; reprice the service or drop them if there is no improvement."
],
"explanation": "Strangers have low profit potential and low loyalty, with little fit between the company's offer and their needs."
},
"vi": {
"question": "Trong ma trận Nhóm quan hệ khách hàng, nhóm 'Strangers' (Người lạ) có đặc điểm gì và công ty nên dùng chiến lược marketing nào?",
"options": [
"Khả năng sinh lời cao nhưng trung thành ngắn hạn; tối đa hóa lợi nhuận khi họ còn ở lại.",
"Khả năng sinh lời cao và trung thành lâu dài; đầu tư liên tục để biến họ thành đại sứ thương hiệu.",
"Khả năng sinh lời thấp và mức trung thành dự kiến thấp (nhu cầu và sản phẩm rất ít phù hợp); chiến lược là không đầu tư vào họ và kiếm lợi nhuận trên từng giao dịch riêng lẻ nếu có.",
"Khả năng sinh lời thấp và trung thành lâu dài; định giá lại dịch vụ hoặc loại bỏ họ nếu không cải thiện."
],
"explanation": "Strangers có tiềm năng lợi nhuận thấp và mức trung thành thấp, sản phẩm của công ty ít phù hợp với nhu cầu của họ."
}
},
{
"id": "E5-Q5",
"exam": 5,
"no": 5,
"chapter": "2",
"answer": "B",
"en": {
"question": "A cosmetics brand uses a logistics company to store and ship orders, an advertising agency to design campaigns, a bank to finance its inventory, and pharmacy chains to resell its products. In Kotler's microenvironment, all of these are:",
"options": [
"Customer markets: consumer, business, reseller, government and international markets.",
"Marketing intermediaries: physical distribution firms, marketing services agencies, financial intermediaries and resellers.",
"Publics: groups with an interest in or impact on the firm's ability to reach its goals.",
"Competitors: firms offering similar products to the same customers."
],
"explanation": "Marketing intermediaries help the company promote, sell and distribute its goods to final buyers. They include resellers, physical distribution firms, marketing services agencies and financial intermediaries."
},
"vi": {
"question": "Một thương hiệu mỹ phẩm thuê công ty logistics lưu kho và giao đơn, công ty quảng cáo thiết kế chiến dịch, ngân hàng tài trợ vốn hàng tồn kho, và chuỗi nhà thuốc bán lại sản phẩm. Trong môi trường vi mô của Kotler, tất cả đều là:",
"options": [
"Thị trường khách hàng: thị trường tiêu dùng, doanh nghiệp, người bán lại, chính phủ và quốc tế.",
"Trung gian marketing: công ty phân phối vật chất, công ty dịch vụ marketing, trung gian tài chính và người bán lại.",
"Công chúng: các nhóm có quan tâm hoặc tác động đến khả năng đạt mục tiêu của doanh nghiệp.",
"Đối thủ cạnh tranh: các công ty cung cấp sản phẩm tương tự cho cùng khách hàng."
],
"explanation": "Trung gian marketing giúp công ty quảng bá, bán và phân phối hàng hóa đến người mua cuối cùng. Họ gồm người bán lại, công ty phân phối vật chất, công ty dịch vụ marketing và trung gian tài chính."
}
},
{
"id": "E5-Q6",
"exam": 5,
"no": 6,
"chapter": "2",
"answer": "A",
"en": {
"question": "In the 4-step Marketing Research Process, why is the step 'Defining the problem and research objectives' considered the hardest but most important?",
"options": [
"Because if the problem is defined wrongly, all the costly data collected afterward will address the wrong problem.",
"Because the researcher must finish the results report in this step.",
"Because this step requires Big Data analytics software.",
"Because it is the most expensive step in the whole research project budget."
],
"explanation": "A mis-specified problem makes everything that follows answer the wrong question."
},
"vi": {
"question": "Trong Quy trình nghiên cứu marketing 4 bước, vì sao bước 'Xác định vấn đề và mục tiêu nghiên cứu' được xem là khó nhất nhưng quan trọng nhất?",
"options": [
"Vì nếu xác định sai vấn đề, toàn bộ dữ liệu tốn kém thu thập sau đó sẽ giải quyết sai vấn đề.",
"Vì nhà nghiên cứu phải hoàn thành báo cáo kết quả ở bước này.",
"Vì bước này đòi hỏi phần mềm phân tích Big Data.",
"Vì đây là bước tốn kém nhất trong ngân sách dự án nghiên cứu."
],
"explanation": "Xác định sai vấn đề khiến mọi bước sau trả lời sai câu hỏi."
}
},
{
"id": "E5-Q7",
"exam": 5,
"no": 7,
"chapter": "2",
"answer": "D",
"en": {
"question": "Warby Parker distributes a pair of glasses to someone in need for every pair it sells, arguing that companies can do good while staying profitable. Which practice from the political-social environment is this?",
"options": [
"Product bundle pricing, combining two pairs of glasses at a reduced price.",
"Demographic segmentation by income and occupation.",
"Predatory pricing, aimed at driving rival opticians out of the market.",
"Cause-related marketing, reflecting the increased emphasis on ethics and socially responsible actions."
],
"explanation": "Cause-related marketing links a brand's sales to a social cause. Kotler presents it as part of the trend toward more ethical and socially responsible behavior in the political-social environment."
},
"vi": {
"question": "Warby Parker tặng một chiếc kính cho người có hoàn cảnh khó khăn với mỗi chiếc kính bán ra, cho rằng doanh nghiệp có thể làm điều tốt mà vẫn có lãi. Đây là thực tiễn nào trong môi trường chính trị – xã hội?",
"options": [
"Định giá trọn gói, gộp hai chiếc kính với giá giảm.",
"Phân khúc nhân khẩu học theo thu nhập và nghề nghiệp.",
"Định giá hủy diệt nhằm loại các tiệm kính đối thủ khỏi thị trường.",
"Marketing gắn với mục tiêu xã hội (cause-related marketing), phản ánh sự chú trọng ngày càng tăng vào đạo đức và hành động có trách nhiệm xã hội."
],
"explanation": "Marketing gắn với mục tiêu xã hội liên kết doanh số của thương hiệu với một mục tiêu xã hội. Kotler trình bày nó như một phần của xu hướng hành xử đạo đức và có trách nhiệm xã hội hơn trong môi trường chính trị – xã hội."
}
},
{
"id": "E5-Q8",
"exam": 5,
"no": 8,
"chapter": "2",
"answer": "B",
"en": {
"question": "Comparing 'Generational marketing' based on lifestyle with 'pure age segmentation', which statement reflects the correct thinking of a professional marketer?",
"options": [
"Baby Boomers are old and no longer hold meaningful wealth or buying power, so firms should focus only on Gen Z.",
"Marketers should be careful not to box customers into rigid generational labels; segmenting by lifestyle or life stage matters more than mechanical age.",
"Pure age segmentation is more accurate because cultural values and lifestyles never change over time.",
"Marketers should separate generations strictly by birth year because people born in the same year always behave identically as consumers."
],
"explanation": "Age and life-cycle segmentation can mislead; people of the same age differ widely, so lifestyle or life stage is a better basis."
},
"vi": {
"question": "So sánh 'Marketing theo thế hệ' dựa trên lối sống với 'phân khúc thuần túy theo tuổi', nhận định nào phản ánh tư duy đúng của một marketer chuyên nghiệp?",
"options": [
"Thế hệ Baby Boomers đã già và không còn tài sản hay sức mua đáng kể, nên doanh nghiệp chỉ nên tập trung vào Gen Z.",
"Marketer cần cẩn thận không đóng khung khách hàng vào nhãn thế hệ cứng nhắc; phân khúc theo lối sống hoặc giai đoạn cuộc đời quan trọng hơn tuổi tác máy móc.",
"Phân khúc thuần túy theo tuổi chính xác hơn vì giá trị văn hóa và lối sống không bao giờ thay đổi theo thời gian.",
"Marketer nên tách thế hệ nghiêm ngặt theo năm sinh vì người sinh cùng năm luôn hành xử giống hệt nhau khi tiêu dùng."
],
"explanation": "Phân khúc theo tuổi và vòng đời có thể gây hiểu lầm; người cùng tuổi khác nhau rất nhiều, nên lối sống hoặc giai đoạn cuộc đời là cơ sở tốt hơn."
}
},
{
"id": "E5-Q9",
"exam": 5,
"no": 9,
"chapter": "3",
"answer": "A",
"en": {
"question": "McDonald's transformed restaurants in Miami's Little Havana into vibrant 'Ritmo y Color' venues celebrating the community's Hispanic roots. Which concept among the cultural factors is McDonald's addressing?",
"options": [
"Subculture: a group within a culture with shared value systems based on common life experiences and situations.",
"Personality: unique psychological characteristics of an individual.",
"Social class: relatively permanent divisions whose members share similar values.",
"Reference group: a group that serves as a point of comparison for attitudes."
],
"explanation": "Subcultures include nationalities, religions, racial groups and geographic regions. Many subcultures form important market segments, and marketers design products and programs tailored to them."
},
"vi": {
"question": "McDonald's biến các nhà hàng ở khu Little Havana (Miami) thành không gian 'Ritmo y Color' sôi động, tôn vinh cội nguồn gốc Tây Ban Nha – Mỹ Latinh của cộng đồng. McDonald's đang nhắm vào khái niệm nào trong các yếu tố văn hóa?",
"options": [
"Nhánh văn hóa: một nhóm trong một nền văn hóa có hệ giá trị chung dựa trên trải nghiệm và hoàn cảnh sống chung.",
"Tính cách: đặc điểm tâm lý riêng biệt của một cá nhân.",
"Tầng lớp xã hội: sự phân chia tương đối lâu dài, thành viên có giá trị tương đồng.",
"Nhóm tham khảo: nhóm làm điểm so sánh cho thái độ."
],
"explanation": "Nhánh văn hóa gồm quốc tịch, tôn giáo, nhóm chủng tộc và vùng địa lý. Nhiều nhánh văn hóa tạo thành phân khúc thị trường quan trọng, và marketer thiết kế sản phẩm, chương trình riêng cho họ."
}
},
{
"id": "E5-Q10",
"exam": 5,
"no": 10,
"chapter": "3",
"answer": "A",
"en": {
"question": "A consumer thinks, 'This car brand has good after-sales service,' and also holds a consistently favorable feeling and tendency to choose the brand. According to Kotler, how do a belief and an attitude differ?",
"options": [
"A belief is a descriptive thought based on knowledge, opinion or faith; an attitude is a relatively consistent evaluation, feeling and tendency toward an object or idea.",
"A belief is a relatively consistent evaluation and feeling; an attitude is a descriptive thought based on facts.",
"They are identical concepts that marketers can change easily with one advertisement.",
"A belief concerns only price, while an attitude concerns only product quality."
],
"explanation": "Beliefs and attitudes are psychological factors. Beliefs build product and brand images; attitudes put people into a frame of mind of liking or disliking things and are difficult to change, so firms usually fit products into existing attitudes."
},
"vi": {
"question": "Một người tiêu dùng nghĩ 'Hãng xe này có dịch vụ hậu mãi tốt' và đồng thời có cảm giác thiện cảm, khuynh hướng chọn hãng này một cách nhất quán. Theo Kotler, niềm tin và thái độ khác nhau thế nào?",
"options": [
"Niềm tin là suy nghĩ mang tính mô tả dựa trên hiểu biết, ý kiến hoặc đức tin; thái độ là đánh giá, cảm xúc và khuynh hướng tương đối nhất quán đối với một đối tượng hay ý tưởng.",
"Niềm tin là đánh giá và cảm xúc tương đối nhất quán; thái độ là suy nghĩ mô tả dựa trên sự thật.",
"Chúng là khái niệm giống hệt nhau mà marketer có thể dễ dàng thay đổi bằng một quảng cáo.",
"Niềm tin chỉ liên quan đến giá, còn thái độ chỉ liên quan đến chất lượng sản phẩm."
],
"explanation": "Niềm tin và thái độ là yếu tố tâm lý. Niềm tin xây dựng hình ảnh sản phẩm và thương hiệu; thái độ đặt con người vào trạng thái thích hoặc không thích và rất khó thay đổi, nên doanh nghiệp thường đưa sản phẩm vào khuôn khổ thái độ sẵn có."
}
},
{
"id": "E5-Q11",
"exam": 5,
"no": 11,
"chapter": "3",
"answer": "C",
"en": {
"question": "A baby-food company uses in-depth interviews and projective techniques to discover the real reasons parents buy organic products, suspecting hidden motives such as guilt or the wish to be seen as a 'good parent'. What is this called?",
"options": [
"Causal research: testing cause-and-effect hypotheses with matched groups.",
"Selective distortion: interpreting information to fit existing beliefs.",
"Motivation research: qualitative research designed to probe consumers' hidden, subconscious motivations.",
"Behavioral segmentation: dividing buyers by usage rate and loyalty."
],
"explanation": "A motive is a need pressing enough to direct a person to seek satisfaction. Motivation research uses qualitative methods to uncover subconscious reasons behind buying."
},
"vi": {
"question": "Một công ty thực phẩm trẻ em dùng phỏng vấn chuyên sâu và kỹ thuật phóng chiếu để khám phá lý do thực sự phụ huynh mua sản phẩm hữu cơ, nghi ngờ có động cơ ẩn như cảm giác tội lỗi hoặc mong muốn được xem là 'cha mẹ tốt'. Điều này gọi là gì?",
"options": [
"Nghiên cứu nhân quả: kiểm định giả thuyết nguyên nhân – kết quả với các nhóm tương đồng.",
"Bóp méo có chọn lọc: diễn giải thông tin cho khớp niềm tin sẵn có.",
"Nghiên cứu động cơ: nghiên cứu định tính nhằm thăm dò động cơ ẩn, tiềm thức của người tiêu dùng.",
"Phân khúc hành vi: chia người mua theo mức độ sử dụng và mức trung thành."
],
"explanation": "Động cơ là nhu cầu đủ mạnh để thúc đẩy con người tìm cách thỏa mãn. Nghiên cứu động cơ dùng phương pháp định tính để khám phá lý do tiềm thức đằng sau việc mua."
}
},
{
"id": "E5-Q12",
"exam": 5,
"no": 12,
"chapter": "3",
"answer": "C",
"en": {
"question": "The skateboarding shoe brand Vans does not merely promote its rubber sole or canvas, but positions itself with the message 'Off the Wall' and organizes street-art, punk-music and extreme-skateboarding events. On which personal factor of consumers is Vans segmenting and positioning?",
"options": [
"Occupation.",
"Pure economic situation.",
"Lifestyle (psychographics).",
"Family life-cycle stage."
],
"explanation": "Lifestyle (psychographics) concerns activities, interests and opinions; Vans sells an identity rather than a rubber sole."
},
"vi": {
"question": "Thương hiệu giày trượt ván Vans không chỉ quảng bá đế cao su hay vải canvas, mà định vị bằng thông điệp 'Off the Wall' và tổ chức các sự kiện nghệ thuật đường phố, nhạc punk và trượt ván mạo hiểm. Vans đang phân khúc và định vị dựa trên yếu tố cá nhân nào của người tiêu dùng?",
"options": [
"Nghề nghiệp.",
"Hoàn cảnh kinh tế thuần túy.",
"Lối sống (tâm lý học – psychographics).",
"Giai đoạn vòng đời gia đình."
],
"explanation": "Lối sống (psychographics) liên quan đến hoạt động, sở thích và quan điểm; Vans bán một bản sắc chứ không phải một đế cao su."
}
},
{
"id": "E5-Q13",
"exam": 5,
"no": 13,
"chapter": "3",
"answer": "D",
"en": {
"question": "FIGS sells modern, comfortable and functional scrubs, made from its own fabrics, directly to doctors, nurses and other health professionals. Which personal factor of consumer behavior is it targeting?",
"options": [
"Age and life stage.",
"Economic situation.",
"Personality and self-concept.",
"Occupation."
],
"explanation": "Personal factors include age and life stage, occupation, economic situation, lifestyle, and personality and self-concept. Some firms specialize in products needed by a given occupational group."
},
"vi": {
"question": "FIGS bán đồng phục y tế (scrubs) hiện đại, thoải mái và tiện dụng, làm từ vải riêng, trực tiếp cho bác sĩ, điều dưỡng và nhân viên y tế. Hãng đang nhắm vào yếu tố cá nhân nào của hành vi người tiêu dùng?",
"options": [
"Tuổi và giai đoạn cuộc đời.",
"Hoàn cảnh kinh tế.",
"Tính cách và quan niệm về bản thân.",
"Nghề nghiệp."
],
"explanation": "Yếu tố cá nhân gồm tuổi và giai đoạn cuộc đời, nghề nghiệp, hoàn cảnh kinh tế, lối sống, tính cách và quan niệm về bản thân. Một số doanh nghiệp chuyên về sản phẩm mà một nhóm nghề nghiệp cụ thể cần."
}
},
{
"id": "E5-Q14",
"exam": 5,
"no": 14,
"chapter": "3",
"answer": "D",
"en": {
"question": "In the five-stage adoption process (Awareness, Interest, Evaluation, Trial, Adoption), a consumer who has heard of a new robot vacuum and is now actively seeking information about it is at which stage?",
"options": [
"Evaluation.",
"Awareness.",
"Trial.",
"Interest."
],
"explanation": "Awareness: learns of the product but lacks information. Interest: seeks information. Evaluation: considers whether trying it makes sense. Trial: tries it on a small scale. Adoption: decides to use it fully and regularly."
},
"vi": {
"question": "Trong tiến trình chấp nhận năm giai đoạn (Nhận biết, Quan tâm, Đánh giá, Dùng thử, Chấp nhận), một người tiêu dùng đã nghe về robot hút bụi mới và đang chủ động tìm thông tin về nó thì đang ở giai đoạn nào?",
"options": [
"Đánh giá.",
"Nhận biết.",
"Dùng thử.",
"Quan tâm."
],
"explanation": "Nhận biết: biết về sản phẩm nhưng thiếu thông tin. Quan tâm: tìm kiếm thông tin. Đánh giá: cân nhắc có nên thử không. Dùng thử: thử ở quy mô nhỏ. Chấp nhận: quyết định dùng đầy đủ và thường xuyên."
}
},
{
"id": "E5-Q15",
"exam": 5,
"no": 15,
"chapter": "3",
"answer": "B",
"en": {
"question": "Sara Blakely's shapewear brand SPANX succeeded brilliantly with the message: 'Shapewear is not clothing that hides flaws (foundationwear) but a canvas that lets women confidently enhance the look of their outer clothing'. Which consumer psychological factor did SPANX successfully influence?",
"options": [
"Switching the distribution model from direct to retail dealers.",
"Changing women's beliefs and attitudes toward the intimate-apparel category.",
"Lowering import tariffs on textile materials.",
"Creating innate biological hunger and thirst drives."
],
"explanation": "SPANX reshaped beliefs and attitudes about shapewear, which are learned and can be changed through marketing."
},
"vi": {
"question": "Thương hiệu đồ định hình SPANX của Sara Blakely thành công rực rỡ với thông điệp: 'Đồ định hình không phải quần áo che khuyết điểm (foundationwear) mà là tấm nền giúp phụ nữ tự tin tôn lên vẻ đẹp của trang phục bên ngoài'. SPANX đã tác động thành công vào yếu tố tâm lý nào của người tiêu dùng?",
"options": [
"Chuyển mô hình phân phối từ trực tiếp sang đại lý bán lẻ.",
"Thay đổi niềm tin và thái độ của phụ nữ đối với ngành hàng đồ lót.",
"Giảm thuế nhập khẩu nguyên liệu dệt may.",
"Tạo ra các thôi thúc đói, khát sinh học bẩm sinh."
],
"explanation": "SPANX định hình lại niềm tin và thái độ về đồ định hình; đây là những thứ được học hỏi và có thể thay đổi qua marketing."
}
},
{
"id": "E5-Q16",
"exam": 5,
"no": 16,
"chapter": "3",
"answer": "C",
"en": {
"question": "A home-security camera ad shows a mother checking on her sleeping child from the office, with the slogan 'Peace of mind, wherever you are.' Which level of Maslow's hierarchy does this ad mainly target?",
"options": [
"Self-actualization needs.",
"Physiological needs.",
"Safety needs.",
"Social needs."
],
"explanation": "Maslow's hierarchy runs from physiological, safety, social and esteem needs up to self-actualization. Security and protection belong to safety needs."
},
"vi": {
"question": "Một quảng cáo camera an ninh gia đình chiếu cảnh người mẹ xem con ngủ từ văn phòng, với khẩu hiệu 'Yên tâm, dù bạn ở bất cứ đâu.' Quảng cáo chủ yếu nhắm vào tầng nào trong tháp nhu cầu Maslow?",
"options": [
"Nhu cầu tự thể hiện.",
"Nhu cầu sinh lý.",
"Nhu cầu an toàn.",
"Nhu cầu xã hội."
],
"explanation": "Tháp Maslow đi từ nhu cầu sinh lý, an toàn, xã hội và được tôn trọng lên đến tự thể hiện. An ninh và sự bảo vệ thuộc nhu cầu an toàn."
}
},
{
"id": "E5-Q17",
"exam": 5,
"no": 17,
"chapter": "4",
"answer": "A",
"en": {
"question": "A steel supplier segments its industrial customers by order size, purchasing approach (centralized or decentralized buying), technology used and urgency of delivery. What does this illustrate?",
"options": [
"Business markets can be segmented with many consumer variables plus operating characteristics, purchasing approaches, situational factors and personal characteristics.",
"This is intermarket segmentation across different countries.",
"Business markets cannot be segmented, because all industrial buyers behave the same way.",
"Only geographic variables can be used to segment business markets."
],
"explanation": "Consumer and business marketers use many of the same variables, but business marketers also use customer operating characteristics, purchasing approaches, situational factors and personal characteristics."
},
"vi": {
"question": "Một nhà cung cấp thép phân khúc khách hàng công nghiệp theo quy mô đơn hàng, cách thức mua (mua tập trung hay phân tán), công nghệ sử dụng và mức độ khẩn cấp của giao hàng. Điều này minh họa gì?",
"options": [
"Thị trường doanh nghiệp có thể phân khúc bằng nhiều biến tiêu dùng cộng thêm đặc điểm vận hành, cách thức mua, yếu tố tình huống và đặc điểm cá nhân.",
"Đây là phân khúc liên thị trường giữa các quốc gia khác nhau.",
"Thị trường doanh nghiệp không thể phân khúc vì mọi người mua công nghiệp đều hành xử như nhau.",
"Chỉ có thể dùng biến địa lý để phân khúc thị trường doanh nghiệp."
],
"explanation": "Marketer tiêu dùng và B2B dùng nhiều biến giống nhau, nhưng marketer B2B còn dùng đặc điểm vận hành của khách hàng, cách thức mua, yếu tố tình huống và đặc điểm cá nhân."
}
},
{
"id": "E5-Q18",
"exam": 5,
"no": 18,
"chapter": "4",
"answer": "C",
"en": {
"question": "For a market segment to be effective and worth the company's investment, what does the 'Substantial' criterion in the MASDA standard require?",
"options": [
"The company must be able to measure the segment's size and purchasing power.",
"Segments must respond differently to different marketing mixes.",
"The segment must be large or profitable enough to be worth a separate marketing program.",
"The company must have enough staff to serve everyone in the segment."
],
"explanation": "Substantial means large and profitable enough to serve; measurable concerns size and purchasing power; differentiable concerns response."
},
"vi": {
"question": "Để một phân khúc thị trường hiệu quả và đáng để công ty đầu tư, tiêu chí 'Đủ lớn' (Substantial) trong chuẩn MASDA đòi hỏi điều gì?",
"options": [
"Công ty phải đo được quy mô và sức mua của phân khúc.",
"Các phân khúc phải phản ứng khác nhau với các phối thức marketing khác nhau.",
"Phân khúc phải đủ lớn hoặc đủ sinh lời để xứng đáng có một chương trình marketing riêng.",
"Công ty phải có đủ nhân viên để phục vụ mọi người trong phân khúc."
],
"explanation": "Đủ lớn nghĩa là đủ quy mô và sinh lời để phục vụ; đo lường được liên quan đến quy mô và sức mua; khác biệt được liên quan đến phản ứng."
}
},
{
"id": "E5-Q19",
"exam": 5,
"no": 19,
"chapter": "4",
"answer": "B",
"en": {
"question": "A luxury pen maker offers the finest craftsmanship and charges an even higher price to cover the higher costs, so that owning one signals status and a lifestyle. Which value proposition is this?",
"options": [
"Less for much less.",
"More for more.",
"More for the same.",
"The same for less."
],
"explanation": "'More for more' positioning involves providing the most upscale product and charging a higher price to cover the higher costs. It confers prestige but is vulnerable to imitators claiming the same quality for less."
},
"vi": {
"question": "Một hãng bút cao cấp mang đến tay nghề chế tác tinh xảo nhất và định giá còn cao hơn để bù chi phí cao hơn, khiến việc sở hữu bút trở thành biểu tượng địa vị và lối sống. Đây là tuyên bố giá trị nào?",
"options": [
"Ít hơn mà rẻ hơn nhiều.",
"Hơn mà giá cao hơn (More for more).",
"Hơn mà giá như nhau.",
"Như nhau mà giá rẻ hơn."
],
"explanation": "Định vị 'Hơn mà giá cao hơn' là cung cấp sản phẩm cao cấp nhất và định giá cao hơn để bù chi phí. Nó mang lại uy tín nhưng dễ bị kẻ bắt chước tấn công khi tuyên bố cùng chất lượng mà rẻ hơn."
}
},
{
"id": "E5-Q20",
"exam": 5,
"no": 20,
"chapter": "4",
"answer": "B",
"en": {
"question": "Comparing 'Differentiated marketing' with 'Undifferentiated marketing', what is the biggest challenge a firm pursuing differentiated marketing must face?",
"options": [
"Modern digital tools cannot be applied.",
"Business costs rise significantly (R&D, producing many models, varied inventory and separate communication costs for each segment).",
"Customers cannot recognize the brand in the market.",
"Sales are always lower than with undifferentiated marketing."
],
"explanation": "Differentiated marketing usually creates more sales but also higher costs."
},
"vi": {
"question": "So sánh 'Marketing phân biệt' với 'Marketing không phân biệt', thách thức lớn nhất mà doanh nghiệp theo đuổi marketing phân biệt phải đối mặt là gì?",
"options": [
"Không thể áp dụng công cụ số hiện đại.",
"Chi phí kinh doanh tăng đáng kể (R&D, sản xuất nhiều mẫu, tồn kho đa dạng và chi phí truyền thông riêng cho từng phân khúc).",
"Khách hàng không nhận ra thương hiệu trên thị trường.",
"Doanh số luôn thấp hơn marketing không phân biệt."
],
"explanation": "Marketing phân biệt thường tạo ra doanh số lớn hơn nhưng cũng tốn chi phí cao hơn."
}
},
{
"id": "E5-Q21",
"exam": 5,
"no": 21,
"chapter": "4",
"answer": "C",
"en": {
"question": "An airline groups its customers into heavy, medium and light flyers and designs its loyalty program mainly around the heavy flyers. Which segmentation basis is this?",
"options": [
"Psychographic segmentation by personality.",
"Geographic segmentation by region.",
"Behavioral segmentation by usage rate.",
"Demographic segmentation by income."
],
"explanation": "Behavioral segmentation uses occasions, benefits sought, user status, usage rate and loyalty status. Heavy users are often a small share of buyers but a large share of consumption."
},
"vi": {
"question": "Một hãng hàng không chia khách hàng thành nhóm bay nhiều, bay vừa và bay ít, và thiết kế chương trình khách hàng thân thiết chủ yếu cho nhóm bay nhiều. Đây là cơ sở phân khúc nào?",
"options": [
"Phân khúc tâm lý theo tính cách.",
"Phân khúc địa lý theo vùng.",
"Phân khúc hành vi theo mức độ sử dụng.",
"Phân khúc nhân khẩu học theo thu nhập."
],
"explanation": "Phân khúc hành vi dùng dịp mua, lợi ích tìm kiếm, tình trạng người dùng, mức độ sử dụng và mức trung thành. Người dùng nhiều thường chiếm tỷ lệ nhỏ người mua nhưng chiếm phần lớn lượng tiêu thụ."
}
},
{
"id": "E5-Q22",
"exam": 5,
"no": 22,
"chapter": "4",
"answer": "D",
"en": {
"question": "According to Kotler, what should a market leader do to remain number one in its market?",
"options": [
"Cut prices across all lines to start a price war.",
"Specialize in a small niche that larger firms ignore.",
"Copy the market challenger's products and prices exactly.",
"Expand total demand (new users, new uses, more usage), protect its current market share, and try to increase its share further."
],
"explanation": "The leader benefits most when total demand grows, so it seeks new users, new uses and more usage. It must also defend its share against challengers and can try to expand share profitably."
},
"vi": {
"question": "Theo Kotler, người dẫn đầu thị trường nên làm gì để giữ vị trí số một?",
"options": [
"Giảm giá trên mọi dòng sản phẩm để khơi mào chiến tranh giá.",
"Chuyên môn hóa vào một ngách nhỏ mà các công ty lớn bỏ qua.",
"Sao chép y nguyên sản phẩm và giá của người thách thức.",
"Mở rộng tổng cầu (người dùng mới, công dụng mới, dùng nhiều hơn), bảo vệ thị phần hiện tại, và cố gắng tăng thêm thị phần."
],
"explanation": "Người dẫn đầu hưởng lợi nhiều nhất khi tổng cầu tăng, nên tìm người dùng mới, công dụng mới và dùng nhiều hơn. Họ cũng phải bảo vệ thị phần trước người thách thức và có thể mở rộng thị phần một cách có lãi."
}
},
{
"id": "E5-Q23",
"exam": 5,
"no": 23,
"chapter": "4",
"answer": "B",
"en": {
"question": "In product positioning, what is a defensible 'Competitive Advantage'?",
"options": [
"Expanding the factory to twice the size of rivals'.",
"An advantage gained by delivering superior value to target customers, through lower prices or by providing more benefits that justify higher prices.",
"Registering a trademark with a government agency.",
"Any new product feature the engineering department has just invented."
],
"explanation": "Kotler defines competitive advantage as an advantage over competitors gained by offering consumers greater value."
},
"vi": {
"question": "Trong định vị sản phẩm, 'Lợi thế cạnh tranh' có thể bảo vệ được là gì?",
"options": [
"Mở rộng nhà máy lớn gấp đôi đối thủ.",
"Lợi thế có được nhờ mang lại giá trị vượt trội cho khách hàng mục tiêu, bằng giá thấp hơn hoặc bằng cách cung cấp nhiều lợi ích hơn để biện minh cho giá cao hơn.",
"Đăng ký nhãn hiệu với cơ quan nhà nước.",
"Bất kỳ tính năng sản phẩm mới nào mà bộ phận kỹ thuật vừa phát minh."
],
"explanation": "Kotler định nghĩa lợi thế cạnh tranh là lợi thế so với đối thủ có được nhờ mang lại giá trị lớn hơn cho người tiêu dùng."
}
},
{
"id": "E5-Q24",
"exam": 5,
"no": 24,
"chapter": "4",
"answer": "B",
"en": {
"question": "In competitor analysis, at which level does a traditional digital-camera maker classify smartphones with high-resolution cameras as competitors?",
"options": [
"Not competitors at all because they are in a different industry code.",
"Substitute (industry-level) competitors that satisfy the same consumer need to capture images.",
"Direct brand competitors of the same type.",
"State-monopoly competitors."
],
"explanation": "Smartphones satisfy the same need for capturing images by a different technology, making them substitutes."
},
"vi": {
"question": "Khi phân tích đối thủ, một hãng máy ảnh kỹ thuật số truyền thống xếp điện thoại thông minh có camera độ phân giải cao vào cấp độ đối thủ nào?",
"options": [
"Hoàn toàn không phải đối thủ vì thuộc mã ngành khác.",
"Đối thủ thay thế (cấp ngành) cùng thỏa mãn nhu cầu chụp ảnh của người tiêu dùng.",
"Đối thủ thương hiệu trực tiếp cùng loại.",
"Đối thủ độc quyền nhà nước."
],
"explanation": "Điện thoại thông minh thỏa mãn cùng nhu cầu chụp ảnh bằng một công nghệ khác, nên là sản phẩm thay thế."
}
},
{
"id": "E5-Q25",
"exam": 5,
"no": 25,
"chapter": "4",
"answer": "C",
"en": {
"question": "Even when competing offers look the same, buyers may perceive a difference because of a company's or brand's symbols and heritage, such as a well-known logo or iconic arches. Which line of differentiation is this?",
"options": [
"Channel differentiation.",
"Services differentiation.",
"Image differentiation.",
"People differentiation."
],
"explanation": "A company or brand image should convey a distinctive message about the product's major benefits and positioning. Symbols, colors, slogans and heritage build image differentiation."
},
"vi": {
"question": "Ngay cả khi các sản phẩm cạnh tranh trông giống nhau, người mua vẫn có thể cảm nhận khác biệt nhờ biểu tượng và di sản của công ty hay thương hiệu, như một logo nổi tiếng hay mái vòm biểu tượng. Đây là hướng khác biệt hóa nào?",
"options": [
"Khác biệt hóa kênh.",
"Khác biệt hóa dịch vụ.",
"Khác biệt hóa hình ảnh.",
"Khác biệt hóa con người."
],
"explanation": "Hình ảnh công ty hay thương hiệu nên truyền tải thông điệp riêng biệt về lợi ích chính và định vị của sản phẩm. Biểu tượng, màu sắc, khẩu hiệu và di sản tạo nên khác biệt hóa hình ảnh."
}
},
{
"id": "E5-Q26",
"exam": 5,
"no": 26,
"chapter": "5",
"answer": "C",
"en": {
"question": "The label on a bottle of fish sauce shows the brand, the ingredients, the production date, usage instructions and attractive graphics. Which three functions does a label perform?",
"options": [
"It sets the price, distributes the product and finances inventory.",
"It serves as the primary, secondary and shipping package.",
"It identifies the product or brand, describes the product, and promotes the brand.",
"It protects, stores and transports the product."
],
"explanation": "Labels identify the product or brand, describe attributes (who made it, where, when, contents, how to use it safely) and promote the brand through graphics and wording."
},
"vi": {
"question": "Nhãn trên chai nước mắm ghi thương hiệu, thành phần, ngày sản xuất, hướng dẫn sử dụng và đồ họa bắt mắt. Nhãn thực hiện ba chức năng nào?",
"options": [
"Định giá, phân phối sản phẩm và tài trợ tồn kho.",
"Làm bao bì sơ cấp, thứ cấp và bao bì vận chuyển.",
"Nhận diện sản phẩm hoặc thương hiệu, mô tả sản phẩm, và quảng bá thương hiệu.",
"Bảo vệ, lưu trữ và vận chuyển sản phẩm."
],
"explanation": "Nhãn nhận diện sản phẩm hoặc thương hiệu, mô tả thuộc tính (ai làm, ở đâu, khi nào, thành phần, cách dùng an toàn) và quảng bá thương hiệu qua đồ họa và lời lẽ."
}
},
{
"id": "E5-Q27",
"exam": 5,
"no": 27,
"chapter": "5",
"answer": "A",
"en": {
"question": "A private clinic keeps its lobby spotless, displays doctors' certificates, uses modern equipment and professional uniforms, because patients cannot see or test the service before buying. Which service characteristic is it managing?",
"options": [
"Intangibility, by giving tangible signals of quality through people, place, equipment and price.",
"Variability, by letting each doctor set his own procedures.",
"Perishability, by storing unused appointments for later.",
"Inseparability, by separating doctors from patients."
],
"explanation": "Services cannot be seen, tasted, felt, heard or smelled before purchase, so buyers look for tangible evidence of quality. Firms 'tangibilize' the service."
},
"vi": {
"question": "Một phòng khám tư giữ sảnh luôn sạch bóng, treo chứng chỉ của bác sĩ, dùng thiết bị hiện đại và đồng phục chuyên nghiệp, vì bệnh nhân không thể nhìn thấy hay thử dịch vụ trước khi mua. Phòng khám đang quản lý đặc tính dịch vụ nào?",
"options": [
"Tính vô hình, bằng cách đưa ra tín hiệu hữu hình về chất lượng qua con người, địa điểm, thiết bị và giá.",
"Tính không đồng nhất, bằng cách để mỗi bác sĩ tự đặt quy trình riêng.",
"Tính không lưu trữ được, bằng cách lưu các lịch hẹn chưa dùng để dùng sau.",
"Tính không tách rời, bằng cách tách bác sĩ khỏi bệnh nhân."
],
"explanation": "Dịch vụ không thể nhìn, nếm, sờ, nghe hay ngửi trước khi mua, nên người mua tìm bằng chứng hữu hình về chất lượng. Doanh nghiệp 'hữu hình hóa' dịch vụ."
}
},
{
"id": "E5-Q28",
"exam": 5,
"no": 28,
"chapter": "5",
"answer": "A",
"en": {
"question": "In the Service Marketing Triangle, between which parties does 'Interactive marketing' take place?",
"options": [
"Between frontline employees and customers at the moment of service delivery (the service encounter).",
"Between the company and its internal employees through training and reward policies.",
"Between company management and target customers through TV advertising.",
"Between shareholders and the company's supervisory board."
],
"explanation": "Interactive marketing is the employee-customer link at the service encounter, where the promise is delivered."
},
"vi": {
"question": "Trong Tam giác marketing dịch vụ, 'Marketing tương tác' diễn ra giữa những bên nào?",
"options": [
"Giữa nhân viên tuyến đầu và khách hàng tại thời điểm cung cấp dịch vụ (điểm tiếp xúc dịch vụ).",
"Giữa công ty và nhân viên nội bộ qua chính sách đào tạo và khen thưởng.",
"Giữa ban lãnh đạo công ty và khách hàng mục tiêu qua quảng cáo truyền hình.",
"Giữa cổ đông và ban kiểm soát của công ty."
],
"explanation": "Marketing tương tác là liên kết nhân viên – khách hàng tại điểm tiếp xúc dịch vụ, nơi lời hứa được thực hiện."
}
},
{
"id": "E5-Q29",
"exam": 5,
"no": 29,
"chapter": "5",
"answer": "D",
"en": {
"question": "What is the difference between product 'style' and product 'design'?",
"options": [
"Style concerns how the product works; design concerns only its color and shape.",
"Style is set by the government; design is set by distributors.",
"Style and design are identical terms for the product's packaging.",
"Style describes the product's appearance and may grab attention yet be hard to use; design contributes to usefulness as well as looks and starts from watching customers use the product."
],
"explanation": "Style and design are product attribute decisions. A style can be copied easily, but a design system built on customer use is far harder to copy."
},
"vi": {
"question": "Khác biệt giữa 'kiểu dáng' (style) và 'thiết kế' (design) sản phẩm là gì?",
"options": [
"Kiểu dáng liên quan đến cách sản phẩm hoạt động; thiết kế chỉ liên quan đến màu sắc và hình dạng.",
"Kiểu dáng do nhà nước quy định; thiết kế do nhà phân phối quyết định.",
"Kiểu dáng và thiết kế là hai thuật ngữ giống hệt nhau chỉ bao bì sản phẩm.",
"Kiểu dáng mô tả vẻ ngoài của sản phẩm, có thể gây chú ý nhưng khó dùng; thiết kế góp phần vào cả công dụng lẫn vẻ ngoài và bắt đầu từ việc quan sát khách hàng sử dụng sản phẩm."
],
"explanation": "Kiểu dáng và thiết kế là quyết định về thuộc tính sản phẩm. Kiểu dáng dễ bị sao chép, nhưng một hệ thống thiết kế xây dựng từ cách khách hàng sử dụng thì khó sao chép hơn nhiều."
}
},
{
"id": "E5-Q30",
"exam": 5,
"no": 30,
"chapter": "5",
"answer": "D",
"en": {
"question": "In the 8-step New Product Development (NPD) process, why must 'Idea screening' be done rigorously right after 'Idea generation'?",
"options": [
"Because this is the stage where costly market testing has already begun.",
"Because competitors will sue if screening is not done.",
"Because the company must complete its TV advertising campaign in this step.",
"Because its purpose is to drop poor ideas as early as possible, since development costs rise sharply in later steps (R&D, trial production, commercialization)."
],
"explanation": "Weak ideas should be eliminated early because costs escalate in later development stages."
},
"vi": {
"question": "Trong tiến trình Phát triển sản phẩm mới (NPD) 8 bước, vì sao 'Sàng lọc ý tưởng' phải làm nghiêm ngặt ngay sau 'Hình thành ý tưởng'?",
"options": [
"Vì đây là giai đoạn đã bắt đầu thử nghiệm thị trường tốn kém.",
"Vì đối thủ sẽ kiện nếu không sàng lọc.",
"Vì công ty phải hoàn thành chiến dịch quảng cáo truyền hình ở bước này.",
"Vì mục đích là loại bỏ ý tưởng kém càng sớm càng tốt, do chi phí phát triển tăng mạnh ở các bước sau (R&D, sản xuất thử, thương mại hóa)."
],
"explanation": "Ý tưởng yếu nên bị loại sớm vì chi phí leo thang ở các giai đoạn phát triển sau."
}
},
{
"id": "E5-Q31",
"exam": 5,
"no": 31,
"chapter": "5",
"answer": "A",
"en": {
"question": "Which set of characteristics and strategies matches the Introduction stage of the product life cycle?",
"options": [
"Low sales, negative profits and innovators as customers; offer a basic product, use cost-plus pricing, build selective distribution and product awareness.",
"Rapidly rising sales and early adopters; offer product extensions, price to penetrate and build intensive distribution.",
"Peak sales and mainstream adopters; diversify brands and models and price to match or beat competitors.",
"Declining sales and lagging adopters; phase out weak items and cut price."
],
"explanation": "The PLC summary table links each stage to sales, profits, customers and the 4Ps. Introduction has slow sales and negative profits because of launch costs."
},
"vi": {
"question": "Bộ đặc điểm và chiến lược nào khớp với giai đoạn Giới thiệu của chu kỳ sống sản phẩm?",
"options": [
"Doanh số thấp, lợi nhuận âm, khách hàng là người đổi mới; cung cấp sản phẩm cơ bản, định giá cộng chi phí, xây dựng phân phối chọn lọc và tạo nhận biết sản phẩm.",
"Doanh số tăng nhanh, khách hàng là người chấp nhận sớm; mở rộng sản phẩm, định giá thâm nhập và xây dựng phân phối rộng rãi.",
"Doanh số đạt đỉnh, khách hàng là số đông; đa dạng hóa thương hiệu và mẫu mã, định giá ngang hoặc thấp hơn đối thủ.",
"Doanh số giảm, khách hàng là người chậm chân; loại dần mặt hàng yếu và giảm giá."
],
"explanation": "Bảng tóm tắt PLC liên kết mỗi giai đoạn với doanh số, lợi nhuận, khách hàng và 4P. Giai đoạn giới thiệu có doanh số chậm và lợi nhuận âm do chi phí tung sản phẩm."
}
},
{
"id": "E5-Q32",
"exam": 5,
"no": 32,
"chapter": "5",
"answer": "D",
"en": {
"question": "A company carries 4 product lines with a total of 35 items across all of them. The figure 35 measures which dimension of the product mix?",
"options": [
"Product mix consistency.",
"Product mix depth.",
"Product mix width.",
"Product mix length."
],
"explanation": "Width is the number of product lines, length the total number of items within the lines, depth the number of versions of each product, and consistency how closely the lines are related."
},
"vi": {
"question": "Một công ty có 4 dòng sản phẩm với tổng cộng 35 mặt hàng. Con số 35 đo chiều nào của danh mục sản phẩm?",
"options": [
"Tính nhất quán của danh mục sản phẩm.",
"Chiều sâu của danh mục sản phẩm.",
"Chiều rộng của danh mục sản phẩm.",
"Chiều dài của danh mục sản phẩm."
],
"explanation": "Chiều rộng là số dòng sản phẩm, chiều dài là tổng số mặt hàng trong các dòng, chiều sâu là số phiên bản của mỗi sản phẩm, và tính nhất quán là mức độ liên quan giữa các dòng."
}
},
{
"id": "E5-Q33",
"exam": 5,
"no": 33,
"chapter": "5",
"answer": "B",
"en": {
"question": "When a product enters the Decline stage of the PLC, which of the following marketing decisions does NOT fit standard marketing principles?",
"options": [
"Eliminate unprofitable distribution channels.",
"Suddenly raise the mass TV advertising budget to stimulate the whole market back into the growth stage.",
"Sell the brand or production line outright to another company.",
"Harvest the product by cutting R&D, maintenance and advertising costs."
],
"explanation": "In decline, firms maintain, harvest or drop the product; a sharp rise in mass advertising to revive growth contradicts these options."
},
"vi": {
"question": "Khi sản phẩm bước vào giai đoạn Suy thoái của PLC, quyết định marketing nào sau đây KHÔNG phù hợp với nguyên tắc marketing chuẩn?",
"options": [
"Loại bỏ các kênh phân phối không sinh lời.",
"Đột ngột tăng ngân sách quảng cáo truyền hình đại chúng để kích thích cả thị trường quay lại giai đoạn tăng trưởng.",
"Bán đứt thương hiệu hoặc dây chuyền sản xuất cho công ty khác.",
"Thu hoạch sản phẩm bằng cách cắt chi phí R&D, bảo trì và quảng cáo."
],
"explanation": "Ở giai đoạn suy thoái, doanh nghiệp duy trì, thu hoạch hoặc loại bỏ sản phẩm; tăng mạnh quảng cáo đại chúng để vực dậy tăng trưởng mâu thuẫn với các lựa chọn này."
}
},
{
"id": "E5-Q34",
"exam": 5,
"no": 34,
"chapter": "5",
"answer": "B",
"en": {
"question": "According to Kotler, how do brand names help consumers?",
"options": [
"They replace the need for packaging and labeling.",
"They help consumers identify products that might benefit them and say something about product quality and consistency.",
"They legally guarantee that the branded product has the lowest price.",
"They matter only for industrial products, not consumer products."
],
"explanation": "A brand is a name, term, sign, symbol or design that identifies the maker or seller. Buyers who always buy the same brand know they will get the same features, benefits and quality."
},
"vi": {
"question": "Theo Kotler, tên thương hiệu giúp người tiêu dùng như thế nào?",
"options": [
"Chúng thay thế nhu cầu về bao bì và nhãn mác.",
"Chúng giúp người tiêu dùng nhận diện sản phẩm có thể có lợi cho mình và nói lên điều gì đó về chất lượng và sự nhất quán của sản phẩm.",
"Chúng đảm bảo về mặt pháp lý rằng sản phẩm có thương hiệu có giá thấp nhất.",
"Chúng chỉ quan trọng với sản phẩm công nghiệp, không với sản phẩm tiêu dùng."
],
"explanation": "Thương hiệu là tên, thuật ngữ, dấu hiệu, biểu tượng hoặc thiết kế nhận diện nhà sản xuất hay người bán. Người mua luôn mua cùng một thương hiệu biết họ sẽ nhận được cùng tính năng, lợi ích và chất lượng."
}
},
{
"id": "E5-Q35",
"exam": 5,
"no": 35,
"chapter": "6",
"answer": "D",
"en": {
"question": "A single state-owned company supplies electricity in a country, and its tariffs must be approved by the government. Which market structure is this, and how much pricing freedom does the firm have?",
"options": [
"Pure competition: no freedom because the market sets the price.",
"Oligopolistic competition: limited freedom because a few rivals respond to every move.",
"Monopolistic competition: wide freedom because products are differentiated.",
"Pure monopoly: wide pricing freedom in theory, but usually constrained by government regulation."
],
"explanation": "The lecture's four market types: pure competition, monopolistic competition, oligopolistic competition and pure monopoly. A regulated monopoly may be required to set rates that allow only a fair return."
},
"vi": {
"question": "Một công ty nhà nước duy nhất cung cấp điện trong một quốc gia, và biểu giá phải được chính phủ phê duyệt. Đây là cấu trúc thị trường nào và doanh nghiệp có bao nhiêu quyền tự do định giá?",
"options": [
"Cạnh tranh hoàn hảo: không có quyền tự do vì thị trường quyết định giá.",
"Cạnh tranh độc quyền nhóm: quyền tự do hạn chế vì vài đối thủ phản ứng với mọi động thái.",
"Cạnh tranh độc quyền: quyền tự do rộng vì sản phẩm được khác biệt hóa.",
"Độc quyền thuần túy: quyền tự do định giá rộng về lý thuyết, nhưng thường bị quy định nhà nước ràng buộc."
],
"explanation": "Bốn loại thị trường trong bài giảng: cạnh tranh hoàn hảo, cạnh tranh độc quyền, cạnh tranh độc quyền nhóm và độc quyền thuần túy. Độc quyền bị quản lý có thể bị buộc đặt mức giá chỉ cho phép lợi nhuận hợp lý."
}
},
{
"id": "E5-Q36",
"exam": 5,
"no": 36,
"chapter": "6",
"answer": "A",
"en": {
"question": "A laptop maker sells three configurations of one line at 18, 25 and 35 million VND, with price steps based on cost differences, customer evaluations of features and competitors' prices. Which pricing situation is this?",
"options": [
"Product line pricing.",
"Captive-product pricing.",
"Optional-product pricing.",
"Product bundle pricing."
],
"explanation": "Product line pricing sets price steps between products in a line. The seller's task is to establish perceived quality differences that support the price differences."
},
"vi": {
"question": "Một hãng laptop bán ba cấu hình của cùng một dòng với giá 18, 25 và 35 triệu đồng, các bậc giá dựa trên chênh lệch chi phí, đánh giá của khách hàng về tính năng và giá của đối thủ. Đây là tình huống định giá nào?",
"options": [
"Định giá dòng sản phẩm.",
"Định giá sản phẩm bắt buộc.",
"Định giá sản phẩm tùy chọn.",
"Định giá trọn gói."
],
"explanation": "Định giá dòng sản phẩm đặt các bậc giá giữa các sản phẩm trong một dòng. Nhiệm vụ của người bán là tạo ra khác biệt chất lượng cảm nhận để hỗ trợ khác biệt về giá."
}
},
{
"id": "E5-Q37",
"exam": 5,
"no": 37,
"chapter": "6",
"answer": "B",
"en": {
"question": "To win a large new customer in a distant province, a cement producer pays all of the shipping costs itself. Which geographical pricing form is this?",
"options": [
"Uniform-delivered pricing.",
"Freight-absorption pricing.",
"Zone pricing.",
"FOB-origin pricing."
],
"explanation": "In freight-absorption pricing the seller absorbs all or part of the freight charges to get the business in a distant market, hoping larger volume lowers average costs."
},
"vi": {
"question": "Để giành một khách hàng lớn mới ở một tỉnh xa, một nhà sản xuất xi măng tự chịu toàn bộ chi phí vận chuyển. Đây là hình thức định giá theo địa lý nào?",
"options": [
"Định giá giao hàng đồng nhất.",
"Định giá chịu cước vận chuyển (freight-absorption).",
"Định giá theo vùng.",
"Định giá FOB tại nơi xuất xứ."
],
"explanation": "Trong định giá chịu cước, người bán gánh toàn bộ hoặc một phần cước vận chuyển để giành được hợp đồng ở thị trường xa, hy vọng sản lượng lớn hơn sẽ làm giảm chi phí bình quân."
}
},
{
"id": "E5-Q38",
"exam": 5,
"no": 38,
"chapter": "6",
"answer": "D",
"en": {
"question": "When demand for a product is 'Price Elastic' (elasticity coefficient > 1), if the company decides to RAISE its selling price, what will certainly happen to Total Revenue?",
"options": [
"Total revenue will vary randomly and unpredictably.",
"Total revenue will certainly rise.",
"Total revenue will be completely unchanged.",
"Total revenue will certainly fall (because the percentage drop in quantity demanded exceeds the percentage price increase)."
],
"explanation": "With elastic demand, quantity responds more than proportionally to price, so a price rise lowers revenue."
},
"vi": {
"question": "Khi cầu của một sản phẩm 'Co giãn theo giá' (hệ số co giãn > 1), nếu công ty quyết định TĂNG giá bán thì Tổng doanh thu chắc chắn sẽ thế nào?",
"options": [
"Tổng doanh thu biến động ngẫu nhiên, không dự đoán được.",
"Tổng doanh thu chắc chắn tăng.",
"Tổng doanh thu hoàn toàn không đổi.",
"Tổng doanh thu chắc chắn giảm (vì phần trăm giảm lượng cầu lớn hơn phần trăm tăng giá)."
],
"explanation": "Với cầu co giãn, lượng cầu phản ứng mạnh hơn tỷ lệ so với giá, nên tăng giá làm giảm doanh thu."
}
},
{
"id": "E5-Q39",
"exam": 5,
"no": 39,
"chapter": "6",
"answer": "A",
"en": {
"question": "Three cement makers secretly agree to sell at the same price instead of competing independently. Which unlawful pricing practice is this?",
"options": [
"Price fixing.",
"Predatory pricing.",
"Deceptive pricing.",
"Price discrimination."
],
"explanation": "Price fixing is sellers agreeing on prices with each other. Predatory pricing is selling below cost to drive out a rival; deceptive pricing states prices or savings that are not actually available."
},
"vi": {
"question": "Ba nhà sản xuất xi măng bí mật thỏa thuận bán cùng một giá thay vì cạnh tranh độc lập. Đây là hành vi định giá bất hợp pháp nào?",
"options": [
"Thỏa thuận ấn định giá (price fixing).",
"Định giá hủy diệt.",
"Định giá lừa dối.",
"Phân biệt giá."
],
"explanation": "Ấn định giá là việc các người bán thỏa thuận giá với nhau. Định giá hủy diệt là bán dưới giá thành để loại đối thủ; định giá lừa dối là công bố giá hoặc mức tiết kiệm không thực sự có."
}
},
{
"id": "E5-Q40",
"exam": 5,
"no": 40,
"chapter": "6",
"answer": "B",
"en": {
"question": "A shop tags a jacket 'Was 2,500,000 VND, now 990,000 VND', although the jacket was never actually sold at 2,500,000 VND. Which practice is this?",
"options": [
"Price fixing between competing retailers.",
"Deceptive pricing: stating prices or savings that are not actually available, such as an inflated original price.",
"Lawful segmented pricing by product form.",
"Psychological odd pricing, which is always lawful."
],
"explanation": "Deceptive pricing misleads consumers about the size of a discount by using a fictitious reference price. It falls under public policy concerns in pricing."
},
"vi": {
"question": "Một cửa hàng gắn nhãn áo khoác 'Giá cũ 2.500.000 đồng, nay 990.000 đồng', dù chiếc áo chưa bao giờ thực sự được bán với giá 2.500.000 đồng. Đây là hành vi gì?",
"options": [
"Ấn định giá giữa các nhà bán lẻ cạnh tranh.",
"Định giá lừa dối: công bố giá hoặc mức tiết kiệm không thực sự có, như thổi phồng giá gốc.",
"Định giá phân khúc hợp pháp theo hình thức sản phẩm.",
"Định giá lẻ tâm lý, luôn hợp pháp."
],
"explanation": "Định giá lừa dối đánh lừa người tiêu dùng về mức giảm giá bằng giá tham chiếu ảo. Đây là vấn đề chính sách công trong định giá."
}
},
{
"id": "E5-Q41",
"exam": 5,
"no": 41,
"chapter": "6",
"answer": "D",
"en": {
"question": "A large company deliberately sets prices far below actual production cost to crush smaller competitors and monopolize the market, then raises prices sharply to recoup losses. Which illegal practice does the law regard this as?",
"options": [
"Retail price maintenance.",
"Price fixing.",
"Deceptive pricing.",
"Predatory pricing."
],
"explanation": "Predatory pricing below cost to eliminate rivals is illegal."
},
"vi": {
"question": "Một công ty lớn cố tình đặt giá thấp hơn nhiều so với giá thành sản xuất thực tế để đè bẹp đối thủ nhỏ và độc chiếm thị trường, rồi tăng giá mạnh để bù lỗ. Luật xem đây là hành vi bất hợp pháp nào?",
"options": [
"Duy trì giá bán lẻ.",
"Ấn định giá.",
"Định giá lừa dối.",
"Định giá hủy diệt (predatory pricing)."
],
"explanation": "Định giá hủy diệt dưới giá thành để loại đối thủ là bất hợp pháp."
}
},
{
"id": "E5-Q42",
"exam": 5,
"no": 42,
"chapter": "6",
"answer": "C",
"en": {
"question": "In a market structure of 'Monopolistic competition', how much freedom does a firm have in setting prices?",
"options": [
"Completely controlled by the market price; sellers are price takers.",
"Entirely dependent on approval by the state price commission.",
"Relatively wide (a broad price range), because the firm can differentiate product, service and brand to justify price differences.",
"Very limited, because each price move is immediately retaliated against by a few large rivals."
],
"explanation": "Monopolistic competition has many sellers with differentiated offers, giving a range of prices."
},
"vi": {
"question": "Trong cấu trúc thị trường 'Cạnh tranh độc quyền', doanh nghiệp có bao nhiêu quyền tự do định giá?",
"options": [
"Hoàn toàn bị giá thị trường chi phối; người bán là người chấp nhận giá.",
"Hoàn toàn phụ thuộc vào sự phê duyệt của ủy ban giá nhà nước.",
"Tương đối rộng (khoảng giá rộng), vì doanh nghiệp có thể khác biệt hóa sản phẩm, dịch vụ và thương hiệu để biện minh cho chênh lệch giá.",
"Rất hạn chế, vì mỗi động thái giá đều bị vài đối thủ lớn trả đũa ngay."
],
"explanation": "Cạnh tranh độc quyền có nhiều người bán với sản phẩm khác biệt, tạo ra một khoảng giá."
}
},
{
"id": "E5-Q43",
"exam": 5,
"no": 43,
"chapter": "6",
"answer": "A",
"en": {
"question": "Facing higher raw-material costs due to inflation, instead of raising the list price on the package and provoking negative reactions, many confectionery makers keep the selling price but cut the pack weight from 100 g to 85 g. What is this phenomenon in business called?",
"options": [
"Shrinkflation.",
"Cost-plus pricing.",
"Skimming pricing.",
"Everyday low pricing."
],
"explanation": "Shrinkflation reduces product size or quantity while holding the price constant."
},
"vi": {
"question": "Trước chi phí nguyên liệu tăng do lạm phát, thay vì tăng giá niêm yết trên bao bì và gây phản ứng tiêu cực, nhiều nhà sản xuất bánh kẹo giữ nguyên giá bán nhưng giảm trọng lượng gói từ 100 g xuống 85 g. Hiện tượng kinh doanh này gọi là gì?",
"options": [
"Lạm phát thu nhỏ (shrinkflation).",
"Định giá cộng chi phí.",
"Định giá hớt váng.",
"Định giá thấp hằng ngày."
],
"explanation": "Shrinkflation là giảm kích cỡ hoặc số lượng sản phẩm trong khi giữ nguyên giá."
}
},
{
"id": "E5-Q44",
"exam": 5,
"no": 44,
"chapter": "7",
"answer": "A",
"en": {
"question": "A manufacturer wants its dealers to push a new low-margin model to grow market share, while dealers prefer to sell high-margin models to maximize their own profit. Which cause of channel conflict is this?",
"options": [
"Incompatible goals.",
"Intermediary dependence on the producer.",
"Differences in perception.",
"Unclear roles and rights."
],
"explanation": "The lecture lists four causes of conflict: incompatible goals, unclear roles and rights, differences in perception, and intermediaries' dependence on the producer."
},
"vi": {
"question": "Một nhà sản xuất muốn đại lý đẩy mạnh mẫu mới biên lợi nhuận thấp để tăng thị phần, trong khi đại lý muốn bán mẫu biên lợi nhuận cao để tối đa hóa lợi nhuận riêng. Đây là nguyên nhân xung đột kênh nào?",
"options": [
"Mục tiêu không tương thích.",
"Trung gian phụ thuộc vào nhà sản xuất.",
"Khác biệt trong nhận thức.",
"Vai trò và quyền hạn không rõ ràng."
],
"explanation": "Bài giảng nêu bốn nguyên nhân xung đột: mục tiêu không tương thích, vai trò và quyền hạn không rõ ràng, khác biệt trong nhận thức, và trung gian phụ thuộc vào nhà sản xuất."
}
},
{
"id": "E5-Q45",
"exam": 5,
"no": 45,
"chapter": "7",
"answer": "B",
"en": {
"question": "When opening online sales, a phone maker shows its dealers that the online channel mainly serves distant provinces where dealers have no shops, so the channels do not compete much. Which conflict-management method is this?",
"options": [
"Dual compensation.",
"Strategic justification.",
"Arbitration.",
"Co-optation."
],
"explanation": "Strategic justification gives a convincing reason that the channels serve different segments. Dual compensation instead pays existing channels for sales made through the new channel."
},
"vi": {
"question": "Khi mở bán trực tuyến, một hãng điện thoại chỉ cho đại lý thấy kênh trực tuyến chủ yếu phục vụ các tỉnh xa nơi đại lý không có cửa hàng, nên các kênh không cạnh tranh nhiều. Đây là phương pháp quản lý xung đột nào?",
"options": [
"Trả thù lao kép.",
"Giải thích chiến lược (strategic justification).",
"Trọng tài.",
"Lôi kéo (co-optation)."
],
"explanation": "Giải thích chiến lược đưa ra lý do thuyết phục rằng các kênh phục vụ những phân khúc khác nhau. Trả thù lao kép thì trả cho kênh hiện có phần doanh số bán qua kênh mới."
}
},
{
"id": "E5-Q46",
"exam": 5,
"no": 46,
"chapter": "7",
"answer": "D",
"en": {
"question": "A motorbike maker invites its largest and most critical dealer to sit on the company's advisory council. Which conflict-management method is this?",
"options": [
"Diplomacy.",
"Joint memberships in trade associations.",
"Employee exchange.",
"Co-optation."
],
"explanation": "Co-optation is an effort by one organization to win the support of another's leaders by including them in advisory councils, boards of directors and the like."
},
"vi": {
"question": "Một hãng xe máy mời đại lý lớn nhất và hay chỉ trích nhất tham gia hội đồng cố vấn của công ty. Đây là phương pháp quản lý xung đột nào?",
"options": [
"Ngoại giao.",
"Cùng là thành viên hiệp hội thương mại.",
"Trao đổi nhân sự.",
"Lôi kéo (co-optation)."
],
"explanation": "Lôi kéo là nỗ lực của một tổ chức nhằm giành sự ủng hộ của lãnh đạo tổ chức khác bằng cách mời họ vào hội đồng cố vấn, hội đồng quản trị và các vị trí tương tự."
}
},
{
"id": "E5-Q47",
"exam": 5,
"no": 47,
"chapter": "7",
"answer": "B",
"en": {
"question": "In a channel dispute, both sides agree to present their arguments to a neutral third party and to accept that person's decision. This method is:",
"options": [
"Diplomacy.",
"Arbitration.",
"Legal recourse.",
"Mediation."
],
"explanation": "In mediation a neutral third party helps reconcile the two sides; in arbitration the parties agree to accept the arbitrator's decision. Legal recourse means going to court when nothing else works."
},
"vi": {
"question": "Trong một tranh chấp kênh, hai bên đồng ý trình bày lập luận trước một bên thứ ba trung lập và chấp nhận quyết định của người đó. Phương pháp này là:",
"options": [
"Ngoại giao.",
"Trọng tài (arbitration).",
"Kiện tụng.",
"Hòa giải (mediation)."
],
"explanation": "Trong hòa giải, bên thứ ba trung lập giúp hai bên hòa hợp; trong trọng tài, các bên đồng ý chấp nhận quyết định của trọng tài viên. Kiện tụng là ra tòa khi mọi cách khác đều thất bại."
}
},
{
"id": "E5-Q48",
"exam": 5,
"no": 48,
"chapter": "7",
"answer": "C",
"en": {
"question": "Facing a strong foreign competitor, a local manufacturer and its dealers agree to unite around the shared aims of survival and customer satisfaction. Which conflict-management method is this?",
"options": [
"Strategic justification.",
"Dual compensation.",
"Superordinate goals.",
"Employee exchange."
],
"explanation": "Superordinate goals are fundamental goals that channel members jointly seek, such as survival, market share, high quality or customer satisfaction, often in response to an outside threat."
},
"vi": {
"question": "Trước một đối thủ nước ngoài mạnh, một nhà sản xuất trong nước và các đại lý đồng ý đoàn kết quanh mục tiêu chung là tồn tại và làm hài lòng khách hàng. Đây là phương pháp quản lý xung đột nào?",
"options": [
"Giải thích chiến lược.",
"Trả thù lao kép.",
"Mục tiêu cấp cao chung (superordinate goals).",
"Trao đổi nhân sự."
],
"explanation": "Mục tiêu cấp cao chung là các mục tiêu nền tảng mà thành viên kênh cùng theo đuổi, như tồn tại, thị phần, chất lượng cao hay sự hài lòng của khách hàng, thường để đối phó mối đe dọa từ bên ngoài."
}
},
{
"id": "E5-Q49",
"exam": 5,
"no": 49,
"chapter": "7",
"answer": "A",
"en": {
"question": "An electronics chain lets customers check stock at local stores online, order online and pick up in store, and return online purchases to a nearby store. What does this illustrate?",
"options": [
"Serving customers seamlessly across channels, as e-commerce and m-commerce transform distribution.",
"Disintermediation, because the chain has removed its own stores.",
"Exclusive distribution through one outlet per city.",
"Horizontal conflict between two stores of the same chain."
],
"explanation": "Digital channels are transforming distribution. Traditional channels must be modified, and firms support customers in store, online and by phone."
},
"vi": {
"question": "Một chuỗi điện máy cho khách kiểm tra tồn kho của cửa hàng gần nhà trên mạng, đặt online rồi nhận tại cửa hàng, và đổi trả hàng mua online ở cửa hàng gần đó. Điều này minh họa gì?",
"options": [
"Phục vụ khách hàng liền mạch qua nhiều kênh, khi thương mại điện tử và thương mại di động thay đổi phân phối.",
"Phi trung gian hóa, vì chuỗi đã bỏ cửa hàng của chính mình.",
"Phân phối độc quyền qua một điểm bán mỗi thành phố.",
"Xung đột ngang giữa hai cửa hàng của cùng một chuỗi."
],
"explanation": "Kênh số đang thay đổi phân phối. Kênh truyền thống phải được điều chỉnh, và doanh nghiệp hỗ trợ khách hàng tại cửa hàng, trên mạng và qua điện thoại."
}
},
{
"id": "E5-Q50",
"exam": 5,
"no": 50,
"chapter": "7",
"answer": "D",
"en": {
"question": "A bank places ATMs and small service counters inside a convenience-store chain so that both firms reach more customers. Two companies at the same channel level join forces. Which channel organization is this?",
"options": [
"A contractual VMS.",
"A conventional marketing channel.",
"An administered VMS.",
"A horizontal marketing system."
],
"explanation": "In a horizontal marketing system, two or more companies at one level join to follow a new marketing opportunity, combining capital, production or marketing resources."
},
"vi": {
"question": "Một ngân hàng đặt máy ATM và quầy dịch vụ nhỏ bên trong chuỗi cửa hàng tiện lợi để cả hai công ty tiếp cận nhiều khách hơn. Hai công ty cùng cấp kênh liên kết với nhau. Đây là tổ chức kênh nào?",
"options": [
"VMS hợp đồng.",
"Kênh marketing truyền thống.",
"VMS được quản lý.",
"Hệ thống marketing ngang (horizontal marketing system)."
],
"explanation": "Trong hệ thống marketing ngang, hai hay nhiều công ty cùng cấp liên kết để theo đuổi cơ hội marketing mới, kết hợp vốn, năng lực sản xuất hoặc nguồn lực marketing."
}
},
{
"id": "E5-Q51",
"exam": 5,
"no": 51,
"chapter": "7",
"answer": "B",
"en": {
"question": "What does 'Disintermediation' mean in the digital economy era?",
"options": [
"Manufacturers triple the number of intermediary dealers.",
"Producers of products or services cutting out traditional intermediaries to sell directly to final buyers (or new types of intermediaries completely displacing the old ones).",
"The government banning e-commerce platforms entirely.",
"Retail dealers forming alliances to take over the manufacturer."
],
"explanation": "Disintermediation is the cutting out of channel intermediaries or the displacement of traditional resellers by radically new types."
},
"vi": {
"question": "'Phi trung gian hóa' (Disintermediation) nghĩa là gì trong kỷ nguyên kinh tế số?",
"options": [
"Nhà sản xuất tăng gấp ba số đại lý trung gian.",
"Nhà sản xuất sản phẩm hoặc dịch vụ loại bỏ trung gian truyền thống để bán trực tiếp cho người mua cuối (hoặc các loại trung gian mới thay thế hoàn toàn trung gian cũ).",
"Chính phủ cấm hoàn toàn các sàn thương mại điện tử.",
"Các đại lý bán lẻ liên minh để thâu tóm nhà sản xuất."
],
"explanation": "Phi trung gian hóa là cắt bỏ trung gian của kênh hoặc việc các nhà bán lại truyền thống bị thay thế bởi những loại trung gian hoàn toàn mới."
}
},
{
"id": "E5-Q52",
"exam": 5,
"no": 52,
"chapter": "8",
"answer": "C",
"en": {
"question": "According to Philip Kotler's standard definition, what is 'Advertising'?",
"options": [
"Any direct communication between salespeople and customers.",
"Building good relations with the press to obtain free favorable coverage.",
"Any paid form of nonpersonal presentation and promotion of ideas, goods or services by an identified sponsor.",
"Any short-term incentive to encourage immediate purchase of a product."
],
"explanation": "Advertising is a paid, nonpersonal presentation by an identified sponsor."
},
"vi": {
"question": "Theo định nghĩa chuẩn của Philip Kotler, 'Quảng cáo' là gì?",
"options": [
"Mọi hình thức giao tiếp trực tiếp giữa nhân viên bán hàng và khách hàng.",
"Xây dựng quan hệ tốt với báo chí để được đưa tin tích cực miễn phí.",
"Mọi hình thức trình bày và quảng bá phi cá nhân có trả phí về ý tưởng, hàng hóa hoặc dịch vụ bởi một nhà tài trợ xác định.",
"Mọi ưu đãi ngắn hạn để khuyến khích mua sản phẩm ngay."
],
"explanation": "Quảng cáo là hình thức trình bày phi cá nhân, có trả phí, bởi một nhà tài trợ xác định."
}
},
{
"id": "E5-Q53",
"exam": 5,
"no": 53,
"chapter": "8",
"answer": "D",
"en": {
"question": "Why are personal communication channels (face-to-face, phone, email, online chat) often effective?",
"options": [
"They reach the largest audience at the lowest cost per contact.",
"They consist mainly of atmospheres and events.",
"They carry messages without any personal contact.",
"They allow personal addressing and feedback."
],
"explanation": "Personal channels involve two or more people communicating directly. Nonpersonal channels include major media, atmospheres and events, with no personal contact or feedback."
},
"vi": {
"question": "Vì sao các kênh truyền thông cá nhân (gặp mặt, điện thoại, email, chat trực tuyến) thường hiệu quả?",
"options": [
"Chúng tiếp cận lượng công chúng lớn nhất với chi phí thấp nhất trên mỗi lần tiếp xúc.",
"Chúng chủ yếu gồm bầu không khí và sự kiện.",
"Chúng truyền tải thông điệp mà không cần tiếp xúc cá nhân nào.",
"Chúng cho phép giao tiếp riêng với từng người và nhận phản hồi."
],
"explanation": "Kênh cá nhân là hai hay nhiều người giao tiếp trực tiếp với nhau. Kênh phi cá nhân gồm các phương tiện truyền thông chính, bầu không khí và sự kiện, không có tiếp xúc cá nhân hay phản hồi."
}
},
{
"id": "E5-Q54",
"exam": 5,
"no": 54,
"chapter": "8",
"answer": "C",
"en": {
"question": "Which statement best describes the nature of advertising as a promotion tool?",
"options": [
"It is the most effective tool for closing sales and building personal relationships.",
"It has the highest credibility, because it appears as objective news.",
"It reaches masses of dispersed buyers at a low cost per exposure and adds legitimacy and expressiveness, but it is mostly one-way communication.",
"It offers a short-term incentive that invites a quick response."
],
"explanation": "Advertising's public nature makes advertised products seem more legitimate, and it can dramatize products. But the audience does not feel it has to pay attention or respond."
},
"vi": {
"question": "Nhận định nào mô tả đúng nhất bản chất của quảng cáo như một công cụ truyền thông?",
"options": [
"Đây là công cụ hiệu quả nhất để chốt đơn và xây dựng quan hệ cá nhân.",
"Nó có độ tin cậy cao nhất vì xuất hiện như tin tức khách quan.",
"Nó tiếp cận đông đảo người mua phân tán với chi phí thấp trên mỗi lần tiếp xúc, tạo tính chính danh và khả năng biểu cảm, nhưng chủ yếu là giao tiếp một chiều.",
"Nó đưa ra ưu đãi ngắn hạn để kích thích phản ứng nhanh."
],
"explanation": "Tính công khai của quảng cáo khiến sản phẩm được quảng cáo có vẻ chính danh hơn, và quảng cáo có thể kịch tính hóa sản phẩm. Nhưng công chúng không cảm thấy phải chú ý hay phản hồi."
}
},
{
"id": "E5-Q55",
"exam": 5,
"no": 55,
"chapter": "8",
"answer": "C",
"en": {
"question": "In the 6 buyer-readiness stages (Awareness, Knowledge, Liking, Preference, Conviction, Purchase), when a customer already 'Likes' the brand but still has not chosen to buy because of hesitating between rivals, which stage should the marketer move the customer toward next?",
"options": [
"Postpurchase satisfaction.",
"Absolute brand advocacy.",
"Preference over competing brands and Conviction that it is the best choice.",
"Awareness."
],
"explanation": "After liking, the communicator builds preference over rivals and then conviction before purchase."
},
"vi": {
"question": "Trong 6 giai đoạn sẵn sàng mua (Nhận biết, Hiểu biết, Thích, Ưa chuộng, Tin chắc, Mua), khi khách hàng đã 'Thích' thương hiệu nhưng vẫn chưa chọn mua vì phân vân giữa các đối thủ, marketer nên đưa khách hàng đến giai đoạn nào tiếp theo?",
"options": [
"Hài lòng sau khi mua.",
"Ủng hộ thương hiệu tuyệt đối.",
"Ưa chuộng hơn các thương hiệu cạnh tranh và Tin chắc rằng đó là lựa chọn tốt nhất.",
"Nhận biết."
],
"explanation": "Sau giai đoạn thích, người truyền thông xây dựng sự ưa chuộng hơn đối thủ rồi đến sự tin chắc trước khi mua."
}
},
{
"id": "E5-Q56",
"exam": 5,
"no": 56,
"chapter": "8",
"answer": "D",
"en": {
"question": "A beer company sponsors a national student football tournament, invites the press to write about sportsmanship and holds seminars on 'If you drink, don't drive'. Which promotion mix tool do these activities belong to?",
"options": [
"Deep-discount sales promotion.",
"Personal selling.",
"Direct marketing.",
"Public Relations (PR)."
],
"explanation": "Sponsorship, press relations and community events are public relations activities."
},
"vi": {
"question": "Một công ty bia tài trợ giải bóng đá sinh viên toàn quốc, mời báo chí viết về tinh thần thể thao và tổ chức hội thảo 'Đã uống rượu bia, không lái xe'. Các hoạt động này thuộc công cụ nào trong phối thức truyền thông?",
"options": [
"Khuyến mãi giảm giá sâu.",
"Bán hàng cá nhân.",
"Marketing trực tiếp.",
"Quan hệ công chúng (PR)."
],
"explanation": "Tài trợ, quan hệ báo chí và sự kiện cộng đồng là các hoạt động quan hệ công chúng."
}
},
{
"id": "E5-Q57",
"exam": 5,
"no": 57,
"chapter": "8",
"answer": "C",
"en": {
"question": "In the lecture's framing of the 4Ps, which pairing is correct?",
"options": [
"Product captures value, price creates value, place communicates value, promotion delivers value.",
"Product delivers value, price communicates value, place creates value, promotion captures value.",
"Product creates value, price captures value, place delivers value, promotion communicates value.",
"All four Ps capture value; none of them create it."
],
"explanation": "Promotion refers to activities that communicate the merits of the product and persuade target customers to buy it."
},
"vi": {
"question": "Theo cách bài giảng trình bày 4P, ghép cặp nào là đúng?",
"options": [
"Sản phẩm thu nhận giá trị, giá tạo ra giá trị, phân phối truyền thông giá trị, chiêu thị mang giá trị đến khách hàng.",
"Sản phẩm mang giá trị đến khách hàng, giá truyền thông giá trị, phân phối tạo ra giá trị, chiêu thị thu nhận giá trị.",
"Sản phẩm tạo ra giá trị, giá thu nhận giá trị, phân phối mang giá trị đến khách hàng, chiêu thị truyền thông giá trị.",
"Cả bốn P đều thu nhận giá trị; không P nào tạo ra giá trị."
],
"explanation": "Chiêu thị là các hoạt động truyền đạt ưu điểm của sản phẩm và thuyết phục khách hàng mục tiêu mua nó."
}
},
{
"id": "E5-Q58",
"exam": 5,
"no": 58,
"chapter": "8",
"answer": "A",
"en": {
"question": "When designing a message, the marketer decides on message content and on message structure and format. Which pairing is correct?",
"options": [
"Content is the appeal or theme (rational, emotional or moral), what to say; structure and format concern how to say it.",
"Content is how to say it; structure and format are the appeal or theme.",
"Content and format are decided only by the media owner.",
"Content is the promotion budget; format is the media schedule."
],
"explanation": "The marketer must find an appeal that produces the desired response, then decide how to present it."
},
"vi": {
"question": "Khi thiết kế thông điệp, marketer quyết định nội dung thông điệp và cấu trúc, hình thức thông điệp. Ghép cặp nào là đúng?",
"options": [
"Nội dung là lời kêu gọi hoặc chủ đề (lý tính, cảm xúc hoặc đạo đức), tức nói gì; cấu trúc và hình thức là nói như thế nào.",
"Nội dung là nói như thế nào; cấu trúc và hình thức là lời kêu gọi hoặc chủ đề.",
"Nội dung và hình thức chỉ do chủ sở hữu phương tiện truyền thông quyết định.",
"Nội dung là ngân sách truyền thông; hình thức là lịch phát sóng."
],
"explanation": "Marketer phải tìm một lời kêu gọi tạo ra phản ứng mong muốn, rồi quyết định cách trình bày nó."
}
},
{
"id": "E5-Q59",
"exam": 5,
"no": 59,
"chapter": "8",
"answer": "C",
"en": {
"question": "A shampoo ad claims the product 'regrows hair in 7 days, clinically proven', but no such clinical study exists. Which legal and ethical rule does this break?",
"options": [
"The ban on price fixing between competitors.",
"The rules on trade promotion to resellers.",
"The ban on false or deceptive advertising.",
"The ban on bait-and-switch advertising, which lures buyers with a product not intended to be sold."
],
"explanation": "By law, companies must avoid false or deceptive advertising. Bait-and-switch is a separate violation, where an advertised item is not really available."
},
"vi": {
"question": "Một quảng cáo dầu gội tuyên bố sản phẩm 'mọc tóc trong 7 ngày, đã được chứng minh lâm sàng', nhưng không hề có nghiên cứu lâm sàng nào như vậy. Điều này vi phạm quy tắc pháp lý và đạo đức nào?",
"options": [
"Lệnh cấm ấn định giá giữa các đối thủ.",
"Quy định về khuyến mãi thương mại cho người bán lại.",
"Lệnh cấm quảng cáo sai sự thật hoặc lừa dối.",
"Lệnh cấm quảng cáo mồi nhử – đánh tráo, dụ người mua bằng sản phẩm không định bán."
],
"explanation": "Theo luật, doanh nghiệp phải tránh quảng cáo sai sự thật hoặc lừa dối. Mồi nhử – đánh tráo là một vi phạm khác, khi mặt hàng được quảng cáo không thực sự có để bán."
}
},
{
"id": "E5-Q60",
"exam": 5,
"no": 60,
"chapter": "8",
"answer": "B",
"en": {
"question": "In the modern fragmented media market, why is working with 'Micro-influencers' becoming a more effective trend than hiring A-list mega-celebrity brand ambassadors?",
"options": [
"Because the law prohibits using A-list stars in advertising.",
"Because micro-influencers have followers concentrated in specialized niche communities, with authenticity, high engagement and much closer trust in followers' decisions.",
"Because micro-influencers never demand fees.",
"Because A-list stars do not know how to use social media."
],
"explanation": "Micro-influencers offer authentic, engaged niche audiences that trust them more closely."
},
"vi": {
"question": "Trong thị trường truyền thông phân mảnh hiện đại, vì sao hợp tác với 'Micro-influencer' đang trở thành xu hướng hiệu quả hơn việc thuê siêu sao hạng A làm đại sứ thương hiệu?",
"options": [
"Vì luật cấm dùng ngôi sao hạng A trong quảng cáo.",
"Vì micro-influencer có người theo dõi tập trung trong các cộng đồng ngách chuyên biệt, với sự chân thực, mức tương tác cao và độ tin cậy gần gũi hơn nhiều trong quyết định của người theo dõi.",
"Vì micro-influencer không bao giờ đòi thù lao.",
"Vì ngôi sao hạng A không biết dùng mạng xã hội."
],
"explanation": "Micro-influencer mang lại tệp khán giả ngách chân thực, tương tác cao và tin tưởng họ gần gũi hơn."
}
},
{
"id": "E6-Q1",
"exam": 6,
"no": 1,
"chapter": "1",
"answer": "C",
"en": {
"question": "A public university runs social-media campaigns, open days and scholarships to attract top high-school students. Which statement is correct?",
"options": [
"This counts as marketing only if the university sells its courses below their cost.",
"This is only public relations, because marketing applies to physical goods sold for money.",
"This is marketing: nonprofits such as universities, hospitals and museums also use marketing to reach the people they serve.",
"This is not marketing, because a public university does not seek any profit from its students."
],
"explanation": "Marketing is not limited to profit-seeking firms. Nonprofit marketing is one of the major trends in today's marketing landscape, alongside the digital age, rapid globalization and sustainable marketing."
},
"vi": {
"question": "Một trường đại học công lập chạy chiến dịch mạng xã hội, ngày hội tư vấn và học bổng để thu hút học sinh giỏi. Nhận định nào đúng?",
"options": [
"Đây chỉ được tính là marketing nếu trường bán khóa học dưới giá thành.",
"Đây chỉ là quan hệ công chúng, vì marketing chỉ áp dụng cho hàng hóa vật chất bán lấy tiền.",
"Đây là marketing: các tổ chức phi lợi nhuận như trường đại học, bệnh viện, bảo tàng cũng dùng marketing để tiếp cận những người họ phục vụ.",
"Đây không phải marketing, vì trường công lập không tìm kiếm lợi nhuận từ sinh viên."
],
"explanation": "Marketing không chỉ giới hạn ở doanh nghiệp tìm kiếm lợi nhuận. Marketing phi lợi nhuận là một trong những xu hướng lớn của marketing ngày nay, cùng với kỷ nguyên số, toàn cầu hóa nhanh và marketing bền vững."
}
},
{
"id": "E6-Q2",
"exam": 6,
"no": 2,
"chapter": "1",
"answer": "A",
"en": {
"question": "Brand X has higher sales this year than Brand Y, but X's buyers are mostly older and switch brands often, while Y has fewer but young, loyal customers likely to buy for decades. Which statement is most accurate?",
"options": [
"Y may have the higher customer equity, because it sums all customers' lifetime values rather than current sales.",
"Customer equity cannot be compared here, because the concept applies only to business-to-business firms.",
"X must have the higher customer equity, because customer equity equals the current year's sales revenue.",
"Both have equal customer equity, because customer equity depends only on the brand's market share."
],
"explanation": "Customer equity is the total combined customer lifetime values of all the company's customers. It looks forward, so a smaller but younger, more loyal base can be worth more than today's sales suggest."
},
"vi": {
"question": "Thương hiệu X năm nay có doanh số cao hơn thương hiệu Y, nhưng người mua X phần lớn lớn tuổi và hay đổi thương hiệu, còn Y có ít khách hơn nhưng trẻ, trung thành và có khả năng mua trong nhiều thập kỷ. Nhận định nào chính xác nhất?",
"options": [
"Y có thể có tài sản khách hàng cao hơn, vì tài sản khách hàng là tổng giá trị vòng đời của mọi khách hàng chứ không phải doanh số hiện tại.",
"Không thể so sánh tài sản khách hàng ở đây, vì khái niệm này chỉ áp dụng cho doanh nghiệp B2B.",
"X chắc chắn có tài sản khách hàng cao hơn, vì tài sản khách hàng bằng doanh thu năm hiện tại.",
"Cả hai có tài sản khách hàng bằng nhau, vì tài sản khách hàng chỉ phụ thuộc vào thị phần thương hiệu."
],
"explanation": "Tài sản khách hàng là tổng giá trị vòng đời của tất cả khách hàng của công ty. Nó nhìn về tương lai, nên một tệp khách nhỏ hơn nhưng trẻ và trung thành hơn có thể đáng giá hơn so với doanh số hiện tại cho thấy."
}
},
{
"id": "E6-Q3",
"exam": 6,
"no": 3,
"chapter": "1",
"answer": "A",
"en": {
"question": "When sizing its market, a new e-bike start-up counts only the people who already own an e-bike. According to Kotler's definition, what is wrong?",
"options": [
"A market is the set of actual AND potential buyers, so people who could buy but have not yet bought also count.",
"Nothing is wrong, because a market includes only the current buyers of the product category.",
"A market includes only the company's own customers, so owners of rival e-bikes must be removed.",
"A market is the set of sellers in an industry, so buyers should not be counted at all."
],
"explanation": "Kotler defines a market as the set of actual and potential buyers of a product or service. Ignoring potential buyers underestimates the market."
},
"vi": {
"question": "Khi ước tính quy mô thị trường, một start-up xe đạp điện mới chỉ đếm những người đã sở hữu xe đạp điện. Theo định nghĩa của Kotler, điều này sai ở đâu?",
"options": [
"Thị trường là tập hợp người mua thực tế VÀ tiềm năng, nên những người có thể mua nhưng chưa mua cũng được tính.",
"Không sai gì cả, vì thị trường chỉ gồm người mua hiện tại của ngành hàng.",
"Thị trường chỉ gồm khách hàng của chính công ty, nên phải loại người sở hữu xe đạp điện của đối thủ.",
"Thị trường là tập hợp người bán trong một ngành, nên hoàn toàn không đếm người mua."
],
"explanation": "Kotler định nghĩa thị trường là tập hợp người mua thực tế và tiềm năng của một sản phẩm hay dịch vụ. Bỏ qua người mua tiềm năng sẽ đánh giá thấp thị trường."
}
},
{
"id": "E6-Q4",
"exam": 6,
"no": 4,
"chapter": "2",
"answer": "A",
"en": {
"question": "A shampoo maker sells to (1) a hotel chain that puts small bottles in guest rooms as part of its service and (2) a wholesaler that resells to grocery stores. Which customer markets are these?",
"options": [
"(1) Business market, since it uses the goods to produce its service; (2) reseller market, since it buys to resell at a profit.",
"(1) Reseller market, since guests take the bottles home; (2) government market, since wholesalers are licensed.",
"Both are consumer markets, because shampoo is classified as a consumer product in every situation.",
"(1) Consumer market, since hotel guests use the shampoo; (2) business market, since the wholesaler is a company."
],
"explanation": "The five customer markets are consumer, business, reseller, government and international. Business markets buy for further processing or for use in their production process; reseller markets buy to resell at a profit."
},
"vi": {
"question": "Một nhà sản xuất dầu gội bán cho (1) một chuỗi khách sạn đặt chai nhỏ trong phòng khách như một phần dịch vụ và (2) một nhà bán buôn bán lại cho các tiệm tạp hóa. Đây là những thị trường khách hàng nào?",
"options": [
"(1) Thị trường doanh nghiệp, vì dùng hàng hóa để tạo ra dịch vụ của mình; (2) thị trường người bán lại, vì mua để bán lại kiếm lời.",
"(1) Thị trường người bán lại, vì khách mang chai về nhà; (2) thị trường chính phủ, vì nhà bán buôn có giấy phép.",
"Cả hai đều là thị trường tiêu dùng, vì dầu gội luôn là sản phẩm tiêu dùng trong mọi tình huống.",
"(1) Thị trường tiêu dùng, vì khách lưu trú dùng dầu gội; (2) thị trường doanh nghiệp, vì nhà bán buôn là một công ty."
],
"explanation": "Năm thị trường khách hàng là tiêu dùng, doanh nghiệp, người bán lại, chính phủ và quốc tế. Thị trường doanh nghiệp mua để chế biến tiếp hoặc dùng trong quá trình sản xuất; thị trường người bán lại mua để bán lại kiếm lời."
}
},
{
"id": "E6-Q5",
"exam": 6,
"no": 5,
"chapter": "2",
"answer": "A",
"en": {
"question": "Which statement about the technological environment matches the lecture?",
"options": [
"It is the most dramatic force changing the marketplace, creating new products and opportunities but also safety concerns.",
"It changes so slowly that a company only needs to review it once every ten years or so.",
"It affects only manufacturing firms and has little influence on service or retail businesses.",
"It belongs to the microenvironment, because each company controls its own technology directly."
],
"explanation": "Technology is the most dramatic force shaping our destiny. It creates new products and opportunities, but the public also worries about the safety of new products, so marketers must watch it closely."
},
"vi": {
"question": "Nhận định nào về môi trường công nghệ khớp với bài giảng?",
"options": [
"Đây là lực lượng biến động mạnh nhất làm thay đổi thị trường, tạo ra sản phẩm và cơ hội mới nhưng cũng gây lo ngại về an toàn.",
"Nó thay đổi chậm đến mức công ty chỉ cần xem xét khoảng mười năm một lần.",
"Nó chỉ ảnh hưởng đến doanh nghiệp sản xuất và ít tác động đến dịch vụ hay bán lẻ.",
"Nó thuộc môi trường vi mô, vì mỗi công ty trực tiếp kiểm soát công nghệ của mình."
],
"explanation": "Công nghệ là lực lượng mạnh mẽ nhất định hình vận mệnh của chúng ta. Nó tạo ra sản phẩm và cơ hội mới, nhưng công chúng cũng lo ngại về độ an toàn của sản phẩm mới, nên marketer phải theo dõi sát."
}
},
{
"id": "E6-Q6",
"exam": 6,
"no": 6,
"chapter": "2",
"answer": "C",
"en": {
"question": "A brand runs three focus groups of 8 people and finds that 20 of the 24 participants like a new flavor. A manager wants to announce that '83% of Vietnamese consumers prefer the new flavor.' What is the problem?",
"options": [
"There is no problem, because focus groups are a probability sample that represents the whole country.",
"Focus groups produce secondary data, so the only thing to check is whether the data are current.",
"Focus groups give qualitative insight from small, non-random groups, so results cannot be generalized to the population.",
"The figure should be about 17%, because only participants who disliked the flavor should be counted."
],
"explanation": "Focus groups bring small, carefully selected groups together with a moderator to gain subtle insights. Their samples are small and not random, so findings are hard to generalize."
},
"vi": {
"question": "Một thương hiệu tổ chức ba nhóm thảo luận tập trung (focus group) mỗi nhóm 8 người và thấy 20 trong 24 người thích hương vị mới. Một quản lý muốn công bố '83% người tiêu dùng Việt Nam ưa hương vị mới'. Vấn đề là gì?",
"options": [
"Không có vấn đề gì, vì focus group là mẫu xác suất đại diện cho cả nước.",
"Focus group tạo ra dữ liệu thứ cấp, nên chỉ cần kiểm tra dữ liệu có cập nhật không.",
"Focus group cho hiểu biết định tính từ các nhóm nhỏ, không ngẫu nhiên, nên không thể khái quát kết quả cho tổng thể.",
"Con số phải là khoảng 17%, vì chỉ nên đếm những người không thích hương vị."
],
"explanation": "Focus group tập hợp các nhóm nhỏ được chọn kỹ cùng một người điều phối để thu được những hiểu biết tinh tế. Mẫu nhỏ và không ngẫu nhiên, nên kết quả khó khái quát hóa."
}
},
{
"id": "E6-Q7",
"exam": 6,
"no": 7,
"chapter": "3",
"answer": "C",
"en": {
"question": "A student who has never played professionally buys the same football boots as a famous national-team striker, hoping to be like him. For the student, the national team is a(n):",
"options": [
"Family buying organization.",
"Subculture.",
"Aspirational reference group.",
"Membership reference group."
],
"explanation": "Reference groups serve as points of comparison in forming attitudes or behavior. Membership groups are groups a person belongs to; aspirational groups are groups the person wishes to belong to."
},
"vi": {
"question": "Một sinh viên chưa từng chơi chuyên nghiệp mua đôi giày bóng đá giống hệt tiền đạo nổi tiếng của đội tuyển quốc gia, mong được giống anh ấy. Đối với sinh viên, đội tuyển quốc gia là:",
"options": [
"Tổ chức mua sắm gia đình.",
"Nhánh văn hóa.",
"Nhóm tham khảo ngưỡng mộ (aspirational).",
"Nhóm tham khảo thành viên (membership)."
],
"explanation": "Nhóm tham khảo là điểm so sánh khi hình thành thái độ hoặc hành vi. Nhóm thành viên là nhóm mà một người thuộc về; nhóm ngưỡng mộ là nhóm mà người đó mong muốn thuộc về."
}
},
{
"id": "E6-Q8",
"exam": 6,
"no": 8,
"chapter": "3",
"answer": "B",
"en": {
"question": "A classic ad from the American Association of Advertising Agencies pokes fun at 'subliminal advertising.' What position does it take?",
"options": [
"Subliminal advertising is the main technique marketers use to create selective retention in buyers.",
"Subliminal advertising does not really exist as claimed; the fear of it comes from overactive imaginations.",
"Subliminal advertising must be used in all perception research, by law, to protect consumers.",
"Subliminal messages are the most powerful tool marketers have for changing people's core beliefs."
],
"explanation": "The ad states that so-called subliminal advertising simply doesn't exist, though overactive imaginations certainly do. Perception works through selective attention, distortion and retention, not hidden messages."
},
"vi": {
"question": "Một quảng cáo kinh điển của Hiệp hội các Công ty Quảng cáo Mỹ châm biếm 'quảng cáo tiềm thức' (subliminal advertising). Quảng cáo này thể hiện quan điểm gì?",
"options": [
"Quảng cáo tiềm thức là kỹ thuật chính marketer dùng để tạo ghi nhớ có chọn lọc ở người mua.",
"Quảng cáo tiềm thức không thực sự tồn tại như lời đồn; nỗi sợ về nó đến từ trí tưởng tượng quá đà.",
"Theo luật, quảng cáo tiềm thức phải được dùng trong mọi nghiên cứu nhận thức để bảo vệ người tiêu dùng.",
"Thông điệp tiềm thức là công cụ mạnh nhất để marketer thay đổi niềm tin cốt lõi của con người."
],
"explanation": "Quảng cáo nói rằng cái gọi là quảng cáo tiềm thức đơn giản là không tồn tại, nhưng trí tưởng tượng quá đà thì chắc chắn có. Nhận thức vận hành qua chú ý, bóp méo và ghi nhớ có chọn lọc, không phải thông điệp ẩn."
}
},
{
"id": "E6-Q9",
"exam": 6,
"no": 9,
"chapter": "3",
"answer": "D",
"en": {
"question": "Which concept is defined as the sum of the ongoing experiences consumers have with a brand that affect their buying behavior, engagement and brand advocacy over time?",
"options": [
"The adoption process.",
"Postpurchase behavior.",
"The buyer decision process.",
"The customer journey."
],
"explanation": "The buyer decision process covers the stages of one purchase; the customer journey covers all ongoing brand experiences over time, including engagement and advocacy."
},
"vi": {
"question": "Khái niệm nào được định nghĩa là tổng các trải nghiệm liên tục của người tiêu dùng với một thương hiệu, ảnh hưởng đến hành vi mua, mức gắn kết và việc ủng hộ thương hiệu theo thời gian?",
"options": [
"Tiến trình chấp nhận.",
"Hành vi sau khi mua.",
"Tiến trình quyết định mua.",
"Hành trình khách hàng (customer journey)."
],
"explanation": "Tiến trình quyết định mua bao gồm các giai đoạn của một lần mua; hành trình khách hàng bao gồm mọi trải nghiệm liên tục với thương hiệu theo thời gian, kể cả gắn kết và ủng hộ."
}
},
{
"id": "E6-Q10",
"exam": 6,
"no": 10,
"chapter": "3",
"answer": "A",
"en": {
"question": "According to Maslow, what happens once an important need has been satisfied?",
"options": [
"It stops being a motivator, and the person then tries to satisfy the next most important need.",
"It becomes the strongest motivator, so the person keeps buying to satisfy it again and again.",
"Needs at all five levels keep motivating the person with exactly the same strength as before.",
"The person skips directly to self-actualization and stops paying attention to the other needs."
],
"explanation": "People try to satisfy the most important need first. When that need is satisfied, it will stop being a motivator and the person will turn to the next most important need."
},
"vi": {
"question": "Theo Maslow, điều gì xảy ra khi một nhu cầu quan trọng đã được thỏa mãn?",
"options": [
"Nó không còn là động lực, và người đó chuyển sang thỏa mãn nhu cầu quan trọng tiếp theo.",
"Nó trở thành động lực mạnh nhất, nên người đó tiếp tục mua để thỏa mãn nó hết lần này đến lần khác.",
"Nhu cầu ở cả năm tầng vẫn thúc đẩy người đó với cường độ y như trước.",
"Người đó nhảy thẳng lên tự thể hiện và không quan tâm đến các nhu cầu khác nữa."
],
"explanation": "Con người cố thỏa mãn nhu cầu quan trọng nhất trước. Khi nhu cầu đó được thỏa mãn, nó không còn là động lực và người đó chuyển sang nhu cầu quan trọng tiếp theo."
}
},
{
"id": "E6-Q11",
"exam": 6,
"no": 11,
"chapter": "3",
"answer": "B",
"en": {
"question": "Ford positions its F-series pickup trucks on toughness with the line 'Built Ford Tough', conveying durability and resilience. Which concept is this?",
"options": [
"Selective distortion.",
"Brand personality.",
"Subculture.",
"Learning."
],
"explanation": "Brand personality is the specific mix of human traits that may be attributed to a brand. Consumers tend to choose brands whose personalities match their own."
},
"vi": {
"question": "Ford định vị dòng bán tải F-series dựa trên sự bền bỉ với câu 'Built Ford Tough', truyền tải độ bền và sức chịu đựng. Đây là khái niệm nào?",
"options": [
"Bóp méo có chọn lọc.",
"Tính cách thương hiệu (brand personality).",
"Nhánh văn hóa.",
"Học hỏi."
],
"explanation": "Tính cách thương hiệu là tập hợp cụ thể các đặc điểm con người có thể gán cho một thương hiệu. Người tiêu dùng có xu hướng chọn thương hiệu có tính cách phù hợp với chính họ."
}
},
{
"id": "E6-Q12",
"exam": 6,
"no": 12,
"chapter": "4",
"answer": "B",
"en": {
"question": "Left-handed people form a sizeable group with distinct needs, yet few companies target them. Which segmentation requirement is hardest to satisfy for this segment?",
"options": [
"Differentiable: left-handed people respond to marketing exactly as right-handed people do.",
"Measurable: there are few reliable data on the size and purchasing power of left-handed buyers.",
"Actionable: no company has the resources to make products designed for left-handed people.",
"Accessible: no advertising medium or retail channel is able to reach left-handed people."
],
"explanation": "Kotler's own example: the left-handed segment is large, but it is hard to identify and measure, since census and research data rarely track it."
},
"vi": {
"question": "Người thuận tay trái là một nhóm khá lớn với nhu cầu riêng, nhưng ít công ty nhắm đến họ. Yêu cầu phân khúc nào khó đáp ứng nhất với phân khúc này?",
"options": [
"Khác biệt được: người thuận tay trái phản ứng với marketing y hệt người thuận tay phải.",
"Đo lường được: có rất ít dữ liệu đáng tin về quy mô và sức mua của người mua thuận tay trái.",
"Khả thi: không công ty nào có nguồn lực làm sản phẩm thiết kế cho người thuận tay trái.",
"Tiếp cận được: không phương tiện quảng cáo hay kênh bán lẻ nào tiếp cận được người thuận tay trái."
],
"explanation": "Ví dụ của chính Kotler: phân khúc người thuận tay trái lớn nhưng khó nhận diện và đo lường, vì dữ liệu điều tra dân số và nghiên cứu hiếm khi theo dõi nó."
}
},
{
"id": "E6-Q13",
"exam": 6,
"no": 13,
"chapter": "4",
"answer": "C",
"en": {
"question": "Experian's Mosaic system classifies households into 71 lifestyle segments and 19 levels of affluence by combining many variables. What is this approach called?",
"options": [
"Concentrated marketing.",
"Undifferentiated marketing.",
"Multiple segmentation.",
"Intermarket segmentation."
],
"explanation": "Marketers rarely limit segmentation to a few variables. Multiple segmentation combines several bases to identify smaller, better-defined target groups."
},
"vi": {
"question": "Hệ thống Mosaic của Experian phân loại các hộ gia đình thành 71 phân khúc lối sống và 19 mức độ giàu có bằng cách kết hợp nhiều biến. Cách tiếp cận này gọi là gì?",
"options": [
"Marketing tập trung.",
"Marketing không phân biệt.",
"Phân khúc đa biến (multiple segmentation).",
"Phân khúc liên thị trường."
],
"explanation": "Marketer hiếm khi chỉ dùng vài biến để phân khúc. Phân khúc đa biến kết hợp nhiều cơ sở để xác định các nhóm mục tiêu nhỏ hơn và rõ ràng hơn."
}
},
{
"id": "E6-Q14",
"exam": 6,
"no": 14,
"chapter": "4",
"answer": "C",
"en": {
"question": "A firm expanding into Southeast Asia groups whole countries by economic development, political-legal stability and cultural factors such as language and religion. How does this differ from intermarket segmentation?",
"options": [
"This is behavioral segmentation by usage rate; intermarket uses demographic variables only.",
"This is local marketing by neighborhood; intermarket segmentation applies to a single city.",
"This segments countries by geographic, economic, political-legal and cultural factors; intermarket links similar consumers across countries.",
"This is intermarket segmentation itself, since intermarket simply means treating each country as one segment."
],
"explanation": "International markets can be segmented by geographic location, economic, political-legal and cultural factors. Intermarket segmentation instead forms segments of consumers with similar needs even though they live in different countries."
},
"vi": {
"question": "Một doanh nghiệp mở rộng sang Đông Nam Á nhóm các quốc gia theo mức phát triển kinh tế, ổn định chính trị – pháp lý và yếu tố văn hóa như ngôn ngữ, tôn giáo. Cách này khác phân khúc liên thị trường thế nào?",
"options": [
"Đây là phân khúc hành vi theo mức độ sử dụng; liên thị trường chỉ dùng biến nhân khẩu học.",
"Đây là marketing địa phương theo khu dân cư; phân khúc liên thị trường áp dụng cho một thành phố.",
"Cách này phân khúc quốc gia theo yếu tố địa lý, kinh tế, chính trị – pháp lý và văn hóa; liên thị trường liên kết những người tiêu dùng tương đồng xuyên quốc gia.",
"Đây chính là phân khúc liên thị trường, vì liên thị trường chỉ là coi mỗi quốc gia là một phân khúc."
],
"explanation": "Thị trường quốc tế có thể phân khúc theo vị trí địa lý, yếu tố kinh tế, chính trị – pháp lý và văn hóa. Phân khúc liên thị trường thì tạo phân khúc gồm người tiêu dùng có nhu cầu tương đồng dù sống ở các quốc gia khác nhau."
}
},
{
"id": "E6-Q15",
"exam": 6,
"no": 15,
"chapter": "4",
"answer": "A",
"en": {
"question": "According to Kotler, which part of differentiation and positioning is usually the hardest?",
"options": [
"Implementing and maintaining the position, which takes a long time and needs consistent performance and communication.",
"Drawing the positioning map, because a valid map must use at least five different attribute axes.",
"Choosing the position, because it needs very expensive research and usually takes several years to decide.",
"Writing the positioning statement, because its structure is fixed by law and hard to get approved."
],
"explanation": "Choosing the positioning is often easier than implementing it. Establishing or changing a position takes a long time, and maintaining it requires consistent performance and communication."
},
"vi": {
"question": "Theo Kotler, phần nào của khác biệt hóa và định vị thường khó nhất?",
"options": [
"Triển khai và duy trì vị trí, vì mất nhiều thời gian và cần hiệu quả hoạt động cùng truyền thông nhất quán.",
"Vẽ bản đồ định vị, vì bản đồ hợp lệ phải dùng ít nhất năm trục thuộc tính khác nhau.",
"Chọn vị trí, vì cần nghiên cứu rất tốn kém và thường mất vài năm để quyết định.",
"Viết tuyên bố định vị, vì cấu trúc của nó do luật quy định và khó được phê duyệt."
],
"explanation": "Chọn vị trí thường dễ hơn triển khai. Thiết lập hoặc thay đổi vị trí mất nhiều thời gian, và duy trì nó đòi hỏi hiệu quả hoạt động và truyền thông nhất quán."
}
},
{
"id": "E6-Q16",
"exam": 6,
"no": 16,
"chapter": "4",
"answer": "B",
"en": {
"question": "A phone maker could add a satellite-calling feature that target customers say they love, but it would push the price far beyond what those customers can pay. Which criterion for a worthwhile difference does it fail?",
"options": [
"Communicable.",
"Affordable.",
"Important.",
"Distinctive."
],
"explanation": "A difference is worth establishing if it is important, distinctive, superior, communicable, preemptive, affordable and profitable. 'Affordable' means buyers can afford to pay for the difference."
},
"vi": {
"question": "Một hãng điện thoại có thể thêm tính năng gọi vệ tinh mà khách hàng mục tiêu nói rất thích, nhưng điều đó đẩy giá vượt xa khả năng chi trả của họ. Điểm khác biệt này không đạt tiêu chí nào?",
"options": [
"Truyền đạt được.",
"Vừa khả năng chi trả (affordable).",
"Quan trọng.",
"Nổi bật."
],
"explanation": "Một điểm khác biệt đáng xây dựng nếu nó quan trọng, nổi bật, vượt trội, truyền đạt được, đi trước, vừa khả năng chi trả và có lợi nhuận. 'Vừa khả năng chi trả' nghĩa là người mua có thể trả tiền cho điểm khác biệt đó."
}
},
{
"id": "E6-Q17",
"exam": 6,
"no": 17,
"chapter": "4",
"answer": "B",
"en": {
"question": "A small brand puts all its resources into one niche segment. Which risk is the main drawback of concentrated marketing?",
"options": [
"The inability to gain deep knowledge of the needs of customers in the chosen segment.",
"The segment may turn sour, or larger competitors may enter it with far greater resources.",
"Treating the whole market as one and ignoring all differences between segments.",
"The high cost of running many separate brands and programs for different segments."
],
"explanation": "Concentrated marketing gives deep knowledge and efficiency but involves higher-than-normal risk. High costs of many programs belong to differentiated marketing."
},
"vi": {
"question": "Một thương hiệu nhỏ dồn mọi nguồn lực vào một phân khúc ngách. Rủi ro nào là nhược điểm chính của marketing tập trung?",
"options": [
"Không thể hiểu sâu nhu cầu khách hàng trong phân khúc đã chọn.",
"Phân khúc có thể suy yếu, hoặc đối thủ lớn hơn có thể tham gia với nguồn lực vượt trội.",
"Coi toàn thị trường là một và bỏ qua mọi khác biệt giữa các phân khúc.",
"Chi phí cao khi vận hành nhiều thương hiệu và chương trình riêng cho các phân khúc khác nhau."
],
"explanation": "Marketing tập trung mang lại hiểu biết sâu và hiệu quả nhưng rủi ro cao hơn bình thường. Chi phí cao của nhiều chương trình là đặc điểm của marketing phân biệt."
}
},
{
"id": "E6-Q18",
"exam": 6,
"no": 18,
"chapter": "5",
"answer": "B",
"en": {
"question": "A city promotes itself as a tourist destination, a singer builds a personal brand, and a campaign urges people to quit smoking. In Kotler's terms, what is being marketed in each case?",
"options": [
"Nothing that counts as a product, because only tangible goods that can be owned are products.",
"Products in the broad sense: anything offered to satisfy a need or want, including places, persons and ideas.",
"Industrial products, because each is bought by organizations for further use in business.",
"Services only, because none of these offerings results in the ownership of anything at all."
],
"explanation": "A product is anything that can be offered to a market for attention, acquisition, use or consumption that might satisfy a need or want, including services, events, persons, places, organizations and ideas."
},
"vi": {
"question": "Một thành phố quảng bá mình là điểm đến du lịch, một ca sĩ xây dựng thương hiệu cá nhân, và một chiến dịch kêu gọi mọi người bỏ thuốc lá. Theo Kotler, thứ được marketing trong mỗi trường hợp là gì?",
"options": [
"Không có gì được tính là sản phẩm, vì chỉ hàng hóa hữu hình có thể sở hữu mới là sản phẩm.",
"Sản phẩm theo nghĩa rộng: bất cứ thứ gì được cung cấp để thỏa mãn nhu cầu hay mong muốn, kể cả địa điểm, con người và ý tưởng.",
"Sản phẩm công nghiệp, vì mỗi thứ đều được tổ chức mua để dùng tiếp trong kinh doanh.",
"Chỉ là dịch vụ, vì không thứ nào dẫn đến quyền sở hữu."
],
"explanation": "Sản phẩm là bất cứ thứ gì có thể đưa ra thị trường để được chú ý, mua, sử dụng hoặc tiêu dùng nhằm thỏa mãn nhu cầu hay mong muốn, bao gồm dịch vụ, sự kiện, con người, địa điểm, tổ chức và ý tưởng."
}
},
{
"id": "E6-Q19",
"exam": 6,
"no": 19,
"chapter": "5",
"answer": "B",
"en": {
"question": "A student buys a laptop for studying and gaming; an accounting firm buys the same model for its staff. How should these purchases be classified?",
"options": [
"A consumer product for the firm and an industrial product for the student, by number of units.",
"A consumer product for the student and an industrial product for the firm, because purpose decides the class.",
"Consumer products in both cases, because the laptop model and its price are exactly the same.",
"Industrial products in both cases, because laptops are classified as technology equipment."
],
"explanation": "The same item can fall into both groups. The distinction lies not in the product itself but in the purpose for which it is bought."
},
"vi": {
"question": "Một sinh viên mua laptop để học và chơi game; một công ty kế toán mua cùng mẫu cho nhân viên. Nên phân loại các giao dịch này thế nào?",
"options": [
"Sản phẩm tiêu dùng với công ty và sản phẩm công nghiệp với sinh viên, theo số lượng.",
"Sản phẩm tiêu dùng với sinh viên và sản phẩm công nghiệp với công ty, vì mục đích mua quyết định loại.",
"Đều là sản phẩm tiêu dùng, vì mẫu laptop và giá hoàn toàn giống nhau.",
"Đều là sản phẩm công nghiệp, vì laptop được xếp vào thiết bị công nghệ."
],
"explanation": "Cùng một món có thể thuộc cả hai nhóm. Sự phân biệt không nằm ở bản thân sản phẩm mà ở mục đích mua."
}
},
{
"id": "E6-Q20",
"exam": 6,
"no": 20,
"chapter": "5",
"answer": "D",
"en": {
"question": "A company knows its new, cheaper model will take some sales from its own best-seller, but launches it anyway because a rival is about to launch a similar model. Which statement fits the lecture?",
"options": [
"Cannibalization only happens when a competitor copies the company's best-selling product.",
"Cannibalization must always be avoided, so launching the cheaper model is a strategic mistake.",
"This is not cannibalization, because the lost sales stay inside the same company.",
"Cannibalization is not always bad: losing sales to your own new product beats losing them to a rival."
],
"explanation": "Cannibalization occurs when a new item takes sales from the company's own items. It is not always bad: if someone will eat your lunch, it is better that it is you."
},
"vi": {
"question": "Một công ty biết mẫu mới rẻ hơn của mình sẽ lấy bớt doanh số của mẫu bán chạy nhất, nhưng vẫn tung ra vì đối thủ sắp ra mắt mẫu tương tự. Nhận định nào phù hợp với bài giảng?",
"options": [
"Tự ăn mòn chỉ xảy ra khi đối thủ sao chép sản phẩm bán chạy nhất của công ty.",
"Phải luôn tránh tự ăn mòn, nên tung mẫu rẻ hơn là sai lầm chiến lược.",
"Đây không phải tự ăn mòn, vì doanh số mất đi vẫn nằm trong cùng công ty.",
"Tự ăn mòn không phải lúc nào cũng xấu: mất doanh số cho sản phẩm mới của chính mình còn hơn mất cho đối thủ."
],
"explanation": "Tự ăn mòn (cannibalization) xảy ra khi sản phẩm mới lấy doanh số của sản phẩm cũ cùng công ty. Nó không phải lúc nào cũng xấu: nếu đằng nào cũng có người ăn phần của bạn, tốt hơn người đó là chính bạn."
}
},
{
"id": "E6-Q21",
"exam": 6,
"no": 21,
"chapter": "5",
"answer": "C",
"en": {
"question": "A couple's anniversary dinner at a quiet restaurant is spoiled by a noisy party at the next table, even though the food and staff were excellent. Which service characteristic explains this?",
"options": [
"Intangibility: the couple could not see or taste the food before they ordered the meal.",
"Perishability: the table could not be stored and resold on another, quieter evening instead.",
"Inseparability: service is produced and consumed at once, so other customers present are part of it.",
"Variability: the chef cooked the dishes differently from the way he cooked them last time."
],
"explanation": "Services cannot be separated from their providers, and the provider is part of the product. So are the other customers in the room."
},
"vi": {
"question": "Bữa tối kỷ niệm của một cặp đôi ở nhà hàng yên tĩnh bị phá hỏng bởi một bữa tiệc ồn ào ở bàn bên, dù đồ ăn và nhân viên đều xuất sắc. Đặc tính dịch vụ nào giải thích điều này?",
"options": [
"Tính vô hình: cặp đôi không thể nhìn hay nếm món ăn trước khi gọi.",
"Tính không lưu trữ được: chiếc bàn không thể cất lại để bán vào một buổi tối khác yên tĩnh hơn.",
"Tính không tách rời: dịch vụ được tạo ra và tiêu dùng cùng lúc, nên những khách hàng khác có mặt cũng là một phần của dịch vụ.",
"Tính không đồng nhất: đầu bếp nấu khác so với lần trước."
],
"explanation": "Dịch vụ không thể tách rời khỏi người cung cấp, và người cung cấp là một phần của sản phẩm. Những khách hàng khác trong phòng cũng vậy."
}
},
{
"id": "E6-Q22",
"exam": 6,
"no": 22,
"chapter": "5",
"answer": "A",
"en": {
"question": "A bubble-tea chain invites customers on social media to submit and vote on new flavor ideas, and the winners move into development. What is this practice in the idea-generation stage?",
"options": [
"Open innovation.",
"Test marketing.",
"Concept testing.",
"Business analysis."
],
"explanation": "Idea generation draws on internal and external sources. Open innovation invites customers and partners into the idea stage itself."
},
"vi": {
"question": "Một chuỗi trà sữa mời khách trên mạng xã hội gửi và bình chọn ý tưởng hương vị mới, và ý tưởng thắng cuộc được đưa vào phát triển. Đây là thực tiễn gì trong giai đoạn hình thành ý tưởng?",
"options": [
"Đổi mới mở (open innovation).",
"Thử nghiệm thị trường.",
"Thử nghiệm khái niệm.",
"Phân tích kinh doanh."
],
"explanation": "Hình thành ý tưởng dựa trên nguồn bên trong và bên ngoài. Đổi mới mở mời khách hàng và đối tác tham gia ngay từ giai đoạn ý tưởng."
}
},
{
"id": "E6-Q23",
"exam": 6,
"no": 23,
"chapter": "5",
"answer": "D",
"en": {
"question": "Successful new product development should be customer centered, team based and systematic. What does 'team based' mean?",
"options": [
"Only the R&D team decides which ideas continue, without marketing or finance input.",
"Each department completes its stage alone before handing the file on to the next department.",
"A single outside agency develops the product, with no internal departments taking part.",
"Departments work in parallel and share responsibility, instead of passing the project along like a relay."
],
"explanation": "Team-based development has departments working closely together, overlapping steps to save time and increase effectiveness, rather than the sequential relay approach."
},
"vi": {
"question": "Phát triển sản phẩm mới thành công cần lấy khách hàng làm trung tâm, dựa trên làm việc nhóm và có hệ thống. 'Dựa trên làm việc nhóm' nghĩa là gì?",
"options": [
"Chỉ nhóm R&D quyết định ý tưởng nào được tiếp tục, không có ý kiến của marketing hay tài chính.",
"Mỗi phòng ban tự hoàn thành giai đoạn của mình rồi mới chuyển hồ sơ cho phòng ban tiếp theo.",
"Một công ty bên ngoài duy nhất phát triển sản phẩm, không có phòng ban nội bộ nào tham gia.",
"Các phòng ban làm việc song song và cùng chịu trách nhiệm, thay vì chuyền dự án như chạy tiếp sức."
],
"explanation": "Phát triển dựa trên làm việc nhóm cho các phòng ban phối hợp chặt chẽ, chồng lấn các bước để tiết kiệm thời gian và tăng hiệu quả, thay vì cách tiếp cận tuần tự kiểu tiếp sức."
}
},
{
"id": "E6-Q24",
"exam": 6,
"no": 24,
"chapter": "6",
"answer": "B",
"en": {
"question": "According to the lecture, which statement about price compared with the other three Ps is correct?",
"options": [
"Price cuts are easy to reverse later, so a temporary discount carries almost no long-term risk.",
"Price is the only revenue producer and the most flexible element, which also makes it the most easily abused.",
"Price produces revenue together with promotion, while product and place create only costs.",
"Price is the hardest element to change quickly, because pricing contracts lock it in for several years."
],
"explanation": "Price is the only element of the marketing mix that produces revenue; all others represent costs. It can be changed quickly, but a cut erodes perceived value and is hard to reverse."
},
"vi": {
"question": "Theo bài giảng, nhận định nào về giá so với ba P còn lại là đúng?",
"options": [
"Giảm giá dễ đảo ngược sau này, nên giảm giá tạm thời gần như không có rủi ro dài hạn.",
"Giá là yếu tố duy nhất tạo ra doanh thu và linh hoạt nhất, điều này cũng khiến nó dễ bị lạm dụng nhất.",
"Giá tạo ra doanh thu cùng với chiêu thị, còn sản phẩm và phân phối chỉ tạo ra chi phí.",
"Giá là yếu tố khó thay đổi nhanh nhất, vì hợp đồng định giá khóa nó trong nhiều năm."
],
"explanation": "Giá là yếu tố duy nhất trong marketing mix tạo ra doanh thu; mọi yếu tố khác là chi phí. Giá có thể thay đổi nhanh, nhưng giảm giá làm xói mòn giá trị cảm nhận và khó đảo ngược."
}
},
{
"id": "E6-Q25",
"exam": 6,
"no": 25,
"chapter": "6",
"answer": "C",
"en": {
"question": "Research shows customers value a new gadget at no more than 800,000 VND, but its unit cost is 950,000 VND. What does the pricing framework imply?",
"options": [
"Set the price at 800,000 VND, because staying at the ceiling always guarantees a profit.",
"Set the price at 875,000 VND, the midpoint, so that both limits are partly satisfied.",
"No profitable price exists; the firm must cut costs, raise perceived value, or not launch the product.",
"Set the price at 950,000 VND, because product cost always determines the correct price."
],
"explanation": "Costs set the floor and customer value sets the ceiling. If the ceiling is below the floor, there is no zone in which a profitable price can be set."
},
"vi": {
"question": "Nghiên cứu cho thấy khách hàng đánh giá một thiết bị mới không quá 800.000 đồng, nhưng giá thành mỗi đơn vị là 950.000 đồng. Khung định giá hàm ý gì?",
"options": [
"Đặt giá 800.000 đồng, vì giữ ở mức trần luôn đảm bảo có lãi.",
"Đặt giá 875.000 đồng, điểm giữa, để cả hai giới hạn đều được thỏa mãn một phần.",
"Không có mức giá nào có lãi; doanh nghiệp phải cắt giảm chi phí, nâng giá trị cảm nhận, hoặc không tung sản phẩm.",
"Đặt giá 950.000 đồng, vì giá thành sản phẩm luôn quyết định mức giá đúng."
],
"explanation": "Chi phí tạo mức sàn và giá trị khách hàng tạo mức trần. Nếu trần thấp hơn sàn thì không có vùng nào để đặt giá có lãi."
}
},
{
"id": "E6-Q26",
"exam": 6,
"no": 26,
"chapter": "6",
"answer": "D",
"en": {
"question": "A student describes market-skimming pricing simply as 'set a high price, then cut it later.' Why does the lecture call this a misreading?",
"options": [
"Skimming really means starting with a low price and raising it once demand for the product grows.",
"Skimming is the same as predatory pricing, so this description makes the strategy illegal.",
"Skimming never lowers the price over time, so the description is simply factually wrong.",
"Skimming means layering customers by willingness to pay and harvesting one layer at a time; 'high then lower' is only the symptom."
],
"explanation": "Describing skimming as 'high then lower' captures the symptom but misses the mechanism, so it will not transfer to a new situation."
},
"vi": {
"question": "Một sinh viên mô tả định giá hớt váng đơn giản là 'đặt giá cao, rồi giảm sau'. Vì sao bài giảng gọi đây là cách hiểu sai?",
"options": [
"Hớt váng thực chất là bắt đầu với giá thấp rồi tăng khi cầu tăng.",
"Hớt váng giống định giá hủy diệt, nên mô tả này khiến chiến lược thành bất hợp pháp.",
"Hớt váng không bao giờ giảm giá theo thời gian, nên mô tả này sai về mặt sự thật.",
"Hớt váng là phân tầng khách hàng theo mức sẵn lòng chi trả và thu hoạch từng tầng một; 'cao rồi thấp' chỉ là triệu chứng."
],
"explanation": "Mô tả hớt váng là 'cao rồi thấp' chỉ nắm được triệu chứng mà bỏ qua cơ chế, nên không áp dụng được vào tình huống mới."
}
},
{
"id": "E6-Q27",
"exam": 6,
"no": 27,
"chapter": "6",
"answer": "A",
"en": {
"question": "Which of the following is NOT an example of segmented pricing?",
"options": [
"A furniture store charges distant customers more because delivering to them costs more.",
"A theater charges more for front-row seats though every seat costs the same to provide.",
"A museum sells cheaper tickets to students than to adults for the same exhibition.",
"A cinema charges less for a 9 a.m. show than for an 8 p.m. show of the same film."
],
"explanation": "In segmented pricing the company sells at two or more prices even though the difference is NOT based on differences in cost. A price difference that reflects delivery cost is not segmented pricing."
},
"vi": {
"question": "Ví dụ nào sau đây KHÔNG phải định giá phân khúc?",
"options": [
"Một cửa hàng nội thất tính giá cao hơn cho khách ở xa vì giao hàng cho họ tốn kém hơn.",
"Một nhà hát tính giá cao hơn cho ghế hàng đầu dù mọi ghế có chi phí cung cấp như nhau.",
"Một bảo tàng bán vé rẻ hơn cho sinh viên so với người lớn cho cùng một triển lãm.",
"Một rạp phim tính giá thấp hơn cho suất 9 giờ sáng so với suất 8 giờ tối của cùng một phim."
],
"explanation": "Trong định giá phân khúc, công ty bán ở hai hay nhiều mức giá dù chênh lệch KHÔNG dựa trên khác biệt chi phí. Chênh lệch giá phản ánh chi phí giao hàng thì không phải định giá phân khúc."
}
},
{
"id": "E6-Q28",
"exam": 6,
"no": 28,
"chapter": "6",
"answer": "B",
"en": {
"question": "Demand for a product is inelastic. If the company raises its price by 10%, what happens to total revenue, other things being equal?",
"options": [
"Total revenue drops to zero, because buyers stop purchasing immediately.",
"Total revenue rises, because quantity demanded falls by less than 10%.",
"Total revenue stays the same, because elasticity is exactly equal to one.",
"Total revenue falls, because quantity demanded falls by more than 10%."
],
"explanation": "With inelastic demand, quantity hardly changes when price changes, so the company has more room to raise price and revenue goes up."
},
"vi": {
"question": "Cầu của một sản phẩm không co giãn. Nếu công ty tăng giá 10%, tổng doanh thu sẽ thế nào, các yếu tố khác không đổi?",
"options": [
"Tổng doanh thu giảm về 0, vì người mua ngừng mua ngay lập tức.",
"Tổng doanh thu tăng, vì lượng cầu giảm ít hơn 10%.",
"Tổng doanh thu không đổi, vì độ co giãn đúng bằng một.",
"Tổng doanh thu giảm, vì lượng cầu giảm nhiều hơn 10%."
],
"explanation": "Với cầu không co giãn, lượng cầu hầu như không đổi khi giá thay đổi, nên công ty có nhiều dư địa tăng giá và doanh thu tăng."
}
},
{
"id": "E6-Q29",
"exam": 6,
"no": 29,
"chapter": "6",
"answer": "C",
"en": {
"question": "A premium brand facing a low-price competitor does not want to cut its own price or damage its image. Which response from the lecture fits?",
"options": [
"Cut the main brand's price at once to match the rival, whatever the cost structure.",
"Withdraw the main brand from the market until the low-price rival goes away.",
"Launch a separate low-price fighter brand to compete while protecting the main brand.",
"Raise the main brand's price sharply to signal an even higher level of quality."
],
"explanation": "The lecture lists four responses: hold price and watch, hold price and raise perceived value, reduce price, or launch a low-price fighter brand."
},
"vi": {
"question": "Một thương hiệu cao cấp đối mặt với đối thủ giá rẻ nhưng không muốn giảm giá hay làm tổn hại hình ảnh. Phản ứng nào trong bài giảng phù hợp?",
"options": [
"Giảm ngay giá thương hiệu chính cho bằng đối thủ, bất kể cấu trúc chi phí.",
"Rút thương hiệu chính khỏi thị trường cho đến khi đối thủ giá rẻ biến mất.",
"Tung ra một thương hiệu chiến đấu giá rẻ riêng để cạnh tranh, đồng thời bảo vệ thương hiệu chính.",
"Tăng mạnh giá thương hiệu chính để báo hiệu chất lượng còn cao hơn."
],
"explanation": "Bài giảng nêu bốn phản ứng: giữ giá và theo dõi, giữ giá và nâng giá trị cảm nhận, giảm giá, hoặc tung thương hiệu chiến đấu giá rẻ."
}
},
{
"id": "E6-Q30",
"exam": 6,
"no": 30,
"chapter": "7",
"answer": "A",
"en": {
"question": "Five manufacturers each sell to eight customers. How many contacts are needed without an intermediary, and with one distributor in between?",
"options": [
"40 contacts without, 13 contacts with the distributor.",
"13 contacts without, 40 contacts with the distributor.",
"40 contacts in both cases, because every pair must still meet.",
"80 contacts without, 40 contacts with the distributor."
],
"explanation": "Without an intermediary each manufacturer contacts each customer: 5 x 8 = 40. With a distributor, contacts are 5 + 8 = 13. Intermediaries make exchange far more efficient."
},
"vi": {
"question": "Năm nhà sản xuất, mỗi nhà bán cho tám khách hàng. Cần bao nhiêu lần tiếp xúc khi không có trung gian, và khi có một nhà phân phối ở giữa?",
"options": [
"40 lần khi không có, 13 lần khi có nhà phân phối.",
"13 lần khi không có, 40 lần khi có nhà phân phối.",
"40 lần trong cả hai trường hợp, vì mọi cặp vẫn phải gặp nhau.",
"80 lần khi không có, 40 lần khi có nhà phân phối."
],
"explanation": "Không có trung gian, mỗi nhà sản xuất tiếp xúc từng khách hàng: 5 × 8 = 40. Có nhà phân phối, số tiếp xúc là 5 + 8 = 13. Trung gian giúp trao đổi hiệu quả hơn nhiều."
}
},
{
"id": "E6-Q31",
"exam": 6,
"no": 31,
"chapter": "7",
"answer": "A",
"en": {
"question": "Why does the lecture say channel decisions deserve special care compared with many other marketing decisions?",
"options": [
"They directly affect other decisions such as pricing and communication, and usually involve long-term commitments.",
"They are made by intermediaries alone, so the producer has no real role in deciding them.",
"They affect only physical delivery and have no influence on price, promotion or new products.",
"They can be changed overnight at almost no cost, so any channel mistake is easy to fix later."
],
"explanation": "Channel decisions shape every other marketing decision (e.g., selling through luxury stores forces premium pricing) and often lock the firm into multi-year agreements."
},
"vi": {
"question": "Vì sao bài giảng cho rằng quyết định về kênh cần được cân nhắc đặc biệt kỹ so với nhiều quyết định marketing khác?",
"options": [
"Chúng ảnh hưởng trực tiếp đến các quyết định khác như định giá và truyền thông, và thường gắn với cam kết dài hạn.",
"Chúng do trung gian tự quyết, nên nhà sản xuất không có vai trò thực sự nào.",
"Chúng chỉ ảnh hưởng đến giao hàng vật chất và không tác động đến giá, chiêu thị hay sản phẩm mới.",
"Chúng có thể thay đổi qua đêm với chi phí gần như bằng 0, nên mọi sai lầm về kênh đều dễ sửa."
],
"explanation": "Quyết định về kênh định hình mọi quyết định marketing khác (ví dụ bán qua cửa hàng xa xỉ buộc phải định giá cao) và thường ràng buộc doanh nghiệp vào thỏa thuận nhiều năm."
}
},
{
"id": "E6-Q32",
"exam": 6,
"no": 32,
"chapter": "7",
"answer": "D",
"en": {
"question": "A phone maker sends a head-office manager to work behind a dealer's counter for a week so that each side understands the other's point of view. Which conflict-management method is this?",
"options": [
"Superordinate goals.",
"Diplomacy.",
"Co-optation.",
"Employee exchange."
],
"explanation": "Employee exchange means exchanging people between two or more channel levels. Co-optation brings the other side's leaders onto councils; diplomacy sends representatives to meet."
},
"vi": {
"question": "Một hãng điện thoại cử một quản lý ở trụ sở chính ra đứng quầy của đại lý trong một tuần để mỗi bên hiểu quan điểm của bên kia. Đây là phương pháp quản lý xung đột nào?",
"options": [
"Mục tiêu cấp cao chung.",
"Ngoại giao.",
"Lôi kéo (co-optation).",
"Trao đổi nhân sự (employee exchange)."
],
"explanation": "Trao đổi nhân sự là hoán đổi người giữa hai hay nhiều cấp kênh. Lôi kéo đưa lãnh đạo bên kia vào hội đồng; ngoại giao cử đại diện gặp gỡ."
}
},
{
"id": "E6-Q33",
"exam": 6,
"no": 33,
"chapter": "7",
"answer": "C",
"en": {
"question": "A dealer follows the producer's display standards mainly because the signed dealership contract requires it. Which source of channel power is at work?",
"options": [
"Referent power.",
"Reward power.",
"Legitimate power.",
"Expert power."
],
"explanation": "Legitimate power rests on contract terms. Referent power rests on pride in being linked to the brand; expert power on valued knowledge; reward power on extra benefits."
},
"vi": {
"question": "Một đại lý tuân theo tiêu chuẩn trưng bày của nhà sản xuất chủ yếu vì hợp đồng đại lý đã ký yêu cầu như vậy. Nguồn quyền lực kênh nào đang phát huy tác dụng?",
"options": [
"Quyền lực tham chiếu.",
"Quyền lực khen thưởng.",
"Quyền lực hợp pháp.",
"Quyền lực chuyên môn."
],
"explanation": "Quyền lực hợp pháp dựa trên điều khoản hợp đồng. Quyền lực tham chiếu dựa trên niềm tự hào khi gắn với thương hiệu; quyền lực chuyên môn dựa trên kiến thức có giá trị; quyền lực khen thưởng dựa trên lợi ích thêm."
}
},
{
"id": "E6-Q34",
"exam": 6,
"no": 34,
"chapter": "7",
"answer": "B",
"en": {
"question": "Electronics shops cluster on one street, while a new brand chooses to sell only online. Which channel-objective decision do these choices illustrate?",
"options": [
"Whether to pay dual compensation to existing dealers for orders placed through the website.",
"Whether to sell in or near outlets carrying competitors' products, or avoid the channels rivals use.",
"Whether to form a corporate or a contractual VMS through ownership of the retail outlets.",
"Whether to use intensive or exclusive distribution, based only on the product's price level."
],
"explanation": "When setting channel objectives, a company may want to compete in or near the same outlets as competitors, or avoid the channels competitors use."
},
"vi": {
"question": "Các cửa hàng điện tử tập trung trên một con phố, trong khi một thương hiệu mới chọn chỉ bán trực tuyến. Những lựa chọn này minh họa quyết định mục tiêu kênh nào?",
"options": [
"Có trả thù lao kép cho đại lý hiện có đối với đơn hàng đặt qua website hay không.",
"Bán tại hoặc gần các điểm bán có sản phẩm đối thủ, hay tránh các kênh mà đối thủ dùng.",
"Thành lập VMS tập đoàn hay VMS hợp đồng thông qua sở hữu điểm bán lẻ.",
"Dùng phân phối rộng rãi hay độc quyền, chỉ dựa trên mức giá sản phẩm."
],
"explanation": "Khi đặt mục tiêu kênh, công ty có thể muốn cạnh tranh tại hoặc gần các điểm bán của đối thủ, hoặc tránh các kênh mà đối thủ sử dụng."
}
},
{
"id": "E6-Q35",
"exam": 6,
"no": 35,
"chapter": "8",
"answer": "D",
"en": {
"question": "Besides high credibility, what other advantage of public relations does the lecture highlight?",
"options": [
"It gives the company full control over the timing and content of every message that the media publish.",
"It produces an immediate purchase response within minutes, in the same way as a flash-sale coupon.",
"It has the highest cost per contact, which makes it the most exclusive and prestigious tool available.",
"It can reach many prospects who avoid salespeople and advertisements, and it can dramatize a company or product."
],
"explanation": "PR is believable, can reach prospects who avoid salespeople and ads, and can dramatize the company or product. Its weakness is low control over the message."
},
"vi": {
"question": "Ngoài độ tin cậy cao, bài giảng nhấn mạnh ưu điểm nào khác của quan hệ công chúng?",
"options": [
"Nó cho công ty toàn quyền kiểm soát thời điểm và nội dung của mọi thông điệp mà báo chí đăng.",
"Nó tạo ra phản ứng mua ngay trong vài phút, giống phiếu giảm giá flash-sale.",
"Nó có chi phí trên mỗi lần tiếp xúc cao nhất, khiến nó là công cụ độc quyền và danh giá nhất.",
"Nó có thể tiếp cận nhiều khách hàng tiềm năng vốn né tránh nhân viên bán hàng và quảng cáo, và có thể kịch tính hóa công ty hoặc sản phẩm."
],
"explanation": "PR đáng tin, có thể tiếp cận khách hàng tiềm năng né tránh nhân viên bán hàng và quảng cáo, và có thể kịch tính hóa công ty hoặc sản phẩm. Điểm yếu của nó là ít kiểm soát được thông điệp."
}
},
{
"id": "E6-Q36",
"exam": 6,
"no": 36,
"chapter": "8",
"answer": "D",
"en": {
"question": "A toothpaste ad features dentists recommending the product instead of a pop star. What is the rationale behind this choice of message source?",
"options": [
"Professionals cost less than celebrities, and the credibility of the source does not affect the message.",
"Using professionals guarantees the audience will never decode the message differently from the sender.",
"The message source matters only in personal selling, so the choice makes no difference in advertising.",
"Health-care professionals are credible sources for health-related claims, making the message more persuasive."
],
"explanation": "The message's impact depends on how the audience views the communicator. Sources include celebrity endorsers and professionals such as doctors and dentists."
},
"vi": {
"question": "Một quảng cáo kem đánh răng dùng nha sĩ khuyên dùng sản phẩm thay vì một ngôi sao nhạc pop. Lý do đằng sau lựa chọn nguồn thông điệp này là gì?",
"options": [
"Chuyên gia rẻ hơn người nổi tiếng, và độ tin cậy của nguồn không ảnh hưởng đến thông điệp.",
"Dùng chuyên gia đảm bảo công chúng không bao giờ giải mã thông điệp khác với người gửi.",
"Nguồn thông điệp chỉ quan trọng trong bán hàng cá nhân, nên lựa chọn này không tạo khác biệt trong quảng cáo.",
"Chuyên gia y tế là nguồn đáng tin cậy cho các tuyên bố liên quan đến sức khỏe, giúp thông điệp thuyết phục hơn."
],
"explanation": "Tác động của thông điệp phụ thuộc vào cách công chúng nhìn nhận người truyền thông. Nguồn có thể là người nổi tiếng hoặc chuyên gia như bác sĩ, nha sĩ."
}
},
{
"id": "E6-Q37",
"exam": 6,
"no": 37,
"chapter": "8",
"answer": "D",
"en": {
"question": "A brand stages a large product-launch event with a stage show and press attendance. According to Kotler, which type of communication channel is this?",
"options": [
"Personal selling.",
"A word-of-mouth channel.",
"A personal communication channel.",
"A nonpersonal communication channel."
],
"explanation": "Nonpersonal channels carry messages without personal contact or feedback and include major media, atmospheres and events, even though people attend events in person."
},
"vi": {
"question": "Một thương hiệu tổ chức sự kiện ra mắt sản phẩm lớn với chương trình sân khấu và có báo chí tham dự. Theo Kotler, đây là loại kênh truyền thông nào?",
"options": [
"Bán hàng cá nhân.",
"Kênh truyền miệng.",
"Kênh truyền thông cá nhân.",
"Kênh truyền thông phi cá nhân."
],
"explanation": "Kênh phi cá nhân truyền tải thông điệp không có tiếp xúc cá nhân hay phản hồi, gồm phương tiện truyền thông chính, bầu không khí và sự kiện, dù mọi người tham dự sự kiện trực tiếp."
}
},
{
"id": "E6-Q38",
"exam": 6,
"no": 38,
"chapter": "8",
"answer": "D",
"en": {
"question": "According to the lecture's comparison table of the five promotion tools, which tool is strongest at triggering immediate action but has LOW credibility?",
"options": [
"Public relations.",
"Personal selling.",
"Advertising.",
"Sales promotion."
],
"explanation": "In the table, sales promotion is strongest at immediate action with low credibility, PR at building trust with the highest credibility, personal selling at closing, and advertising at broad awareness."
},
"vi": {
"question": "Theo bảng so sánh năm công cụ truyền thông trong bài giảng, công cụ nào mạnh nhất trong việc kích thích hành động ngay nhưng có độ tin cậy THẤP?",
"options": [
"Quan hệ công chúng.",
"Bán hàng cá nhân.",
"Quảng cáo.",
"Khuyến mãi."
],
"explanation": "Trong bảng, khuyến mãi mạnh nhất về hành động ngay với độ tin cậy thấp, PR mạnh về xây dựng niềm tin với độ tin cậy cao nhất, bán hàng cá nhân mạnh về chốt đơn, và quảng cáo mạnh về tạo nhận biết rộng."
}
},
{
"id": "E6-Q39",
"exam": 6,
"no": 39,
"chapter": "8",
"answer": "D",
"en": {
"question": "How do the six buyer-readiness stages differ from the AIDA model in developing marketing communication?",
"options": [
"Buyer-readiness stages describe the flows in a channel, while AIDA describes the steps of setting a price.",
"Buyer-readiness stages are used only in personal selling, while AIDA is used only in public relations work.",
"They are the same model; AIDA simply renames the six readiness stages and lists them in a shorter form.",
"Buyer-readiness stages set the objective (where to move the audience); AIDA guides how the message itself is designed."
],
"explanation": "Step 2 (communication objectives) uses buyer-readiness stages; step 3 (designing a message) uses AIDA: get attention, hold interest, arouse desire, obtain action."
},
"vi": {
"question": "Sáu giai đoạn sẵn sàng mua khác mô hình AIDA thế nào trong phát triển truyền thông marketing?",
"options": [
"Các giai đoạn sẵn sàng mua mô tả các dòng chảy trong kênh, còn AIDA mô tả các bước định giá.",
"Các giai đoạn sẵn sàng mua chỉ dùng trong bán hàng cá nhân, còn AIDA chỉ dùng trong quan hệ công chúng.",
"Chúng là cùng một mô hình; AIDA chỉ đổi tên sáu giai đoạn và liệt kê ngắn gọn hơn.",
"Các giai đoạn sẵn sàng mua xác định mục tiêu (đưa công chúng đến đâu); AIDA định hướng cách thiết kế thông điệp."
],
"explanation": "Bước 2 (mục tiêu truyền thông) dùng các giai đoạn sẵn sàng mua; bước 3 (thiết kế thông điệp) dùng AIDA: thu hút chú ý, giữ quan tâm, khơi gợi mong muốn, thúc đẩy hành động."
}
},
{
"id": "E6-Q40",
"exam": 6,
"no": 40,
"chapter": "8",
"answer": "C",
"en": {
"question": "A copywriter turns the idea 'our phone takes great night photos' into a short video of a city skyline shot in the dark. Which element of the communication process is this?",
"options": [
"Feedback.",
"Decoding.",
"Encoding.",
"Noise."
],
"explanation": "Encoding is the sender's process of putting thought into symbolic form such as words, pictures and video. Decoding is the receiver's process of assigning meaning to those symbols."
},
"vi": {
"question": "Một copywriter biến ý tưởng 'điện thoại của chúng tôi chụp đêm rất đẹp' thành một video ngắn quay đường chân trời thành phố trong bóng tối. Đây là yếu tố nào của tiến trình truyền thông?",
"options": [
"Phản hồi.",
"Giải mã.",
"Mã hóa (encoding).",
"Nhiễu."
],
"explanation": "Mã hóa là quá trình người gửi chuyển ý tưởng thành dạng biểu tượng như chữ, hình ảnh và video. Giải mã là quá trình người nhận gán ý nghĩa cho các biểu tượng đó."
}
}
]
export default mktMock
