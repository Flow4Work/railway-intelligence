export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the Railway product",
    "ko": "Railway 제품 직접 써보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Deploy a sample app and read the docs.",
      "Try templates, volumes and the CLI to learn the flow."
    ],
    "stepsKo": [
      "샘플 앱을 배포하고 문서를 읽어봅니다.",
      "템플릿과 볼륨, CLI를 써보며 흐름을 익힙니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "funnel-baseline",
    "phase": 0,
    "start": 1,
    "end": 7,
    "kind": "analytics",
    "en": "Baseline the growth funnel",
    "ko": "그로스 퍼널 기준선 측정",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Measure signup paths from landing page to paid.",
      "Define events for visits, signups, deploys and upgrades."
    ],
    "stepsKo": [
      "랜딩부터 유료 전환까지 가입 경로를 측정합니다.",
      "방문, 가입, 배포, 업그레이드 이벤트를 정의합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "channel-research",
    "phase": 0,
    "start": 2,
    "end": 10,
    "kind": "research",
    "en": "Map developer awareness channels",
    "ko": "개발자 인지 채널 조사",
    "channels": [
      "reddit",
      "x",
      "searchconsole"
    ],
    "steps": [
      "List where Railway developers already talk online.",
      "Note which channels fit creators, search, referrals and ads."
    ],
    "stepsKo": [
      "개발자들이 이미 모여 있는 채널을 정리합니다.",
      "크리에이터, 검색, 추천, 광고에 맞는 채널을 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "seo-baseline",
    "phase": 0,
    "start": 5,
    "end": 14,
    "kind": "research",
    "en": "Audit technical and content SEO",
    "ko": "기술 및 콘텐츠 SEO 점검",
    "channels": [
      "searchconsole",
      "analytics",
      "github"
    ],
    "steps": [
      "Find crawl, schema and content gaps on the site.",
      "Note which deploy questions Railway pages do not answer yet."
    ],
    "stepsKo": [
      "사이트의 크롤링, 스키마, 콘텐츠 공백을 찾습니다.",
      "Railway 페이지가 아직 답하지 못하는 배포 질문을 적어둡니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "messaging-brief",
    "phase": 0,
    "start": 10,
    "end": 22,
    "kind": "planning",
    "en": "Write growth program briefs",
    "ko": "그로스 프로그램 기획서 작성",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Write a one-page brief for each growth program.",
      "Cover goal, audience, channel and first test per brief."
    ],
    "stepsKo": [
      "성장 프로그램별 기획서를 한 장씩 씁니다.",
      "기획서마다 목표, 대상, 채널, 첫 실험을 담습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "channel-research",
      "funnel-baseline"
    ]
  },
  {
    "id": "template-seeding",
    "phase": 1,
    "start": 14,
    "end": 34,
    "kind": "seeding",
    "en": "Seed one-click deploy templates",
    "ko": "원클릭 배포 템플릿 시딩",
    "channels": [
      "github",
      "docs",
      "discord"
    ],
    "steps": [
      "Publish templates for popular app stacks.",
      "Ask template authors to list Railway as the deploy target."
    ],
    "stepsKo": [
      "인기 스택용 템플릿을 마켓에 올립니다.",
      "템플릿 작성자에게 Railway를 배포 대상으로 올려달라고 요청합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-baseline"
    ]
  },
  {
    "id": "technical-seo-fixes",
    "phase": 1,
    "start": 16,
    "end": 38,
    "kind": "building",
    "en": "Ship technical SEO fixes",
    "ko": "기술 SEO 개선 반영",
    "channels": [
      "github",
      "docs"
    ],
    "steps": [
      "Fix crawl, schema and speed issues in the code.",
      "Ship changes as small pull requests with before and after checks."
    ],
    "stepsKo": [
      "크롤링, 스키마, 속도 문제를 코드에서 고칩니다.",
      "작은 풀 리퀘스트로 나눠 전후 수치와 함께 배포합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-baseline"
    ]
  },
  {
    "id": "growth-dashboard",
    "phase": 3,
    "start": 10,
    "end": 26,
    "kind": "monitoring",
    "en": "Build the growth dashboard",
    "ko": "그로스 대시보드 구축",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Track visits, signups and paid upgrades weekly.",
      "Add one view per growth program and channel."
    ],
    "stepsKo": [
      "방문, 가입, 유료 전환을 매주 추적합니다.",
      "성장 프로그램별, 채널별 화면을 하나씩 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "weekly-growth-review",
    "phase": 3,
    "start": 7,
    "end": 90,
    "kind": "analytics",
    "en": "Run the weekly growth review",
    "ko": "주간 그로스 리뷰 진행",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Review funnel metrics and pick next experiments.",
      "Share wins, blockers and the next bet with the team."
    ],
    "stepsKo": [
      "퍼널 지표를 보고 다음 실험을 고릅니다.",
      "성과와 막힌 점, 다음 시도를 팀에 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "demo-videos",
    "phase": 1,
    "start": 24,
    "end": 44,
    "kind": "video",
    "en": "Record short deploy demos",
    "ko": "짧은 배포 데모 영상 제작",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Film sixty-second deploy demos for new campaigns.",
      "Show one real app going from repo to live URL."
    ],
    "stepsKo": [
      "새 캠페인용 60초 배포 데모를 촬영합니다.",
      "실제 앱이 저장소에서 라이브 주소까지 가는 모습을 담습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-brief"
    ]
  },
  {
    "id": "lead-capture-forms",
    "phase": 2,
    "start": 16,
    "end": 36,
    "kind": "conversion",
    "en": "Rebuild the lead capture flow",
    "ko": "리드 수집 흐름 개편",
    "channels": [
      "product",
      "analytics",
      "gmail"
    ],
    "steps": [
      "Add one email capture path to template pages.",
      "Send a short follow-up with docs and a starter template."
    ],
    "stepsKo": [
      "템플릿 페이지에 이메일 수집 경로를 답니다.",
      "문서와 스타터 템플릿을 담은 짧은 후속 메일을 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ]
  },
  {
    "id": "creator-outreach",
    "phase": 1,
    "start": 18,
    "end": 46,
    "kind": "partner",
    "en": "Recruit creator network partners",
    "ko": "크리에이터 파트너 섭외",
    "channels": [
      "youtube",
      "x",
      "gmail"
    ],
    "steps": [
      "Shortlist developers and invite them to a pilot.",
      "Offer a referral link, demo assets and clear payout terms."
    ],
    "stepsKo": [
      "개발자 후보를 추려 파일럿에 초대합니다.",
      "추천 링크, 데모 자료, 정산 조건을 함께 제안합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "channel-research"
    ]
  },
  {
    "id": "aeo-answer-pages",
    "phase": 1,
    "start": 22,
    "end": 44,
    "kind": "building",
    "en": "Publish answer-ready SEO pages",
    "ko": "검색 대응 콘텐츠 페이지 발행",
    "channels": [
      "docs",
      "searchconsole",
      "github"
    ],
    "steps": [
      "Write pages that answer common deploy questions.",
      "Add clear headings, schema and links to docs so AI answers cite them."
    ],
    "stepsKo": [
      "배포 관련 질문에 답하는 페이지를 씁니다.",
      "명확한 제목과 스키마, 문서 링크를 넣어 AI 답변에 인용되게 합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-baseline",
      "messaging-brief"
    ]
  },
  {
    "id": "referral-program",
    "phase": 1,
    "start": 26,
    "end": 52,
    "kind": "growth",
    "en": "Launch referral program v0",
    "ko": "추천 프로그램 초기 버전 출시",
    "channels": [
      "product",
      "github",
      "analytics"
    ],
    "steps": [
      "Build a referral flow that tracks invited signups.",
      "Give referrers a simple dashboard and reward rule."
    ],
    "stepsKo": [
      "초대 가입을 추적하는 추천 흐름을 만듭니다.",
      "추천인에게 간단한 대시보드와 보상 규칙을 제공합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ]
  },
  {
    "id": "ooh-campaign-test",
    "phase": 1,
    "start": 30,
    "end": 56,
    "kind": "campaign",
    "en": "Test paid and outdoor ads",
    "ko": "유료 및 옥외 광고 테스트",
    "channels": [
      "meta",
      "googleads",
      "analytics"
    ],
    "steps": [
      "Pilot small ad placements near developer hubs.",
      "Send each placement to its own tracked landing URL."
    ],
    "stepsKo": [
      "개발자 밀집 지역에서 소규모 광고를 집행합니다.",
      "배치마다 추적용 랜딩 주소를 따로 두어 유입을 구분합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-brief"
    ]
  },
  {
    "id": "monthly-channel-review",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "monitoring",
    "en": "Review channel spend monthly",
    "ko": "채널 집행 월간 점검",
    "channels": [
      "analytics",
      "googleads",
      "slack"
    ],
    "steps": [
      "Keep channels that pay back and cut the rest.",
      "Move next month's budget toward the best lane."
    ],
    "stepsKo": [
      "효과 있는 채널만 남기고 예산을 옮깁니다.",
      "다음 달 예산을 성과가 좋은 채널로 몰아줍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "growth-dashboard"
    ],
    "repeatEvery": 30
  },
  {
    "id": "partner-co-marketing",
    "phase": 2,
    "start": 46,
    "end": 72,
    "kind": "partner",
    "en": "Run partner co-marketing",
    "ko": "파트너 공동 마케팅 진행",
    "channels": [
      "gmail",
      "slack",
      "x"
    ],
    "steps": [
      "Package co-branded launch kits for creators.",
      "Co-publish one launch per partner and track signups by code."
    ],
    "stepsKo": [
      "크리에이터용 공동 브랜드 런치 키트를 만듭니다.",
      "파트너별 런치를 하나씩 공동 발행하고 코드로 가입을 추적합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-outreach"
    ]
  },
  {
    "id": "landing-ab-test",
    "phase": 2,
    "start": 30,
    "end": 58,
    "kind": "experiment",
    "en": "Run landing page experiments",
    "ko": "랜딩 페이지 실험 운영",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Test two headline variants on the homepage.",
      "Run each variant for at least two weeks before deciding."
    ],
    "stepsKo": [
      "홈페이지 헤드라인 두 가지를 비교 실험합니다.",
      "각 안을 최소 2주 운영한 뒤 판단합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "messaging-brief"
    ]
  },
  {
    "id": "onboarding-email-test",
    "phase": 2,
    "start": 36,
    "end": 62,
    "kind": "testing",
    "en": "Test onboarding email sequence",
    "ko": "온보딩 이메일 테스트",
    "channels": [
      "gmail",
      "analytics",
      "product"
    ],
    "steps": [
      "Compare two welcome sequences for new signups.",
      "Check which one gets more first deploys and upgrades."
    ],
    "stepsKo": [
      "신규 가입자 환영 메일 두 가지를 비교합니다.",
      "어느 쪽이 첫 배포와 업그레이드를 더 만드는지 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "lead-capture-forms"
    ]
  },
  {
    "id": "growth-playbooks",
    "phase": 3,
    "start": 48,
    "end": 80,
    "kind": "documentation",
    "en": "Document growth playbooks",
    "ko": "그로스 플레이북 문서화",
    "channels": [
      "docs",
      "slack",
      "github"
    ],
    "steps": [
      "Write repeatable playbooks for each growth program.",
      "Include steps, owners, tools and the metric each loop moves."
    ],
    "stepsKo": [
      "프로그램별로 반복 실행할 플레이북을 씁니다.",
      "단계, 담당자, 도구, 움직이는 지표를 함께 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "technical-seo-fixes",
      "creator-outreach"
    ]
  }
];

const roadmapVersion = "20261228-railway-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'railway-growth-strategy-v1';
    const revisionKey = 'railway-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Deploy a sample app on Railway and read the docs, templates, agents and pricing pages to speak the product's language. This mirrors the first part of the real interview project, a campaign to move Railway's top-of-funnel forward.",
    "briefKo": "Railway에 샘플 앱을 배포하고 문서, 템플릿, 에이전트, 요금 페이지를 읽으며 제품 언어를 익힙니다. 채용 과제인 탑퍼널 캠페인과 같은 출발점입니다.",
    "kpi": "Notes from one hands-on deploy with ten product terms captured.",
    "kpiKo": "직접 배포 1회와 제품 용어 10개 정리.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "funnel-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the events for visit, signup, first deploy and paid upgrade, then record the current rates as the day-one baseline. All later tests read from this baseline.",
    "briefKo": "방문, 가입, 첫 배포, 유료 업그레이드 이벤트를 정의하고 현재 전환율을 1일차 기준선으로 기록합니다. 이후 모든 실험의 비교 기준입니다.",
    "kpi": "Baseline conversion rates for four funnel steps.",
    "kpiKo": "퍼널 4단계 전환율 기준선 확보.",
    "gate": "Events must be reviewed before any A/B test starts.",
    "gateKo": "A/B 테스트 시작 전 이벤트 정의 검수.",
    "url": "/market-research/opportunities"
  },
  "channel-research": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find the communities, creator channels and ad surfaces where developer tool buyers already discuss deployment. The posting explicitly asks for knowledge of effective developer tool awareness channels.",
    "briefKo": "개발자 도구 구매자가 배포에 대해 이야기하는 커뮤니티, 크리에이터 채널, 광고 지면을 찾습니다. 공고가 요구하는 개발자 도구 인지 채널 이해에 해당합니다.",
    "kpi": "A ranked list of at least ten channels with reach notes.",
    "kpiKo": "근거 메모와 함께 10개 이상 채널 우선순위 정리.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "seo-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Crawl railway.com for technical SEO gaps and list the deploy questions that docs, templates and comparison pages do not answer yet. Include how the site appears in AI answers, the AEO half of the role.",
    "briefKo": "railway.com을 크롤링해 기술 SEO 공백을 찾고 문서, 템플릿, 비교 페이지가 아직 답하지 못하는 배포 질문을 정리합니다. AI 답변에서 사이트가 어떻게 인용되는지도 봅니다.",
    "kpi": "Issue list with severity and an AEO citation sample.",
    "kpiKo": "심각도별 이슈 목록과 AI 인용 샘플.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "messaging-brief": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a short brief for each of the four programs the posting names, SEO/AEO, brand, partnerships and lead capture, with one concrete v0 for each. The role asks you to draft programs and implement their v0.",
    "briefKo": "공고의 네 프로그램인 SEO/AEO, 브랜드, 파트너십, 리드 수집마다 짧은 기획서와 구체적 v0 한 가지를 씁니다. 프로그램을 기획하고 v0를 직접 구현하는 역할에 맞춥니다.",
    "kpi": "Four one-page briefs with one v0 each.",
    "kpiKo": "프로그램별 1장 기획서와 v0 1개씩.",
    "gate": "Each brief names the audience, channel, metric and owner.",
    "gateKo": "기획서마다 대상, 채널, 지표, 담당을 명시.",
    "url": "/market-research/opportunities"
  },
  "template-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Seed one-click deploy templates for popular stacks and invite authors to publish theirs on Railway, the same mechanic as the company's Open Source Partner Program. Works as the documentation and seeding layer of acquisition.",
    "briefKo": "인기 스택용 원클릭 배포 템플릿을 올리고 작성자에게 Railway 템플릿 등록을 제안합니다. 회사의 오픈소스 파트너 프로그램과 같은 방식입니다.",
    "kpi": "Templates seeded and new template-deploy events.",
    "kpiKo": "시딩 템플릿 수와 템플릿 배포 이벤트.",
    "gate": "Each template deploys cleanly in one click before listing.",
    "gateKo": "등록 전 원클릭 배포 성공 확인.",
    "url": "/market-research/search"
  },
  "technical-seo-fixes": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship the crawl, schema, redirect and page speed fixes found in the audit as small pull requests. The posting wants technical acumen deep enough to make technical SEO improvements in the code.",
    "briefKo": "점검에서 찾은 크롤링, 스키마, 리다이렉트, 페이지 속도 문제를 작은 풀 리퀘스트로 반영합니다. 공고는 코드에서 기술 SEO를 개선할 정도의 기술 이해를 요구합니다.",
    "kpi": "Fixes merged and indexed page coverage up.",
    "kpiKo": "수정 배포 수와 색인 페이지 증가.",
    "gate": "Each change shows a before and after check.",
    "gateKo": "변경마다 전후 검증 첨부.",
    "url": "/market-research/search"
  },
  "growth-dashboard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build one view that tracks visits, signups, deploy activations and paid upgrades weekly, split by channel and program. Use it as the only source for the weekly review.",
    "briefKo": "방문, 가입, 배포 활성화, 유료 업그레이드를 주간으로 보여주는 화면을 채널별, 프로그램별로 만듭니다. 주간 리뷰의 단일 자료로 씁니다.",
    "kpi": "Dashboard refreshed weekly and used in every review.",
    "kpiKo": "대시보드 주간 갱신 및 리뷰 상시 활용.",
    "gate": "No metric is shown without its event definition.",
    "gateKo": "이벤트 정의 없는 지표는 표시하지 않음.",
    "url": "/market-research/opportunities"
  },
  "weekly-growth-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every week review visits, signups, deploy activations and paid upgrades by channel, then choose the next experiment from the backlog. This is the recurring operating rhythm this plan assumes.",
    "briefKo": "매주 채널별 방문, 가입, 배포 활성화, 유료 업그레이드를 보고 백로그에서 다음 실험을 고릅니다. 이 계획이 가정하는 반복 운영 리듬입니다.",
    "kpi": "Review held every week with notes and one decision per loop.",
    "kpiKo": "주 1회 리뷰와 결정 1건 기록.",
    "gate": "Metrics must come from the instrumented funnel, not screenshots.",
    "gateKo": "계측된 퍼널 수치만 사용.",
    "url": "/market-research/opportunities"
  },
  "demo-videos": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Produce short deploy demos that creators and campaigns can post, showing a real app going from repo to live URL. The posting lists creating demos for new campaigns as a core skill.",
    "briefKo": "크리에이터와 캠페인이 올릴 수 있는 짧은 배포 데모를 제작합니다. 실제 앱이 저장소에서 라이브 주소까지 가는 모습을 담습니다. 공고는 새 캠페인용 데모 제작을 핵심 역량으로 꼽습니다.",
    "kpi": "Demos published and views per demo.",
    "kpiKo": "배포 데모 수와 영상별 조회수.",
    "gate": "Each demo runs on the current product build.",
    "gateKo": "최신 제품 빌드에서 데모 재현 확인.",
    "url": "/market-research/channels"
  },
  "lead-capture-forms": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Add a simple email capture path to template and docs pages and follow up with docs plus a starter template. The posting names lead capture as one of the programs a hire may own.",
    "briefKo": "템플릿과 문서 페이지에 간단한 이메일 수집 경로를 붙이고 문서와 스타터 템플릿으로 후속 안내합니다. 공고가 직접 맡을 수 있는 프로그램으로 리드 수집을 꼽습니다.",
    "kpi": "Capture rate and signups started from captured leads.",
    "kpiKo": "수집률과 수집 리드발 가입 수.",
    "gate": "Capture form must state what the email is used for.",
    "gateKo": "수집 폼에 이메일 사용 목적 명시.",
    "url": "/market-research/opportunities"
  },
  "creator-outreach": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Shortlist developers who already teach deploying on Railway and invite them to a paid pilot with referral links and demo assets. Expanding creator networks is the first channel the posting names.",
    "briefKo": "이미 Railway 배포를 가르치는 개발자를 추려 추천 링크와 데모 자료를 주는 유료 파일럿에 초대합니다. 공고가 첫 번째로 꼽은 채널 확장이 크리에이터 네트워크입니다.",
    "kpi": "Outreach reply rate and signed pilot creators.",
    "kpiKo": "회신율과 파일럿 계약 크리에이터 수.",
    "gate": "Pilot terms are written down before any payment.",
    "gateKo": "지급 전 파일럿 조건 문서화.",
    "url": "/creator-scout"
  },
  "aeo-answer-pages": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Publish pages that answer real deploy questions in a way search engines and AI answer engines can quote, with schema and links to docs. This combines the SEO/AEO program with the technical and content SEO emphasis in the posting.",
    "briefKo": "검색 엔진과 AI 답변 엔진이 인용할 수 있게 실제 배포 질문에 답하는 페이지를 스키마와 문서 링크와 함께 발행합니다. 공고의 SEO/AEO와 기술, 콘텐츠 SEO 강조를 함께 다룹니다.",
    "kpi": "Organic entrances and AI referral sessions to new pages.",
    "kpiKo": "신규 페이지 자연 유입과 AI 유입 세션.",
    "gate": "Each page answers a question confirmed in keyword research.",
    "gateKo": "키워드 조사에서 확인된 질문만 다룸.",
    "url": "/market-research/search"
  },
  "referral-program": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a v0 referral program that gives creators and happy users a link, a simple dashboard and a clear reward rule. Referral programs are explicitly listed among the earned channels to expand.",
    "briefKo": "크리에이터와 만족한 사용자에게 추천 링크, 간단한 대시보드, 명확한 보상 규칙을 주는 추천 프로그램 v0를 만듭니다. 공고는 추천 프로그램을 확장할 어닝 채널로 직접 언급합니다.",
    "kpi": "Referred signups and share of referred activations.",
    "kpiKo": "추천 가입 수와 추천 가입 활성화 비율.",
    "gate": "Reward rule must fit unit economics before launch.",
    "gateKo": "출시 전 보상 규칙이 단위 경제성에 맞아야 함.",
    "url": "/market-research/opportunities"
  },
  "ooh-campaign-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a small paid and out-of-home pilot with tracked landing URLs to learn which surfaces bring developers to Railway. The posting names digital and out-of-home advertising among channels to expand.",
    "briefKo": "추적용 랜딩 주소로 소규모 유료 및 옥외 광고를 집행해 어떤 지면이 개발자를 데려오는지 봅니다. 공고는 디지털 및 옥외 광고를 확장 채널로 언급합니다.",
    "kpi": "Cost per signup and branded search lift during the pilot.",
    "kpiKo": "가입당 비용과 파일럿 기간 브랜드 검색 증가.",
    "gate": "Spend cap set before launch and stop rule written.",
    "gateKo": "집행 전 예산 상한과 중단 기준 설정.",
    "url": "/market-research/channels"
  },
  "monthly-channel-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Once a month compare cost and quality by channel using the dashboard and move budget toward the best lane. Keeps paid tests, creators and referrals under one review.",
    "briefKo": "한 달에 한 번 대시보드로 채널별 비용과 품질을 비교하고 성과 좋은 채널로 예산을 옮깁니다. 유료 테스트, 크리에이터, 추천을 한 번에 점검합니다.",
    "kpi": "Monthly budget shift decision recorded with reasons.",
    "kpiKo": "월별 예산 이동 결정과 근거 기록.",
    "gate": "A channel is only scaled after two profitable periods.",
    "gateKo": "두 기간 연속 흑자일 때만 확대.",
    "url": "/market-research/channels"
  },
  "partner-co-marketing": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Package co-branded launch kits with pilot creators and publish one launch per partner, tracking signups by referral code. Moves creator relationships from one-off posts to a repeatable partnerships program.",
    "briefKo": "파일럿 크리에이터와 공동 브랜드 런치 키트를 만들어 파트너별 런치를 하나씩 발행하고 추천 코드로 가입을 추적합니다. 관계를 일회성 게시물에서 반복 가능한 파트너십으로 발전시킵니다.",
    "kpi": "Signups per partner launch and repeat partner rate.",
    "kpiKo": "파트너별 유입 가입과 재참여 파트너 비율.",
    "gate": "Assets approved by both sides before publishing.",
    "gateKo": "발행 전 양측 자료 검수.",
    "url": "/creator-scout"
  },
  "landing-ab-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run controlled tests on the homepage and key landing pages, starting with two headline variants that reflect the messaging brief. The posting stresses a data-driven mindset and snowballing experiments.",
    "briefKo": "홈페이지와 주요 랜딩 페이지에서 메시지 기획서를 반영한 헤드라인 두 가지로 통제 실험을 시작합니다. 공고는 데이터 중심 태도와 눈덩이처럼 쌓이는 실험을 강조합니다.",
    "kpi": "Lift in landing to signup rate with significance.",
    "kpiKo": "랜딩에서 가입까지 전환율 상승과 유의성.",
    "gate": "Test runs at least two weeks with no overlapping campaign change.",
    "gateKo": "최소 2주, 중복 캠페인 변경 없이 진행.",
    "url": "/"
  },
  "onboarding-email-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Compare two welcome sequences for new signups and check which drives more first deploys and upgrades. This is the testing leg for the lead capture and retention side of the funnel.",
    "briefKo": "신규 가입자용 환영 메일 두 가지를 비교해 어느 쪽이 첫 배포와 업그레이드를 더 만드는지 확인합니다. 리드 수집 이후 전환과 재방문의 실험 축입니다.",
    "kpi": "First-deploy rate and upgrade rate by sequence.",
    "kpiKo": "시퀀스별 첫 배포율과 업그레이드율.",
    "gate": "Unsubscribe rate stays under the agreed ceiling.",
    "gateKo": "수신 거부율 합의 상한 이하 유지.",
    "url": "/market-research/opportunities"
  },
  "growth-playbooks": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write short internal playbooks for each program covering steps, tools, owners and the metric it moves so the next hire can repeat the loop. The posting values leverage and systems over coordination.",
    "briefKo": "프로그램별로 단계, 도구, 담당자, 움직이는 지표를 담은 짧은 내부 플레이북을 써서 다음 사람이 같은 루프를 반복할 수 있게 합니다. 공고는 조정보다 시스템, 즉 레버리지를 강조합니다.",
    "kpi": "One playbook per program reviewed by the team.",
    "kpiKo": "프로그램별 플레이북 1종과 팀 검수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  }
};
