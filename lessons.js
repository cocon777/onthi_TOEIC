const sources = [
  'https://study4.com/posts/1411/meo-tranh-bay-de-thi-toeic-listening-part-1/',
  'https://study4.com/posts/1412/meo-tranh-bay-de-thi-toeic-listening-part-2/',
  'https://study4.com/posts/2382/cach-tim-keyword-trong-toeic-listening-part-3-va-4/',
  'https://study4.com/posts/892/cac-bay-thuong-gap-trong-toeic-listening-va-meo-lam-toeic-listening-hieu-qua/',
  'https://study4.com/posts/1415/meo-tranh-bay-de-thi-toeic-reading-part-5/',
  'https://study4.com/posts/1416/meo-tranh-bay-de-thi-toeic-reading-part-6/',
  'https://study4.com/posts/1417/meo-tranh-bay-de-thi-toeic-reading-part-7/',
  'https://study4.com/posts/935/tron-bo-ngu-phap-toeic-thuong-gap-va-cach-hoc-ngu-phap-toeic-hieu-qua-nho-lau/',
  'https://study4.com/posts/1000/',
  'https://study4.com/posts/2153/cach-chua-de-toeic-listening-hieu-qua/',
  'https://study4.com/posts/1001/tong-hop-tu-vung-toeic-listening-thuong-gap-theo-chu-de/',
  'https://study4.com/posts/2313/',
  'https://study4.com/posts/1423/cac-tu-vung-toeic-chu-de-office-van-phong/',
  'https://study4.com/posts/551/',
  'https://study4.com/posts/1611/meo-lam-7-phan-toeic-de-dat-990-toeic/',
]
const course = 'https://study4.com/courses/28/complete-toeic/'
const sections = [
  [
    'Photographs',
    'Mô tả tranh',
    'camera',
    'blue',
    'Nhìn chủ thể, hành động rồi kiểm tra vị trí. Chọn đúng những gì nhìn thấy.',
    6,
  ],
  [
    'Question–Response',
    'Hỏi và đáp',
    'chat',
    'orange',
    'Nghe từ hỏi đầu câu. Chọn lời đáp hợp tình huống, kể cả câu trả lời gián tiếp.',
    25,
  ],
  [
    'Conversations',
    'Hội thoại',
    'people',
    'mint',
    'Đọc trước câu hỏi để xác định người, mục đích và bước tiếp theo.',
    39,
  ],
  [
    'Talks',
    'Bài nói ngắn',
    'horn',
    'pink',
    'Nhận ra loại thông báo rồi ghi nhanh mốc giờ, nơi chốn và yêu cầu.',
    30,
  ],
  [
    'Incomplete Sentences',
    'Hoàn thành câu',
    'pen',
    'purple',
    'Nhìn bốn lựa chọn, xác định dạng từ, kiểm tra cấu trúc rồi mới xét nghĩa.',
    30,
  ],
  [
    'Text Completion',
    'Hoàn thành đoạn văn',
    'mail',
    'yellow',
    'Nối câu trước với câu sau bằng mốc thời gian, từ thay thế và quan hệ ý.',
    16,
  ],
  [
    'Reading Comprehension',
    'Đọc hiểu',
    'paper',
    'blue',
    'Định vị bằng tên riêng, ngày và con số. Tìm cách diễn đạt lại trong văn bản.',
    54,
  ],
  [
    'Grammar',
    'Ngữ pháp',
    'blocks',
    'mint',
    'Xác định cấu trúc câu, vai trò của từ và dấu hiệu nhận biết trước khi điền.',
  ],
  [
    'Vocabulary',
    'Từ vựng',
    'book',
    'pink',
    'Học theo cụm gắn với tình huống. Lật thẻ để kiểm tra nghĩa và nghe phát âm.',
  ],
  [
    'Dictation',
    'Nghe chép chính tả',
    'phones',
    'purple',
    'Nghe cả câu, chép lại rồi đối chiếu từng từ với lời thoại.',
  ],
]
// Mã, chủ đề, tín hiệu, mẹo, câu luyện, các lựa chọn (đúng đầu tiên), lý do, lời thoại
const rows = `
1.2|Hành động của người|be + V-ing · posture|Nhìn tay, hướng mắt và tư thế. Kiểm tra ai đang làm gì, với ai, ở đâu. “Is putting on a jacket” là đang mặc áo. “Has a jacket on” là đã mặc áo. Nếu chỉ thấy người đứng ở cửa, “is by the door” vẫn đúng dù họ không làm gì.|Which statement best describes the picture?|A woman is holding a folder.;A woman is opening a window.;A woman is lifting a box.;A woman is writing on a board.|Hai tay đang giữ bìa hồ sơ. Không có hành động mở, nâng hộp hay viết.
1.3|Vị trí và trạng thái vật|beside · above · be + V3|Tìm hai vật mốc. “Next to” là sát bên, “on top of” là trên bề mặt. Vật nằm yên có thể dùng bị động chỉ trạng thái.|Which statement matches the scene?|A cup is beside a laptop.;A cup is under a chair.;A computer is being packed.;Some shelves are empty.|Cốc đặt cạnh máy tính. “Being packed” cần thấy hành động đóng gói đang diễn ra.
1.4|Người và vật trong tranh|reach for · carry · push|Tách ai, làm gì, với vật nào. Loại ngay câu đúng danh từ nhưng sai động tác.|Choose the best description.|A man is pushing a cart.;A man is pulling a suitcase.;A man is sitting on a bench.;Boxes are being opened.|Người đi sau xe và đặt tay lên tay đẩy. Thùng vẫn đóng.
2.2|Who · Hỏi người phụ trách|who · whose · person|Đáp án có thể là phòng ban hoặc chức vụ. Đừng chọn vì nghe từ lặp lại.|Who will approve the new budget?|The finance director.;A small increase.;By the end of May.|Approve là phê duyệt. Người phê duyệt là giám đốc tài chính.
2.3|What · Hỏi nội dung|what kind · what time|Nghe hết cụm hỏi. “What kind” cần loại, “what time” cần giờ.|What kind of printer did you order?|A wireless one.;At four thirty.;I printed three copies.|One thay cho printer. Wireless nói về loại máy.
2.4|Where · Hỏi địa điểm|location · on · across from|Câu đáp có thể chỉ hướng hoặc dẫn đến nơi tra thông tin.|Where can I pick up my badge?|At the front desk.;On Thursday.;I picked the blue one.|Pick up là đến nhận. Front desk là quầy lễ tân.
2.5|When · Hỏi thời gian|when · by when · once|Sự kiện làm mốc cũng trả lời được câu hỏi thời gian.|When will the office reopen?|Once the repairs are finished.;The main entrance.;Yes, it is open.|Once nghĩa là ngay khi. Không cần một ngày cụ thể.
2.6|Why · Hỏi lý do|purpose · because · to V|Lý do có thể là một sự cố. Mục đích thường dùng to + động từ.|Why did we change suppliers?|To reduce shipping costs.;Three boxes.;The supplies are upstairs.|To reduce chỉ mục đích giảm phí. Supplies nghe gần giống suppliers.
2.7|How · Cách thức và số lượng|how long · how often · how much|How long hỏi khoảng thời gian, how often hỏi tần suất, how far hỏi khoảng cách.|How often is the equipment checked?|Twice a month.;For two hours.;About two miles.|Twice a month là hai lần mỗi tháng, khác với thời lượng hai giờ.
2.8|Yes/No · Đáp gián tiếp|do · have · is · can|Một bằng chứng hoặc lý do có thể thay cho yes hay no. Kiểm tra xem nó có giải quyết câu hỏi không.|Have you sent the report yet?|I'm still checking the figures.;A reporter called.;In the conference hall.|Vẫn đang kiểm tra số liệu ngụ ý chưa gửi.
2.9|Câu hỏi lựa chọn|A or B · either · neither|Nghe đủ hai vế. Người đáp có thể chọn một, cả hai hoặc nhường quyền quyết định.|Would you prefer tea or coffee?|Either is fine.;Yes, I would.;Two coffee shops.|Either is fine nghĩa là loại nào cũng được.
2.10|Câu hỏi đuôi|isn't it · didn't you|Xác định nội dung chính trước phần đuôi. Lời đáp có thể sửa lại thông tin.|The seminar starts at nine, doesn't it?|Actually, it starts at ten.;In the large hall.;A guest speaker.|Actually báo hiệu đính chính giờ bắt đầu.
2.11|Đề nghị và yêu cầu|would you mind · could you|Với “Would you mind…?”, “Not at all” thể hiện sẵn lòng giúp.|Would you mind closing the door?|Not at all.;The store closes at six.;A wooden door.|Người nói muốn nhờ đóng cửa. Lịch đóng cửa hàng là bẫy lặp âm.
2.12|Câu trần thuật|statement · problem · suggestion|Không có từ hỏi thì suy ra nhu cầu. Lời đáp hợp lý thường là giải pháp hoặc phản hồi.|The copier has run out of paper.|I'll get some from storage.;The news was interesting.;I made three copies yesterday.|Run out of là hết. Lấy thêm giấy giải quyết vấn đề.
3.2|Mục đích hội thoại|why · purpose · calling about|Ghép vấn đề mở đầu và điều người gọi muốn thay đổi. Đề thường diễn đạt lại bằng động từ khác.|Why is the woman calling?|To reschedule a visit;To order furniture;To apply for a job;To request a refund|Move it to Friday diễn đạt việc đổi lịch.|I have a site visit booked for Tuesday. Could we move it to Friday?~Of course. Would nine work for you?
3.3|Nơi diễn ra cuộc nói chuyện|where · most likely|Ghép hai manh mối cùng bối cảnh. Địa điểm được nhắc tới có thể là nơi sắp đến.|Where are the speakers?|At a hotel;At a bank;At an airport;At a pharmacy|Room key và check out cho biết đây là khách sạn. Airport là điểm đến sau đó.|Here's my room key. Can I check out now?~Yes. Your taxi to the airport is outside.
3.4|Vai trò của người nói|occupation · who|Gắn hành động đặc trưng với từng người. Phân biệt khách và người cung cấp dịch vụ.|Who is the man?|A mechanic;A driver for hire;A sales clerk;A security guard|Người đàn ông thay má phanh và kiểm tra xe.|Is my car ready?~I replaced the brake pads and checked the tires. You can collect it now.
3.5|Chi tiết được sửa lại|actually · instead · rather|Ghi mốc ban đầu rồi nghe câu sửa. Chọn con số được chốt cuối cùng.|How many chairs are needed in total?|Thirty;Twenty;Ten;Forty|20 ghế có sẵn cộng 10 ghế thêm.|We have twenty chairs in the room.~Ten more guests just registered. Let's add one chair for each.
3.6|Hành động tiếp theo|next · will · going to|Theo dõi đúng người mà đề hỏi. Phân biệt việc đã xong và việc sắp làm.|What will the man do next?|Contact a supplier;Draft a proposal;Mail a check;Book a room|Call the vendor tương đương contact a supplier.|I've finished the proposal. Can you get a price for the materials?~Sure. I'll call the vendor now.
3.7|Lời khuyên và yêu cầu|suggest · recommend · why don't|Why don't you thường đưa ra gợi ý. Xác định ai sẽ làm theo.|What does the man suggest?|Taking a train;Leaving later;Hiring a car;Canceling a meeting|Rail service là phương tiện đường sắt.|The roads to the convention center are packed.~Why don't you take the train? There's a station nearby.
3.8|Hàm ý trong hội thoại|imply · mean · indirect|Đối chiếu câu trích với lời đề nghị ngay trước đó. Một trở ngại có thể thay lời từ chối.|What does the man imply?|He cannot attend lunch.;He has lost his ticket.;He wants to order food.;He is looking for a café.|Chuyến bay giữa trưa trùng với giờ ăn nên anh ấy khó tham dự.|Can you join our team lunch at noon?~My flight leaves at twelve fifteen.
3.9|Đọc bảng kết hợp nghe|graphic · schedule · chart|Tìm cột bị thiếu trong lời nói, tra đúng hàng theo thông tin nghe được.|Which room should guests go to?|Room 204;Room 101;Room 306;Room 405|Khách dự buổi Design, đối chiếu bảng thấy phòng 204.|I'm here for the design workshop.~Please look for your session on the board near the entrance.|Session / Room;Marketing / 101;Design / 204;Sales / 306;Finance / 405
3.10|Tình huống công việc|context · shipment · order|Gom từ thành chuỗi sự kiện. Đơn hàng → vận chuyển → giao hàng.|What problem is mentioned?|A delayed delivery;A wrong invoice;A missing receipt;A broken machine|Not here until Monday báo giao muộn, không phải mất hàng.|Our shipment was due this morning.~The carrier just called. The boxes won't be here until Monday.

4.2|Mục đích bài nói|purpose · inform · announce|Nghe người nói đang thông báo, quảng bá hay hướng dẫn. Tách mục đích khỏi lý do xảy ra sự việc.|Why is the announcement being made?|To report a schedule change;To sell tickets;To introduce a speaker;To explain a refund policy|New departure time là thông báo đổi giờ khởi hành.|Attention, passengers. Due to heavy fog, the ferry will leave at eleven instead of ten. Please note the new departure time.
4.3|Người nói và địa điểm|speaker · audience · venue|Từ xưng hô xác định khán giả. Danh từ chuyên môn giúp định vị nơi chốn.|Where is the talk taking place?|At a museum;At a stadium;At a factory;At a cinema|Exhibit và gallery cùng chỉ nơi trưng bày.|Welcome to our new sculpture exhibit. Before we enter the first gallery, please silence your phones.
4.4|Số liệu và thời điểm|detail · number · date|Gắn từng số với đơn vị của nó. Opening time khác với thời điểm bắt đầu chương trình.|When does the tour begin?|At ten;At nine;At eleven;At noon|Mở cửa lúc 9 giờ, tour bắt đầu sau một giờ.|The gardens open at nine. Our guided tour starts an hour later and ends at noon.
4.5|Người nghe cần làm gì?|asked to · instructed to|Bắt mệnh lệnh sau please và remember to. Phân biệt việc của nhân viên với việc của khách.|What should visitors do?|Display a pass;Print an invoice;Return a package;Call a taxi|Keep visible nghĩa là để thẻ ở nơi dễ thấy.|Visitors, please keep your badges visible throughout the tour. Our staff will collect them at the exit.
4.6|Kế hoạch sau bài nói|next · shortly · following|Từ first, before, after cho biết thứ tự thực. Chú ý hành động ngay sau lời nói.|What will the speaker do next?|Demonstrate a tool;Answer questions;Hand out awards;Serve lunch|Show how it works là làm mẫu. Phần hỏi đáp diễn ra sau.|Before I take questions, let me show you how our new scheduling tool works.
4.7|Hàm ý của người nói|mean · imply · quote|Tìm mục đích thực tế của câu được trích. Số lượng còn ít thường nhằm thúc đẩy hành động.|Why does the speaker mention the remaining seats?|To encourage quick booking;To announce a cancellation;To ask for more chairs;To change the venue|Only three và reserve today tạo cảm giác cần đăng ký ngay.|Only three seats are left for our weekend class. Reserve your place today.
4.8|Bảng giá và biểu đồ|graphic · price list|Xác định điều kiện bằng tai rồi tra số bằng mắt. Kiểm tra đơn vị giá.|How much will a visitor pay for the recommended plan?|Twenty dollars;Ten dollars;Fifteen dollars;Thirty dollars|Người nói khuyên mua Flex. Bảng ghi $20.|If you're staying for two days, we recommend our Flex pass. It includes unlimited travel.|Pass / Price;Day / $10;Saver / $15;Flex / $20;Week / $30
4.9|Tin nhắn thoại|voicemail · call back|Ghi người gọi, lý do và yêu cầu gọi lại. Tách số liên hệ khỏi mã đơn hàng.|What does the caller ask for?|Confirmation of an address;A new prescription;A price list;A tracking number|Verify là xác nhận, shipping address là địa chỉ giao hàng.|Hi, this is Leo from Westside Books. Please call back to verify your shipping address before we send your order.
4.10|Quảng cáo|advertisement · offer|Ghi sản phẩm, quyền lợi và điều kiện nhận ưu đãi. Chú ý only, until, with.|What is free this week?|Installation;Delivery;A second desk;A chair|Set up tương đương installation. Giao hàng vẫn tính phí.|Buy a standing desk this week and we'll set it up for free. Standard delivery charges apply.
4.11|Thông báo công cộng|announcement · attention|Nghe đối tượng, thay đổi và phương án thay thế. Lối bị đóng thường được nhắc trước.|Which entrance can shoppers use?|The west entrance;The north entrance;The east entrance;The staff entrance|Cửa bắc đang sửa, khách được hướng dẫn sang cửa tây.|Attention, shoppers. The north entrance is under repair. Please use the west entrance next to the bank.
4.12|Phát biểu giới thiệu|speech · welcome|Phần mở đầu cho biết dịp và người được nhắc đến. Phân biệt thành tích quá khứ với vai trò mới.|What is the occasion?|A retirement celebration;A product launch;A job interview;A safety drill|Last day và thirty years là dấu hiệu kết thúc sự nghiệp.|Today is June's last day after thirty years with our firm. Please join me in wishing her a happy retirement.
4.13|Bản tin phát thanh|broadcast · traffic|Nghe khu vực, sự cố và thời điểm cập nhật. Chú ý loại tin giao thông hoặc thời tiết.|What is causing delays?|Road construction;An accident;A storm;A public event|Repairs là công trình sửa chữa mặt đường.|In this morning's traffic update, repairs on Lake Road are slowing drivers down. Take Pine Street to avoid the delays.
4.14|Trích đoạn cuộc họp|meeting · agenda|Phân biệt đề xuất chưa duyệt và nhiệm vụ đã giao. Ghép phòng ban với hạn chót.|Who will prepare the figures?|The accounting team;Sales representatives;A new director;An outside consultant|Accounting phụ trách số liệu, Sales trình bày thứ Sáu.|Before we finish, I'd like accounting to prepare the quarterly figures. Sales will present them on Friday.
5.2|Nhận diện từ loại|word family · hậu tố|Bốn đáp án cùng gốc thì nhìn vị trí trống. Xét cả cụm danh từ trước khi dịch.|We appreciate your ___ during the delay.|patience;patient;patiently;more patiently|Your cần danh từ làm trung tâm. Patience là sự kiên nhẫn.
5.3|Hòa hợp chủ ngữ và động từ|subject verb agreement · số ít|Gạch cụm giới từ chen giữa. Động từ chia theo danh từ trung tâm.|The list of available rooms ___ on the website.|is;are;were;have been|Chủ ngữ là the list số ít, rooms nằm sau of.
5.4|Nghĩa từ theo ngữ cảnh|context · collocation|Nếu cả bốn từ đều vừa cấu trúc, tìm tân ngữ và kết hợp từ tự nhiên.|Staff must ___ a decision before noon.|make;do;set;give|Make a decision là đưa ra quyết định.
5.5|Danh từ theo ngữ cảnh|invoice · receipt · estimate|Phân biệt yêu cầu thanh toán, biên nhận đã trả và báo giá dự kiến.|Please keep your ___ as proof of payment.|receipt;proposal;schedule;vacancy|Biên lai là bằng chứng đã thanh toán.
5.6|Động từ đi với danh từ|meet · attend · reach|Học theo cặp động từ và tân ngữ. Meet có thể mang nghĩa đáp ứng.|The design must ___ all safety requirements.|meet;join;arrive;happen|Meet requirements nghĩa là đáp ứng yêu cầu.
5.7|Tính từ dễ nhầm nghĩa|economic · economical|Economic liên quan kinh tế, economical là tiết kiệm tiền hoặc tài nguyên.|Using less fuel makes the new van more ___.|economical;economic;historical;annual|Dùng ít nhiên liệu giúp vận hành tiết kiệm hơn.
5.8|Trạng từ dễ nhầm|hard · hardly · late · lately|Hardly nghĩa là hầu như không. Lately là gần đây, late là muộn.|The room was so noisy that I could ___ hear the presenter.|hardly;hard;lately;closely|Tiếng ồn khiến người nghe hầu như không nghe thấy.
5.9|Vị trí danh từ|article + adjective + noun|Sau mạo từ và tính từ, tìm danh từ trung tâm. Các đuôi -tion, -ment thường gợi ý danh từ.|We need a detailed ___ of the issue.|description;describe;descriptive;descriptively|A detailed description là một bản mô tả chi tiết.
5.10|Vị trí tính từ|linking verb + adjective|Sau seem, remain, become, tính từ có thể mô tả chủ ngữ. Đừng máy móc chọn trạng từ sau mọi động từ.|The instructions seem ___.|clear;clearly;clarity;clarify|Clear mô tả instructions, không bổ nghĩa cho hành động.
5.11|Vị trí trạng từ|adverb + adjective · -ly|Trạng từ có thể bổ nghĩa cho động từ, tính từ hoặc trạng từ khác. Tìm từ nó tác động tới.|The software is ___ reliable.|highly;high;height;higher|Highly bổ nghĩa cho tính từ reliable.
5.12|Vị trí động từ|subject + predicate|Tìm mệnh đề còn thiếu động từ chính. Với hiện tại đơn, kiểm tra ngôi và số.|Our company ___ spare parts worldwide every year.|exports;exporting;exportation;exporter|Company là số ít. Exports diễn tả hoạt động lặp hằng năm.
5.13|Đại từ sở hữu và phản thân|they · them · their · themselves|Trước danh từ dùng tính từ sở hữu. Đại từ phản thân quay về cùng chủ thể.|Visitors must show ___ tickets at the gate.|their;them;themselves;theirs|Their đi cùng tickets. Theirs tự thay cả cụm danh từ.
5.14|Chọn thì theo mốc thời gian|since · for · yesterday|Thời điểm quá khứ đã kết thúc thường đi với quá khứ đơn. Khoảng kéo dài tới hiện tại thường dùng hiện tại hoàn thành.|The company ___ three branches since 2022.|has opened;opens;will open;opening|Since 2022 kéo dài từ năm 2022 tới hiện tại.
5.15|Chủ động hay bị động?|passive voice · be + V3|Hỏi chủ ngữ thực hiện hay nhận tác động. Với bị động, chia be theo thì rồi thêm quá khứ phân từ.|All invoices ___ by the manager yesterday.|were approved;approved;are approving;have approved|Invoices nhận hành động. Yesterday yêu cầu quá khứ, chủ ngữ số nhiều nên dùng were.
5.16|Phân từ hiện tại và quá khứ|V-ing · V-ed · reduced clause|Danh từ tự thực hiện hành động dùng V-ing. Danh từ nhận tác động dùng V3 trong mệnh đề rút gọn.|Orders ___ before noon will ship today.|received;receiving;receive;receives|Orders that are received được rút gọn thành orders received.
5.17|Động từ nguyên mẫu có to|agree · plan · decide + to V|Một số động từ chỉ ý định hoặc quyết định theo sau bởi to V. Phân biệt to là giới từ.|The team agreed ___ the launch.|to postpone;postponing;postponed;postpones|Agree to do something là đồng ý làm gì.
5.18|Danh động từ|gerund · V-ing · look forward to|Sau giới từ dùng danh từ hoặc V-ing. To trong look forward to là giới từ.|I look forward to ___ you next week.|meeting;meet;met;have met|Look forward to meeting là mong được gặp.
5.19|Nguyên mẫu không to|modal + V · let · make|Can, must, should và may đi với dạng gốc. Không thêm s sau động từ khuyết thiếu.|Each employee must ___ a badge.|wear;wears;wearing;wore|Must + wear bất kể chủ ngữ số ít hay nhiều.
5.20|Liên từ nối mệnh đề|although · because · if|Sau chỗ trống có chủ ngữ và động từ thì tìm liên từ phù hợp. Kiểm tra quan hệ tương phản hay nguyên nhân.|___ the weather was poor, the event went ahead.|Although;Despite;In spite of;Because of|The weather was poor là mệnh đề. Although diễn tả nhượng bộ.
5.21|Giới từ nối cụm danh từ|because of · despite · due to|Sau giới từ là cụm danh từ hoặc V-ing. Because of chỉ nguyên nhân, despite chỉ nhượng bộ.|The flight was delayed ___ heavy snow.|because of;because;although;while|Heavy snow là cụm danh từ chỉ nguyên nhân.
5.22|Câu cầu khiến|have something done · get · make|Have + vật + V3 khi nhờ người khác thực hiện. Have + người + V khi chỉ người thực hiện.|We had the office ___ last weekend.|painted;paint;painting;paints|Văn phòng được sơn. Người thực hiện không được nêu.
5.23|Đại từ quan hệ|who · which · whose · that|Xem danh từ đứng trước và vai trò còn thiếu. Whose + danh từ thể hiện sở hữu.|The employee ___ proposal won will receive a prize.|whose;who;whom;which|Proposal thuộc về nhân viên, vì vậy cần whose.
5.24|So sánh hơn và nhất|than · more · most · as|Than gợi ý so sánh hơn. Đừng dùng more đồng thời với đuôi -er của cùng tính từ.|This route is ___ than the old one.|shorter;short;shortest;more short|Short là tính từ ngắn nên thêm -er.
6.2|Từ loại trong văn bản|noun · adjective · adverb|Xét từ sau ô trống để nhận ra danh từ trung tâm, sau đó nhìn ngược về từ hạn định.|Thank you for your order. We will send a ___ notice when it ships.|written;write;wrote;writer|Written notice là thông báo bằng văn bản. Written bổ nghĩa cho notice.
6.3|Thì và mạch thời gian|timeline · past · future|Mốc thời gian ở câu trước có thể chi phối chỗ trống. Tìm điểm chuyển từ quá khứ sang kế hoạch.|Our team visited the site yesterday. During the visit, we ___ a leak.|found;find;will find;are finding|During the visit quy chiếu chuyến đi đã diễn ra hôm qua.
6.4|Từ nối và logic|however · therefore · in addition|Tóm tắt hai câu bằng hai vế ngắn. Trái kỳ vọng dùng however, hệ quả dùng therefore.|Demand has doubled. ___, we are hiring more staff to handle the extra orders.|Therefore;Nevertheless;Instead;Otherwise|Tuyển thêm người là hệ quả trực tiếp của nhu cầu tăng.
6.5|Chèn câu vào đoạn văn|sentence insertion · reference|Tìm từ chỉ ngược như this, these, it. Câu cần điền phải tạo tiền đề cho câu sau.|We are moving to a new office. ___ Please use this address for future deliveries.|Our new address is 21 King Street.;We hired four designers.;The pantry closes at six.;Our desks are adjustable.|This address đòi hỏi địa chỉ vừa được giới thiệu.
6.6|Email và thông báo|purpose · formal tone|Xác định người gửi, người nhận và hành động cuối. Chọn cách diễn đạt hợp vai.|Dear applicant, we enjoyed reviewing your résumé. We would like to ___ you to an interview on Friday.|invite;repair;deliver;renew|Applicant và résumé báo hiệu thư mời phỏng vấn.
7.2|Mục đích văn bản|purpose · mainly · written to|Đọc tiêu đề, câu mở và yêu cầu cuối. Chọn ý bao trùm cả văn bản.|Why was the email sent?|To change a meeting location;To invite a speaker;To request a refund;To report sales|Cả thư đều hướng dẫn đến phòng mới. Giờ họp giữ nguyên.||Subject: Tuesday briefing~The projector in Room 8 is broken. Please meet in Room 12 at the usual time.
7.3|Tìm thông tin cụ thể|detail · scan · according to|Quét theo tên, con số và đơn vị. Đọc trọn câu chứa mốc để tránh nhầm giờ đóng mở.|What time does the desk close on Friday?|At 4 P.M.;At noon;At 6 P.M.;At 9 A.M.|Friday là ngoại lệ của lịch thông thường.||Service hours~Monday to Thursday, 9 A.M. to 6 P.M. On Fridays the desk closes two hours earlier.
7.4|Suy luận có căn cứ|inference · likely · indicated|Kết hợp dữ kiện và chỉ chọn kết luận có đủ bằng chứng. Tránh tự thêm lý do.|What is most likely true about Lin?|She has attended before.;She owns the venue.;She will teach the class.;She lives nearby.|Again và last year cho thấy Lin đã tham gia.||Hi Lin, we are glad you can join us again. Your comments after last year's workshop helped us redesign the sessions.
7.5|Từ đồng nghĩa trong ngữ cảnh|closest in meaning · synonym|Thử thay từng từ vào đúng câu. Giữ nguyên từ loại và sắc thái của văn bản.|What does “address” mean here?|Deal with;Mail to;Live at;Write down|Address concerns nghĩa là xử lý các mối lo ngại.||The director will address staff concerns at a special meeting tomorrow.
7.6|Hàm ý trong tin nhắn|imply · suggest · intention|Đọc câu trước và sau lời trích. Một đề nghị giúp đỡ có thể được diễn đạt bằng thông tin về lịch trình.|What does Mia offer to do?|Pick up an order;Design a poster;Print a map;Move a deadline|Đi ngang cửa hàng và hỏi mã đơn cho thấy Mia muốn lấy hàng giúp.||Eli: The posters are ready but I'm stuck at work.~Mia: I'll pass the print shop on my way home. What's the order number?
7.7|Tìm chi tiết sai hoặc không nêu|NOT · EXCEPT · mentioned|Khoanh từ phủ định rồi tìm bằng chứng cho ba phương án còn lại. Không tự suy từ kiến thức đời sống.|What is NOT included in the fee?|Parking;Lunch;A workbook;Internet access|Parking được tính riêng.||Workshop fee includes a workbook, a midday meal and Wi-Fi. Parking is charged separately.
7.8|Điền câu vào vị trí|best fit · reference · insertion|Theo dấu đại từ và trình tự thời gian. Đọc lại cả đoạn sau khi chèn.|Where does “This code expires in ten minutes.” belong?|[2];[1];[3];[4]|This code phải theo sau câu giới thiệu mã và trước hành động nhập mã.||[1] You will receive a code by email. [2] Enter it on our website. [3] Choose a password. [4] Your account is now ready.
7.9|Bài báo và đánh giá|review · attitude · opinion|Chú ý từ chuyển ý như but, though. Tách đánh giá của tác giả khỏi dữ kiện.|What did the reviewer dislike?|The waiting time;The meal;The location;The price|Tác giả hài lòng với món ăn nhưng phải đợi lâu.||The soup was excellent and the price was fair. Still, waiting forty minutes for a table was frustrating.
7.10|Thông báo và nội quy|notice · effective · until|Xác định ai bị ảnh hưởng và thời điểm quy định bắt đầu áp dụng.|Who must use the stairs?|Visitors on June 3;Only security guards;Guests on June 4;All delivery drivers every day|June 3 là ngày thang máy ngừng hoạt động.||NOTICE · The visitor elevator will be unavailable on June 3 only. Guests must take the stairs that day.
7.11|Thư điện tử và thư tay|email · subject · attachment|Xác định vai người viết qua lời chào và chữ ký. Tìm việc được yêu cầu thay vì việc người gửi đã làm.|What should Omar do?|Review a draft;Create a logo;Arrange travel;Send a payment|Check the wording diễn đạt việc rà lại bản nháp.||Dear Omar, I have attached the draft invitation. Could you check the wording before I send it out? Thanks, Mei.
7.12|Quảng cáo và điều kiện|offer · valid · minimum|Tìm điều kiện để hưởng ưu đãi. Kiểm tra mức tối thiểu và khoảng áp dụng.|Which purchase qualifies for free delivery?|A $60 online order;A $25 online order;A $70 store purchase;A $45 store purchase|Đơn trực tuyến từ 50 đô trở lên thỏa cả hai điều kiện.||Free shipping on online orders of $50 or more. In-store purchases are excluded.
7.13|Biểu mẫu và hóa đơn|form · quantity · balance|Phân biệt đơn giá, tổng tiền và phần còn phải trả. Kiểm tra khoản đã thanh toán.|How much is still due?|$65;$25;$90;$115|90 trừ 25 còn 65 đô.||Invoice 204 / Amount;Total / $90;Deposit paid / $25;Payment / Due Friday
7.14|Chuỗi tin nhắn|chat · text message · change|Theo dõi ai đề xuất, ai xác nhận và có thay đổi nào ở cuối chuỗi.|Where will the team meet?|In the lobby;In the café;At the station;In the garden|Sảnh là đề xuất mới đã được đồng ý.||9:10 Jay: Let's meet at the café.~9:12 Ava: It's closed. How about the lobby?~9:13 Jay: Sounds good.
7.15|Đọc ghép nhiều văn bản|double passage · cross-reference|Tìm khóa nối như mã đơn hàng, người gửi hoặc ngày. Dùng nó để ghép dữ kiện giữa các văn bản.|What will Nadia receive?|A desk lamp;A desk chair;A phone stand;A notebook|Mã L2 trong thư trùng với đèn bàn ở danh mục.||CATALOG · L1 Phone stand · L2 Desk lamp · L3 Desk chair~EMAIL · Dear Nadia, your replacement item L2 will arrive on Monday.
8.1|Từ loại và cụm từ|N · V · Adj · Adv · parts of speech|Bắt đầu từ danh từ trung tâm rồi mở rộng sang trái. Trong “a very useful tool”, very bổ nghĩa cho useful, còn useful mô tả tool.|We received an ___ detailed report.|extremely;extreme;extremes;extremity|Detailed mô tả report nên cần trạng từ extremely chỉ mức độ.
8.2|Mệnh đề và câu|S + V · clause · phrase|Một mệnh đề đầy đủ thường có chủ ngữ và động từ đã chia. Sau although, if, because cần kiểm tra xem còn thiếu vế chính không.|Although the train was late, ___.|we arrived on time;because of the storm;the late arrival;during rush hour|Chỉ we arrived on time có cả chủ ngữ và động từ chính.
8.3|Danh từ đếm được và không đếm được|countable · much · many · few · little|Many, few đi với danh từ đếm được số nhiều. Much, little đi với danh từ không đếm được như equipment, advice, information.|We need more ___ about the plan.|information;informations;an information;a information|Information không đếm được. Có thể dùng a piece of information.
8.4|Đại từ nhân xưng và sở hữu|I / me / my / mine / myself|Chủ ngữ I, tân ngữ me, sở hữu có danh từ my, sở hữu đứng riêng mine, phản thân myself.|This laptop is ___. I left it here yesterday.|mine;my;me;myself|Mine thay cho my laptop nên không cần danh từ theo sau.
8.5|Tính từ mô tả và cảm xúc|adjective · interested vs interesting|Đuôi -ing diễn tả tác động gây cảm xúc. Đuôi -ed mô tả trạng thái của đối tượng chịu tác động.|We were ___ by the unexpected news.|surprised;surprising;surprise;surprisingly|We trải nghiệm sự ngạc nhiên nên chọn surprised.
8.6|12 thì tiếng Anh|tenses · present past future · perfect|Chọn mốc hiện tại, quá khứ hoặc tương lai. Thể đơn kể sự việc, tiếp diễn nhìn vào quá trình, hoàn thành nhìn lại từ một mốc, hoàn thành tiếp diễn nhấn thời lượng.|By the time we arrived, the meeting ___.|had ended;will end;has ended;ends|Cuộc họp kết thúc trước một mốc quá khứ khác. Dùng had + V3.
8.7|Câu bị động|passive · be + V3 · by|Tân ngữ của câu chủ động trở thành chủ ngữ bị động. Giữ thì trên be. “They will ship it” → “It will be shipped”.|The contracts must ___ today.|be signed;sign;be signing;have signing|Must + be + V3. Hợp đồng được ký.
8.8|Động từ nguyên mẫu không to|bare infinitive · let · make|Let hoặc make + người + V nguyên mẫu trong câu chủ động. Với make ở bị động, dùng be made to V.|The supervisor let us ___ early.|leave;leaving;to leave;left|Let us leave là cho phép chúng tôi về.
8.9|Động từ nguyên mẫu có to|infinitive · to V · purpose|Dùng to V để nói mục đích. Một số động từ như ask cần thêm tân ngữ trước to V.|We called the hotel ___ our booking.|to confirm;confirm;confirmed;confirmation|Mục đích gọi điện là xác nhận đặt phòng.
8.10|Danh động từ làm tân ngữ|gerund · avoid · consider · finish|Sau avoid, enjoy, finish, mind, consider thường dùng V-ing. Stop doing là ngừng việc đang làm, stop to do là dừng để làm việc khác.|Please avoid ___ personal files here.|storing;to store;store;stored|Avoid storing nghĩa là tránh lưu trữ.
8.11|Phân từ bổ nghĩa danh từ|participle · V-ing / V3|Dùng V-ing khi danh từ thực hiện hành động và V3 khi nhận hành động. Thử khôi phục who hoặc which.|Guests ___ at the hotel get free breakfast.|staying;stay;stayed;are staying|Guests who are staying → guests staying. Get đã là động từ chính.
8.12|Trạng từ chỉ tần suất|frequency · always · usually · rarely|Thường đặt trạng từ tần suất trước động từ thường, sau be chính hoặc sau trợ động từ đầu tiên.|The manager ___ arrives before eight.|usually;usual;unusual;usage|Usually bổ nghĩa cho arrives.
8.13|Giới từ thời gian|at · on · in · by · until|At đi với giờ, on với ngày, in với tháng hoặc năm. By là hạn hoàn tất, until là thời điểm chấm dứt trạng thái kéo dài.|Please submit the form ___ noon at the latest.|by;until;during;since|At the latest nhấn mạnh hạn chót. Submit là hành động cần hoàn tất.
8.14|Liên từ và cặp liên từ|both and · either or · neither nor|Nối các thành phần song song. Both đi với and, either với or, neither với nor.|The rate includes both breakfast ___ dinner.|and;or;nor;but|Breakfast và dinner là hai danh từ song song.
8.15|Mệnh đề quan hệ|relative clause · who · which · where|Who thay người, which thay vật. Where đóng vai trò trạng ngữ nơi chốn. Không dùng that sau dấu phẩy mở mệnh đề không xác định.|The printer, ___ was installed yesterday, is offline.|which;that;who;where|Cần chủ ngữ thay cho printer trong mệnh đề giữa hai dấu phẩy.
8.16|Câu điều kiện|if · unless · conditional|Loại 1 có thể xảy ra, if + hiện tại → will V. Loại 2 giả định hiện tại, if + quá khứ → would V. Loại 3 giả định quá khứ, if + had V3 → would have V3.|If we had booked earlier, we ___ less.|would have paid;will pay;would pay;pay|Had booked cho thấy điều kiện trái với quá khứ.
8.17|Cụm phân từ đầu câu|having + V3 · reduced clause|Chủ thể ngầm của cụm phân từ phải khớp với chủ ngữ câu chính. Having + V3 nhấn mạnh hành động đã xong trước.|Having reviewed the file, ___.|Mina approved the request;the file was archived;the printer broke;the request was approved|Mina là người xem hồ sơ. Các chủ ngữ còn lại không tự xem hồ sơ.
8.18|Cấu trúc so sánh|as ... as · more than · the most|So sánh bằng dùng as + tính từ gốc + as. So sánh nhất trong nhóm thường có the. Bất quy tắc good → better → best.|Our new scanner is as ___ as the old one.|fast;faster;fastest;more fast|Hai từ as bao quanh tính từ nguyên dạng.
`
  .trim()
  .split('\n')
  .filter(Boolean)
  .map((line) => {
    const [id, title, signal, tip, q, raw, reason, script = '', context = ''] = line.split('|')
    const [part, n] = id.split('.').map(Number),
      opts = raw.split(';')
    const correct = (n * 7 + Math.floor(n / 3) + part) % opts.length
    ;[opts[correct], opts[0]] = [opts[0], opts[correct]]
    const transcript =
      part <= 2
        ? [part === 2 ? q : '', ...opts.map((s, i) => 'ABCD'[i] + '. ' + s)].filter(Boolean).join('~')
        : script
    return { id, part, n, title, signal, tip, q, opts, correct, reason, transcript, context }
  })
const decks = `
Văn phòng|office supplies:văn phòng phẩm;file a report:nộp báo cáo;make a copy:sao một bản;extension number:số máy lẻ;paper tray:khay giấy;run out of:hết
Tuyển dụng|job opening:vị trí còn trống;submit a résumé:nộp hồ sơ;shortlist a candidate:đưa ứng viên vào danh sách ngắn;job description:mô tả công việc;meet the criteria:đáp ứng tiêu chí;reference letter:thư giới thiệu
Nhân sự|annual leave:nghỉ phép năm;payroll:bảng lương;eligible for:đủ điều kiện nhận;work overtime:làm thêm giờ;staff turnover:tỷ lệ nhân viên nghỉ việc;performance review:đánh giá hiệu suất
Họp hành|set an agenda:lập chương trình họp;take minutes:ghi biên bản;reach an agreement:đạt thỏa thuận;raise a concern:nêu mối lo ngại;adjourn a meeting:kết thúc buổi họp;follow up:theo dõi tiếp
Hợp đồng|renew a contract:gia hạn hợp đồng;terms and conditions:điều khoản và điều kiện;binding:ràng buộc;expire:hết hiệu lực;negotiate a deal:đàm phán thỏa thuận;sign a lease:ký hợp đồng thuê
Tiếp thị|target audience:đối tượng mục tiêu;launch a campaign:phát động chiến dịch;brand awareness:mức độ nhận biết thương hiệu;market share:thị phần;conduct a survey:tiến hành khảo sát;promotional offer:ưu đãi quảng bá
Bán hàng|in stock:còn hàng;place an order:đặt hàng;bulk discount:giảm giá mua số lượng lớn;sales figures:số liệu bán hàng;retail price:giá bán lẻ;out of stock:hết hàng
Chăm sóc khách hàng|file a complaint:gửi khiếu nại;issue a refund:hoàn tiền;return policy:chính sách trả hàng;replacement item:sản phẩm thay thế;warranty:bảo hành;resolve an issue:giải quyết vấn đề
Vận chuyển|shipping address:địa chỉ giao hàng;tracking number:mã theo dõi;delivery fee:phí giao hàng;in transit:đang vận chuyển;freight:hàng vận tải;dispatch a parcel:gửi bưu kiện đi
Kho hàng|inventory:hàng tồn kho;loading dock:khu bốc dỡ;stack boxes:xếp chồng hộp;aisle:lối đi giữa các kệ;warehouse:nhà kho;replenish supplies:bổ sung vật tư
Sản xuất|assembly line:dây chuyền lắp ráp;raw materials:nguyên liệu thô;quality control:kiểm soát chất lượng;defective:bị lỗi;output:sản lượng;meet a deadline:kịp hạn chót
Bảo trì|under repair:đang sửa;routine inspection:kiểm tra định kỳ;out of order:bị hỏng;spare parts:phụ tùng;install a device:lắp thiết bị;scheduled maintenance:bảo trì theo lịch
Ngân hàng|withdraw cash:rút tiền;deposit a check:nộp séc;interest rate:lãi suất;account balance:số dư tài khoản;transfer funds:chuyển tiền;bank statement:sao kê ngân hàng
Kế toán|invoice:hóa đơn yêu cầu thanh toán;receipt:biên lai;amount due:số tiền đến hạn;expense claim:đề nghị hoàn chi phí;fiscal year:năm tài chính;profit margin:biên lợi nhuận
Đi máy bay|boarding pass:thẻ lên máy bay;departure gate:cửa khởi hành;connecting flight:chuyến nối chuyến;carry-on luggage:hành lý xách tay;baggage claim:khu nhận hành lý;flight delay:chuyến bay bị trễ
Khách sạn|make a reservation:đặt chỗ;complimentary:miễn phí;vacancy:phòng trống;front desk:quầy lễ tân;room service:dịch vụ tại phòng;check out:trả phòng
Nhà hàng|appetizer:món khai vị;main course:món chính;beverage:đồ uống;table for two:bàn hai người;dietary restrictions:hạn chế ăn uống;gratuity:tiền boa
Giao thông|traffic congestion:ùn tắc;detour:đường vòng;fare:giá vé;commute:đi làm hằng ngày;platform:sân ga;shuttle bus:xe buýt trung chuyển
Bất động sản|tenant:người thuê;landlord:chủ nhà;security deposit:tiền đặt cọc;monthly rent:tiền thuê tháng;property:tài sản bất động sản;utilities:điện nước và dịch vụ thiết yếu
Sự kiện|venue:địa điểm tổ chức;admission fee:phí vào cửa;keynote speaker:diễn giả chính;attendee:người tham dự;register in advance:đăng ký trước;exhibition:triển lãm
Công nghệ|attach a file:đính kèm tệp;reset a password:đặt lại mật khẩu;back up data:sao lưu dữ liệu;software update:bản cập nhật phần mềm;access code:mã truy cập;technical support:hỗ trợ kỹ thuật
Sức khỏe|schedule an appointment:đặt lịch hẹn;prescription:đơn thuốc;medical records:hồ sơ y tế;annual checkup:khám định kỳ hằng năm;pharmacy:nhà thuốc;insurance coverage:phạm vi bảo hiểm
Diễn đạt lại|postpone:hoãn lại · put off;purchase:mua · buy;request:yêu cầu · ask for;assist:giúp đỡ · help;notify:thông báo · inform;confirm:xác nhận · verify
`
  .trim()
  .split('\n')
  .map((line, i) => {
    const [title, data] = line.split('|'),
      words = data.split(';').map((s) => s.split(':'))
    return { title, words, id: '9.' + (i + 1), n: i + 1, part: 9, signal: words.map((w) => w[0]).join(' · ') }
  })
