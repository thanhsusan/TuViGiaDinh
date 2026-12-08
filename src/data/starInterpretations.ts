export interface MajorStarInterpretation {
  name: string;
  element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
  archetype: string;
  coreTraits: string;
  brightReading: string;
  dimReading: string;
  careerHint: string;
  financeHint: string;
  familyHint: string;
  healthHint: string;
}

export const MAJOR_STAR_INTERPRETATIONS: Record<string, MajorStarInterpretation> = {
  'Tử Vi': {
    name: 'Tử Vi',
    element: 'Thổ',
    archetype: 'Đế tinh — Chủ về tôn quý, lãnh đạo, bao dung và trọng thể diện',
    coreTraits:
      'Người có Tử Vi thường đĩnh đạc, thích làm chủ cuộc chơi, có khả năng điều phối người khác và biết giữ uy tín. Dù ở hoàn cảnh nào cũng muốn tự trọng và có vị thế rõ ràng.',
    brightReading:
      'Khi sáng (Miếu/Vượng/Đắc), dễ nhận được sự nể trọng của gia đình và tập thể, gặp chuyện khó thường có người nâng đỡ hoặc tự tìm được lối thoát.',
    dimReading:
      'Khi bình hòa hoặc gặp nhiều sát tinh, dễ sinh tâm lý cầu toàn, tự ái hoặc gánh vác nhiều trách nhiệm khiến bản thân mệt mỏi.',
    careerHint: 'Hợp vai trò quản lý, điều hành, cố vấn, nghề cần uy tín và khả năng tổ chức.',
    financeHint: 'Tài chính hướng tới sự ổn định lâu dài, coi trọng danh dự hơn lợi lộc ngắn hạn.',
    familyHint: 'Thường là chỗ dựa tinh thần trong nhà; nên lắng nghe mềm mỏng hơn để người thân dễ chia sẻ.',
    healthHint: 'Chú ý hệ tiêu hóa, dạ dày và căng thẳng thần kinh do suy nghĩ nhiều.',
  },
  'Thiên Cơ': {
    name: 'Thiên Cơ',
    element: 'Mộc',
    archetype: 'Thiện tinh — Chủ về mưu lược, linh hoạt, học hỏi và nhân hậu',
    coreTraits:
      'Đầu óc nhanh nhạy, giàu ý tưởng, hay quan tâm đến người xung quanh và thích phân tích mọi việc thấu đáo trước khi làm.',
    brightReading:
      'Khi sáng, tư duy sắc sảo, học nhanh hiểu rộng, khéo xoay xở và dễ thành công ở các việc đòi hỏi trí tuệ, kỹ thuật hay tham mưu.',
    dimReading:
      'Khi hãm hoặc gặp sát tinh, dễ suy nghĩ quá nhiều, hay thay đổi kế hoạch giữa chừng, bận tâm chuyện nhỏ mà mất ngủ.',
    careerHint: 'Hợp công nghệ, kỹ thuật, giáo dục, nghiên cứu, thiết kế, tư vấn hoặc lập kế hoạch.',
    financeHint: 'Kiếm tiền bằng chất xám và sự linh hoạt; cần kỷ luật chi tiêu, tránh đầu tư theo cảm hứng.',
    familyHint: 'Sống tình cảm, hay lo cho gia đình; nên giảm bớt sự lo xa quá mức để cả nhà thoải mái.',
    healthHint: 'Lưu ý giấc ngủ, thần kinh, gan mật và các triệu chứng đau đầu do làm việc trí óc nhiều.',
  },
  'Thái Dương': {
    name: 'Thái Dương',
    element: 'Hỏa',
    archetype: 'Quý tinh — Chủ về quang minh, nhiệt huyết, cống hiến và uy tín',
    coreTraits:
      'Tính tình thẳng thắn, rộng lượng, thích giúp đỡ người khác, làm việc công khai rõ ràng và có tinh thần trách nhiệm cao.',
    brightReading:
      'Khi sáng (đặc biệt sinh ban ngày hoặc ở cung Dần–Mùi), cuộc sống rạng rỡ, công danh thuận lợi, dễ tạo ảnh hưởng tốt với cộng đồng.',
    dimReading:
      'Khi hãm (cung Dậu–Tý hoặc gặp Kỵ/Sát), nhiệt tình dễ bị hiểu nhầm, làm nhiều hưởng ít, đôi lúc nóng nảy hoặc hao tâm sức vì người ngoài.',
    careerHint: 'Hợp truyền thông, giáo dục, y tế, công tác xã hội, quản lý đội nhóm, ngoại giao.',
    financeHint: 'Tiền bạc đến từ danh tiếng và năng lực; nên giữ thói quen tiết kiệm vì tính hào phóng dễ chi cho người thân quen.',
    familyHint: 'Thương gia đình nhưng đôi khi bận việc bên ngoài; cần dành thời gian chất lượng cho người thân.',
    healthHint: 'Chú ý thị lực (mắt), huyết áp, tim mạch và tránh thức khuya kéo dài.',
  },
  'Vũ Khúc': {
    name: 'Vũ Khúc',
    element: 'Kim',
    archetype: 'Tài tinh — Chủ về quyết đoán, thực tế, kỷ luật và tài chính',
    coreTraits:
      'Tính cách cương trực, nói ít làm nhiều, trọng chữ tín, làm việc có nguyên tắc và có khả năng tự lập rất cao.',
    brightReading:
      'Khi sáng, rất có duyên quản lý tiền bạc, tài sản và kinh doanh thực chất; càng kiên trì hậu vận càng vững vàng.',
    dimReading:
      'Khi hãm hoặc gặp Cô/Quả/Sát tinh, dễ trở nên cứng nhắc, khó mở lòng, khiến người thân cảm thấy xa cách hoặc áp lực.',
    careerHint: 'Hợp tài chính, kế toán, ngân hàng, sản xuất, kỹ thuật cơ khí, kinh doanh độc lập.',
    financeHint: 'Có khả năng tích lũy và giữ của tốt; phù hợp đầu tư tài sản thực, tránh hùn hạp thiếu minh bạch.',
    familyHint: 'Thể hiện tình thương qua hành động chăm lo vật chất; nên thêm lời nói ấm áp để gắn kết gia đình.',
    healthHint: 'Lưu ý hệ hô hấp (phổi, mũi họng), xương khớp và chấn thương nhẹ khi vận động mạnh.',
  },
  'Thiên Đồng': {
    name: 'Thiên Đồng',
    element: 'Thủy',
    archetype: 'Phúc tinh — Chủ về hiền hòa, phúc hậu, thích an vui và nghệ thuật',
    coreTraits:
      'Tâm tính thiện lương, dễ hòa đồng, ưa cuộc sống bình yên, có tâm hồn nhạy cảm với cái đẹp, ẩm thực và đời sống tinh thần.',
    brightReading:
      'Khi sáng, thường gặp may mắn, có quý nhân giúp đỡ, gia đạo êm ấm và tinh thần lạc quan vượt qua biến cố.',
    dimReading:
      'Khi hãm hoặc gặp sát tinh, dễ thiếu kiên định, ngại va chạm, hay trì hoãn hoặc đổi việc khi gặp áp lực lớn.',
    careerHint: 'Hợp dịch vụ, du lịch, ẩm thực, nghệ thuật, chăm sóc khách hàng, giáo dục mầm non/phổ thông.',
    financeHint: 'Tiền bạc đủ dùng, dễ có lộc ăn uống và quà tặng; cần đặt mục tiêu tài chính rõ ràng để tăng tích lũy.',
    familyHint: 'Rất coi trọng không khí hòa thuận trong nhà, biết nhường nhịn và kết nối mọi người.',
    healthHint: 'Chú ý thận, bàng quang, cân nặng và thói quen vận động đều đặn.',
  },
  'Liêm Trinh': {
    name: 'Liêm Trinh',
    element: 'Hỏa',
    archetype: 'Tù tinh / Đào hoa thứ — Chủ về nguyên tắc, đam mê và khí chất sắc sảo',
    coreTraits:
      'Nội tâm mạnh mẽ, phân minh rạch ròi đúng sai, có sức hút cá nhân và khả năng theo đuổi mục tiêu đến cùng.',
    brightReading:
      'Khi sáng, giữ kỷ cương tốt, giỏi xử lý tình huống phức tạp, có duyên trong ngoại giao lẫn quản trị nhân sự.',
    dimReading:
      'Khi hãm hoặc hội Hóa Kỵ/Sát tinh, dễ nóng nảy, cố chấp, vướng tranh chấp giấy tờ hoặc tự làm khổ mình vì cảm xúc.',
    careerHint: 'Hợp luật pháp, kiểm toán, an ninh, nghệ thuật biểu diễn, thiết kế, thương mại.',
    financeHint: 'Kiếm tiền nhờ bản lĩnh và sự khéo léo; tuyệt đối cẩn trọng chữ ký, hợp đồng và vay mượn.',
    familyHint: 'Yêu thương sâu sắc nhưng hay giữ tiêu chuẩn cao; học cách thả lỏng giúp gia đình nhẹ nhàng hơn.',
    healthHint: 'Lưu ý tuần hoàn máu, tim mạch, da liễu và cân bằng cảm xúc.',
  },
  'Thiên Phủ': {
    name: 'Thiên Phủ',
    element: 'Thổ',
    archetype: 'Tài khố tinh — Chủ về kho tàng, điềm đạm, giữ gìn và che chở',
    coreTraits:
      'Chín chắn, thực tế, biết nhìn xa trông rộng, coi trọng nền nếp gia đình và có năng lực quản trị nguồn lực rất tốt.',
    brightReading:
      'Khi sáng, đời sống vật chất và tinh thần vững vàng, biết tích tiểu thành đại, giữ được thành quả cho cả gia đình.',
    dimReading:
      'Khi gặp Tuần/Triệt hoặc sát tinh chiếu, dễ quá thận trọng mà bỏ lỡ thời cơ, hoặc lo giữ của mà sinh tâm lý bảo thủ.',
    careerHint: 'Hợp quản trị doanh nghiệp, bất động sản, ngân hàng, hậu cần, hành chính công.',
    financeHint: 'Rất có duyên với tích sản và nhà đất; ưu tiên an toàn vốn hơn mạo hiểm.',
    familyHint: 'Là người giữ lửa và giữ nếp nhà; quan tâm chu đáo từ bữa ăn đến tài chính chung.',
    healthHint: 'Chú ý tỳ vị, tiêu hóa và kiểm soát đường huyết, cân nặng ở tuổi trung niên.',
  },
  'Thái Âm': {
    name: 'Thái Âm',
    element: 'Thủy',
    archetype: 'Phú tinh — Chủ về dịu dàng, tinh tế, điền sản và nội tâm sâu sắc',
    coreTraits:
      'Tính tình ôn hòa, chu đáo, giàu lòng trắc ẩn, có khiếu thẩm mỹ và thích sự ngăn nắp, sạch sẽ, yên tĩnh.',
    brightReading:
      'Khi sáng (đặc biệt sinh ban đêm hoặc cung Tuất–Sửu), rất có duyên với bất động sản, tích lũy tài sản âm thầm mà bền vững.',
    dimReading:
      'Khi hãm (cung Dần–Ngọ hoặc gặp Kỵ/Sát), dễ đa sầu đa cảm, hay suy nghĩ kín đáo một mình và lo lắng cho người thân.',
    careerHint: 'Hợp tài chính, bất động sản, nội thất, mỹ thuật, văn chương, chăm sóc sức khỏe, nhân sự.',
    financeHint: 'Giỏi tích lũy bền bỉ, hợp giữ tiền hoặc đầu tư bất động sản dài hạn.',
    familyHint: 'Rất thương mẹ, vợ/chồng và con cái; cần chia sẻ cảm xúc thành lời thay vì giữ trong lòng.',
    healthHint: 'Lưu ý giấc ngủ, nội tiết, mắt và sức khỏe tinh thần khi quá nhạy cảm.',
  },
  'Tham Lang': {
    name: 'Tham Lang',
    element: 'Mộc',
    archetype: 'Đào hoa / Dục vọng tinh — Chủ về giao tế, đa tài, khéo léo và trải nghiệm',
    coreTraits:
      'Hoạt bát, giao tiếp rộng, nhiều sở thích và tài lẻ, thích khám phá cái mới và có sức hấp dẫn tự nhiên trong đám đông.',
    brightReading:
      'Khi sáng hoặc gặp Hỏa/Linh đúng cách, bùng nổ tài năng kinh doanh, ngoại giao, nghệ thuật và dễ gặp vận phát đạt nhanh.',
    dimReading:
      'Khi hãm hoặc hội nhiều đào hoa/sát tinh, dễ phân tán năng lượng vào quá nhiều thú vui, thiếu kiên trì hoặc vướng rắc rối tình cảm.',
    careerHint: 'Hợp kinh doanh, marketing, ngoại giao, giải trí, thẩm mỹ, du lịch, PR.',
    financeHint: 'Dòng tiền linh hoạt, kiếm tốt nhưng cũng dễ chi cho giao tiếp và sở thích; cần quỹ dự phòng cố định.',
    familyHint: 'Mang lại không khí vui vẻ cho gia đình; nên giữ ranh giới rõ ràng trong các mối quan hệ xã giao.',
    healthHint: 'Chú ý gan mật, thói quen ăn uống tiệc tùng và giữ giờ giấc sinh hoạt điều độ.',
  },
  'Cự Môn': {
    name: 'Cự Môn',
    element: 'Thủy',
    archetype: 'Ám tinh / Khẩu tài — Chủ về ngôn ngữ, phản biện, nghiên cứu và soi xét',
    coreTraits:
      'Óc quan sát sắc bén, hay đặt câu hỏi đến tận gốc vấn đề, ăn nói có lý lẽ và có khả năng thuyết phục người khác.',
    brightReading:
      'Khi sáng hoặc gặp Hóa Lộc/Hóa Quyền/Hóa Khoa, lời nói có trọng lượng, dễ thành danh nhờ nghề dùng khẩu tài và chuyên môn sâu.',
    dimReading:
      'Khi hãm hoặc gặp Hóa Kỵ, dễ vướng thị phi, hiểu nhầm do nói thẳng quá mức hoặc hay nghi ngờ khiến lòng bất an.',
    careerHint: 'Hợp giảng dạy, luật sư, tư vấn, bán hàng chuyên sâu, báo chí, nghiên cứu, dịch thuật.',
    financeHint: 'Kiếm tiền từ tri thức và thương thảo; tránh tranh cãi tiền bạc không đáng hoặc cho vay thiếu giấy tờ.',
    familyHint: 'Chăm lo gia đình kỹ tính; học cách nói lời khích lệ dịu dàng sẽ giúp hòa khí tăng lên rõ rệt.',
    healthHint: 'Chú ý họng, thanh quản, đường ruột và giảm căng thẳng vì chuyện lời ăn tiếng nói.',
  },
  'Thiên Tướng': {
    name: 'Thiên Tướng',
    element: 'Thủy',
    archetype: 'Ấn tinh — Chủ về công tâm, chừng mực, trợ giúp và ngoại giao',
    coreTraits:
      'Lịch thiệp, ngay thẳng, ưa công bằng, trọng hình thức chỉnh tề và thường đứng ra hòa giải, gánh vác việc chung.',
    brightReading:
      'Khi sáng, là người đáng tin cậy, dễ được cấp trên và người thân giao phó trọng trách, làm việc có trước có sau.',
    dimReading:
      'Khi gặp Triệt hoặc Kình/Đà/Hóa Kỵ kẹp, dễ bị kẹt giữa hai phe, làm ơn mắc oán hoặc chịu áp lực bảo lãnh giúp người khác.',
    careerHint: 'Hợp quản lý vận hành, nhân sự, pháp chế, y tế, dịch vụ cao cấp, điều phối dự án.',
    financeHint: 'Thu nhập ổn định, ít biến động sốc; tuyệt đối thận trọng khi đứng tên vay hộ hay bảo lãnh.',
    familyHint: 'Rất biết giữ lễ nghĩa và thể diện cho gia đình, thường là cầu nối giữa các thế hệ.',
    healthHint: 'Lưu ý thận, đường tiết niệu, da mặt và chế độ uống đủ nước mỗi ngày.',
  },
  'Thiên Lương': {
    name: 'Thiên Lương',
    element: 'Mộc',
    archetype: 'Ấm tinh — Chủ về che chở, đạo lý, trường thọ và hóa giải tai ách',
    coreTraits:
      'Điềm đạm, nhân hậu, thích khuyên bảo và giúp đỡ người yếu thế, sống có nguyên tắc đạo đức và ưa sự thanh bạch.',
    brightReading:
      'Khi sáng, có phúc khí giải nguy rất mạnh, càng có tuổi càng được con cháu và mọi người kính trọng, sống an nhiên.',
    dimReading:
      'Khi hãm hoặc gặp sát tinh, đôi khi hơi bảo thủ, hay lo chuyện của người khác hoặc thích giảng giải khiến người trẻ ngại nghe.',
    careerHint: 'Hợp y học, giáo dục, công tác thiện nguyện, tư vấn tâm lý, thanh tra, nghiên cứu.',
    financeHint: 'Không quá chạy theo tiền bạc nhưng thường đủ đầy nhờ uy tín và đức độ; hợp tích sản an toàn.',
    familyHint: 'Rất có hiếu và thương con cháu; nên lắng nghe góc nhìn mới của thế hệ trẻ để thêm gắn bó.',
    healthHint: 'Sao chủ về trường thọ; chỉ cần chú ý tiêu hóa và giữ tâm thế thư thái.',
  },
  'Thất Sát': {
    name: 'Thất Sát',
    element: 'Kim',
    archetype: 'Tướng tinh — Chủ về bản lĩnh, hành động nhanh, độc lập và bứt phá',
    coreTraits:
      'Gan dạ, quyết đoán, ghét sự rườm rà, dám nghĩ dám làm và thường tự tay dựng nên sự nghiệp từ thử thách.',
    brightReading:
      'Khi sáng, ý chí sắt đá, gặp việc khó càng phát huy năng lực vượt trội, dễ tạo thành tựu lớn ở tuổi trung niên.',
    dimReading:
      'Khi hãm hoặc hội nhiều sát tinh, dễ nóng vội, thăng trầm mạnh trong sự nghiệp và đôi lúc cô độc vì tự gánh hết mọi việc.',
    careerHint: 'Hợp khởi nghiệp, kỹ thuật, quân đội/công an, thể thao, phẫu thuật, quản trị khủng hoảng.',
    financeHint: 'Tiền bạc có thể lên xuống theo chu kỳ mạnh; nên giữ một phần tài sản an toàn phòng biến động.',
    familyHint: 'Bên ngoài mạnh mẽ nhưng bên trong rất trọng nghĩa tình; nên bớt nóng tính khi trao đổi việc nhà.',
    healthHint: 'Chú ý hệ hô hấp, xương khớp và cẩn trọng khi lái xe hoặc lao động nặng.',
  },
  'Phá Quân': {
    name: 'Phá Quân',
    element: 'Thủy',
    archetype: 'Hao tinh — Chủ về tiên phong, đổi mới, phá cũ lập mới',
    coreTraits:
      'Giàu năng lượng cải cách, không thích lối mòn, thẳng tính, dám thay đổi hoàn toàn để tìm hướng đi tốt hơn.',
    brightReading:
      'Khi sáng (đặc biệt ở Tý/Ngọ hoặc gặp Lộc/Quyền), là người khai phá xuất sắc, biến khó khăn thành cơ hội mới.',
    dimReading:
      'Khi hãm hoặc thiếu cát tinh chế hóa, cuộc sống hay có sự xáo trộn, dễ chi tiêu lớn hoặc thay đổi công việc/chỗ ở liên tục.',
    careerHint: 'Hợp đổi mới sáng tạo, xây dựng, kiến trúc, công nghệ mới, tái cấu trúc kinh doanh.',
    financeHint: 'Tiền ra tiền vào mạnh ("tiên hao hậu tụ"); nên chuyển tiền dư sang tài sản cố định thay vì giữ tiền mặt.',
    familyHint: 'Thương gia đình theo cách phóng khoáng nhưng dễ bộc trực; cần kiên nhẫn lắng nghe nhau.',
    healthHint: 'Chú ý răng miệng, đường tiêu hóa và nghỉ ngơi hợp lý để không kiệt sức khi làm dự án mới.',
  },
};

export interface AuxStarNote {
  name: string;
  polarity: 'CAT' | 'HUNG' | 'TRUNG';
  meaning: string;
}

export const AUX_STAR_NOTES: Record<string, AuxStarNote> = {
  'Hóa Lộc': {
    name: 'Hóa Lộc',
    polarity: 'CAT',
    meaning: 'Tăng duyên lộc, thuận lợi tài chính, tính tình cởi mở và dễ gặp cơ hội tốt.',
  },
  'Hóa Quyền': {
    name: 'Hóa Quyền',
    polarity: 'CAT',
    meaning: 'Tăng uy tín, khả năng tự chủ, quyết đoán và tiếng nói có trọng lượng.',
  },
  'Hóa Khoa': {
    name: 'Hóa Khoa',
    polarity: 'CAT',
    meaning: 'Chủ về học hành, bằng cấp, danh tiếng lành, quý nhân phù trợ và khả năng hóa giải rủi ro.',
  },
  'Hóa Kỵ': {
    name: 'Hóa Kỵ',
    polarity: 'HUNG',
    meaning: 'Tạo tâm lý băn khoăn, dễ vướng hiểu nhầm hoặc trục trặc nhỏ đòi hỏi phải cẩn trọng và tỉ mỉ hơn.',
  },
  'Lộc Tồn': {
    name: 'Lộc Tồn',
    polarity: 'CAT',
    meaning: 'Tài lộc tích tụ bền vững, có khả năng giữ gìn tài sản và gặp may về vật chất.',
  },
  'Thiên Mã': {
    name: 'Thiên Mã',
    polarity: 'CAT',
    meaning: 'Chủ về di chuyển, đi xa, năng động, phát triển thuận lợi khi mở rộng giao thương.',
  },
  'Tả Phụ': {
    name: 'Tả Phụ',
    polarity: 'CAT',
    meaning: 'Có người đồng hành, trợ lực trong công việc và cuộc sống.',
  },
  'Hữu Bật': {
    name: 'Hữu Bật',
    polarity: 'CAT',
    meaning: 'Được bạn bè, đồng nghiệp hoặc người thân hỗ trợ kịp thời.',
  },
  'Văn Xương': {
    name: 'Văn Xương',
    polarity: 'CAT',
    meaning: 'Học giỏi, văn chương mạch lạc, có duyên với thi cử và giấy tờ hợp pháp.',
  },
  'Văn Khúc': {
    name: 'Văn Khúc',
    polarity: 'CAT',
    meaning: 'Khéo ăn nói, giàu cảm xúc nghệ thuật, ứng biến linh hoạt.',
  },
  'Thiên Khôi': {
    name: 'Thiên Khôi',
    polarity: 'CAT',
    meaning: 'Quý nhân dương (người lớn tuổi, cấp trên) nâng đỡ lúc cần thiết.',
  },
  'Thiên Việt': {
    name: 'Thiên Việt',
    polarity: 'CAT',
    meaning: 'Quý nhân âm thầm hỗ trợ, dễ gặp cơ hội bất ngờ.',
  },
  'Hồng Loan': {
    name: 'Hồng Loan',
    polarity: 'CAT',
    meaning: 'Duyên dáng, dễ có tin vui hỷ sự, gia đình ấm áp.',
  },
  'Thiên Hỷ': {
    name: 'Thiên Hỷ',
    polarity: 'CAT',
    meaning: 'Mang lại niềm vui, tin mừng và sự hòa hợp trong nhà.',
  },
  'Kình Dương': {
    name: 'Kình Dương',
    polarity: 'HUNG',
    meaning: 'Tính khí bộc trực, quyết liệt; dễ có va chạm hoặc chấn thương nhẹ nếu vội vàng.',
  },
  'Đà La': {
    name: 'Đà La',
    polarity: 'HUNG',
    meaning: 'Công việc hay kéo dài, có cản trở âm thầm đòi hỏi sự kiên nhẫn.',
  },
  'Hỏa Tinh': {
    name: 'Hỏa Tinh',
    polarity: 'HUNG',
    meaning: 'Năng lượng bùng phát nhanh, dễ nóng nảy hoặc quyết định gấp gáp.',
  },
  'Linh Tinh': {
    name: 'Linh Tinh',
    polarity: 'HUNG',
    meaning: 'Suy nghĩ sắc bén nhưng nội tâm dễ bứt rứt, áp lực tinh thần.',
  },
  'Địa Không': {
    name: 'Địa Không',
    polarity: 'HUNG',
    meaning: 'Tư duy khác biệt, hay biến động bất ngờ về kế hoạch và tiền bạc; cần tránh đầu cơ.',
  },
  'Địa Kiếp': {
    name: 'Địa Kiếp',
    polarity: 'HUNG',
    meaning: 'Dễ gặp hao hụt đột xuất nếu chủ quan; bù lại có sức sáng tạo táo bạo.',
  },
  'Thiên Hình': {
    name: 'Thiên Hình',
    polarity: 'HUNG',
    meaning: 'Tính kỷ luật cao nhưng dễ vướng thủ tục pháp lý, phẫu thuật hoặc tranh cãi nguyên tắc.',
  },
  'Thiên Riêu': {
    name: 'Thiên Riêu',
    polarity: 'TRUNG',
    meaning: 'Đào hoa, tinh tế về cảm xúc nhưng dễ suy diễn hoặc vướng chuyện tình cảm phức tạp.',
  },
  'Đại Hao': {
    name: 'Đại Hao',
    polarity: 'HUNG',
    meaning: 'Dễ phát sinh khoản chi lớn, cần kế hoạch quản lý ngân sách gia đình chặt chẽ.',
  },
  'Tiểu Hao': {
    name: 'Tiểu Hao',
    polarity: 'HUNG',
    meaning: 'Chi tiêu lặt vặt nhiều; nên theo dõi dòng tiền hằng tháng.',
  },
  'Tang Môn': {
    name: 'Tang Môn',
    polarity: 'HUNG',
    meaning: 'Dễ ưu tư, lo lắng chuyện gia đình hoặc sức khỏe người thân.',
  },
  'Bạch Hổ': {
    name: 'Bạch Hổ',
    polarity: 'HUNG',
    meaning: 'Tính kiên quyết nhưng hay tự tạo áp lực; chú ý máu huyết và đi lại.',
  },
  'Thiên Khốc': {
    name: 'Thiên Khốc',
    polarity: 'HUNG',
    meaning: 'Nội tâm dễ xúc động, hay bận tâm chuyện cũ; cần giữ tinh thần lạc quan.',
  },
  'Thiên Hư': {
    name: 'Thiên Hư',
    polarity: 'HUNG',
    meaning: 'Dễ kỳ vọng quá cao rồi hụt hẫng; nên tập trung vào việc thực tế.',
  },
  'Thiên Không': {
    name: 'Thiên Không',
    polarity: 'TRUNG',
    meaning: 'Dễ nhìn thấu lẽ đời, phù hợp hướng thiện và làm việc thanh cao, tránh tham vọng quá đà.',
  },
};

export interface PalaceMeaning {
  name: string;
  shortTitle: string;
  roleDescription: string;
}

export const PALACE_MEANINGS: Record<string, PalaceMeaning> = {
  'Mệnh': {
    name: 'Mệnh',
    shortTitle: 'Bản tính & Cốt cách',
    roleDescription: 'Thể hiện tính cách gốc, tư chất, khí chất và hướng đi cốt lõi suốt đời.',
  },
  'Phụ Mẫu': {
    name: 'Phụ Mẫu',
    shortTitle: 'Cha mẹ & Bề trên',
    roleDescription: 'Phản ánh mối quan hệ với cha mẹ, người lớn tuổi, cấp trên và sự nâng đỡ từ gia đình gốc.',
  },
  'Phúc Đức': {
    name: 'Phúc Đức',
    shortTitle: 'Phúc phần & Đời sống tinh thần',
    roleDescription: 'Cho thấy sự bình an nội tâm, nền tảng phúc đức dòng họ và mức độ an vui về hậu vận.',
  },
  'Điền Trạch': {
    name: 'Điền Trạch',
    shortTitle: 'Nhà cửa & Tài sản cố định',
    roleDescription: 'Phản ánh duyên với đất đai, nhà ở, không gian sống và sự ổn định nơi an cư.',
  },
  'Quan Lộc': {
    name: 'Quan Lộc',
    shortTitle: 'Công việc & Sự nghiệp',
    roleDescription: 'Thể hiện con đường nghề nghiệp, phong cách làm việc, cơ hội thăng tiến và uy tín chuyên môn.',
  },
  'Nô Bộc': {
    name: 'Nô Bộc',
    shortTitle: 'Bạn bè & Cộng sự',
    roleDescription: 'Cho biết chất lượng các mối quan hệ xã giao, đồng nghiệp, đối tác và người giúp việc.',
  },
  'Thiên Di': {
    name: 'Thiên Di',
    shortTitle: 'Đi xa & Môi trường bên ngoài',
    roleDescription: 'Phản ánh sự thích nghi khi ra ngoài xã hội, đi xa lập nghiệp, du lịch và cơ hội ngoại giao.',
  },
  'Tật Ách': {
    name: 'Tật Ách',
    shortTitle: 'Sức khỏe & Cách phòng ngừa',
    roleDescription: 'Gợi ý những cơ quan cần chăm sóc kỹ và khả năng phục hồi khi gặp vấn đề sức khỏe.',
  },
  'Tài Bạch': {
    name: 'Tài Bạch',
    shortTitle: 'Tiền bạc & Thu nhập',
    roleDescription: 'Cho thấy cách kiếm tiền, quản lý chi tiêu và mức độ hanh thông về tài chính.',
  },
  'Tử Tức': {
    name: 'Tử Tức',
    shortTitle: 'Con cái & Thế hệ sau',
    roleDescription: 'Phản ánh duyên với con cái, cách nuôi dạy và sự gắn bó với thế hệ sau.',
  },
  'Phu Thê': {
    name: 'Phu Thê',
    shortTitle: 'Hôn nhân & Bạn đời',
    roleDescription: 'Thể hiện đời sống vợ chồng, tiêu chuẩn chọn bạn đời và cách giữ gìn hạnh phúc gia đình.',
  },
  'Huynh Đệ': {
    name: 'Huynh Đệ',
    shortTitle: 'Anh chị em & Bạn thân',
    roleDescription: 'Cho biết tình cảm, sự gắn kết và hỗ trợ qua lại với anh chị em ruột hoặc bạn tri kỷ.',
  },
};

const ELEMENT_RELATIONS: Record<string, Record<string, string>> = {
  Kim: { Thủy: 'Mệnh sinh Cục', Kim: 'Mệnh Cục tỷ hòa', Mộc: 'Mệnh khắc Cục', Hỏa: 'Cục khắc Mệnh', Thổ: 'Cục sinh Mệnh' },
  Mộc: { Hỏa: 'Mệnh sinh Cục', Mộc: 'Mệnh Cục tỷ hòa', Thổ: 'Mệnh khắc Cục', Kim: 'Cục khắc Mệnh', Thủy: 'Cục sinh Mệnh' },
  Thủy: { Mộc: 'Mệnh sinh Cục', Thủy: 'Mệnh Cục tỷ hòa', Hỏa: 'Mệnh khắc Cục', Thổ: 'Cục khắc Mệnh', Kim: 'Cục sinh Mệnh' },
  Hỏa: { Thổ: 'Mệnh sinh Cục', Hỏa: 'Mệnh Cục tỷ hòa', Kim: 'Mệnh khắc Cục', Thủy: 'Cục khắc Mệnh', Mộc: 'Cục sinh Mệnh' },
  Thổ: { Kim: 'Mệnh sinh Cục', Thổ: 'Mệnh Cục tỷ hòa', Thủy: 'Mệnh khắc Cục', Mộc: 'Cục khắc Mệnh', Hỏa: 'Cục sinh Mệnh' },
};

export function extractElementFromLabel(label: string): string | null {
  const elements = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'];
  for (const el of elements) {
    if (label.includes(el)) return el;
  }
  return null;
}

export function describeMenhCucRelation(banMenhNapAmVi: string, cucNameVi: string): {
  relationTitle: string;
  explanation: string;
} {
  const menhEl = extractElementFromLabel(banMenhNapAmVi);
  const cucEl = extractElementFromLabel(cucNameVi);
  if (!menhEl || !cucEl) {
    return {
      relationTitle: 'Hòa hợp Mệnh – Cục',
      explanation: `Bản mệnh ${banMenhNapAmVi} phối hợp cùng ${cucNameVi} tạo nên nhịp điệu phát triển riêng.`,
    };
  }
  const rel = ELEMENT_RELATIONS[menhEl]?.[cucEl] ?? 'Mệnh Cục tương tác';
  switch (rel) {
    case 'Cục sinh Mệnh':
      return {
        relationTitle: 'Cục sinh Mệnh (Rất thuận)',
        explanation: `${cucNameVi} (${cucEl}) sinh cho Bản Mệnh ${banMenhNapAmVi} (${menhEl}): hoàn cảnh bên ngoài thường nâng đỡ, dễ gặp thời thế thuận lợi khi biết nắm bắt.`,
      };
    case 'Mệnh Cục tỷ hòa':
      return {
        relationTitle: 'Mệnh Cục tỷ hòa (Đồng khí)',
        explanation: `Bản Mệnh (${menhEl}) và ${cucNameVi} (${cucEl}) đồng hành: bản thân và môi trường dễ tìm được tiếng nói chung, phát triển vững chắc.`,
      };
    case 'Mệnh sinh Cục':
      return {
        relationTitle: 'Mệnh sinh Cục (Chủ động cống hiến)',
        explanation: `Bản Mệnh (${menhEl}) sinh xuất ra ${cucNameVi} (${cucEl}): bạn thường là người bỏ công sức tạo dựng hoàn cảnh trước rồi mới gặt hái thành quả sau.`,
      };
    case 'Mệnh khắc Cục':
      return {
        relationTitle: 'Mệnh khắc Cục (Tự lực vượt khó)',
        explanation: `Bản Mệnh (${menhEl}) khắc ${cucNameVi} (${cucEl}): ban đầu dễ tự mình xoay xở trước thử thách, nhưng càng rèn luyện càng làm chủ được tình thế.`,
      };
    default:
      return {
        relationTitle: 'Cục khắc Mệnh (Rèn bản lĩnh)',
        explanation: `${cucNameVi} (${cucEl}) khắc Bản Mệnh (${menhEl}): môi trường đôi khi đặt ra nhiều yêu cầu khắt khe, đòi hỏi sự kiên nhẫn và chuẩn bị kỹ càng trước khi quyết định lớn.`,
      };
  }
}
