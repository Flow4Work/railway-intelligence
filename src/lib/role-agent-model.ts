type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "organic",
    "name": [
      "SEO and AEO loop",
      "SEO·AEO 루프"
    ],
    "steps": [
      "Audit crawl, schema and answer coverage, ship code fixes, publish answer-ready pages, then re-check search and AI citations every two weeks.",
      "크롤링, 스키마, 답변 커버리지를 점검하고 코드를 고친 뒤 답변형 페이지를 발행하고, 2주마다 검색과 AI 인용을 다시 확인합니다."
    ],
    "measurement": [
      "Organic entrances, indexed pages and AI referral sessions per new page.",
      "신규 페이지별 자연 유입, 색인 페이지, AI 유입 세션."
    ],
    "channels": [
      "searchconsole",
      "analytics",
      "github"
    ]
  },
  {
    "id": "creators",
    "name": [
      "Creator and partner loop",
      "크리에이터·파트너 루프"
    ],
    "steps": [
      "Scout developers who already teach Railway, invite them to a pilot with links and demos, then convert the best into repeat co-marketing partners.",
      "이미 Railway를 가르치는 개발자를 찾아 링크와 데모를 주고 파일럿에 초대한 뒤, 성과가 좋은 사람과 반복 공동 마케팅 파트너로 발전시킵니다."
    ],
    "measurement": [
      "Signed creators, signups per partner code and repeat partner rate.",
      "계약 크리에이터, 파트너 코드별 가입, 재참여 파트너 비율."
    ],
    "channels": [
      "youtube",
      "x",
      "gmail"
    ]
  },
  {
    "id": "leads",
    "name": [
      "Lead capture loop",
      "리드 수집 루프"
    ],
    "steps": [
      "Capture emails on template and docs pages, send a short docs-first follow-up, and compare welcome sequences to lift first deploys.",
      "템플릿과 문서 페이지에서 이메일을 수집하고 문서 중심의 짧은 후속 메일을 보낸 뒤, 환영 메일 시퀀스를 비교해 첫 배포를 늘립니다."
    ],
    "measurement": [
      "Capture rate, lead to signup rate and first-deploy rate by sequence.",
      "수집률, 리드에서 가입까지 전환율, 시퀀스별 첫 배포율."
    ],
    "channels": [
      "product",
      "gmail",
      "analytics"
    ]
  },
  {
    "id": "experiments",
    "name": [
      "Weekly experiment loop",
      "주간 실험 루프"
    ],
    "steps": [
      "Review the dashboard every week, pick one hypothesis from the backlog, run it for at least two weeks and record the decision in the playbook.",
      "매주 대시보드를 보고 백로그에서 가설 하나를 골라 최소 2주 실행하고 결정을 플레이북에 기록합니다."
    ],
    "measurement": [
      "Experiments shipped per month and win rate.",
      "월별 배포 실험 수와 승률."
    ],
    "channels": [
      "analytics",
      "slack",
      "product"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "funnel-baseline": "experiments",
  "channel-research": "creators",
  "seo-baseline": "organic",
  "weekly-growth-review": "experiments",
  "messaging-brief": "experiments",
  "template-seeding": "organic",
  "growth-dashboard": "experiments",
  "technical-seo-fixes": "organic",
  "demo-videos": "creators",
  "lead-capture-forms": "leads",
  "creator-outreach": "creators",
  "aeo-answer-pages": "organic",
  "referral-program": "creators",
  "ooh-campaign-test": "creators",
  "monthly-channel-review": "experiments",
  "partner-co-marketing": "creators",
  "landing-ab-test": "experiments",
  "onboarding-email-test": "leads",
  "growth-playbooks": "experiments"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
