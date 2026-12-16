import { useEffect, useState, type FormEvent, type ReactNode } from 'react';

const PHONE = '+84903004854';

type Language = 'vi' | 'en';

type Product = {
  name: string;
  note: string;
  image: string;
  tag: string;
};

type Step = {
  number: string;
  title: string;
  description: string;
};

const content: Record<Language, {
  announcement: [string, string, string];
  nav: { home: string; story: string; products: string; craft: string; faq: string; order: string };
  call: string;
  hero: {
    eyebrow: string; titleLine: string; titleEmphasis: string; description: string;
    storyCta: string; handwritten: string; imageAlt: string; photoNote: string; stamp: string;
  };
  qualities: { title: string; description: string }[];
  story: {
    eyebrow: string; titleLine: string; titleLead: string; titleEmphasis: string;
    paragraphs: [string, string]; quote: string; imageAlt: string; imageCaption: string;
    ownerName: string; ownerRole: string;
  };
  products: {
    eyebrow: string; title: string; introduction: string; items: Product[];
    cta: string; footnote: string;
  };
  craft: {
    eyebrow: string; titleLine: string; titleSecondLine: string; introduction: string;
    steps: Step[]; closingLeft: string; closingRight: string;
  };
  orderGuide: {
    eyebrow: string; title: string; description: string; steps: Step[];
    note: string;
  };
  orderForm: {
    title: string; description: string; nameLabel: string; namePlaceholder: string;
    breadLabel: string; breadPlaceholder: string; quantityLabel: string;
    dateLabel: string; dateHint: string; noteLabel: string; notePlaceholder: string;
    submit: string; generated: string; copy: string; openZalo: string;
    copied: string; copyFallback: string; sendReminder: string;
  };
  faq: {
    eyebrow: string; title: string; items: { question: string; answer: string }[];
  };
  manifesto: {
    eyebrow: string; titleLine: string; titleSecondLine: string; titleEmphasis: string;
    values: { title: string; description: string }[];
  };
  contact: {
    eyebrow: string; titleLine: string; titleSecondLine: string; description: string;
    label: string; callCta: string; mobileZalo: string; zalo: string;
  };
  footer: {
    descriptionLine1: string; descriptionLine2: string;
    explore: string; storyLink: string; productsLink: string; orderLink: string; craftLink: string; faqLink: string;
    contact: string; orderNote: string; copyright: string; tagline: string;
  };
  accessibility: { brand: string; logo: string; menuOpen: string; menuClose: string; language: string; call: string };
  pageTitle: string;
  metaDescription: string;
}> = {
  vi: {
    announcement: ['Bánh mì làm thủ công', 'Men tự nhiên', 'Nướng mới theo từng mẻ'],
    nav: { home: 'Trang chủ', story: 'Câu chuyện', products: 'Sản phẩm', craft: 'Nghệ thuật làm bánh', faq: 'Hỏi đáp', order: 'Đặt bánh' },
    call: 'Gọi đặt bánh',
    hero: {
      eyebrow: 'Nghệ thuật của sự chậm rãi',
      titleLine: 'Bánh mì ngon',
      titleEmphasis: 'cần thời gian.',
      description: 'Từ men tự nhiên, nguyên liệu được chọn lọc và sự kiên nhẫn qua từng công đoạn, Hoan gửi gắm sự chăm chút vào mỗi ổ bánh thủ công.',
      storyCta: 'Khám phá câu chuyện',
      handwritten: 'Một ổ bánh, thật nhiều tâm ý.',
      imageAlt: 'Ổ bánh mì men tự nhiên với lớp vỏ vàng nâu nướng thủ công',
      photoNote: 'Vỏ giòn thơm · Ruột mềm dai',
      stamp: 'LÀM BẰNG\nSỰ KIÊN NHẪN',
    },
    qualities: [
      { title: 'Men tự nhiên', description: 'Nuôi dưỡng từ bột, nước và thời gian' },
      { title: 'Nguyên liệu chọn lọc', description: 'Ít thành phần, chú trọng chất lượng' },
      { title: 'Làm thủ công', description: 'Chăm chút trong từng công đoạn' },
      { title: 'Nướng theo mẻ nhỏ', description: 'Ưu tiên độ tươi mới của bánh' },
    ],
    story: {
      eyebrow: 'Câu chuyện của Hoan',
      titleLine: 'Không chỉ là bánh mì.',
      titleLead: 'Đó là câu chuyện của',
      titleEmphasis: 'sự kiên nhẫn.',
      paragraphs: [
        'Hành trình làm bánh của Hoan bắt đầu từ tình yêu dành cho bánh mì thủ công và những điều được làm bằng sự chăm chút. Một ổ bánh ngon không đến từ sự vội vàng, mà từ men tự nhiên khỏe mạnh, nguyên liệu tử tế và thời gian vừa đủ.',
        'Từng mẻ bột được chăm sóc, gấp, ủ và tạo hình cẩn thận. Khi ra lò, lớp vỏ vàng giòn ôm lấy phần ruột bánh mềm dai, với hương thơm mộc mạc rất riêng.',
      ],
      quote: '“Điều đáng quý trong một ổ bánh là hương vị chân thật và tâm ý của người làm.”',
      ownerName: 'HOAN',
      ownerRole: 'Chủ tiệm',
      imageAlt: 'Cận cảnh ổ bánh sourdough thủ công',
      imageCaption: 'TỪ NHỮNG ĐIỀU GIẢN DỊ',
    },
    products: {
      eyebrow: 'Từ gian bếp của Hoan',
      title: 'Những ổ bánh đặc trưng',
      introduction: 'Mỗi dòng bánh mang một sắc thái riêng — từ vị chua dịu cổ điển đến hương ngũ cốc bùi thơm và vị ngọt tự nhiên của trái cây.',
      items: [
        { name: 'Sourdough truyền thống', note: 'Vỏ bánh vàng giòn, ruột dai mềm, hương vị chua dịu đặc trưng.', image: '/api/image?name=classic', tag: 'Kinh điển' },
        { name: 'Sourdough ngũ cốc', note: 'Thơm bùi với các loại hạt, thêm kết cấu giòn và vị ngũ cốc tự nhiên.', image: '/api/image?name=multigrain', tag: 'Đậm vị' },
        { name: 'Việt quất & óc chó', note: 'Vị chua ngọt hài hòa của trái cây, kết hợp cùng độ bùi của óc chó.', image: '/api/image?name=cranberry', tag: 'Đặc biệt' },
        { name: 'Sourdough nguyên cám', note: 'Hương vị đậm đà của ngũ cốc, dành cho người yêu thích bánh mì nguyên bản.', image: '/api/image?name=wholegrain', tag: 'Mộc mạc' },
      ],
      cta: 'Tìm hiểu & đặt bánh',
      footnote: 'Sản phẩm được chuẩn bị theo từng mẻ. Hình ảnh mang tính minh họa; liên hệ Hoan để xác nhận mẫu bánh và lịch nướng hiện có.',
    },
    craft: {
      eyebrow: 'Nghệ thuật làm bánh',
      titleLine: 'Để thời gian',
      titleSecondLine: 'làm nên hương vị.',
      introduction: 'Một ổ sourdough cần nhiều hơn công thức. Đó là sự quan sát, cảm nhận khối bột và kiên nhẫn với từng thay đổi tự nhiên trong quá trình lên men.',
      steps: [
        { number: '01', title: 'Chăm men cái', description: 'Nuôi dưỡng men tự nhiên mỗi ngày để giữ sức sống và độ ổn định cho từng mẻ bánh.' },
        { number: '02', title: 'Ủ bột chậm', description: 'Cho bột thời gian nghỉ và lên men để phát triển hương thơm, vị chua dịu và kết cấu.' },
        { number: '03', title: 'Tạo hình thủ công', description: 'Cảm nhận độ đàn hồi của bột, tạo hình từng ổ bánh bằng đôi tay cẩn thận.' },
        { number: '04', title: 'Nướng đúng độ', description: 'Canh nhiệt để lớp vỏ lên màu đẹp, giòn thơm và phần ruột giữ được độ ẩm.' },
      ],
      closingLeft: 'CHẬM RÃI TRONG CÁCH LÀM',
      closingRight: 'TRỌN VẸN TRONG HƯƠNG VỊ',
    },
    orderGuide: {
      eyebrow: 'ĐẶT BÁNH CÙNG HOAN',
      title: 'Một ổ bánh ngon, bắt đầu từ một lời nhắn.',
      description: 'Chọn dòng bánh, chia sẻ số lượng và ngày mong muốn nhận. Hoan sẽ trao đổi trực tiếp để xác nhận các chi tiết trước khi chốt đơn.',
      steps: [
        { number: '01', title: 'Chọn dòng bánh', description: 'Chọn loại bánh bạn muốn thưởng thức.' },
        { number: '02', title: 'Gửi yêu cầu', description: 'Điền số lượng, ngày mong muốn và ghi chú.' },
        { number: '03', title: 'Hoan xác nhận', description: 'Trao đổi trực tiếp về giá và thời gian nhận bánh.' },
      ],
      note: 'Gửi yêu cầu chưa đồng nghĩa đơn hàng đã được xác nhận. Giá, tình trạng bánh và phương thức nhận sẽ được Hoan trao đổi trực tiếp.',
    },
    orderForm: {
      title: 'Đặt bánh cùng Hoan',
      description: 'Điền vài thông tin cơ bản. Website sẽ tạo sẵn tin nhắn để bạn sao chép và gửi cho Hoan qua Zalo.',
      nameLabel: 'Tên của bạn',
      namePlaceholder: 'Bạn muốn Hoan gọi mình là gì?',
      breadLabel: 'Dòng bánh quan tâm',
      breadPlaceholder: 'Chọn một dòng bánh',
      quantityLabel: 'Số lượng',
      dateLabel: 'Ngày mong muốn nhận',
      dateHint: 'Ngày mong muốn, chưa phải lịch xác nhận.',
      noteLabel: 'Ghi chú thêm',
      notePlaceholder: 'Điều bạn muốn trao đổi với Hoan (không bắt buộc)',
      submit: 'Tạo tin nhắn đặt bánh',
      generated: 'Tin nhắn của bạn đã sẵn sàng.',
      copy: 'Sao chép tin nhắn',
      openZalo: 'Mở Zalo',
      copied: 'Đã sao chép. Mở Zalo và dán tin nhắn để gửi cho Hoan.',
      copyFallback: 'Chưa thể tự sao chép trên trình duyệt này. Chạm vào nội dung bên dưới để chọn và sao chép.',
      sendReminder: 'Sau khi mở Zalo, hãy dán tin nhắn vào cuộc trò chuyện với Hoan. Đơn chỉ được xác nhận sau khi hai bên trao đổi.',
    },
    faq: {
      eyebrow: 'THÔNG TIN ĐẶT BÁNH',
      title: 'Một vài điều bạn có thể muốn biết.',
      items: [
        { question: 'Làm thế nào để đặt bánh?', answer: 'Chọn dòng bánh, số lượng và ngày mong muốn trong form. Sao chép tin nhắn được tạo sẵn, mở Zalo và gửi cho Hoan. Hoan sẽ trao đổi lại để xác nhận yêu cầu.' },
        { question: 'Giá bánh là bao nhiêu?', answer: 'Giá chưa được niêm yết trên website. Hãy gửi tên dòng bánh và số lượng bạn quan tâm để Hoan tư vấn thông tin cụ thể.' },
        { question: 'Cần đặt bánh trước bao lâu?', answer: 'Thời gian chuẩn bị phụ thuộc lịch nướng và tình trạng bánh của từng mẻ. Bạn hãy cho Hoan biết ngày mong muốn để được xác nhận.' },
        { question: 'Có thể nhận bánh vào ngày nào và bằng cách nào?', answer: 'Ngày nhận và phương thức nhận cần được Hoan xác nhận trực tiếp theo tình trạng bánh và lịch từng mẻ.' },
        { question: 'Tôi muốn hỏi về thành phần hoặc nguyên liệu gây dị ứng thì sao?', answer: 'Thành phần có thể khác nhau theo từng dòng bánh. Nếu bạn cần tránh một nguyên liệu nào đó, hãy nhắn Hoan xác nhận cụ thể trước khi đặt.' },
      ],
    },
    manifesto: {
      eyebrow: 'Điều Hoan tin tưởng',
      titleLine: 'Vị ngon chân thật',
      titleSecondLine: 'đến từ những điều',
      titleEmphasis: 'tử tế.',
      values: [
        { title: 'Tự nhiên & nguyên bản', description: 'Trân trọng những thành phần cơ bản và hương vị được tạo nên từ men tự nhiên.' },
        { title: 'Thủ công & tỉ mỉ', description: 'Mỗi mẻ bánh đều được theo dõi và chăm chút qua từng công đoạn.' },
        { title: 'Chia sẻ điều ngon lành', description: 'Mong muốn mang đến bàn ăn những ổ bánh thơm ngon, chân thành và đáng nhớ.' },
      ],
    },
    contact: {
      eyebrow: 'Thưởng thức bánh từ Hoan',
      titleLine: 'Một ổ bánh ngon,',
      titleSecondLine: 'một niềm vui giản dị.',
      description: 'Bánh được chuẩn bị thủ công theo từng mẻ. Hãy liên hệ trực tiếp để được tư vấn về các dòng bánh và thời gian nhận bánh.',
      label: 'LIÊN HỆ ĐẶT BÁNH',
      callCta: 'Gọi Hoan',
      mobileZalo: 'Nhắn Zalo',
      zalo: 'Hoặc nhắn tin qua Zalo',
    },
    footer: {
      descriptionLine1: 'Bánh mì men tự nhiên làm thủ công.',
      descriptionLine2: 'Chậm rãi trong cách làm, trọn vẹn trong hương vị.',
      explore: 'KHÁM PHÁ', storyLink: 'Câu chuyện của Hoan', productsLink: 'Những dòng bánh', orderLink: 'Đặt bánh', craftLink: 'Nghệ thuật làm bánh', faqLink: 'Câu hỏi thường gặp',
      contact: 'LIÊN HỆ', orderNote: 'Trao đổi trực tiếp về dòng bánh và lịch nhận.',
      copyright: 'BẢO LƯU MỌI QUYỀN.', tagline: 'LÀM THỦ CÔNG · MEN TỰ NHIÊN · NƯỚNG MỚI',
    },
    accessibility: { brand: 'Hoan Sourdough - Trang chủ', logo: 'Logo Hoan’s Sourdough với chân dung Hoan đeo kính mát', menuOpen: 'Mở danh mục', menuClose: 'Đóng danh mục', language: 'Chọn ngôn ngữ', call: 'Gọi điện cho Hoan' },
    pageTitle: 'Hoan Sourdough — Bánh mì thủ công',
    metaDescription: 'Hoan Sourdough — bánh mì men tự nhiên làm thủ công, lên men chậm và nướng mới theo từng mẻ.',
  },
  en: {
    announcement: ['Handcrafted sourdough', 'Naturally leavened', 'Freshly baked in small batches'],
    nav: { home: 'Home', story: 'Our story', products: 'Breads', craft: 'The craft', faq: 'FAQs', order: 'Order' },
    call: 'Call to order',
    hero: {
      eyebrow: 'The art of taking it slow',
      titleLine: 'Good bread',
      titleEmphasis: 'takes time.',
      description: 'With a living natural starter, carefully selected ingredients and patience at every step, Hoan brings care and character to every handmade loaf.',
      storyCta: 'Discover our story',
      handwritten: 'One loaf, made with heart.',
      imageAlt: 'Handcrafted sourdough loaf with a golden, deeply caramelised crust',
      photoNote: 'A crisp crust · A tender crumb',
      stamp: 'MADE WITH\nPATIENCE',
    },
    qualities: [
      { title: 'Natural starter', description: 'Nurtured with flour, water and time' },
      { title: 'Selected ingredients', description: 'A few ingredients, chosen with care' },
      { title: 'Handcrafted', description: 'Thoughtful care in every step' },
      { title: 'Small-batch baking', description: 'Freshness is always a priority' },
    ],
    story: {
      eyebrow: 'Meet Hoan',
      titleLine: 'More than bread.',
      titleLead: 'It is a story of',
      titleEmphasis: 'patience.',
      paragraphs: [
        'Hoan began this journey with a love for artisan bread and the beauty of things made with care. A good loaf cannot be rushed: it comes from a healthy natural starter, honest ingredients and time given generously.',
        'Every dough is tended, folded, proofed and shaped with care. From the oven comes a golden, crisp crust wrapped around a tender, chewy crumb, with a quietly distinctive aroma.',
      ],
      quote: '“The heart of a good loaf is honest flavour and the care of the hands that made it.”',
      ownerName: 'HOAN',
      ownerRole: 'The owner',
      imageAlt: 'Close-up of a handcrafted sourdough loaf',
      imageCaption: 'ROOTED IN SIMPLE THINGS',
    },
    products: {
      eyebrow: 'From the kitchen of Hoan',
      title: 'Our signature loaves',
      introduction: 'Each loaf has its own character — from the gentle tang of a classic sourdough to nutty grains and the natural sweetness of fruit.',
      items: [
        { name: 'Classic sourdough', note: 'A golden, crisp crust, a tender chewy crumb and the signature gentle tang.', image: '/api/image?name=classic', tag: 'The classic' },
        { name: 'Multigrain sourdough', note: 'A nutty blend of grains and seeds, with extra crunch and wholesome flavour.', image: '/api/image?name=multigrain', tag: 'Hearty' },
        { name: 'Blueberry & walnut', note: 'A balanced fruit sweetness and gentle tartness meet the richness of walnuts.', image: '/api/image?name=cranberry', tag: 'Specialty' },
        { name: 'Whole wheat sourdough', note: 'A deeper grain flavour for those who love a more rustic, wholesome loaf.', image: '/api/image?name=wholegrain', tag: 'Rustic' },
      ],
      cta: 'Enquire & order',
      footnote: 'Our breads are prepared in small batches. Images are for illustration; please contact Hoan to confirm available loaves and bake days.',
    },
    craft: {
      eyebrow: 'The art of sourdough',
      titleLine: 'Where time',
      titleSecondLine: 'creates flavour.',
      introduction: 'A sourdough loaf takes more than a recipe. It takes observation, a feel for the dough and patience with every natural change during fermentation.',
      steps: [
        { number: '01', title: 'Nurture the starter', description: 'Feed and care for the natural starter every day to keep each batch lively and consistent.' },
        { number: '02', title: 'Slow fermentation', description: 'Give the dough time to rest and ferment, building aroma, gentle tang and texture.' },
        { number: '03', title: 'Shape by hand', description: 'Read the dough’s elasticity and carefully shape every loaf by hand.' },
        { number: '04', title: 'Bake to perfection', description: 'Watch the heat to develop a beautiful crisp crust while keeping the crumb moist.' },
      ],
      closingLeft: 'SLOW IN THE MAKING',
      closingRight: 'FULL OF FLAVOUR',
    },
    orderGuide: {
      eyebrow: 'ORDER WITH HOAN',
      title: 'A good loaf begins with a note.',
      description: 'Choose your bread, share the quantity and preferred date. Hoan will get in touch to confirm the details before an order is finalised.',
      steps: [
        { number: '01', title: 'Choose your bread', description: 'Select the loaf you would like to enjoy.' },
        { number: '02', title: 'Send a request', description: 'Share the quantity, preferred date and a note.' },
        { number: '03', title: 'Hoan confirms', description: 'Discuss the price and collection details directly.' },
      ],
      note: 'Sending a request does not confirm an order. Hoan will discuss pricing, availability and collection arrangements with you directly.',
    },
    orderForm: {
      title: 'Make an enquiry with Hoan',
      description: 'Share a few details. The website will prepare a message for you to copy and send to Hoan on Zalo.',
      nameLabel: 'Your name',
      namePlaceholder: 'What should Hoan call you?',
      breadLabel: 'Bread selection',
      breadPlaceholder: 'Choose a bread',
      quantityLabel: 'Quantity',
      dateLabel: 'Preferred date',
      dateHint: 'A preferred date, not a confirmed booking.',
      noteLabel: 'Additional note',
      notePlaceholder: 'Anything you would like to ask Hoan (optional)',
      submit: 'Create order message',
      generated: 'Your message is ready.',
      copy: 'Copy message',
      openZalo: 'Open Zalo',
      copied: 'Copied. Open Zalo and paste the message to Hoan.',
      copyFallback: 'Automatic copying is unavailable in this browser. Tap the message below to select and copy it.',
      sendReminder: 'After opening Zalo, paste the message into your chat with Hoan. Your order is confirmed only after you have agreed on the details.',
    },
    faq: {
      eyebrow: 'ORDER INFORMATION',
      title: 'A few things you may like to know.',
      items: [
        { question: 'How do I place an order?', answer: 'Choose a bread, quantity and preferred date in the form. Copy the prepared message, open Zalo and send it to Hoan. Hoan will follow up to confirm your request.' },
        { question: 'How much does the bread cost?', answer: 'Prices are not listed on the website. Send Hoan the bread selection and quantity you are interested in to receive the details.' },
        { question: 'How far in advance should I order?', answer: 'Preparation depends on the bake schedule and availability of each batch. Share your preferred date with Hoan so it can be confirmed.' },
        { question: 'When and how can I receive my bread?', answer: 'The date and collection arrangement need to be confirmed directly with Hoan based on the batch and availability.' },
        { question: 'Can I ask about ingredients or allergens?', answer: 'Ingredients may differ by bread selection. If you need to avoid a particular ingredient, please confirm the details with Hoan before ordering.' },
      ],
    },
    manifesto: {
      eyebrow: 'What we believe',
      titleLine: 'Honest flavour',
      titleSecondLine: 'begins with',
      titleEmphasis: 'good things.',
      values: [
        { title: 'Natural & honest', description: 'We honour simple ingredients and the flavour that comes from a natural starter.' },
        { title: 'Handmade with care', description: 'Every batch is observed and thoughtfully tended through each stage.' },
        { title: 'Goodness to share', description: 'We hope to bring delicious, sincere and memorable loaves to your table.' },
      ],
    },
    contact: {
      eyebrow: 'A little taste from Hoan',
      titleLine: 'A lovely loaf,',
      titleSecondLine: 'a simple kind of joy.',
      description: 'Every loaf is handcrafted in small batches. Get in touch to ask about our breads and the next available pick-up time.',
      label: 'ORDER & ENQUIRIES',
      callCta: 'Call Hoan',
      mobileZalo: 'Message on Zalo',
      zalo: 'Or send us a message on Zalo',
    },
    footer: {
      descriptionLine1: 'Handcrafted, naturally leavened bread.',
      descriptionLine2: 'Slow in the making, full of flavour.',
      explore: 'EXPLORE', storyLink: 'Meet Hoan', productsLink: 'Our breads', orderLink: 'Order with Hoan', craftLink: 'The craft', faqLink: 'FAQs',
      contact: 'CONTACT', orderNote: 'Ask Hoan about the breads and collection availability.',
      copyright: 'ALL RIGHTS RESERVED.', tagline: 'HANDCRAFTED · NATURAL STARTER · FRESHLY BAKED',
    },
    accessibility: { brand: 'Hoan Sourdough - Home', logo: 'Hoan’s Sourdough logo featuring Hoan in sunglasses', menuOpen: 'Open navigation', menuClose: 'Close navigation', language: 'Choose language', call: 'Call Hoan' },
    pageTitle: 'Hoan Sourdough — Artisan Bread',
    metaDescription: 'Hoan Sourdough — handcrafted naturally leavened bread, slowly fermented and freshly baked in small batches.',
  },
};

function ArrowUpRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow-up-right-icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function PhoneIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`phone-icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7.2 3.8h-2a1.7 1.7 0 0 0-1.7 1.8c.2 8.1 6.8 14.7 14.9 14.9a1.7 1.7 0 0 0 1.8-1.7v-2a1.7 1.7 0 0 0-1.4-1.7l-2.7-.5a1.7 1.7 0 0 0-1.7.7l-.9 1.1a15 15 0 0 1-6.8-6.8l1.1-.9a1.7 1.7 0 0 0 .7-1.7l-.5-2.7a1.7 1.7 0 0 0-1.7-1.4Z" />
    </svg>
  );
}

function QualityIcon({ index }: { index: number }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.55,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg className="quality-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...common}>
      {index === 0 && (
        <>
          <path d="M12 20V9.5" />
          <path d="M12 14.5c-4.8 0-7-2.2-7-5.8 4.6 0 7 2.2 7 5.8Z" />
          <path d="M12 11.5c0-4 2.4-6.5 6.5-6.5 0 4.1-2.5 6.5-6.5 6.5Z" />
          <path d="M5 20h14" />
        </>
      )}
      {index === 1 && (
        <>
          <path d="M12 21V4" />
          <path d="M12 8c-3.2 0-5-1.4-5.3-4 3.2 0 5 1.4 5.3 4Z" />
          <path d="M12 11c3.2 0 5-1.4 5.3-4-3.2 0-5 1.4-5.3 4Z" />
          <path d="M12 14c-3.1 0-4.7-1.3-5-3.7 3 0 4.7 1.3 5 3.7Z" />
          <path d="M12 17c3 0 4.7-1.3 5-3.7-3 0-4.7 1.3-5 3.7Z" />
        </>
      )}
      {index === 2 && (
        <>
          <path d="M4 13.5c0-3.5 3.2-6 8-6s8 2.5 8 6v3.2c0 1.3-1 2.3-2.3 2.3H6.3C5 19 4 18 4 16.7v-3.2Z" />
          <path d="M8.2 11.5 10 14m3-3 1.7 2.5" />
          <path d="M4 16.5c4.6 1.4 11.4 1.4 16 0" />
        </>
      )}
      {index === 3 && (
        <>
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M7 5V3.5m10 1.5V3.5M7 9h10" />
          <path d="M7 15c.3-2.3 2.2-3.8 5-3.8s4.7 1.5 5 3.8" />
          <path d="M9 17h6" />
        </>
      )}
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="external-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M13 5h6v6M19 5l-9 9" />
      <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

function LanguageSwitch({ lang, onChange, label }: { lang: Language; onChange: (language: Language) => void; label: string }) {
  return (
    <div className="language-switch" role="group" aria-label={label}>
      <button type="button" className={lang === 'vi' ? 'active' : ''} aria-pressed={lang === 'vi'} onClick={() => onChange('vi')}>VI</button>
      <span aria-hidden="true">/</span>
      <button type="button" className={lang === 'en' ? 'active' : ''} aria-pressed={lang === 'en'} onClick={() => onChange('en')}>EN</button>
    </div>
  );
}

function Header({ lang, onChange, t }: { lang: Language; onChange: (language: Language) => void; t: typeof content.vi }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links = [
    ['#trang-chu', t.nav.home],
    ['#cau-chuyen', t.nav.story],
    ['#san-pham', t.nav.products],
    ['#nghe-thuat', t.nav.craft],
    ['#faq', t.nav.faq],
    ['#dat-banh', t.nav.order],
  ];

  return (
    <>
      <div className="announcement">
        <span>{t.announcement[0]}</span><i />
        <span>{t.announcement[1]}</span><i />
        <span>{t.announcement[2]}</span>
      </div>
      <header className="site-header">
        <a className="brand" href="#trang-chu" onClick={close} aria-label={t.accessibility.brand}>
          <img src="/images/hoans-logo-mascot.webp" alt={t.accessibility.logo} />
          <span className="brand-copy"><strong>Hoan Sourdough</strong><small>BÁNH MÌ MEN TỰ NHIÊN</small></span>
        </a>
        <nav className={open ? 'nav nav-open' : 'nav'} aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Main navigation'}>
          {links.map(([href, label]) => <a href={href} onClick={close} key={href}>{label}</a>)}
        </nav>
        <div className="header-right">
          <LanguageSwitch lang={lang} onChange={onChange} label={t.accessibility.language} />
          <a className="header-contact" href={`tel:${PHONE}`} aria-label={t.accessibility.call}>
            <PhoneIcon /><span>+84 903 004 854</span>
          </a>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? t.accessibility.menuClose : t.accessibility.menuOpen} aria-expanded={open}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return window.localStorage.getItem('hoans-language') === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });
  const [showMobileOrder, setShowMobileOrder] = useState(false);
  const [selectedBreadIndex, setSelectedBreadIndex] = useState('');
  const [orderMessage, setOrderMessage] = useState('');
  const [orderNotice, setOrderNotice] = useState('');

  useEffect(() => {
    const updateVisibility = () => {
      const contactCard = document.querySelector<HTMLElement>('.order-contact-card');
      const contactReached = contactCard
        ? contactCard.getBoundingClientRect().top <= window.innerHeight * 0.58
        : false;
      setShowMobileOrder(window.scrollY > 300 && !contactReached);
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    document.body.style.paddingBottom = isMobile && showMobileOrder
      ? 'calc(76px + env(safe-area-inset-bottom, 0px))'
      : '';
    return () => {
      document.body.style.paddingBottom = '';
    };
  }, [showMobileOrder]);

  const t = content[lang];

  const createOrderMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const customerName = String(formData.get('customerName') ?? '').trim();
    const quantity = String(formData.get('quantity') ?? '').trim();
    const requestedDate = String(formData.get('requestedDate') ?? '').trim();
    const note = String(formData.get('orderNote') ?? '').trim();
    const selectedBread = t.products.items[Number(selectedBreadIndex)];
    if (!customerName || !selectedBread || !quantity) return;

    const dateLabel = requestedDate
      ? new Date(`${requestedDate}T00:00:00`).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-GB')
      : (lang === 'vi' ? 'Linh hoạt / sẽ trao đổi' : 'Flexible / to discuss');
    const message = lang === 'vi'
      ? [
          'Chào Hoan, mình muốn hỏi đặt bánh với thông tin sau:',
          `Tên: ${customerName}`,
          `Dòng bánh: ${selectedBread.name}`,
          `Số lượng: ${quantity}`,
          `Ngày mong muốn nhận: ${dateLabel}`,
          `Ghi chú: ${note || 'Không có'}`,
          'Nhờ Hoan tư vấn giá, tình trạng bánh và xác nhận thời gian nhận giúp mình nhé.'
        ].join('\\n')
      : [
          'Hi Hoan, I would like to enquire about an order:',
          `Name: ${customerName}`,
          `Bread: ${selectedBread.name}`,
          `Quantity: ${quantity}`,
          `Preferred date: ${dateLabel}`,
          `Note: ${note || 'None'}`,
          'Could you please confirm the price, availability and collection details?'
        ].join('\\n');
    setOrderMessage(message);
    setOrderNotice(t.orderForm.generated);
  };

  const copyOrderMessage = async () => {
    if (!orderMessage) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(orderMessage);
      setOrderNotice(t.orderForm.copied);
    } catch {
      setOrderNotice(t.orderForm.copyFallback);
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t.metaDescription);
    try {
      window.localStorage.setItem('hoans-language', lang);
    } catch {
      // Language switching still works when browser storage is unavailable.
    }
  }, [lang, t.metaDescription, t.pageTitle]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!revealItems.length) return;

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px',
    });

    revealItems.forEach((item) => {
      item.classList.add('reveal-ready');
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header lang={lang} onChange={setLang} t={t} />
      <main>
        <section className="hero" id="trang-chu">
          <div className="hero-copy">
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            <h1>{t.hero.titleLine}<br /><em>{t.hero.titleEmphasis}</em></h1>
            <p>{t.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-dark" href={`tel:${PHONE}`}><PhoneIcon />{t.call}</a>
              <a className="button button-light" href="#cau-chuyen">{t.hero.storyCta}</a>
            </div>
            <div className="handwritten">{t.hero.handwritten}</div>
            <div className="hero-index"><span>01</span><b /><span>04</span><small>HOAN SOURDOUGH</small></div>
          </div>
          <div className="hero-visual" data-reveal="right">
            <img src="/api/image?name=hero" alt={t.hero.imageAlt} />
            <div className="photo-note">{t.hero.photoNote}</div>
            <div className="round-stamp">{t.hero.stamp.split('\n').map((line, index) => <span key={index}>{line}</span>)}</div>
          </div>
        </section>

        <section className="qualities">
          {t.qualities.map((quality, index) => (
            <div className="quality" key={quality.title} data-reveal="up">
              <span className="quality-mark"><QualityIcon index={index} /></span>
              <div><strong>{quality.title}</strong><small>{quality.description}</small></div>
            </div>
          ))}
        </section>

        <section className="story section" id="cau-chuyen">
          <div className="story-image-wrap" data-reveal="left">
            <img src="/api/image?name=story" alt={t.story.imageAlt} />
            <span className="image-caption">{t.story.imageCaption}</span>
          </div>
          <div className="story-content" data-reveal="right">
            <Eyebrow>{t.story.eyebrow}</Eyebrow>
            <h2>{t.story.titleLine}<br />{t.story.titleLead} <em><span className="story-title-phrase">{t.story.titleEmphasis}</span></em></h2>
            <p>{t.story.paragraphs[0]}</p>
            <p>{t.story.paragraphs[1]}</p>
            <blockquote>{t.story.quote}</blockquote>
            <div className="owner-signature" aria-label={t.story.ownerRole}>
              <span className="owner-signature-mark" aria-hidden="true">H</span>
              <span><strong>{t.story.ownerName}</strong><small>{t.story.ownerRole}</small></span>
            </div>
          </div>
        </section>

        <section className="products section" id="san-pham">
          <div className="section-heading" data-reveal="up">
            <Eyebrow>{t.products.eyebrow}</Eyebrow>
            <h2>{t.products.title}</h2>
            <p>{t.products.introduction}</p>
          </div>
          <div className="product-grid">
            {t.products.items.map((product, index) => (
              <article className="product-card" key={product.name} data-reveal="up">
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="product-tag">{product.tag}</span>
                  <span className="product-number">0{index + 1}</span>
                </div>
                <div className="product-details">
                  <h3>{product.name}</h3>
                  <p>{product.note}</p>
                  <a href="#dat-banh" onClick={() => { setSelectedBreadIndex(String(index)); setOrderMessage(""); setOrderNotice(""); }}><PhoneIcon />{t.products.cta}</a>
                </div>
              </article>
            ))}
          </div>
          <p className="product-footnote">{t.products.footnote}</p>
        </section>

        <section className="craft section" id="nghe-thuat">
          <div className="craft-heading" data-reveal="left">
            <div><Eyebrow>{t.craft.eyebrow}</Eyebrow><h2>{t.craft.titleLine}<br />{t.craft.titleSecondLine}</h2></div>
            <p>{t.craft.introduction}</p>
          </div>
          <div className="craft-grid">
            {t.craft.steps.map((step) => (
              <article className="craft-step" key={step.number} data-reveal="up">
                <span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="craft-bottom"><span>{t.craft.closingLeft}</span><b /><span>{t.craft.closingRight}</span></div>
        </section>

        <section className="manifesto">
          <div className="manifesto-inner" data-reveal="up">
            <Eyebrow>{t.manifesto.eyebrow}</Eyebrow>
            <h2>{t.manifesto.titleLine}<br />{t.manifesto.titleSecondLine} <em>{t.manifesto.titleEmphasis}</em></h2>
            <div className="manifesto-columns">
              {t.manifesto.values.map((value) => (
                <p key={value.title} data-reveal="up"><strong>{value.title}</strong><br />{value.description}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="faq-heading" data-reveal="up">
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <h2>{t.faq.title}</h2>
          </div>
          <div className="faq-list" data-reveal="up">
            {t.faq.items.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span className="faq-index">0{index + 1}</span>
                  <span>{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true"></span>
                </summary>
                <div className="faq-answer"><p>{item.answer}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section className="order-guide section" id="dat-banh">
          <div className="order-guide-heading" data-reveal="up">
            <Eyebrow>{t.orderGuide.eyebrow}</Eyebrow>
            <h2>{t.orderGuide.title}</h2>
            <p>{t.orderGuide.description}</p>
          </div>
          <div className="order-flow">
            {t.orderGuide.steps.map((step, index) => (
              <article className="order-flow-step" key={step.number} data-reveal="up">
                <span className="order-flow-number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </article>
            ))}
          </div>
          <div className="order-panel" data-reveal="up">
            <aside className="order-contact-card" id="lien-he" data-reveal="left">
              <span className="order-contact-kicker">{t.contact.label}</span>
              <h3>{t.contact.titleLine}<br />{t.contact.titleSecondLine}</h3>
              <p>{t.contact.description}</p>
              <a className="order-contact-number" href={`tel:${PHONE}`}><PhoneIcon />+84 903 004 854</a>
              <a className="order-contact-call" href={`tel:${PHONE}`}><PhoneIcon />{t.contact.callCta}</a>
              <a className="order-contact-zalo" href="https://zalo.me/84903004854" target="_blank" rel="noreferrer">{t.contact.zalo}<ExternalLinkIcon /></a>
              <p className="order-contact-note">{t.orderGuide.note}</p>
            </aside>
            <div className="order-form-area">
              <div className="order-form-heading">
                <span className="order-panel-kicker">{lang === 'vi' ? 'GỬI YÊU CẦU ĐẶT BÁNH' : 'SEND AN ORDER REQUEST'}</span>
                <h3>{t.orderForm.title}</h3>
                <p>{t.orderForm.description}</p>
              </div>
              <form className="order-form" onSubmit={createOrderMessage} onChange={() => { setOrderMessage(''); setOrderNotice(''); }}>
              <label className="order-field">
                <span>{t.orderForm.nameLabel}</span>
                <input name="customerName" type="text" autoComplete="name" maxLength={70} placeholder={t.orderForm.namePlaceholder} required />
              </label>
              <label className="order-field">
                <span>{t.orderForm.breadLabel}</span>
                <select name="bread" value={selectedBreadIndex} onChange={(event) => setSelectedBreadIndex(event.target.value)} required>
                  <option value="">{t.orderForm.breadPlaceholder}</option>
                  {t.products.items.map((product, index) => <option value={String(index)} key={product.name}>{product.name}</option>)}
                </select>
              </label>
              <div className="order-field-grid">
                <label className="order-field">
                  <span>{t.orderForm.quantityLabel}</span>
                  <input name="quantity" type="number" inputMode="numeric" min="1" step="1" defaultValue="1" required />
                </label>
                <label className="order-field order-date-field">
                  <span>{t.orderForm.dateLabel}</span>
                  <span className="order-date-control">
                    <input className="order-date-input" name="requestedDate" type="date" />
                  </span>
                  <small>{t.orderForm.dateHint}</small>
                </label>
              </div>
              <label className="order-field">
                <span>{t.orderForm.noteLabel}</span>
                <textarea name="orderNote" rows={3} maxLength={400} placeholder={t.orderForm.notePlaceholder} />
              </label>
              <button className="button button-dark order-submit" type="submit">{t.orderForm.submit}<ArrowUpRightIcon className="order-submit-icon" /></button>
              {orderMessage && (
                <div className="order-message-panel" aria-live="polite">
                  <strong>{t.orderForm.generated}</strong>
                  <textarea className="order-message-preview" rows={7} readOnly value={orderMessage} onFocus={(event) => event.currentTarget.select()} aria-label={lang === 'vi' ? 'Nội dung tin nhắn đặt bánh' : 'Order message'} />
                  <div className="order-message-actions">
                    <button className="button button-light" type="button" onClick={copyOrderMessage}>{t.orderForm.copy}</button>
                    <a className="button button-dark" href="https://zalo.me/84903004854" target="_blank" rel="noreferrer">{t.orderForm.openZalo}<ExternalLinkIcon /></a>
                  </div>
                  <p>{orderNotice || t.orderForm.sendReminder}</p>
                  <small>{t.orderForm.sendReminder}</small>
                </div>
              )}
              {!orderMessage && orderNotice && <p className="order-status" role="status">{orderNotice}</p>}
            </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand" data-reveal="up">
            <img src="/images/hoans-logo-mascot.webp" alt={t.accessibility.logo} />
            <div className="footer-brand-copy">
              <p>{t.footer.descriptionLine1}<br />{t.footer.descriptionLine2}</p>
              <a className="footer-order-link" href="#dat-banh">{t.footer.orderLink}<ArrowUpRightIcon className="footer-order-icon" /></a>
            </div>
          </div>
          <nav className="footer-column footer-explore" aria-label={t.footer.explore} data-reveal="up">
            <h4>{t.footer.explore}</h4>
            <a href="#cau-chuyen">{t.footer.storyLink}</a>
            <a href="#san-pham">{t.footer.productsLink}</a>
            <a href="#nghe-thuat">{t.footer.craftLink}</a>
            <a href="#faq">{t.footer.faqLink}</a>
          </nav>
          <div className="footer-column footer-contact" data-reveal="up">
            <h4>{t.footer.contact}</h4>
            <a className="footer-phone" href={`tel:${PHONE}`}><PhoneIcon />+84 903 004 854</a>
            <a className="footer-zalo" href="https://zalo.me/84903004854" target="_blank" rel="noreferrer"><span>Zalo của Hoan</span><ExternalLinkIcon /></a>
            <p className="footer-note">{t.footer.orderNote}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 HOAN SOURDOUGH. {t.footer.copyright}</span>
          <span>{t.footer.tagline}</span>
        </div>
      </footer>
      <nav className={showMobileOrder ? 'mobile-order-bar is-visible' : 'mobile-order-bar'} aria-hidden={!showMobileOrder} aria-label={lang === 'vi' ? 'Liên hệ đặt bánh nhanh' : 'Quick order contact'}>
        <a className="mobile-order-call" href={`tel:${PHONE}`}><PhoneIcon /><span>{t.contact.callCta}</span></a>
        <a className="mobile-order-zalo" href="https://zalo.me/84903004854" target="_blank" rel="noreferrer"><span>{t.contact.mobileZalo}</span><ExternalLinkIcon /></a>
      </nav>
    </>
  );
}
