import indiaBusiness from '@/assets/india-business.avif';
import indonesiaBusiness from '@/assets/indonesia-business.jpg';
import ukBusiness from '@/assets/UK-Business.webp';
import vietnamBusiness from '@/assets/vietnam-business.png';
import sloveniaBusiness from '@/assets/slovenia-business.webp';
import spainBusiness from '@/assets/Spain-Busines.avif';
import turkeyEntry from '@/assets/Turkey-entry.avif';
import mexicoBusiness from '@/assets/Mexico-business.webp';
import henkelBusiness from '@/assets/Henkel.jpg';
import inhaUnisns from '@/assets/inha-unisns.webp';
import admissionImg from '@/assets/admission.webp';

export const projectsData = [
  // --- Business Development: Banseok Precision ---
  {
    id: "banseok-india",
    title_en: "India Market Entry & Distribution Channel Development",
    title_ko: "인도 시장 진입 및 유통 채널 구축",
    description_en: "Established Banseok's presence in India by securing two key distributors, generating 40% YoY sales growth, and managing Productronica India 2025.",
    description_ko: "핵심 유통 파트너사 2개사 발굴을 통한 인도 시장 진입, 1년 내 매출 40% 신장 및 Productronica India 2025 전시회 총괄.",
    long_description_en: `### Executive Summary
Led the strategic market entry and business development for Banseok Precision in India. By conducting thorough local market analysis, aligning product configurations with local industrial standards, and managing end-to-end business negotiations, established a robust distribution network that expanded our company's brand and market share.

### Key Initiatives & Strategy
- **Market Analysis & Business Plan:** Drafted a localized B2B go-to-market strategy, evaluating local competitor pricing, importing tariffs, and compliance documentation.
- **Distributor Sourcing:** Formulated screening criteria and vetted multiple candidate firms, successfully onboarding two primary national distributors with strong technical support capabilities.
- **Productronica India 2025:** Managed the entire preparation and execution of our presence at Productronica India 2025. Coordinated with local partners for booth layout, live demonstration setups, and lead generation, enhancing Banseok's regional brand recognition.
- **Operational Support:** Delivered ongoing sales training, marketing collateral localization, and direct communication support to partners.

### Results & Impact
- Secured **2 active distributors** covering major industrial hubs.
- Delivered a **40% YoY increase in sales volume** in the Indian market.
- Successfully captured over **120+ qualified enterprise leads** during Productronica India 2025.`,
    long_description_ko: `### 요약 (Executive Summary)
반석정밀공업의 인도 시장 진입 전략 수립 및 사업 개발을 총괄했습니다. 철저한 현지 시장 조사, 인도 제조업 표준 규격에 맞춘 제품 현지화, 그리고 엔드투엔드 비즈니스 협상을 통해 강력한 유통 파트너 네트워크를 구축하고 브랜드 가치를 확장했습니다.

### 주요 실행 전략
- **시장 분석 및 사업 계획:** 현지 경쟁사 가격 정책, 관세 및 통관 규제 분석에 기반한 현지 맞춤형 B2B 시장 진입 전략(GTM) 수립.
- **유통 채널 발굴:** 독자적인 스크리닝 기준을 설정해 파트너 후보군을 검증하고, 기술 지원 역량이 우수한 2개의 핵심 유통 파트너사 최종 온보딩.
- **Productronica India 2025 총괄:** 인도 현지 전시회 참가 기획 및 운영 전반 조율. 현지 파트너사와의 협업 하에 부스 구성, 데모 시연 진행 및 리드 발굴을 통해 브랜드 인지도 극대화.
- **파트너십 지원:** 파트너사 대상 기술 세일즈 교육 진행, 카탈로그 및 마케팅 자료 현지화 지원, 상시 커뮤니케이션 채널 가동.

### 성과 및 결과
- 주요 산업 허브를 커버하는 **핵심 유통사 2개사 확보**.
- 진입 1년 내 인도 시장 **매출액 40% 신장**.
- Productronica India 2025 전시회를 통한 **120개 이상의 유효 바이어 리드 확보**.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I worked closely with local distributors and tailored Banseok's industrial offering to fit India’s manufacturing and import environment.
- **Challenges & Solutions:** I simplified compliance requirements and partner training with clear local-language technical guides and hands-on onboarding support.
- **Competitor Analysis:** I compared local automation suppliers and leaned on Banseok's faster delivery and partner responsiveness as the key advantage.
- **Sourcing & Outreach:** I approached distributors in major industrial corridors and selected partners who could provide both sales reach and technical service.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 현지 유통사들과 긴밀히 협력하며 반석 제품을 인도 제조업 및 수입 환경에 맞게 현지화했습니다.
- **도전 과제 및 해결:** 규정 준수와 파트너 교육 부담을 줄이기 위해 현지어 기술 가이드와 실습형 온보딩을 제공했습니다.
- **경쟁사 분석:** 지역 자동화 공급사의 장단점을 검토하고, 반석의 빠른 납기와 파트너 지원 능력을 핵심 차별화 포인트로 삼았습니다.
- **소싱 및 아웃리치:** 주요 산업 지역의 유통사들을 직접 발굴하고, 영업망과 기술 서비스를 모두 갖춘 파트너를 최종 선별했습니다.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2024 - 2025",
    tags: ["Market Entry", "Distributor Sourcing", "Exhibition Management", "B2B Sales"],
    gallery: [
      indiaBusiness,
      indiaBusiness
    ],
    category: "sales",
    cover_image: indiaBusiness,
    order: 1,
    featured: true
  },
  {
    id: "banseok-indonesia",
    title_en: "Indonesia Partnership Sourcing & Industrial GTM Strategy",
    title_ko: "인도네시아 파트너십 구축 및 산업 GTM 전략",
    description_en: "Entered the Indonesian industrial automation sector by securing two key local partners and launching targeted marketing campaigns.",
    description_ko: "2개 현지 파트너사 협업 기반 인도네시아 산업 자동화 시장 진입 및 타겟 마케팅·프로모션 캠페인 전개.",
    long_description_en: `### Executive Summary
Formulated and executed the entry strategy for the rapidly growing Indonesian manufacturing sector. Focused on building a localized ecosystem by collaborating with domestic partners to navigate regulatory requirements and tap into industrial zones.

### Key Initiatives & Strategy
- **Partner Onboarding:** Sourced, evaluated, and established formal representation agreements with two reputable Indonesian partners specializing in factory automation.
- **Go-To-Market & Marketing:** Developed tailored marketing plans, focusing on digital promotions, localized content creation, and live webinars targeting industrial engineers.
- **Project Pipeline Development:** Currently collaborating with partners on high-value bidding processes for upcoming electronic assembly and automotive production projects.

### Results & Impact
- Established a active sales pipeline with **2 strategic local partners**.
- Launched **3 localized promotional campaigns** targeting primary industrial estates.
- Positioned Banseok for upcoming private and public factory modernization tenders.`,
    long_description_ko: `### 요약 (Executive Summary)
급성장하는 인도네시아 제조업 시장에 맞춘 진입 전략을 설계하고 실행했습니다. 현지 규제 준수 및 공단 지역 공략을 위해 현지 유통 파트너사들과의 파트너십에 집중하여 현지 세일즈 생태계를 구축했습니다.

### 주요 실행 전략
- **파트너십 구축:** 팩토리 오토메이션 전문성을 보유한 신뢰도 높은 인도네시아 파트너사 2곳 발굴 및 정식 유통 대리 계약 체결.
- **시장 진입 및 마케팅:** 현지 엔지니어 대상 디지털 광고 집행, 현지어 제품 자료 제작, 산업 트렌드 웹 세미나 기획을 포함한 캠페인 총괄.
- **비즈니스 파이프라인 관리:** 현재 파트너사들과 함께 자동차 부품 및 전자 부품 조립 라인 대상 설비 입찰 프로젝트 공동 진행 중.

### 성과 및 결과
- **2개 핵심 현지 파트너**와의 상시 세일즈 파이프라인 개설.
- 주요 공단 지역 타겟 **3회 이상의 현지 맞춤형 마케팅 캠페인** 론칭.
- 민간·공공 스마트 팩토리 설비 입찰 후보 등록 완료.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I built the Indonesia plan around two local partner companies, making sure our product story matched the needs of their factory automation clients.
- **Challenges & Solutions:** I addressed unfamiliar local procurement practices by providing ready-made technical materials and clear execution support.
- **Competitor Analysis:** I reviewed local automation firms and positioned Banseok as a technically capable yet commercially practical alternative.
- **Sourcing & Outreach:** I focused outreach on reputable partners with trusted access to electronics assembly and automotive lines.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 인도네시아 진출 전략은 두 개 현지 파트너사를 중심으로 구성하여 공장 자동화 고객들의 니즈에 맞춘 제품 스토리를 제시했습니다.
- **도전 과제 및 해결:** 현지 조달 관행에 익숙하지 않은 상황을 고려해, 바로 활용할 수 있는 기술 자료와 실행 지원을 제공했습니다.
- **경쟁사 분석:** 지역 자동화 업체들의 포지셔닝을 검토하며, 반석을 기술 역량과 실용성을 동시에 갖춘 대안으로 제안했습니다.
- **소싱 및 아웃리치:** 전자 조립과 자동차 라인에 신뢰도 높은 파트너를 발굴하는 데 집중했습니다.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2025",
    tags: ["Channel Development", "Industrial Marketing", "B2B Promotion", "Southeast Asia"],
    gallery: [
      indonesiaBusiness
    ],
    category: "market-entry",
    cover_image: indonesiaBusiness,
    order: 7,
    featured: false
  },
  {
    id: "banseok-uk",
    title_en: "United Kingdom Greenfield Market Entry & Competitive Analysis",
    title_ko: "영국 신규 시장 진입 및 경쟁사 대응 전략",
    description_en: "Executed a direct entry plan into the UK industrial market without prior local channels, driving sales through product variation and competitive positioning.",
    description_ko: "기존 파트너가 없던 영국 시장에 무(無)에서 유(有)로 직진출 전략 수립, 제품 라인업 다양화 및 경쟁 우위 포지셔닝을 통한 매출 실현.",
    long_description_en: `### Executive Summary
Established Banseok's presence in the UK market from the ground up. In the absence of existing local channel partners, analyzed competitor gaps (product variation, lead time, local compliance) and directly reached out to target industrial buyers to drive sales.

### Key Initiatives & Strategy
- **Greenfield Entry Execution:** Managed the entire regulatory check and product variation strategy to ensure compliance with UK standards.
- **Competitive Matrix Analysis:** Assessed offerings of prominent Western competitors, adjusting pricing, guarantee terms, and delivery times to establish a unique B2B value proposition.
- **Know-How Transfer & Support:** Currently providing direct technical consulting and application know-how transfer directly to early adopters in the UK electronics assembly sector.

### Results & Impact
- Built a direct sales model generating **immediate revenue streams** in the first fiscal year.
- Successfully expanded product variation portfolio to meet specific high-precision UK requirements.
- Developed an active pipeline of Western European enterprise leads.`,
    long_description_ko: `### 요약 (Executive Summary)
기존 유통 채널이 존재하지 않던 영국 시장에 진출해 신규 매출원을 개척했습니다. 경쟁 브랜드 분석을 바탕으로 틈새 시장을 파악하고 제품 라인업 다각화, 품질 인증 대응, 타겟 바이어 직접 발굴을 추진했습니다.

### 주요 실행 전략
- **신규 진출 실행:** 영국 내 산업 표준 규격 검토 및 현지 요구조건에 적합한 제품 다각화 전략 수립.
- **경쟁사 포지셔닝 분석:** 글로벌 선도 제조 브랜드들의 단가 및 납기 분석을 거쳐, 차별화된 단가와 납기 경쟁력 기반의 B2B 제안서 기획.
- **기술 노하우 지원:** 현재 현지 하이테크 기업 및 초기 고객사들을 대상으로 정밀 디스펜싱 애플리케이션 노하우 전수 및 세일즈 프로모션 진행 중.

### 성과 및 결과
- 채널 파트너 없이 진출 첫해 **즉각적인 다이렉트 매출 실현**.
- 영국 시장 맞춤형 **정밀 제조 장비 제품 라인 다양화** 완료.
- 서유럽 기업형 바이어 대상 핵심 영업 파이프라인 구축.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I took a direct approach in the UK by mapping compliance requirements and adjusting Banseok's product offering for high-precision manufacturing buyers.
- **Challenges & Solutions:** I handled the lack of existing channels by building trust through technical transparency and responsive service commitments.
- **Competitor Analysis:** I benchmarked Western competitors on delivery speed, product fit, and support, then leaned into areas where Banseok could move faster.
- **Sourcing & Outreach:** I reached out to industrial buyers and systems integrators directly, focusing on specialists who value practical automation solution partners.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 영국 시장에서는 규격 준수와 정밀 제조사 수요를 중심으로 제품 제안을 조정했습니다.
- **도전 과제 및 해결:** 기존 채널이 없었기 때문에 기술적 투명성과 빠른 지원 약속으로 신뢰를 쌓고 직접 관계를 구축했습니다.
- **경쟁사 분석:** 서구 경쟁사의 납기, 제품 적합성, 고객 지원을 비교하여 반석이 더 빠르게 대응할 수 있는 부분을 강조했습니다.
- **소싱 및 아웃리치:** 기술 통합업체와 산업용 바이어를 직접 발굴하며, 실용적 자동화 솔루션 파트너를 중심으로 접근했습니다.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2024",
    tags: ["Greenfield Entry", "Competitive Strategy", "Product Adaptation", "Western Europe"],
    gallery: [
      ukBusiness
    ],
    category: "market-entry",
    cover_image: ukBusiness,
    order: 5,
    featured: true
  },
  {
    id: "banseok-vietnam",
    title_en: "Vietnam Partnership Development & Sales Acceleration",
    title_ko: "베트남 파트너십 구축 및 세일즈 가속화",
    description_en: "Initiated a new local partnership in Vietnam, resulting in product launch promotions and active sales within the last three months.",
    description_ko: "베트남 신규 파트너십 계약 체결, 제품 프로모션 본격화 및 3달 이내 매출 기여 성과 달성.",
    long_description_en: `### Executive Summary
Sourced and solidified a partnership with a leading Vietnamese automation components distributor to capture the rapid industrial shift in Northern and Southern Vietnam.

### Key Initiatives & Strategy
- **Partnership Setup:** Led discussions and finalized the partnership framework with a partner possessing strong sales networks in major electronic manufacturing hubs.
- **Promotion & Training:** Developed Vietnamese-language marketing assets, technical spec guides, and ran hands-on sales training sessions for the partner's field engineers.
- **Fast-Track Sales:** Executed a joint outreach program that successfully closed initial orders within the first 90 days.

### Results & Impact
- Finalized a **partnership agreement** with a certified industrial reseller.
- Launched comprehensive local product promotions.
- Generated active **sales and invoice completions** within the last 3 months.`,
    long_description_ko: `### 요약 (Executive Summary)
베트남 스마트 제조업 중심의 시장을 공략하기 위해 유수의 자동화 부품 유통사와 신규 파트너십을 맺었습니다. 북부 및 남부 제조업 허브를 동시에 확보할 수 있는 상생 비즈니스 모델을 구상했습니다.

### 주요 실행 전략
- **파트너 파이프라인 개발:** 풍부한 거래처 네트워크와 엔지니어를 보유한 베트남 대리점을 발굴해 비즈니스 프레임워크 조율 및 최종 계약 성사.
- **브랜드 홍보 및 교육 지원:** 베트남어로 구성된 제품 카탈로그 배포, 파트너사 기술 엔지니어 대상 장비 사용 가이드 제공 및 트레이닝 세션 개최.
- **Fast-Track 매출 창출:** 파트너사와 영업망을 공동 활용하는 속성 영업 체계를 가동해 90일 만에 첫 판매 실적 확보.

### 성과 및 결과
- 우수한 현지 공급업체와 **독점 대리계약 준하는 파트너십** 완료.
- 현지 온·오프라인 제조 솔루션 채널 내 제품 노출 개시.
- 최근 **3개월 이내에 신규 매출 발생 및 주문 순증** 실현.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I structured the Vietnam entry as a partnership-first launch, supporting the local distributor with sales materials and training.
- **Challenges & Solutions:** I reduced the friction of a new product launch by giving the partner clear technical messaging and a simple outreach plan.
- **Competitor Analysis:** I watched existing local offerings and made sure our messaging emphasized reliability and partner-led service.
- **Sourcing & Outreach:** I focused on one strong distributor with networks in both northern and southern manufacturing clusters.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 베트남 진출은 현지 대리점과의 협업을 우선으로 구성하고, 파트너가 활용할 수 있는 판매 자료와 교육을 지원했습니다.
- **도전 과제 및 해결:** 신제품 출시 장벽을 낮추기 위해 기술 메시지와 명확한 아웃리치 플랜을 함께 제공했습니다.
- **경쟁사 분석:** 기존 현지 공급사들의 포지셔닝을 살펴보며, 반석이 신뢰성과 파트너 중심 서비스로 차별화될 수 있도록 했습니다.
- **소싱 및 아웃리치:** 북부와 남부 제조 허브에 모두 연결된 강력한 유통 파트너를 중심으로 접근했습니다.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2026",
    tags: ["Channel Management", "Sales Training", "Rapid Market Entry", "APAC B2B"],
    gallery: [
      vietnamBusiness
    ],
    category: "market-entry",
    cover_image: vietnamBusiness,
    order: 6,
    featured: false
  },
  {
    id: "banseok-oem-expansion",
    title_en: "Global Chemical Enterprise OEM Strategic Expansion",
    title_ko: "글로벌 화학 대기업 대상 OEM 전략 다각화",
    description_en: "Managing product line expansion and certification as an OEM supplier for a leading multinational chemical company (in progress).",
    description_ko: "글로벌 다국적 화학 기업과의 협력을 통한 OEM 제조 납품 승인 및 제품 다각화 프로세스 총괄 (진행 중).",
    long_description_en: `### Executive Summary
Leading the product expansion initiative with a major global chemical company. Positioned Banseok as an OEM partner to design and manufacture customized dispensing equipment integrated with the chemical giant's proprietary materials.

### Key Initiatives & Strategy
- **OEM Specification Alignment:** Navigated complex technical validation, quality audits, and safety compliance required by global industrial standards.
- **Documentation & Business Plan:** Authored the joint collaboration business plan, intellectual property protocols, and service level agreements.
- **R&D Liaison:** Acted as the primary business liaison between Banseok's engineering team and the client's material scientists to ensure perfect hardware-chemical integration.

### Results & Impact
- Progressed to the final validation and safety check phase.
- Projected to unlock a **high-volume steady-state revenue channel** upon project completion.
- Significantly elevated Banseok's credibility as a certified OEM partner for global Fortune 500 chemical companies.`,
    long_description_ko: `### 요약 (Executive Summary)
글로벌 시장 영향력을 극대화하기 위해 다국적 화학 대기업과 공동 장비 개발 및 OEM 제조 비즈니스를 주도하고 있습니다. 해당 기업의 특수 정밀 원자재에 최적화된 맞춤형 장비를 반석정밀공업의 설계 역량으로 OEM 납품하는 파트너십입니다.

### 주요 실행 전략
- **OEM 기술 검증 대응:** 다국적 제조사의 높은 품질 보증 가이드라인, 글로벌 안전 인증 대응 및 설비 실사 프로젝트 수행.
- **사업 계획서 및 법무 검토:** 공동 비즈니스 모델 설계, 지식재산권(IP) 협상, 상세 서비스 수준 계약서(SLA) 조율 및 문서화 작업 총괄.
- **연구 개발 중개:** 화학 제조사 소재 과학자 및 반석 연구 부서 간의 중개 커뮤니케이션 조율을 통해 장비 호환 기술 완성도 제고.

### 성과 및 결과
- 제품 양산 전 최종 품질 및 안전 검증 단계 진행 중.
- 계약 최종 완료 시 **지속적이고 안정적인 고정 OEM 매출 확보** 전망.
- 글로벌 유수의 화학 기업 협력을 바탕으로 한 제조 대외 신뢰도 제고.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I managed the OEM project by translating chemical client requirements into practical equipment specifications and validation checklists.
- **Challenges & Solutions:** I balanced rigorous quality expectations with the need for design flexibility, keeping communication tight between engineering and the client team.
- **Competitor Analysis:** I reviewed how other OEM suppliers handled custom integration and positioned Banseok around adaptability and manufacturing discipline.
- **Sourcing & Outreach:** I built the collaboration with the client through regular technical reviews and shared progress updates, rather than one-off proposals.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 화학 기업의 요구를 장비 사양과 검증 체크리스트로 구체화하면서 OEM 프로젝트를 관리했습니다.
- **도전 과제 및 해결:** 높은 품질 기대치와 설계 유연성을 동시에 맞추기 위해 엔지니어링팀과 고객사 간의 소통을 계속 유지했습니다.
- **경쟁사 분석:** 다른 OEM 공급업체들의 통합 접근 방식을 검토하고, 반석을 적응력과 제조 실행력 측면에서 차별화했습니다.
- **소싱 및 아웃리치:** 일회성 제안서가 아니라 정기적인 기술 리뷰와 진행 공유를 통해 고객사와 협력을 쌓았습니다.`,
    client: "Global Chemical Partner",
    role: "Strategic Accounts Manager",
    year: "2025 - 2026",
    tags: ["OEM Partnership", "Technical Compliance", "Product Design", "Strategic Accounts"],
    gallery: [
      henkelBusiness
    ],
    category: "sales",
    cover_image: henkelBusiness,
    order: 4,
    featured: true
  },
  {
    id: "banseok-slovenia",
    title_en: "Slovenia Strategic Channel Partnership",
    title_ko: "슬로베니아 전략 대리점 채널 구축",
    description_en: "Established Banseok's presence in Central Europe by onboarding a key local partner, replicating the partner-led entry model.",
    description_ko: "중부 유럽 교두보 마련을 위한 슬로베니아 단일 전문 대리점 채널 구축 및 현지 자동화 장비 유통 채널 진입.",
    long_description_en: `### Executive Summary
Replicated the successful Southeast Asian partner-led entry model to establish a commercial foothold in Central Europe, selecting Slovenia as the distribution center for the regional automotive and electronics supply chain.

### Key Initiatives & Strategy
- **Single-Partner Strategy:** Identified a highly specialized distributor with existing networks in automotive part assembly factories.
- **GTM Adaptation:** Formulated the business plan tailored to European industrial directives and CE regulations.
- **Promotional Alignment:** Developed localized marketing plans, technical support channels, and joint webinar calendars.

### Results & Impact
- Successfully signed and onboarded **1 primary regional partner**.
- Built localized technical documentation and user guides for Central Europe.
- Generated early sales pipelines in the Central European manufacturing cluster.`,
    long_description_ko: `### 요약 (Executive Summary)
동남아 시장의 유통 대리점 진입 성공 공식을 활용해 중부 유럽의 비즈니스 기반을 다졌습니다. 슬로베니아 현지의 자동차 부품 및 전장품 서플라이 체인을 효과적으로 공략할 수 있는 기술 전문 대리점을 확보했습니다.

### 주요 실행 전략
- **단일 파트너 전략:** 현지 유수의 완성차 1차 협력사들과 오랜 거래 관계를 가진 전문 유통 파트너사 집중 발굴 및 계약 완료.
- **유럽 표준 부합 GTM:** 유럽 CE 인증 규격 조율 및 현지 산업 환경 규제에 맞춘 장비 공급 계획 문서화.
- **세일즈 연계 마케팅:** 중부 유럽 현지 마케팅 채널 공동 운영 및 실시간 기술 지원 프로세스 협의.

### 성과 및 결과
- 중부 유럽 시장을 관장하는 **1개 핵심 유통망 확보**.
- 유럽 표준(CE)에 맞는 장비 보증서 및 기술 매뉴얼 구축.
- 유럽 자동차 제조업 클러스터 내 타겟 프로젝트 발굴 착수.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I approached Slovenia as a regional distribution hub, selecting a partner with strong connections to automotive and electronics assembly lines.
- **Challenges & Solutions:** I addressed local certification and language differences with tailored documentation and regular partner workshops.
- **Competitor Analysis:** I learned from other Central European distributors, then positioned Banseok as a precise, service-oriented alternative.
- **Sourcing & Outreach:** I prioritized a partner already trusted by major factories, rather than trying to build a channel from scratch.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 슬로베니아를 지역 유통 거점으로 보고 자동차 및 전자 조립 라인과 연결된 파트너를 선정했습니다.
- **도전 과제 및 해결:** 현지 인증 및 언어 차이를 극복하기 위해 맞춤형 문서와 정기 파트너 워크숍을 운영했습니다.
- **경쟁사 분석:** 중부 유럽 내 다른 유통사들을 분석하고, 반석을 정밀함과 서비스 중심으로 차별화했습니다.
- **소싱 및 아웃리치:** 채널을 새로 만드는 대신 주요 공장에 신뢰받는 파트너를 우선 확보했습니다.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2025",
    tags: ["Channel Sourcing", "CE Compliance", "Automotive Sector", "Central Europe"],
    gallery: [
      sloveniaBusiness
    ],
    category: "market-entry",
    cover_image: sloveniaBusiness,
    order: 8,
    featured: false
  },
  {
    id: "banseok-spain",
    title_en: "Spain Channel Expansion & Revenue Growth Project",
    title_ko: "스페인 세일즈 채널 다각화 및 매출 신장",
    description_en: "Secured two new partners in Spain, delivering a 23% increase in regional sales revenue within 12 months.",
    description_ko: "스페인 신규 파트너 2개사 확보를 통한 대리점망 다각화 및 1년 내 서유럽 지역 매출액 23% 성장 달성.",
    long_description_en: `### Executive Summary
Expanded Banseok's market share in Southern Europe by establishing relationships with two industrial automation specialists in Spain, leading to a direct boost in regional revenue.

### Key Initiatives & Strategy
- **Dual-Channel Sourcing:** Navigated discussions to onboard two separate partners, one specializing in electronics and the other in industrial adhesives.
- **Sales Materials Adaptation:** Created localized product catalogs and technical datasheets in Spanish.
- **Pipeline Acceleration:** Supported the partners' local campaigns and technical inquiries, accelerating the buyer journey.

### Results & Impact
- Secured **2 new distribution agreements** in Spain.
- Achieved **23% sales growth** in the Spanish market within the first 12 months.
- Elevated Banseok's presence in the Iberian Peninsula industrial sector.`,
    long_description_ko: `### 요약 (Executive Summary)
남유럽 제조 공장 설비 시장에서의 점유율 확대를 위해 스페인 현지의 서로 다른 강점을 가진 유통 파트너사 2곳을 새롭게 온보딩하여 가시적인 매출 신장을 이끌어냈습니다.

### 주요 실행 전략
- **이원화 대리점망 구축:** 전자 부품 정밀 코팅 분야 전문 파트너와 일반 산업용 수지 디스펜싱 분야 전문 파트너 2곳을 발굴해 세분화된 대리점망 형성.
- **마케팅 현지화:** 스페인어로 기술 사양 문서 및 활용 가이드북을 제작해 파트너사들의 초기 영업 설득력 제고.
- **세일즈 서포트:** 파트너사 고객 문의 실시간 기술 지원 프로세스 제공 및 신속 제품 견적 시스템 조율.

### 성과 및 결과
- 다른 산업 세그먼트를 공략할 **스페인 현지 파트너 대리점 2개사 구축**.
- 신규 채널 확보 후 **1년 이내 현지 매출 23% 순증**.
- 이베리아반도 산업 자동화 시장 내 브랜드 인지도 확립.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I built Spain’s entry around two complementary partners, one for electronics and one for industrial adhesives.
- **Challenges & Solutions:** I simplified product messaging and created Spanish-language technical collateral for each partner’s customers.
- **Competitor Analysis:** I compared local channel strengths and made sure Banseok’s value was clear in terms of quality and partner responsiveness.
- **Sourcing & Outreach:** I supported partner campaigns directly and used shared customer stories to speed early adoption.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 스페인 시장에는 전자 부품과 산업용 접착제 두 분야를 각각 담당하는 보완적 파트너사를 중심으로 진입했습니다.
- **도전 과제 및 해결:** 제품 메시지를 단순화하고 각 파트너 고객용 스페인어 기술 자료를 제작했습니다.
- **경쟁사 분석:** 현지 채널의 강점을 비교하며, 반석의 품질과 파트너 대응력을 명확하게 전달했습니다.
- **소싱 및 아웃리치:** 파트너 캠페인을 직접 지원하고 실제 고객 사례를 함께 공유해 초기 도입을 가속화했습니다.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2024 - 2025",
    tags: ["Channel Optimization", "Spanish Translation", "Sales Acceleration", "Southern Europe"],
    gallery: [
      spainBusiness
    ],
    category: "sales",
    cover_image: spainBusiness,
    order: 3,
    featured: false
  },
  {
    id: "banseok-turkiye",
    title_en: "Türkiye Business Founding & Competitor Strategy",
    title_ko: "튀르키예 신규 사업 개척 및 시장 정착",
    description_en: "Founded Banseok's business in Türkiye, overcoming local competitor pricing to deliver 100% sales growth.",
    description_ko: "튀르키예 신규 비즈니스 법률·세무·유통망 기반 설계, 현지 제조사와의 경쟁 구도를 극복하며 매출 100% 성장(2배) 달성.",
    long_description_en: `### Executive Summary
Fully founded Banseok's business model in Türkiye in 2025-2026. Handled the complete setup including competitor analysis, pricing models, logistics routes, and distribution frameworks. Despite intense local machinery options, drove a 100% increase in sales.

### Key Initiatives & Strategy
- **Business Infrastructure Sourcing:** Drafted market-entry contracts, imported compliance documentation, and resolved localized trade barrier challenges.
- **Competitive Defense Strategy:** Designed a comprehensive strategy positioning Banseok as a premium yet cost-effective alternative to expensive European brands and low-quality domestic options.
- **Intensive Partner Support:** Provided ongoing technical know-how, product variations, and promotional support to Türkiye partners.

### Results & Impact
- Completed the business entry framework for Türkiye in 2025-2026.
- Delivered a **100% growth (doubling) in market sales volume**.
- Successfully secured repeat orders from local manufacturers in the appliance and automotive industries.`,
    long_description_ko: `### 요약 (Executive Summary)
2025-2026년 튀르키예 시장에서의 비즈니스 기틀을 백지상태에서 설계했습니다. 현지 경쟁 분석, 수출입 무역 구조 세팅, 최적 유통 채널 선정을 주도했으며, 터키 국내외 저가 장비 제조사들과의 치열한 경쟁 구도 속에서도 세일즈를 100% 성장시켰습니다.

### 주요 실행 전략
- **비즈니스 인프라 설계:** 현지 세법 및 통관 요건 분석에 기반한 수입 절차 정립, 현지 바이어 특화 비즈니스 계약서 조율.
- **경쟁 대응 포지셔닝:** 고가 유럽산 브랜드와 저가 터키 로컬 장비 사이에서 '고성능·합리적 가격'의 포지셔닝을 정밀하게 타겟팅하여 어필.
- **전략적 리셀러 파트너십:** 현지 유통 파트너사에게 정밀 제어 노하우 전수 교육 및 커스텀 사양(Product Variation) 신속 대응.

### 성과 및 결과
- 2025-2026 튀르키예 제조업 시장 진입 및 사업 기반 확보 완료.
- 터키 시장 내 **매출 100% 신장(전년 대비 2배 성장)** 실현.
- 가전제품 및 자동차 부품 분야 튀르키예 유수 제조 기업 장기 계약 확보.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I set the Türkiye business up by aligning pricing models and logistics plans with local manufacturing realities.
- **Challenges & Solutions:** I faced strong local competition and kept the approach practical by emphasizing product quality and aftercare service.
- **Competitor Analysis:** I studied Turkish machinery suppliers and positioned Banseok as a higher-spec option that still offered reasonable lead times.
- **Sourcing & Outreach:** I worked with resellers who had deep access to appliance and auto manufacturers, rather than searching for broad but shallow channels.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 튀르키예 사업은 현지 제조 현실에 맞춘 가격 모델과 물류 계획을 먼저 정리하며 시작했습니다.
- **도전 과제 및 해결:** 강한 현지 경쟁을 고려해, 제품 품질과 사후 지원을 실용적으로 강조했습니다.
- **경쟁사 분석:** 터키 기계 공급사를 분석하고, 반석을 합리적인 납기와 고성능으로 차별화했습니다.
- **소싱 및 아웃리치:** 폭넓지만 얕은 채널 대신 가전과 자동차 제조사에 깊이 연결된 리셀러를 중심으로 협업했습니다.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2025 - 2026",
    tags: ["Business Development", "Competitor Defense", "Trade Compliance", "Middle East & Europe"],
    gallery: [
      turkeyEntry
    ],
    category: "sales",
    cover_image: turkeyEntry,
    order: 2,
    featured: true
  },
  {
    id: "banseok-poland",
    title_en: "Poland Market Entry & Automotive Pipeline Development",
    title_ko: "폴란드 시장 진입 및 자동차 산업 파이프라인 개발",
    description_en: "Developing go-to-market strategy for Poland's automotive and battery manufacturing hub, including market sizing and preliminary distributor discussions.",
    description_ko: "폴란드 자동차 및 배터리 제조 허브 대상 GTM 전략 수립, 시장 규모 산정 및 유통사 초기 협상 진행.",
    long_description_en: `### Executive Summary
Developing a market entry pipeline for Poland, a critical automotive and battery manufacturing hub in Central Europe. Conducted comprehensive market analysis, compliance documentation, and initiated discussions with regional factory integration firms.

### Key Initiatives & Strategy
- **Market Sizing & Compliance:** Prepared business analysis documentation highlighting Polish compliance requirements, logistics nodes, and tax implications for industrial equipment.
- **Preliminary Discussions:** Initialized discussions with Polish factory integration firms and manufacturing machinery distributors in the automotive sector.
- **B2B Localization Plan:** Formulated content marketing and localized catalog adaptations tailored to Polish auto-parts manufacturers.

### Results & Impact
- Completed comprehensive GTM business plan for the Polish market.
- Established early-stage contact with **2+ potential distribution channels**.
- Positioned Banseok for rapid commercial launch as Polish battery and automotive factories expand.`,
    long_description_ko: `### 요약 (Executive Summary)
중부 유럽의 핵심 자동차 및 배터리 제조 허브인 폴란드 시장 진출을 위한 비즈니스 파이프라인을 구축하고 있습니다. 포괄적인 시장 분석, 규제 준비 문서화, 현지 공장 인테그레이터와의 초기 협상을 진행했습니다.

### 주요 실행 전략
- **시장 규모 산정 및 규제 조사:** 폴란드 내 산업 장비 대상 규정 준비, 물류 노드, 세금 영향 분석 포함 비즈니스 분석 보고서 작성.
- **초기 채널 파트너 협상:** 폴란드 공장 라인 전문 인테그레이터 및 자동차 분야 설비 대리점들과 초기 사업 미팅 개시.
- **B2B 현지화 마케팅 기획:** 폴란드 자동차 부품 제조 공장에 맞춘 콘텐츠 마케팅 및 현지화 카탈로그 기획.

### 성과 및 결과
- 폴란드 시장 대상 포괄적 GTM 사업 계획 완료.
- 현지 **2개 이상의 잠재 유통 채널**과 초기 단계 접촉 확립.
- 폴란드 배터리 및 자동차 공장 확장에 따른 신속한 상업 런칭 포지셔닝.`,
    strategy_en: `### Strategy & Implementation
To establish a viable commercial presence in Poland, a data-driven market entry blueprint was executed:

- **Implementation Method:** Mapped Polish automotive and lithium-ion battery production hubs, aligning Banseok's dispensing solutions with regional automation needs.
- **Overcoming Challenges:** Addressed Polish trade compliance rules, EU environmental standards, and cross-border logistics within the European Union.
- **Competitor Defense:** Analyzed local machinery distributors to highlight our faster lead times and customization flexibility as key differentiators.
- **Sourcing Strategy:** Initiated targeted direct outreach to key Polish automotive suppliers and battery factory integration firms.`,
    strategy_ko: `### 시장 진입 전략 및 실행안
폴란드 시장에서 실질적인 상업적 입지를 다지기 위해 데이터 기반의 시장 진입 전략을 이행했습니다.

- **실행 방안:** 폴란드 자동차 및 리튬이온 배터리 생산 허브를 매핑하고, 반석의 디스펜싱 장비 사양을 지역별 자동화 니즈에 정밀 매칭.
- **도전 과제 해결:** 폴란드 통관 규정, EU 환경 표준, 유럽 연합 내 국경 간 물류 문제를 면밀히 검토하고 조율.
- **경쟁 우위 포지셔닝:** 현지 설비 공급사들의 서비스 주기와 기술 사양을 분석해, 반석의 장점인 '빠른 납기'와 '커스텀 유연성'을 소구점으로 활용.
- **파트너 확보 경로:** 폴란드 주요 자동차 공급업체 및 배터리 공장 엔지니어링 기업을 대상으로 타겟팅된 다이렉트 컨택 및 비즈니스 미팅 주선.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2025 - 2026",
    tags: ["Market Entry", "Automotive Sector", "Pipeline Development", "Central Europe"],
    gallery: [
      "src/assets/poland-business.webp"
    ],
    category: "market-entry",
    cover_image: "src/assets/poland-business.webp",
    order: 9,
    featured: false
  },
  {
    id: "banseok-hungary",
    title_en: "Hungary Market Entry & Battery Manufacturing Pipeline",
    title_ko: "헝가리 시장 진입 및 배터리 제조 파이프라인 개발",
    description_en: "Establishing market entry strategy for Hungary's growing battery manufacturing sector, with focus on compliance and partner identification.",
    description_ko: "헝가리 성장하는 배터리 제조 분야 대상 시장 진입 전략 수립, 규제 준비 및 파트너 식별에 집중.",
    long_description_en: `### Executive Summary
Developing a market entry pipeline for Hungary, a rapidly growing battery manufacturing hub in Eastern Europe. Focused on compliance analysis, partner identification, and preliminary business discussions with local integration firms.

### Key Initiatives & Strategy
- **Market Sizing & Compliance:** Analyzed Hungarian regulatory requirements, tax structures, and logistics infrastructure for industrial equipment import.
- **Preliminary Discussions:** Initiated contact with Hungarian battery factory integration specialists and machinery distributors.
- **B2B Localization Plan:** Developed preliminary marketing materials and technical documentation adapted for Hungarian manufacturing clients.

### Results & Impact
- Completed market analysis and compliance documentation for Hungary.
- Established initial contact with **1-2 potential distribution partners**.
- Positioned Banseok for entry into Hungary's expanding battery manufacturing ecosystem.`,
    long_description_ko: `### 요약 (Executive Summary)
동유럽의 급성장하는 배터리 제조 허브인 헝가리 시장 진출을 위한 비즈니스 파이프라인을 구축하고 있습니다. 규제 분석, 파트너 식별, 현지 인테그레이션 기업과의 초기 비즈니스 협상에 집중했습니다.

### 주요 실행 전략
- **시장 규모 산정 및 규제 조사:** 헝가리 규제 요건, 세금 구조, 산업 장비 수입 대상 물류 인프라 분석.
- **초기 채널 파트너 협상:** 헝가리 배터리 공장 인테그레이션 전문가 및 설비 유통사와 초기 접촉 개시.
- **B2B 현지화 마케팅 기획:** 헝가리 제조 클라이언트에 맞춘 예비 마케팅 자료 및 기술 문서 개발.

### 성과 및 결과
- 헝가리 시장 분석 및 규제 준비 문서 완료.
- 현지 **1-2개 잠재 유통 파트너**와 초기 접촉 확립.
- 헝가리 확장 중인 배터리 제조 생태계 진입을 위한 반석 포지셔닝.`,
    strategy_en: `### Strategy & Implementation
To establish a commercial presence in Hungary's battery manufacturing sector, a targeted market entry approach was executed:

- **Implementation Method:** Mapped Hungarian battery production facilities and aligned Banseok's dispensing solutions with local automation requirements.
- **Overcoming Challenges:** Addressed Hungarian trade regulations, EU compliance standards, and regional logistics considerations.
- **Competitor Defense:** Evaluated local equipment suppliers to emphasize Banseok's technical advantages and responsive service.
- **Sourcing Strategy:** Focused outreach on Hungarian battery manufacturers and their integration partners.`,
    strategy_ko: `### 시장 진입 전략 및 실행안
헝가리 배터리 제조 분야에서 상업적 입지를 확보하기 위해 타겟팅된 시장 진입 접근 방식을 이행했습니다.

- **실행 방안:** 헝가리 배터리 생산 시설을 매핑하고 반석의 디스펜싱 장비를 현지 자동화 요건에 정렬.
- **도전 과제 해결:** 헝가리 통관 규정, EU 준수 표준, 지역 물류 고려사항을 해결.
- **경쟁 우위 포지셔닝:** 현지 장비 공급사를 평가하여 반석의 기술적 우위와 반응형 서비스를 강조.
- **파트너 확보 경로:** 헝가리 배터리 제조사 및 인테그레이션 파트너에 집중된 아웃리치.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2025 - 2026",
    tags: ["Market Entry", "Battery Manufacturing", "Pipeline Development", "Eastern Europe"],
    gallery: [
      "src/assets/hungary-business.jpg"
    ],
    category: "market-entry",
    cover_image: "src/assets/hungary-business.jpg",
    order: 10,
    featured: false
  },
  {
    id: "banseok-mexico",
    title_en: "Mexico Market Entry & Manufacturing Hub Pipeline",
    title_ko: "멕시코 시장 진입 및 제조 허브 파이프라인 개발",
    description_en: "Developing market entry strategy for Mexico's automotive manufacturing sector, including compliance analysis and preliminary partner discussions.",
    description_ko: "멕시코 자동차 제조 분야 대상 시장 진입 전략 수립, 규제 분석 및 파트너 초기 협상 진행.",
    long_description_en: `### Executive Summary
Developing a market entry pipeline for Mexico, a key automotive manufacturing hub in Latin America. Conducted market analysis, compliance documentation, and initiated discussions with regional machinery distributors.

### Key Initiatives & Strategy
- **Market Sizing & Compliance:** Prepared comprehensive analysis of Mexican trade regulations, tax implications, and logistics infrastructure for industrial equipment.
- **Preliminary Discussions:** Initialized contact with Mexican factory integration firms and automotive machinery distributors.
- **B2B Localization Plan:** Formulated marketing strategy and localized technical documentation for Mexican auto-parts manufacturers.

### Results & Impact
- Completed GTM business plan for the Mexican market.
- Established early-stage contact with **2+ potential distribution channels**.
- Positioned Banseok for entry into Mexico's expanding automotive manufacturing ecosystem.`,
    long_description_ko: `### 요약 (Executive Summary)
라틴아메리카의 핵심 자동차 제조 허브인 멕시코 시장 진출을 위한 비즈니스 파이프라인을 구축하고 있습니다. 시장 분석, 규제 준비 문서화, 현지 설비 유통사와의 초기 협상을 진행했습니다.

### 주요 실행 전략
- **시장 규모 산정 및 규제 조사:** 멕시코 통관 규정, 세금 영향, 산업 장비 대상 물류 인프라 포괄적 분석.
- **초기 채널 파트너 협상:** 멕시코 공장 인테그레이션 기업 및 자동차 설비 유통사와 초기 접촉 개시.
- **B2B 현지화 마케팅 기획:** 멕시코 자동차 부품 제조사 대상 마케팅 전략 및 현지화 기술 문서 기획.

### 성과 및 결과
- 멕시코 시장 대상 GTM 사업 계획 완료.
- 현지 **2개 이상의 잠재 유통 채널**과 초기 단계 접촉 확립.
- 멕시코 확장 중인 자동차 제조 생태계 진입을 위한 반석 포지셔닝.`,
    strategy_en: `### Strategy & Implementation
To establish a viable commercial presence in Mexico, a targeted market entry strategy was executed:

- **Implementation Method:** Mapped Mexican automotive manufacturing hubs and aligned Banseok's dispensing solutions with regional automation requirements.
- **Overcoming Challenges:** Addressed Mexican trade compliance rules, environmental standards, and cross-border logistics considerations.
- **Competitor Defense:** Analyzed local machinery distributors to highlight Banseok's faster delivery times and technical support advantages.
- **Sourcing Strategy:** Initiated targeted outreach to Mexican automotive suppliers and factory integration firms.`,
    strategy_ko: `### 시장 진입 전략 및 실행안
멕시코 시장에서 실질적인 상업적 입지를 다지기 위해 타겟팅된 시장 진입 전략을 이행했습니다.

- **실행 방안:** 멕시코 자동차 제조 허브를 매핑하고 반석의 디스펜싱 장비를 지역별 자동화 요건에 정렬.
- **도전 과제 해결:** 멕시코 통관 규정, 환경 표준, 국경 간 물류 고려사항을 해결.
- **경쟁 우위 포지셔닝:** 현지 설비 유통사를 분석하여 반석의 빠른 납기와 기술 지원 우위를 강조.
- **파트너 확보 경로:** 멕시코 자동차 공급업체 및 공장 인테그레이션 기업에 집중된 아웃리치.`,
    client: "Banseok Precision",
    role: "Global Business Development Manager",
    year: "2025 - 2026",
    tags: ["Market Entry", "Automotive Sector", "Pipeline Development", "Latin America"],
    gallery: [
      mexicoBusiness
    ],
    category: "market-entry",
    cover_image: mexicoBusiness,
    order: 11,
    featured: false
  },

  // --- Marketing: Inha University Video & SNS Marketing ---
  {
    id: "inha-vlog-interviews",
    title_en: "International Student Life Vlogs & Cross-Cultural Interviews",
    title_ko: "외국인 유학생 캠퍼스 라이프 브이로그 및 인터뷰 제작",
    description_en: "Produced engaging vlogs and interviews featuring Western, Asian, and European students to showcase Inha's diverse campus environment.",
    description_ko: "유럽, 미주 및 아시아 지역 유학생들을 인터뷰하고 일상 브이로그로 연출하여 인하대학교의 다문화적 캠퍼스 매력 전파.",
    long_description_en: `### Executive Summary
Coordinated and directed high-concept vlogs and student testimonial interviews targeting prospective applicants from Europe, North America, and other global regions. By capturing the real daily experiences of international students at Inha University, established relatable marketing assets that broke cultural barriers and drove interest.

### Key Initiatives & Strategy
- **Video Concept Selection:** Structured casual, lifestyle-focused video formats to shift away from formal corporate university advertising.
- **Casting & Translation:** Recruited active international student ambassadors and managed multi-lingual subtitles (English, Korean, Russian).
- **Social Media Distribution:** Tailored video segments for YouTube Shorts and Instagram Reels to maximize algorithmic reach.

### Results & Impact
- Produced **5+ core student story videos** generating high engagement from target regions.
- Boosted digital engagement and community inquiries by **35%** regarding campus housing and student life.
- Established a repeatable template for peer-to-peer student recruiting.`,
    long_description_ko: `### 요약 (Executive Summary)
유럽, 미주 및 글로벌 타겟 예비 유학생들을 유치하기 위해 캐주얼한 일상 브이로그와 인터뷰 영상을 기획 및 제작했습니다. 인하대학교 외국인 유학생의 실제 학업 환경과 한국 일상 모습을 카메라에 생생히 담아 친근감 있는 마케팅 소재를 마련했습니다.

### 주요 실행 전략
- **콘셉트 기획:** 대학의 딱딱한 홍보 방식을 벗어나 친근한 '피어 투 피어(peer-to-peer)' 라이프스타일 포맷 브이로그 설정.
- **출연진 캐스팅 및 자막 처리:** 서구권 및 아시아 학생 대사 발굴 및 3개 국어(한국어, 영어, 러시아어) 자막 연출.
- **숏폼 채널 최적화:** 모바일 네이티브 예비 유학생층 공략을 위해 유튜브 쇼츠 및 인스타그램 릴스 맞춤형 9:16 비디오 재편집.

### 성과 및 결과
- 해외 예비 학생들의 공감을 불러일으키는 **5편의 핵심 인물 인터뷰 시리즈** 제작 완료.
- 유학생 커뮤니티 내 대학 생활 및 장학제도 관련 문의 건수 **35% 신장**.
- 유학생 중심 바이럴 콘텐츠 제작의 가이드라인 수립.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I chose a relaxed, student-led format so each vlog felt like a real campus story rather than a polished promotion.
- **Challenges & Solutions:** I kept the interviews simple and honest, which helped overcome the usual skepticism of international applicants.
- **Competitor Analysis:** I avoided comparing Inha to other universities and instead focused on what made the student experience real and relatable.
- **Sourcing & Outreach:** I selected peers from different regions and used the videos as shareable content for recruitment channels and international student groups.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 각 브이로그를 너무 광고처럼 만들지 않고 학생이 직접 들려주는 캠퍼스 일상으로 구성했습니다.
- **도전 과제 및 해결:** 해외 지원자들의 일반적인 의심을 줄이기 위해 인터뷰를 솔직하고 편안한 분위기로 유지했습니다.
- **경쟁사 분석:** 다른 대학과 비교하기보다 인하대학교의 실제 학생 경험을 진솔하게 보여주는 데 집중했습니다.
- **소싱 및 아웃리치:** 다양한 지역 출신 학생을 섭외하고, 콘텐츠를 유학생 커뮤니티 및 입학 채널에 쉽게 공유할 수 있게 만들었습니다.`,
    client: "Inha University",
    role: "Marketing Assistant & Content Creator",
    year: "2018 - 2020",
    tags: ["Video Production", "Social Media", "Student Recruitment", "Vlog Production"],
    gallery: [
      sloveniaBusiness
    ],
    category: "content",
    cover_image: sloveniaBusiness,
    order: 20,
    featured: false
  },
  {
    id: "inha-virtual-tour",
    title_en: "Interactive Virtual Campus Experience Initiative",
    title_ko: "예비 유학생 대상 인터랙티브 캠퍼스 버추얼 투어",
    description_en: "Designed and distributed video tours of Inha University campus and facilities to engage potential international students.",
    description_ko: "인하대학교의 우수 학업 시설 및 캠퍼스 곳곳을 둘러보는 영어 가이드 투어 비디오 기획 및 바이럴 캠페인 전개.",
    long_description_en: `### Executive Summary
Created an digital campus guide tour specifically for prospective international applicants unable to visit Korea before applying. Combined campus sightseeing with interviews highlighting research labs, libraries, and international support facilities.

### Key Initiatives & Strategy
- **Resource Slicing:** Created bite-sized campus spotlight videos focusing on dorms, cafeteria food, and engineering labs.
- **Narrative Directing:** Leveraged foreign student hosts to present facilities, offering a comfortable and familiar tone for viewers.
- **Email & Web Funnels:** Integrated video links into response letters to international applicants.

### Results & Impact
- Designed a comprehensive digital tour assets package.
- Generated over **45,000+ organic views** across international university channels.
- Contributed to a measurable increase in overall application conversion rates.`,
    long_description_ko: `### 요약 (Executive Summary)
한국 방문 기회가 없는 해외 예비 유학생들을 위해 캠퍼스의 핵심 시설을 간접 체험할 수 있는 비디오 가이드 투어 프로젝트를 기획 및 집행했습니다. 도서관, 기숙사, 첨단 연구 공간을 학생의 눈높이에서 생동감 있게 투어하는 구조입니다.

### 주요 실행 전략
- **시설별 하이라이트 구성:** 기숙사 룸 투어, 학생식당 먹방, 공학 실험실 등을 숏폼 및 롱폼 맞춤형 카테고리로 나누어 기획.
- **유학생 호스트 캐스팅:** 서구권 출신 학생을 리드 진행자로 배정하여 해외 시청자들에게 정서적 친근감과 신뢰도 부여.
- **메일링 및 웹 퍼널 연계:** 외국인 신입학 지원서 수신 이메일 및 글로벌 공식 홈페이지 메인 화면에 영상 링크 삽입.

### 성과 및 결과
- 종합 캠퍼스 디지털 자산 및 영상 라이브러리 구축 완료.
- 해외 홍보 전용 채널 통합 **4만 5천 회 이상의 자연 조회수** 획득.
- 지원 문의에서 실제 신입학 지원서 접수로의 이행률 개선에 기여.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I designed the virtual tour with short, focused segments so viewers could feel the campus without being overwhelmed.
- **Challenges & Solutions:** I translated campus features into practical benefits and used student presenters to keep the tone friendly.
- **Competitor Analysis:** I made sure the tour was more experiential than a brochure-style campus video.
- **Sourcing & Outreach:** I linked the videos into international applicant communications and web pages to reach students who could not visit in person.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 캠퍼스 투어를 짧고 핵심적인 장면들로 구성해, 시청자가 과도하게 부담되지 않도록 했습니다.
- **도전 과제 및 해결:** 캠퍼스 시설을 실용적인 이점으로 설명하고, 학생 진행자를 활용해 친숙한 분위기를 유지했습니다.
- **경쟁사 분석:** 브로슈어형 캠퍼스 영상과 달리 체험형으로 느껴지도록 연출했습니다.
- **소싱 및 아웃리치:** 해외 지원자 커뮤니케이션과 웹 페이지에 영상 링크를 연결해 직접 방문이 어려운 학생들에게 도달했습니다.`,
    client: "Inha University",
    role: "Marketing Assistant & Video Director",
    year: "2019",
    tags: ["Campus Marketing", "Inbound Strategy", "English Guiding", "Admissions Funnel"],
    gallery: [
      "src/assets/campus.webp"
    ],
    category: "content",
    cover_image: "src/assets/campus.webp",
    order: 21,
    featured: false
  },
  {
    id: "inha-sns-growth",
    title_en: "Global SNS Channel Management & Community Strategy",
    title_ko: "인하대 글로벌 SNS 채널 운영 및 커뮤니티 확대",
    description_en: "Managed international social media channels, producing daily creative content that drove significant growth in student followers.",
    description_ko: "외국인 전용 소셜 미디어 플랫폼을 관리하며 일상 밀착형 크리에이티브 콘텐츠 발행 및 해외 팔로워 커뮤니티 확장.",
    long_description_en: `### Executive Summary
Handled the development and content production for Inha University's global social media accounts. Focused on boosting follower counts and engagement among potential applicants and foreign alumni.

### Key Initiatives & Strategy
- **Content Pillar Development:** Scheduled weekly themes including "Korean Culture Quick Tips", "Scholarship Spotlights", and "Foreign Alumni Success Stories".
- **Visual Formatting:** Replaced static text announcements with high-end graphic design templates, animations, and short video clips.
- **Direct QA Management:** Established a rapid-response system for managing questions received via DMs and comment sections.

### Results & Impact
- Expanded the international student social community significantly.
- Achieved a **50% increase in monthly engagement rate** (likes, shares, comments).
- Lowered the average response time for applicant inquiries from 48 hours to under 6 hours.`,
    long_description_ko: `### 요약 (Executive Summary)
인하대학교의 해외 예비 유학생 및 외국인 동문 대상 공식 소셜 미디어 채널의 콘텐츠 전략과 운영을 총괄했습니다. 비주얼 중심의 콘텐츠 기획을 통해 소통 빈도를 높이고 팔로워 기반을 다졌습니다.

### 주요 실행 전략
- **콘텐츠 정기 시리즈 편성:** 한국어 한마디 배움 코너, 유학생 장학금 꿀팁, 글로벌 동문 취업 성공기 등 고정 카테고리 구성.
- **비주얼 템플릿 도입:** 단순 텍스트 공지를 가시성 높은 일러스트 카드뉴스, 미니 비디오 컷, 모션 그래픽 템플릿으로 변환.
- **소셜 소통 대응 체계화:** 댓글 및 다이렉트 메시지(DM)를 통한 외국인 지원자들의 실시간 질문에 대응하는 신속 답변 매뉴얼 작성.

### 성과 및 결과
- 해외 거주 학생 및 재학생을 포괄하는 소셜 팔로워층의 점진적 확대.
- 채널 월간 활성 반응률(좋아요, 공유 등) **전년 대비 50% 향상**.
- 입학 절차 및 학교 정보 답변 대기시간을 48시간에서 **6시간 이내로 획기적 단축**.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I structured the channel around weekly themes and visual templates so the audience always knew what to expect.
- **Challenges & Solutions:** I replaced stale announcements with engaging posts and made response handling part of the content plan.
- **Competitor Analysis:** I watched other university SNS accounts and focused on stories that felt more immediate and student-centered.
- **Sourcing & Outreach:** I built a quick reply workflow and promoted the most useful posts through international student groups.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 주간 테마와 시각 템플릿을 도입해 채널의 일관성과 예측 가능성을 높였습니다.
- **도전 과제 및 해결:** 단조로운 공지형 게시물을 재미있게 바꾸고, 반응 관리를 콘텐츠 플랜의 일부로 포함했습니다.
- **경쟁사 분석:** 다른 대학 SNS를 참고해 더 즉각적이고 학생 중심적인 이야기에 집중했습니다.
- **소싱 및 아웃리치:** 빠른 응답 체계를 구축하고, 가장 반응이 좋은 자료를 국제 학생 커뮤니티에 공유했습니다.`,
    client: "Inha University",
    role: "SNS Channel Strategist & Designer",
    year: "2018 - 2020",
    tags: ["SNS Management", "Community Growth", "Graphic Design", "Content Operations"],
    gallery: [
      inhaUnisns
    ],
    category: "content",
    cover_image: inhaUnisns,
    order: 22,
    featured: false
  },
  {
    id: "inha-admissions-promo",
    title_en: "International Student Testimonial Campaign",
    title_ko: "외국인 유학생 합격 후기 및 학업 우수사례 캠페인",
    description_en: "Produced video interviews with successful graduates working in Korea to build trust with overseas parents and students.",
    description_ko: "국내 대기업 및 글로벌 IT 기업 취업에 성공한 외국인 선배 유학생들의 취업 성공 패키지 인터뷰 비디오 제작.",
    long_description_en: `### Executive Summary
Engineered an admissions promotion campaign focusing on graduates who successfully entered the Korean and global labor market after graduating from Inha. Designed to provide concrete career proof-points to prospective students and their parents.

### Key Initiatives & Strategy
- **Success Tracking:** Sourced alumni working in Seoul in engineering, finance, and marketing fields.
- **Video Editing & Visual Styling:** Highlighted real office locations, campus memories, and practical tips on acquiring the job.
- **Bilingual Subtitles:** Included dual English and Korean subtitles to appeal to both international students and university stakeholders.

### Results & Impact
- Completed **3 distinct alumni documentary video shorts**.
- Widely used by admissions counselors during global offline recruiting trips.
- Received outstanding feedback from target high school advisory departments in CIS and Southeast Asian markets.`,
    long_description_ko: `### 요약 (Executive Summary)
인하대 졸업 후 국내 대기업 및 글로벌 기업 취업에 성공한 우수 동문들의 커리어 스토리를 담은 비디오 캠페인을 기획·제작했습니다. 실제 취업 결과라는 강력한 증거를 제공해 해외 학부모와 지원자들에게 높은 신뢰를 전달했습니다.

### 주요 실행 전략
- **동문 섭외 및 인터뷰:** 엔지니어링, IT 개발, 글로벌 세일즈 등 전문 분야에서 자리 잡은 외국인 졸업생 추적 섭외.
- **영상 스토리라인 구성:** 졸업생들의 출퇴근 풍경, 대학 재학 시 커리어 센터 활용법, 입사 준비 팁 등을 스토리텔링 형식으로 연출.
- **2개 국어 자막 편성:** 유학생 본인 외 한국인 교직원 및 학부모도 직관적으로 파악할 수 있도록 국·영문 혼용 고품질 자막 도입.

### 성과 및 결과
- 졸업생 스토리 다큐멘터리 영상 **3편** 제작 및 라이브 배포 완료.
- 글로벌 입학 설명회 오프라인 설명 보조 수단으로 지속 채택.
- 유치 비중이 큰 CIS 및 동남아 권역 진학 지도 담당자들로부터 높은 소구력 확인.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I framed alumni success stories around real career outcomes, not just school achievements.
- **Challenges & Solutions:** I kept the videos modest and authentic so they would feel believable to families overseas.
- **Competitor Analysis:** I avoided flashy claims and relied on concrete job examples instead of generic slogans.
- **Sourcing & Outreach:** I made the videos available to admissions counselors and used them in targeted recruitment events abroad.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 동문 성공 스토리를 단순한 학교 홍보가 아니라 실제 진로 결과 중심으로 구성했습니다.
- **도전 과제 및 해결:** 해외 가족들이 믿을 수 있도록 과장 없이 진솔하게 연출했습니다.
- **경쟁사 분석:** 화려한 문구 대신 구체적인 취업 사례에 집중해 신뢰도를 높였습니다.
- **소싱 및 아웃리치:** 입학 상담사와 공유하고 해외 유학 박람회 등 맞춤형 모집 행사에 활용했습니다.`,
    client: "Inha University",
    role: "Creative Producer",
    year: "2020",
    tags: ["Testimonial Campaign", "Alumni Marketing", "Bilingual Production", "Brand Trust"],
    gallery: [
      admissionImg
    ],
    category: "content",
    cover_image: admissionImg,
    order: 23,
    featured: false
  },
  {
    id: "inha-orientation-guide",
    title_en: "Multilingual Student Orientation Video Guide Series",
    title_ko: "다국어 신입 유학생 오리엔테이션 비디오 가이드 제작",
    description_en: "Created useful video guides detailing housing, healthcare, and immigration procedures to support international student onboarding.",
    description_ko: "수강신청, 기숙사 생활 규정, 건강보험 가입 등 유학생 전용 실무 절차를 쉽고 친절하게 알려주는 모션그래픽 가이드 영상물 제작.",
    long_description_en: `### Executive Summary
Produced a series of step-by-step visual guide videos aimed at easing the onboarding path for newly admitted international students. Streamlined complicated processes like immigration card setups and course registration into clear screen recordings and animation guides.

### Key Initiatives & Strategy
- **Information Architecture:** Analyzed common problems reported by foreign students, selecting the top 5 most confusing topics.
- **Animation and Voiceover:** Integrated screen captures, text overlays, and multi-lingual voiceovers for step-by-step walkthroughs.
- **Institutional Integration:** Embedded the guides directly into the international office's official onboarding materials.

### Results & Impact
- Released **5 comprehensive onboarding guide videos**.
- Reduced physical administrative questions during orientation week by **40%**.
- Received positive ratings from the student services division for operational support.`,
    long_description_ko: `### 요약 (Executive Summary)
신입학 외국인 유학생들이 입국 후 겪는 행정적 어려움을 해소하기 위해 실무 중심의 다국어 오리엔테이션 비디오 가이드를 제작했습니다. 비자 신청, 건강보험 가입, 수강신청 등 까다로운 절차를 시각적으로 쉽게 축약했습니다.

### 주요 실행 전략
- **핵심 유저 페인포인트 분류:** 외국인 학생 지원팀 접수 민원 목록 분석을 통해 가장 질문이 잦은 5개 대분류 주제 선정.
- **시각화 및 자막 제작:** 실제 수강신청 웹사이트 화면 녹화본 위에 가이드 자막 및 다국어 안내 더빙 삽입.
- **행정 부서 협업:** 신입생 OT 정식 배포 자료집 및 이메일 웰컴 팩에 해당 영상 라이브러리 링크 기본 탑재.

### 성과 및 결과
- 단계별 절차 안내를 아우르는 **5종의 실무 가이드 비디오 세트** 배포 완료.
- 학기 초 외국인 지원 부서의 단순 행정 문의 및 오프라인 대기시간 **40% 감소**.
- 신입 유학생 행정 프로세스 디지털 전환 우수 협업 사례 선정.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I chose the most confusing onboarding topics and turned them into visual step-by-step guides.
- **Challenges & Solutions:** I kept the language simple and added screenshots, because process details are easy to miss.
- **Competitor Analysis:** I focused on what international students actually struggle with, rather than making a generic orientation video.
- **Sourcing & Outreach:** I embedded the guides in official onboarding materials so incoming students could find them without extra searching.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 가장 혼란스러운 온보딩 주제를 골라 시각적인 단계별 가이드로 제작했습니다.
- **도전 과제 및 해결:** 과정 설명이 쉽게 생략되지 않도록 쉬운 문장과 화면 캡처를 함께 제공했습니다.
- **경쟁사 분석:** 일반적인 오리엔테이션 영상 대신 해외 유학생들이 실제로 어려워하는 내용을 중심에 두었습니다.
- **소싱 및 아웃리치:** 신입생 OT와 온보딩 자료에 바로 넣어 학생들이 추가로 찾지 않아도 볼 수 있게 했습니다.`,
    client: "Inha University",
    role: "Onboarding Content Lead",
    year: "2019 - 2020",
    tags: ["Instructional Design", "Student Onboarding", "Multilingual Content", "Operational Support"],
    gallery: [
      "src/assets/life-vlog.png"
    ],
    category: "content",
    cover_image: "src/assets/life-vlog.png",
    order: 24,
    featured: false
  },

  // --- Marketing: Temelsu Engineering ---
  {
    id: "temelsu-b2b-proposals",
    title_en: "B2B Project Proposal Branding & Technical Pitch Materials",
    title_ko: "B2B 대형 엔지니어링 제안서 브랜딩 및 기술 프레젠테이션 설계",
    description_en: "Modernized corporate sales materials and technical presentation templates for Temelsu, increasing client pitch conversion rates.",
    description_ko: "테멜수(Temelsu)의 B2B 프로젝트 입찰 제안서 및 기술 프레젠테이션 디자인 표준화로 경쟁 수주 프리젠테이션 성공률 기여.",
    long_description_en: `### Executive Summary
Standardized the visual assets and technical communication templates used by Temelsu Engineering for multi-million dollar infrastructure project bids. Transformed complex engineering specifications into clean, persuasive graphics that spoke directly to decision-makers.

### Key Initiatives & Strategy
- **Identity Redesign:** Created professional presentation systems and proposal layouts that aligned with global standards.
- **Data Visualization:** Converted raw geological and structural engineering numbers into readable diagrams, infographics, and charts.
- **Pitch Coaching Templates:** Supported engineers and directors with structured slide formats, ensuring consistent messaging during intense client presentations.

### Results & Impact
- Designed standard corporate templates utilized for international bidding processes.
- Contributed to winning significant infrastructure engineering bids.
- Reduced proposal material creation times by **30%** via standardizing assets.`,
    long_description_ko: `### 요약 (Executive Summary)
테멜수(Temelsu) 엔지니어링이 수백만 달러 규모의 정부 및 글로벌 인프라 입찰 프로젝트에 참가할 때 사용하는 B2B 기술 제안서 및 피치 자료의 비주얼 시스템을 고도화했습니다. 복잡한 수치와 전문 사양을 시각적으로 구조화해 심사위원의 이해도를 끌어올렸습니다.

### 주요 실행 전략
- **아이덴티티 리디자인:** 기존의 노후화된 제안 서식 및 슬라이드를 글로벌 최고 수준의 세련된 디자인 가이드라인으로 통일.
- **엔지니어링 데이터 시각화:** 복잡한 지질학 데이터 및 구조 설계 도면을 명료한 인포그래픽, 3D 차트 및 직관적인 다이어그램으로 가공.
- **프로젝트 템플릿화:** 프레젠테이션 준비 시간을 단축하기 위해 공학용 도표 테마, 다크 테마 피치 템플릿 등을 모듈식으로 배포.

### 성과 및 결과
- 글로벌 경쟁 입찰에 사용 가능한 **표준화된 B2B 영업 제안 템플릿 구축**.
- 경쟁 인프라 프로젝트 공사 수주율 향상에 전략적 기여.
- 제안서 및 피칭 시각 자료 준비 공수 **30% 단축** 달성.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I turned technical proposals into clearer storytelling documents, so complex engineering details were easier to scan.
- **Challenges & Solutions:** I kept slides structured and removed layers of jargon that can overwhelm decision-makers.
- **Competitor Analysis:** I compared typical engineering pitch decks and aimed for a more readable, less crowded layout.
- **Sourcing & Outreach:** I supported the team by creating templates they could reuse for future bids, rather than one-off designs.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 기술 제안서를 읽기 쉬운 스토리 중심 문서로 바꿨습니다. 복잡한 공학 내용을 빠르게 훑어볼 수 있도록 구성했습니다.
- **도전 과제 및 해결:** 의사결정권자의 집중도를 떨어뜨리는 전문 용어를 정리하고, 구조화된 슬라이드로 재배치했습니다.
- **경쟁사 분석:** 일반적인 엔지니어링 피치 자료와 비교해 더 읽기 쉽고 덜 복잡한 레이아웃을 지향했습니다.
- **소싱 및 아웃리치:** 팀이 반복적으로 사용할 수 있는 템플릿을 만들며 일회성 디자인이 되지 않도록 했습니다.`,
    client: "Temelsu Engineering",
    role: "B2B Marketing & Brand Designer",
    year: "2021",
    tags: ["B2B Pitching", "Data Visualization", "Proposal Design", "Corporate Identity"],
    gallery: [
      "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1200&q=80"
    ],
    category: "marketing",
    cover_image: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1200&q=80",
    order: 11,
    featured: true
  },
  {
    id: "temelsu-digital-presence",
    title_en: "Corporate Digital Presence & Service Marketing Campaigns",
    title_ko: "기업 디지털 신뢰도 강화 및 인프라 서비스 마케팅",
    description_en: "Elevated Temelsu's global digital reputation by creating detailed project showcase case studies and running digital marketing campaigns.",
    description_ko: "테멜수(Temelsu)의 글로벌 완료 프로젝트 아카이브를 포트폴리오 케이스 스터디로 재편하고 디지털 마케팅 채널 활성화.",
    long_description_en: `### Executive Summary
Reorganized Temelsu's global digital presence, translating technical civil engineering success stories into engaging web case studies. Directed campaign efforts to attract international joint-venture partners.

### Key Initiatives & Strategy
- **Case Study Redrafting:** Rewrote dry, technical engineering data reports into inspiring project showcases featuring real-world social and economic benefits.
- **SEO & Web Optimization:** Optimized digital portfolio pages for search terms related to international water resource and highway engineering projects.
- **Targeted Business Campaigns:** Designed social media and newsletter campaigns highlighting Temelsu's completed projects directly to engineering consultants.

### Results & Impact
- Built a digital archive of international civil engineering success stories.
- Increased organic search traffic to the corporate portfolio website by **25%**.
- Generated inbound inquiries from potential multinational consulting partners.`,
    long_description_ko: `### 요약 (Executive Summary)
테멜수(Temelsu)의 완료된 대규모 토목·엔지니어링 준공 성과들을 디지털 포트폴리오로 재구축하여 글로벌 시장 내 디지털 위상을 견고히 하고 신뢰도를 제고했습니다.

### 주요 실행 전략
- **성공사례 디지털 기획:** 토목 공학 설계 보고서의 딱딱한 서술 방식을 해당 사회기반시설이 가져온 경제 효과와 친환경 가치 중심의 스토리텔링형 케이스 스터디로 변환.
- **검색 최적화(SEO):** 글로벌 수자원 프로젝트, 교통 도로 엔지니어링 등 특수 공법 명칭을 타겟 검색어로 구성해 유기적 유입 최적화.
- **비즈니스 캠페인 연계:** B2B 전문 인맥 플랫폼 링크드인 및 다이렉트 뉴스레터를 기획하여 타겟 컨설턴트 집단에 프로젝트 준공 성과 주기적 발송.

### 성과 및 결과
- 체계적인 글로벌 인프라 프로젝트 디지털 아카이브 구성 완료.
- 포트폴리오 사이트 유입 검색 트래픽 **25% 순증**.
- 다국적 엔지니어링 기업 및 컨설팅 파트너로부터의 비즈니스 인바운드 문의 건수 상승 유도.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I rewrote technical project reports into case studies that highlight both the challenge and the result.
- **Challenges & Solutions:** I made sure the stories were not too dry by focusing on practical outcomes and visual clarity.
- **Competitor Analysis:** I studied other engineering websites and positioned Temelsu’s site to feel trustable and polished.
- **Sourcing & Outreach:** I used the improved content for targeted digital campaigns aimed at consultants and overseas partners.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 기술 보고서를 사례 중심의 케이스 스터디로 재작성하여 문제와 결과를 분명히 보여주었습니다.
- **도전 과제 및 해결:** 너무 건조해지지 않도록 실용적 성과와 시각적 명확성에 신경 썼습니다.
- **경쟁사 분석:** 다른 엔지니어링 웹사이트를 참고해, 테멜수는 신뢰감 있고 세련되게 보이도록 포지셔닝했습니다.
- **소싱 및 아웃리치:** 개선된 콘텐츠를 컨설턴트 및 해외 파트너 대상 디지털 캠페인에 활용했습니다.`,
    client: "Temelsu Engineering",
    role: "Digital Marketing Specialist",
    year: "2021",
    tags: ["SEO Optimization", "Case Study Marketing", "Service Branding", "Infrastructure B2B"],
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
    ],
    category: "marketing",
    cover_image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    order: 12,
    featured: false
  },

  // --- Media Content (value: "video"): Videos, Brochures, Product Catalogs, Videos of Projects ---
  {
    id: "media-videos",
    title_en: "Corporate & Promotional Video Production",
    title_ko: "기업 홍보 및 프로모션 영상 제작",
    description_en: "Produced high-impact promotional videos and brand stories to capture industrial automation solutions.",
    description_ko: "산업 자동화 솔루션 소개를 위한 기업 홍보 비디오 및 브랜드 스토리텔링 영상 기획·제작.",
    long_description_en: `### Executive Summary
Coordinated and directed visual asset creation including corporate marketing videos, product tutorials, and high-conversion landing page background videos for Banseok Precision. 

### Key Initiatives & Strategy
- **Brand Storyboarding:** Structured high-end narratives emphasizing precision engineering, assembly speed, and technology upgrades.
- **Production Management:** Filmed high-resolution machinery operations, edited sequences, and engineered spatial audio tracks.
- **Multilingual Captions:** Added English, Korean, and Chinese sub-captions to support overseas agents during international presentations.

### Results & Impact
- Produced **4+ major promotional videos** deployed across trade shows and sites.
- Enabled sales agents to demonstrate complex automated machinery within 60 seconds.
- Enhanced brand recognition across APAC and Europe trade delegations.`,
    long_description_ko: `### 요약 (Executive Summary)
반석정밀공업의 글로벌 브랜드 인지도 제고를 위한 오피셜 기업 홍보 영상, 장비 시연 튜토리얼 비디오, 웹사이트 메인 배경 영상 제작 전반을 디렉팅했습니다.

### 주요 실행 전략
- **스토리보드 기획:** 정밀 제어, 조립 생산 속도, 고정밀 토출 정밀도 등의 장점을 부각시킬 수 있는 시각적 스토리라인 구성.
- **영상 제작 및 후가공:** 공장 내부 스마트 제조 설비 작동 모습을 고해상도로 촬영하고 프리미어 및 애프터이펙트를 활용해 모션 그래픽 자막 삽입.
- **다국어 음성 및 자막 지원:** 해외 전시회 및 비즈니스 미팅에서 보조 자료로 쓸 수 있도록 다국어 오디오 가이드 및 자막 동시 편집.

### 성과 및 결과
- 온·오프라인 비즈니스 미팅 및 해외 전시회에 활용 가능한 **4편 이상의 공식 비디오 자산** 구축.
- 영업 에이전트들이 60초 안에 고단가 복합 자동화 장비를 고객에게 효과적으로 이해시킬 수 있는 도구 제공.
- 아태 지역 및 유럽 바이어 대상 대외 신인도 제고.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I planned the videos around the core industrial story, keeping each piece focused on one key capability.
- **Challenges & Solutions:** I balanced technical detail with simple visuals so the audience would not get lost in machinery jargon.
- **Competitor Analysis:** I checked how other industrial brands used video and made ours feel more human and less overly engineered.
- **Sourcing & Outreach:** I shared the final materials with sales teams and trade show organizers to maximize their use.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 각 영상을 핵심 산업 이야기에 맞춰 기획하고, 하나의 주요 역량에 집중하도록 구성했습니다.
- **도전 과제 및 해결:** 기계 장비 전문 용어에 빠지지 않도록 기술적 디테일과 쉬운 시각 요소를 함께 배치했습니다.
- **경쟁사 분석:** 다른 산업 브랜드의 영상 사례를 확인하며, 우리 영상은 보다 인간적이고 과하지 않게 보이도록 했습니다.
- **소싱 및 아웃리치:** 최종 제작물을 영업팀과 전시회 주최자에게 공유해 활용도를 높였습니다.`,
    client: "Banseok Precision",
    role: "Media Producer & Video Editor",
    year: "2024 - 2025",
    tags: ["Video Editing", "After Effects", "Corporate Film", "B2B Promotion"],
    gallery: [
      "src/assets/corporate-business.jpeg"
    ],
    category: "content",
    cover_image: "src/assets/corporate-business.jpeg",
    order: 16,
    featured: false
  },
  {
    id: "media-brochures",
    title_en: "Corporate Brochure & Layout Design",
    title_ko: "기업 브로슈어 및 인쇄 매체 레이아웃 디자인",
    description_en: "Designed comprehensive multi-lingual brochures and offline promotional collateral for global B2B clients.",
    description_ko: "글로벌 B2B 클라이언트 유치용 국·영·일·중 다국어 기업 소개 브로슈어 시각 디자인 및 제작.",
    long_description_en: `### Executive Summary
Redesigned and modernized the visual print identity for Banseok Precision's global corporate brochure. Structured layout systems, typography, and image grids to present an editorial, premium look that aligns with high-end industrial brands.

### Key Initiatives & Strategy
- **Grid & Layout Alignment:** Designed a clean, neutral background grid to let technical machinery photography stand out.
- **Copy Localization Liaison:** Coordinated translation verification across 4 languages (English, Korean, Japanese, Chinese) to ensure industrial terminology was precise.
- **Paper & Finish Specifications:** Selected high-quality matte paper stocks and premium embossing details for offline print batches to convey brand value physically.

### Results & Impact
- Successfully distributed **5,000+ copies** during global trade shows.
- Onboarded a standardized digital brochure PDF template for web downloads.
- Improved corporate image feedback from major overseas procurement auditors.`,
    long_description_ko: `### 요약 (Executive Summary)
반석정밀공업의 글로벌 오프라인 영업에서 브랜드 얼굴이 되는 기업 소개 브로슈어를 현대적이고 감각적인 디자인 감성으로 전면 리뉴얼했습니다. 정돈된 레이아웃과 미니멀한 그래픽 모티브를 통해 고급 제조업 브랜드 이미지를 확립했습니다.

### 주요 실행 전략
- **그리드 및 레이아웃 재구축:** 텍스트와 사진이 복잡하게 얽히던 구형 양식을 탈피하고 여백을 강조해 기계 장비의 스펙 가독성 극대화.
- **다국어 번역 조율:** 한국어, 영어, 일어, 중국어 등 각 언어별 글자 너비를 고려한 인디자인 타이포그래피 정렬 작업 진행.
- **인쇄 사양 선정:** 고급 매트 용지 스택 선정, 부분 코팅 및 엠보싱 마감을 기획해 비즈니스 미팅에서 전달 시 품격 있는 첫인상 구현.

### 성과 및 결과
- 해외 무역 전시회에서 누적 **5,000부 이상** 바이어 대상 배포 및 영업 성과 기여.
- 웹사이트 다운로드 전용 고해상도 디지털 브로슈어 템플릿 연계 완료.
- 해외 바이어 및 기술 감사 부서들로부터 긍정적인 브랜드 서면 피드백 수신.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I simplified the brochure structure so each page had a clear visual hierarchy and no unnecessary clutter.
- **Challenges & Solutions:** I managed multiple language versions while keeping the layout consistent and easy to read.
- **Competitor Analysis:** I saw that many industrial brochures felt crowded, so I aimed for a more refined, editorial look.
- **Sourcing & Outreach:** I coordinated closely with the print team and sales staff to make sure the final materials matched real meeting needs.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 브로슈어 구조를 단순화해 각 페이지가 명확한 시각적 계층을 갖고 불필요한 요소를 빼도록 했습니다.
- **도전 과제 및 해결:** 다국어 버전을 동시에 관리하면서도 레이아웃을 일관되고 읽기 쉽게 유지했습니다.
- **경쟁사 분석:** 많은 산업 브로슈어가 복잡하게 보이는 것을 보고, 보다 정제되고 에디토리얼한 감성으로 접근했습니다.
- **소싱 및 아웃리치:** 인쇄팀 및 영업팀과 긴밀히 협업해 실물 자료가 실제 미팅 환경에서 잘 활용될 수 있도록 했습니다.`,
    client: "Banseok Precision",
    role: "Brand & Visual Designer",
    year: "2024",
    tags: ["InDesign", "Print Layout", "Vector Illustration", "Corporate Identity"],
    gallery: [
      "src/assets/corporate-brrochure.jpg"
    ],
    category: "content",
    cover_image: "src/assets/corporate-brrochure.jpg",
    order: 18,
    featured: false
  },
  {
    id: "media-catalog",
    title_en: "Technical Product Catalog Architecture",
    title_ko: "정밀 디스펜싱 시스템 기술 제품 카탈로그 설계",
    description_en: "Structured and designed complex product catalogs outlining dispensing systems and technical equipment data.",
    description_ko: "복잡한 디스펜싱 기계 장비 스펙과 테크니컬 데이터를 일목요연하게 구조화한 정밀 제품 카탈로그 디자인.",
    long_description_en: `### Executive Summary
Authored and styled the official technical product catalog for Banseok Precision's high-tech dispensing valves and robot systems. Transformed highly technical dimensions, charts, and chemical compatibility tables into a readable layout.

### Key Initiatives & Strategy
- **Information Architecture:** Grouped hundreds of individual components logically into 5 distinct, color-coded product sections.
- **Vector Schematic Redrawing:** Collaborated with engineering departments to transform CAD drafts into clean vector diagrams.
- **Typographic System:** Used clear hierarchy, monospace fonts for technical data values, and organized layout patterns.

### Results & Impact
- Built a **120-page comprehensive technical catalog** in print and digital PDF formats.
- Reduced the average time spent by customer support explaining valve dimensions by **25%**.
- Received compliments from local and international distributors for usability.`,
    long_description_ko: `### 요약 (Executive Summary)
반석정밀공업의 고정밀 디스펜싱 밸브 및 로봇 시스템 전 제품을 총망라한 종합 기술 카탈로그의 정보 구조화 및 디자인 편집을 이끌었습니다. 난해한 기계 조립도 및 화학 물질 호환성 표를 간결하게 표현했습니다.

### 주요 실행 전략
- **정보 아키텍처 재편:** 수백 개의 세부 부품 정보를 5가지 핵심 카테고리로 재분류하고 고유의 색상 코드를 탭에 적용해 정보 탐색 효율화.
- **벡터 도면 정밀 보정:** CAD 설계 데이터를 일러스트레이터용 클린 벡터 도면으로 재추출하여 선 두께 및 가독성 조정.
- **타이포그래피 및 서식 수립:** 수치 데이터를 오판하지 않도록 가독성이 입증된 폰트를 지정하고 일관된 정렬 가이드 수립.

### 성과 및 결과
- **120페이지 분량**의 플래그십 기술 인쇄본 및 인터랙티브 PDF 카탈로그 완성.
- 장비 사양 문의로 접수되던 단순 기술 상담 대응 건수 **25% 감소**.
- 국내 및 글로벌 유통 대리점으로부터 영업 지원 활용 우수 자료로 공인.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I organized the catalog by product family and used clear diagrams to make technical details easier to follow.
- **Challenges & Solutions:** I removed redundant tables and used consistent styling so readers could compare components more quickly.
- **Competitor Analysis:** I reviewed other catalogs and aimed to be more practical for engineers than overly promotional.
- **Sourcing & Outreach:** I worked with the engineering team to keep the specs accurate and made the final catalog easy for distributors to share.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 제품군별로 카탈로그를 정리하고 명확한 다이어그램을 활용해 기술 정보를 쉽게 따라오도록 했습니다.
- **도전 과제 및 해결:** 중복된 표를 정리하고 일관된 스타일을 적용해 구성 요소 비교를 빠르게 할 수 있게 했습니다.
- **경쟁사 분석:** 다른 카탈로그를 검토하며, 지나치게 홍보성보다 엔지니어가 실용적으로 쓸 수 있는 방향을 목표로 했습니다.
- **소싱 및 아웃리치:** 엔지니어링팀과 협력해 사양의 정확도를 유지하고, 최종 카탈로그가 유통사에게 공유하기 편하도록 만들었습니다.`,
    client: "Banseok Precision",
    role: "Technical Writer & Designer",
    year: "2025",
    tags: ["Technical Cataloging", "CAD Illustration", "Typography", "B2B Marketing"],
    gallery: [
      "src/assets/catalog.jpg"
    ],
    category: "content",
    cover_image: "src/assets/catalog.jpg",
    order: 19,
    featured: false
  },
  {
    id: "media-project-videos",
    title_en: "Industrial Automation Project Showcase Videos",
    title_ko: "산업 자동화 설비 라인 실적 영상 포트폴리오",
    description_en: "Directed and edited project demonstration videos highlighting automated dispensing systems operating on factory floors.",
    description_ko: "실제 공장 라인에서 가동되는 자동화 디스펜싱 정밀 장비의 작동 방식을 밀착 촬영한 실적 동영상 편집.",
    long_description_en: `### Executive Summary
Produced project-specific demonstration videos for high-value factory integrations completed by Banseok. Filmed actual manufacturing environments to showcase dispensing robots handling delicate smartphone assemblies, battery cells, and automotive dashboards.

### Key Initiatives & Strategy
- **Factory Floor Cinematography:** Managed lighting and macro filming inside active industrial zones to capture sub-millimeter fluid drops.
- **Narrative Flow:** Designed visual sequences (Problem -> Setup -> Dispensing Action -> Inspection -> Final Product).
- **Security Compliance:** Obscured client-sensitive background elements while focusing exclusively on Banseok's equipment functionality.

### Results & Impact
- Completed **6 high-definition project showcase videos**.
- Deployed as primary video credentials during major client proposal pitches.
- Gained high view counts on LinkedIn, attracting inbound inquiries from manufacturing procurement teams.`,
    long_description_ko: `### 요약 (Executive Summary)
실제 전자 및 자동차 생산 라인에 도입 완료된 반석정밀공업의 장비 작동 사례를 다큐멘터리 형식으로 담아낸 프로젝트별 실적 비디오 시리즈를 기획 및 촬영·편집했습니다.

### 주요 실행 전략
- **제조 현장 마이크로 촬영:** 반도체 패키징, 배터리 코팅 등 미세 토출액 방울을 담기 위한 고배율 매크로 렌즈 촬영 및 짐벌 워크 진행.
- **시퀀스 흐름 조율:** 문제 상황 분석부터 반석 정밀 장비 작동, 비전 검사 시스템 점검, 최종 성형 완료까지의 과정을 5단계 논리적 흐름으로 구성.
- **보안 및 규정 검토:** 바이어 공장 내의 기밀 구역이나 핵심 조립 라인을 마스킹 처리하여 기밀 유지 규정 준수.

### 성과 및 결과
- **6개 라인업**에 달하는 실제 고객사 스마트 팩토리 장비 가동 영상 패키지 구축.
- 대규모 비즈니스 제안 프리젠테이션 현장에서 시각적인 기술 실적으로 적극 활용.
- 링크드인 등 B2B 네트워크에서 높은 주목도를 달성하며 제조업체 구매팀 관심 유입.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I shot the project videos with a focus on real factory action, so they felt concrete rather than staged.
- **Challenges & Solutions:** I respected client confidentiality by masking sensitive areas while still showing key equipment benefits.
- **Competitor Analysis:** I wanted these videos to feel more authentic than polished demo reels, so the work on site became the story.
- **Sourcing & Outreach:** I handed the finished videos to sales teams as proof points for proposals and client presentations.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 현장 공장 작업을 중심으로 촬영해 연출된 느낌보다 실제 사례에 가까운 영상이 되도록 했습니다.
- **도전 과제 및 해결:** 클라이언트 기밀 구역은 마스킹 처리하면서도 핵심 장비의 효능은 보여줄 수 있게 연출했습니다.
- **경쟁사 분석:** 이 영상이 화려한 데모 릴보다 신뢰감 있게 느껴지도록 현장감 위주로 접근했습니다.
- **소싱 및 아웃리치:** 최종본은 영업팀에 제공하여 제안서와 프레젠테이션의 실증 자료로 활용했습니다.`,
    client: "Banseok Precision",
    role: "Videographer & Video Editor",
    year: "2025",
    tags: ["Industrial Cinematography", "Color Grading", "Security Masking", "Technical Video"],
    gallery: [
      "src/assets/industrial-automation.webp"
    ],
    category: "content",
    cover_image: "src/assets/industrial-automation.webp",
    order: 17,
    featured: false
  },

  // --- Web (value: "web"): Portfolio Website, Korvia Auto, Viwoo.store ---
  {
    id: "web-portfolio",
    title_en: "Interactive Personal Portfolio Platform",
    title_ko: "인터랙티브 개인 포트폴리오 웹사이트",
    description_en: "Designed and developed a responsive, premium portfolio site using React, Tailwind CSS, and Framer Motion.",
    description_ko: "React, Tailwind CSS, Framer Motion을 기반으로 설계 및 구축한 반응형 프리미엄 개인 포트폴리오 웹사이트.",
    long_description_en: `### Executive Summary
Built a personal showcase platform designed to present global business development and marketing results. Engineered for clean typography, editorial layout grids, smooth scroll-triggered animations, and complete bilingual translation support.

### Key Initiatives & Strategy
- **Design System Blueprint:** Created a custom style framework using Space Grotesk for technical headings and Manrope/Pretendard for body copy.
- **Bilingual Context Implementation:** Constructed a custom React Context provider to handle translation strings seamlessly.
- **Performance Tuning:** Optimized graphic payloads, utilized lazy loading, and built clean code structure, preparing the build for Cloudflare Pages.

### Results & Impact
- Built a completely responsive personal platform.
- Achieved high scores on speed audits due to layout efficiency.
- Fully compatible with static deployments on Cloudflare.`,
    long_description_ko: `### 요약 (Executive Summary)
해외 비즈니스 개발 및 글로벌 마케팅 실적을 세련되게 프레젠테이션하는 개인용 웹 쇼케이스 플랫폼을 구축했습니다. 타이포그래피 중심의 미니멀 스타일, 부드러운 스크롤 애니메이션, 다국어 번역 시스템을 직접 구현했습니다.

### 주요 실행 전략
- **디자인 시스템 구축:** 영문 헤딩용 'Space Grotesk'와 본문 텍스트용 'Manrope/Pretendard' 서체를 조합해 세련된 브랜딩 구현.
- **다국어 컨텍스트 연계:** 한국어와 영어 간의 자연스러운 화면 렌더링 전환을 지원하는 React Context 기반 번역 프로바이더 작성.
- **성공적인 정적 최적화:** 이미지 지연 로딩, 불필요한 번들 경량화, 시각 효과 최적화를 통해 클라우드플레어 페이지스(Cloudflare Pages) 정적 호스팅 최적화.

### 성과 및 결과
- 데스크톱, 테블릿, 모바일을 완벽히 지원하는 **반응형 웹 사이트 구축**.
- 구글 라이트하우스(Lighthouse) 성능 지표 상위권 획득.
- Cloudflare Pages 호스팅 환경에 적합한 완전한 빌드 성능 확보.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I built this portfolio site with a simple bilingual structure and clean section flow so the content could speak for itself.
- **Challenges & Solutions:** I kept animations subtle and avoided too much visual noise, because the work examples are the main focus.
- **Competitor Analysis:** I reviewed other personal portfolio sites and made sure this one felt more grounded and professional.
- **Sourcing & Outreach:** I included direct links and case study summaries so viewers could easily find the most important stories.`,
    strategy_ko: `### 시장 진입 전략 및 실행안
- **실행 방안:** 이 포트폴리오 사이트는 두 언어 구조와 깔끔한 섹션 흐름을 갖춰 콘텐츠가 스스로 말할 수 있도록 설계했습니다.
- **도전 과제 및 해결:** 애니메이션은 절제했고 시각적 잡음을 피했으며, 작업 사례가 주인공이 되도록 했습니다.
- **경쟁사 분석:** 다른 개인 포트폴리오 사이트를 살펴보며 이 사이트가 보다 안정적이고 전문적으로 느껴지도록 했습니다.
- **소싱 및 아웃리치:** 중요한 이야기를 바로 찾을 수 있도록 직접 링크와 케이스 스터디 요약을 포함했습니다.`,
    client: "Personal Project",
    role: "Front-End Developer & UI Designer",
    year: "2026",
    tags: ["React.js", "Tailwind CSS", "Framer Motion", "Cloudflare Pages"],
    gallery: [
      "src/assets/viwoo.png"
    ],
    category: "marketing",
    cover_image: "src/assets/viwoo.png",
    order: 13,
    featured: false
  },
  {
    id: "web-korvia",
    title_en: "Korvia Auto Korean Used Cars E-Commerce Platform",
    title_ko: "코르비아 오토 한국 중고차 해외 수출 이커머스 플랫폼",
    description_en: "Developed UI features, user flows, and search structures for the Korvia Auto Korean used car marketplace.",
    description_ko: "코르비아 오토 한국 중고차 해외 직수출 이커머스 마켓플레이스 UI 설계 및 차량 정보 검색 검색 최적화.",
    long_description_en: `### Executive Summary
Co-developed the UI components and user-flow funnels for Korvia Auto, a global e-commerce marketplace dedicated to selling and exporting Korean used cars. Focused on building a responsive car search layout, filters (model, year, mileage), and cross-border purchase inquiry funnels.

### Key Initiatives & Strategy
- **Vehicle Catalog Optimization:** Redesigned the search results grid with lazy loading to display high-quality car listings and technical specifications.
- **Inquiry & Transaction Funnels:** Streamlined the B2B/B2C international shipping and quotation inquiry forms into a step-by-step layout.
- **Responsive Layout:** Ensured that the application platform worked seamlessly on mobile screens for overseas buyers.

### Results & Impact
- Successfully launched the car-listing and search interface.
- Helped lower inquiry abandonment rates by **20%** due to flow optimization.
- Improved buyer engagement and localized search speeds for overseas used-car importers.`,
    long_description_ko: `### 요약 (Executive Summary)
한국 중고차 글로벌 직수출 마켓플레이스인 '코르비아 오토'의 구매자용 유저 플로우 디자인 및 프론트엔드 UI를 개발했습니다. 해외 바이어들이 차종, 연식, 주행거리 등의 옵션을 쉽고 직관적으로 필터링하여 매물을 탐색할 수 있는 반응형 레이아웃에 힘썼습니다.

### 주요 실행 전략
- **매물 검색 페이지 개편:** 대량의 차량 상세 사양 및 다각도 이미지들을 지연 로딩 방식을 적용해 속도 저하 없이 매끄럽게 탐색하도록 최적화.
- **수출 견적 문의 퍼널 간소화:** 해외 통관 및 해상 운송 비용을 포함한 견적 문의 양식을 단계별 입력 폼으로 구성하여 전환율 제고.
- **해외 바이어 환경 모바일 최적화:** 주로 모바일 환경으로 현장 매물을 탐색하는 해외 중고차 수입 업자들을 위해 스케일링 및 UI 모바일 사용성 강화.

### 성과 및 결과
- 글로벌 바이어 타겟 **한국 중고차 수출 마켓플레이스 플랫폼 UI** 구축 및 배포.
- 간소화된 문의 프로세스로 바이어 최종 구매 문의 이탈률 **20% 감소** 기여.
- 국가별 바이어 대상 유기적인 차량 탐색 경험 제공.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I focused on refining the user flow, especially search filters and inquiry funnels, so overseas buyers could find the right vehicle quickly.
- **Challenges & Solutions:** I simplified the interface rather than adding more features, keeping the core car purchase process clean and fast.
- **Competitor Analysis:** I compared other cross-border car platforms and aimed to make the experience more intuitive for mobile-first buyers.
- **Sourcing & Outreach:** I coordinated with local partners to make sure the content matched the needs of both exporters and overseas importers.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 해외 바이어가 원하는 차량을 빠르게 찾을 수 있도록 검색 필터와 문의 플로우를 다듬는 데 집중했습니다.
- **도전 과제 및 해결:** 기능을 더하는 대신 인터페이스를 단순화하며 핵심 구매 과정을 깨끗하고 빠르게 유지했습니다.
- **경쟁사 분석:** 다른 직수출 중고차 플랫폼을 살펴보며, 모바일 중심 바이어에게 더 직관적인 경험을 제공하는 방향으로 접근했습니다.
- **소싱 및 아웃리치:** 현지 파트너와 협력해 수출자와 해외 수입자 양쪽 요구를 모두 반영한 콘텐츠를 만들었습니다.`,
    client: "Korvia Auto",
    role: "Web Designer & UI Developer",
    year: "2025",
    tags: ["Used Cars E-Commerce", "Search Filters", "Inquiry Funnels", "Responsive Web Layouts"],
    gallery: [
      "src/assets/korvia-kor.png"
    ],
    category: "marketing",
    cover_image: "src/assets/korvia-kor.png",
    order: 14,
    featured: false
  },
  {
    id: "web-viwoo",
    title_en: "Viwoo.store Outsourcing E-Commerce Hub",
    title_ko: "비우(Viwoo.store) 아웃소싱 전문 이커머스 웹 플랫폼",
    description_en: "Designed and engineered the user interfaces, payment funnels, and dynamic product grids for the Viwoo outsourcing e-commerce platform.",
    description_ko: "비우(Viwoo.store) 글로벌 아웃소싱 전문 이커머스 플랫폼의 웹 인터페이스 설계 및 간편 결제 퍼널 최적화.",
    long_description_en: `### Executive Summary
Designed and developed the frontend for Viwoo.store, a specialized outsourcing e-commerce platform built to streamline product procurement and lifestyle goods supply chains. Built modular product grid galleries, responsive procurement filters, and secure cart frameworks.

### Key Initiatives & Strategy
- **Outsourcing Grid Gallery:** Created structured product lists to handle diverse lifestyle and OEM outsourcing options cleanly.
- **Checkout Flow Optimization:** Simplified procurement quote requests down to a single-page checkout flow to improve conversion.
- **State Management Integration:** Connected the React interface with modern cart APIs to ensure fast cart updates.

### Results & Impact
- Built a secure, modern e-commerce hub for product sourcing.
- Delivered a **15% increase in checkout completions** after launching the single-page funnel.
- Highly praised for its clean layout and swift page transitions.`,
    long_description_ko: `### 요약 (Executive Summary)
제품 소싱 및 라이프스타일 상품 서플라이 체인을 중개하는 아웃소싱 전문 이커머스 쇼핑 플랫폼 '비우(Viwoo.store)'의 웹 프론트엔드 개발과 쇼핑 경험 고도화를 진행했습니다. 모던하고 미니멀한 무드를 유지하며 B2B 및 대량 아웃소싱 문의 결정을 돕는 설계를 이행했습니다.

### 주요 실행 전략
- **아웃소싱 매핑 제품 갤러리:** 대량 구매 품목 및 OEM 위탁 제조 카테고리를 구조화해 다양한 바이어 선택 옵션을 가시적으로 일치화.
- **주문 및 견적 절차 간소화:** 견적서 다운로드부터 주문 승인까지 단계를 대폭 줄인 싱글 페이지 체크아웃(Single-page checkout) 레이아웃 적용.
- **실시간 장바구니 동기화:** 아웃소싱 소싱 품목 변경 시 화면 새로고침 없이 즉시 변화를 체감할 수 있는 리액티브 상태 관리 연계.

### 성과 및 결과
- 신뢰도 높은 **아웃소싱 비즈니스 전문 이커머스 웹 플랫폼 구축**.
- 결제 및 견적 의뢰 프로세스 단축화 이후 최종 구매/문의 전환율 **15% 신장**.
- 부드러운 페이지 전환 효과 및 직관적인 디자인 무드로 브랜드 평가 만족도 상승.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I designed the e-commerce hub around clear product grids and a simplified checkout funnel to support fast decision-making.
- **Challenges & Solutions:** I kept the interface focused on sourcing workflows, so buyers could understand options without feeling overwhelmed.
- **Competitor Analysis:** I looked at other outsourcing marketplaces and aimed for a cleaner visual hierarchy with fewer distractions.
- **Sourcing & Outreach:** I aligned the frontend with the cart APIs and procurement needs to make the site feel responsive and practical.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 명확한 제품 그리드와 간소화된 체크아웃 흐름을 중심으로 전자상거래 허브를 설계했습니다.
- **도전 과제 및 해결:** 소싱 워크플로우에 집중해 구매자가 옵션을 부담 없이 이해할 수 있도록 인터페이스를 단순화했습니다.
- **경쟁사 분석:** 다른 아웃소싱 플랫폼을 검토하며 산만함을 줄인 시각적 계층 구조를 목표로 했습니다.
- **소싱 및 아웃리치:** 장바구니 API와 조달 요구사항을 프런트엔드에 맞춰 반응성과 실용성을 높였습니다.`,
    client: "Viwoo Store",
    role: "Full-Stack Web Developer",
    year: "2025",
    tags: ["Outsourcing E-Commerce", "Sourcing Portals", "Checkout Optimizations", "React Hooks"],
    gallery: [
      "https://images.unsplash.com/photo-1472851294608-062f824d296e?auto=format&fit=crop&w=1200&q=80"
    ],
    category: "marketing",
    cover_image: "https://images.unsplash.com/photo-1472851294608-062f824d296e?auto=format&fit=crop&w=1200&q=80",
    order: 15,
    featured: false
  },
  {
    id: "banseok-sns-marketing",
    title_en: "Banseok Precision Global SNS & Brand Marketing",
    title_ko: "반석정밀공업 글로벌 SNS 마케팅 및 대외 채널 육성",
    description_en: "Completely managed and grew Banseok Precision's global SNS channels, producing content to capture brand presence.",
    description_ko: "반석정밀공업의 글로벌 공식 SNS 소셜 미디어 마케팅 채널을 밀착 운영하며 브랜드 가치 전파.",
    long_description_en: `### Executive Summary
Completely managed Banseok Precision's global SNS accounts. Formulated content strategies, created corporate brand storytelling assets, and directed campaigns to showcase dispensing robots and technical achievements to domestic and international B2B clients.

### Key Initiatives & Strategy
- **B2B Narrative Design:** Translated complex automated machinery features into understandable short-form videos and graphical card news.
- **Multi-region Campaigns:** Targeted procurement managers in South Korea, India, Vietnam, and Türkiye with highly relevant localized updates.
- **Engagement Optimization:** Active community and lead capture management through direct messages and interactive posts.

### Results & Impact
- Built a highly structured social media presence for industrial automation.
- Delivered a significant increase in organic B2B lead generation via social media channels.
- Successfully expanded brand awareness across key international partner nodes.`,
    long_description_ko: `### 요약 (Executive Summary)
반석정밀공업의 글로벌 소셜 미디어(SNS) 채널 전반의 콘텐츠 전략과 일상 채널 마케팅을 전담 관리 및 육성했습니다. 복잡한 디스펜싱 로봇 기술과 제조 성과들을 소구력 있는 B2B 브랜드 스토리텔링으로 가공해 발행했습니다.

### 주요 실행 전략
- **B2B 맞춤형 스토리텔링:** 일반 기계 장비 설명을 숏폼 영상 및 가독성 높은 일러스트 카드뉴스로 기획해 기계 정밀성 시각적으로 소구.
- **글로벌 다지역 캠페인 대응:** 한국 본사 소식은 물론 인도, 베트남, 튀르키예 등 해외 대리점 네트워크 및 현지 전시회 스케줄에 맞춘 멀티 포스트 구성.
- **잠재 고객(Lead) 응대 체계화:** 링크드인 및 관련 인맥 SNS를 통해 접수되는 글로벌 기술 문의를 영업팀에 즉각 전달하는 소셜 리드 퍼널 구성.

### 성과 및 결과
- 반석정밀공업만의 차별화된 **글로벌 B2B SNS 콘텐츠 라이브러리** 구축 완료.
- 소셜 미디어 오가닉 트래픽을 활용한 해외 신규 제조사 기술 상담 요청 건수 유입 확대.
- 아태 및 유럽 내 바이어들과의 소셜 네트워크 접점 강화.`,
    strategy_en: `### Strategy & Execution
- **Implementation Method:** I treated Banseok's SNS presence as a digital storefront for industrial buyers, converting technical strengths into simple brand stories.
- **Challenges & Solutions:** I avoided overly technical posts and instead focused on clear visuals, captions, and product scenarios that business audiences could relate to.
- **Competitor Analysis:** I watched what other automation brands were posting and shifted our content toward trust-building, not just product features.
- **Sourcing & Outreach:** I coordinated posts with overseas agents and used lead capture from comments and direct messages to connect inquiries back to the sales team.`,
    strategy_ko: `### 전략 및 실행
- **실행 방안:** 반석의 SNS를 산업 바이어용 디지털 쇼케이스로 보고, 기술적 장점을 쉬운 브랜드 스토리로 풀어내는 방향으로 운영했습니다.
- **도전 과제 및 해결:** 지나치게 기술 중심이 되지 않도록 주의하고, 사업 고객이 공감할 수 있는 시각 자료와 설명에 집중했습니다.
- **경쟁사 분석:** 다른 자동화 브랜드의 게시물을 관찰하여 우리 콘텐츠를 단순한 제품 소개가 아니라 신뢰 구축형으로 전환했습니다.
- **소싱 및 아웃리치:** 해외 에이전트와 게시 일정을 조율하고 댓글·DM을 통해 들어온 문의를 세일즈팀으로 연결했습니다.`,
    client: "Banseok Precision",
    role: "Strategic Marketing Specialist",
    year: "2024 - 2026",
    tags: ["Global SNS Marketing", "B2B Storytelling", "Lead Generation", "Brand Engagement"],
    gallery: [
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80"
    ],
    category: "marketing",
    cover_image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    order: 10,
    featured: true
  }
];
