---
title: "보안 이슈 데일리 클리핑"
subtitle: "매일 X에서 모은 보안 뉴스"
date: 2026-11-06 20:30:00 +0900
category: tech
group: blog
tags: ["보안뉴스", "클리핑", "daily"]
---

매일 X에 올라오는 **최신 보안 이슈**를 한 곳에 모은다. 

*최근 업데이트: {{ site.time | date: "%Y-%m-%d" }}*

> **규칙** — 하루 최소 1건, 월 최소 28건. 새로 추가한 건은 각 월 블록의 **맨 위**에 쌓는다(최신이 위로).

---

## 2026년 12월

### 12/24

- [QuickFetch 카드 스키밍 공급망 공격 — DigiCert 장바구니에서 카드 정보 탈취 코드 발견(12/22): 외부 번역 서비스 OneLink의 설정 파일을 변조, WebRTC로 스키머를 내려받아 CSP connect-src 우회, Gap·Lowe's·Barnes & Noble도 표적, 실제 카드 유출 규모는 미확인](https://x.com/The_Cyber_News/status/2135835336643104879)
- [Proxmox VE SDN 결함 패치 — CVE-2026-158251(CVSS 9.1): 서브넷 ID 검증 불일치로 SDN 관리자(PVESDNAdmin) 권한 계정이 노드에서 root 권한 명령 실행, libpve-network-api-perl 1.6.16에서 수정, 12/21 제조사 공지](https://x.com/TheHackerWire/status/2135805135741661453)

### 12/23

- [W3C 내부망 침해 — GHSA-h42g-x9f9-rgvr(CVSS 9.8, CVE 미할당): 공개 HTML 검사기(Nu HTML Checker) 결함으로 인증 없이 명령 실행, 32시간 동안 내부 시스템을 이동하며 비밀번호 해시 탈취, 전체 계정 비밀번호 초기화, 웹 표준 문서 변조 없음, 26.12.22에서 수정, 12/21 공개](https://x.com/TheHackersNews/status/2135431097999876389)
- [Linux 커널 CVE 하루 548건 공개 — CVE-2026-146388: 14년 된 TUN 드라이버 결함(해제된 메모리 참조)으로 일반 로컬 사용자가 커널 메모리 임의 주소 읽기 가능(user·network namespace 생성 권한 필요), 6.1.196·6.6.166·6.12.123·6.18.69·7.3.10에서 수정, Debian 12·13은 12/23 기준 미패치, 알려진 악용 없음](https://x.com/TheHackersNews/status/2135712155337097526)

### 12/22

- [iPhone 0-day 표적 공격 악용 가능성 — CVE-2026-145459: MobileBackup이 조작된 SQLite DB를 처리할 때 임의 코드 실행, iOS 27.3 이전 버전 사용자를 노린 정교한 공격 보고, 12/21 iOS·iPadOS 27.3.1에서 수정(총 3건)](https://x.com/The_Cyber_News/status/2135229615870492808)
- [Ivanti 클라우드 ITSM 전면 중단 — 탈취된 연동 자격 증명으로 일부 고객 Microsoft 365 접근, ARTEX 등 AI 자동화 도구 사용, 12/17 첫 의심 활동·12/21 서비스 중단, 0-day 정황은 없음](https://x.com/The_Cyber_News/status/2135205965838635208)
- [OpenWrt 13년 된 결함 패치 — uhttpd 결함(CVSS 9.8): 라우터 웹 관리 페이지에 접근 가능하면 로그인 없이 root 권한 명령 실행, 기본 방화벽은 인터넷에서의 접근 차단, 25.12.7에서 수정](https://x.com/TheHackersNews/status/2135297438521106546)

### 12/21

- [Google Gemini 대화 제목 노출 — 웹 앱 알림 채널이 공개로 분류되어 로그인 없이 다른 사용자의 비공개 대화 제목 열람 가능, 프롬프트·답변 본문은 노출되지 않음, 11/19 수정·12/19 공개](https://x.com/The_Cyber_News/status/2134945603389956155)

### 12/20

- [Tenable Security Center 결함 패치 — CVE-2026-131888(CVSS 9.9): 취약점 분석 필터의 SQL 인젝션으로 낮은 권한 계정이 다른 조직 데이터·호스트 파일 열람 가능, CVE-2026-131889(CVSS 9.1): 관리자 권한 계정의 OS 명령 실행, 6.10.0에서 수정](https://x.com/TheHackerWire/status/2134653800350629940)

### 12/19

- [Chrome FileAPI UAF 패치 — CVE-2026-155242(CVSS 9.6): 조작된 HTML 페이지로 샌드박스 밖에서 임의 코드 실행 가능, 159.0.8154.112에서 수정](https://x.com/TheHackerWire/status/2134291412317327466)

### 12/18

- [VMware 취약점 13건 패치 — CVE-2026-149556·149557·149558(각 CVSS 9.3): 게스트 관리자 권한으로 VM을 탈출해 호스트에서 코드 실행, 149556은 ESX·Workstation·Fusion, 나머지 둘은 Workstation·Fusion 영향, 12/17 VMSA-2026-0012 공개](https://x.com/The_Cyber_News/status/2133839951800459491)
- [1Password 침해 경위 공개 — LinkedIn 가짜 면접의 코딩 과제로 개발자 개인 PC 감염, 이후 회사 기기로 이동해 GitHub 토큰 탈취, 미국 환경 일부 고객의 이름·이메일·계정 정보 유출, 볼트 접근 증거는 없음, 12/17 조사 결과 발표](https://x.com/The_Cyber_News/status/2133786095217479858)
- [Acronis Backup 플러그인(cPanel·WHM) 결함 2건 악용 중 — CVE-2026-152070·152079(각 CVSS 8.8): Linux 서버 로컬 권한 상승, 1.9.3 HF5(빌드 1.9.3.1039)에서 수정, 석 달 사이 악용된 결함 총 4건](https://x.com/TheHackersNews/status/2133808227313914006)

### 12/17

- [Cisco ASA·FTD VPN 결함 악용 중 — CVE-2026-131524(CVSS 10.0): VPN 웹 서버 결함으로 인증 없이 root 권한 RCE, 수정 버전은 9/16 배포됐으나 CVE는 12월에 공개, 11월 악용 인지, 우회책 없음, CISA KEV 등재(조치 기한 12/19)](https://x.com/The_Cyber_News/status/2133425649469800744)
- [PHP 전체 지원 버전 긴급 보안 업데이트 예고 — 최고 등급 Critical(기본값이 아닌 설정·드문 구성에서 성립), 12/17 8.2.37·8.3.38·8.4.29·8.5.14·8.6.1 배포로 15건 수정](https://x.com/The_Cyber_News/status/2133403411999866965)
- [Booking.com 신분증 정보 노출 가능성 — 외부 본인 확인 업체 침해로 신분증 개인정보·제출 이미지·확인 결과 접근 가능성, 자체 시스템 영향 없음, 피해 규모 미공개](https://x.com/The_Cyber_News/status/2133564652378566780)

### 12/16

- [Oracle Database "Oracle24Shell" — CVE-2026-127507(CVSS 9.8): XML DB의 HTTP 인증 헤더 처리 중 메모리 범위 밖 쓰기로 로그인 없이 OS 명령 실행, 19c·21c·23ai 영향, 12/15 패치, 알려진 악용 없음](https://x.com/TheHackersNews/status/2133087693991280842)
- [RandReaper UEFI 와이퍼 — 이란 연계 추정 해커가 이스라엘 방산 관련 기업 공격, Rust로 작성, OS 로드 전에 디스크 전체를 무작위 데이터로 덮어써 시스템 사용 불능화](https://x.com/TheHackersNews/status/2133098700943872408)

### 12/15

- [Apple iOS 27.3 보안 결함 100건 이상 패치 — CVE-2026-132409: 커널 UAF로 앱이 root 권한 획득 가능, Trail of Bits의 Paweł Płatek 제보, 12/14 배포](https://x.com/The_Cyber_News/status/2132748173814972791)
- [Microsoft 365 SoftSeal 결함 악용 피싱 — GitHub·Cisco 등 101개 브랜드의 실제 주소로 위장해 이메일 인증 통과, 10월부터 약 두 달간 5만 건 이상 확인, 1,000만 명 이상 도달 추정(Guardio Labs)](https://x.com/The_Cyber_News/status/2132682718823481799)

### 12/14

- [Vite 결함으로 개발 서버 백도어 설치 — CVE-2026-140097(CVSS 9.1): Claude Code·Codex·Gemini CLI 자격 증명과 .env·AWS·K8s 설정 탈취, SSH 키 설치, 20개국 48개 호스트 감염 확인](https://x.com/TheHackersNews/status/2132392650523267392)

### 12/13

- [Microsoft 365 데스크톱 앱 로그인 장애 — 12/12 Word·Excel 등에서 로그아웃 후 로그인 페이지가 열리지 않는 오류 반복, 장애 번호 OP1589375, 복구 완료](https://x.com/The_Cyber_News/status/2131989442542133689)

### 12/12

- [GitHub 내부 저장소 약 4,300개 유출 확인 — 5월 악성 Nx Console(VS Code 확장)로 직원 토큰 탈취, 기존 발표 약 3,800개에서 증가, 일부에 고객 이름·업무 연락처 포함, 고객 저장소 접근 증거 없음, 12/10 발표](https://x.com/The_Cyber_News/status/2131420700456239283)
- [Vite RCE 악용 중 — CVE-2026-140097(CVSS 9.1): 네트워크에 노출된 개발 서버에서 인증 없이 RCE, 700개 이상 IP에서 AI API 키·클라우드 자격 증명·GitHub 토큰 노림, 12/11 CISA KEV 등재(조치 기한 12/14)](https://x.com/TheHackersNews/status/2131649657474552210)

### 12/11

- [Microsoft IIS 긴급 패치 — CVE-2026-105519(CVSS 8.1): 경로 처리 결함으로 인증 없이 접근 제한 우회, 구성에 따라 RCE, 실제 악용 확인, 12/10 배포, 별개 결함인 NemesIIS 피해 서버는 3,000대 이상](https://x.com/The_Cyber_News/status/2131212466092998667)

### 12/10

- [Ivanti ITSM 공격 시도 포착 — CVE-2026-126124(CVSS 10.0, 역직렬화 RCE) 패치 하루 만에 허니팟에서 인증 없는 RCE 시도 탐지, 실제로 노린 CVE는 미확인](https://x.com/TheHackersNews/status/2130916015441870895)

### 12/09

- [NemesIIS 악용 시작 — CVE-2026-142748: 패치 하루 만에 watchTowr·Defused가 공격 시도 관측(이 시점에는 침해 확인 전)](https://x.com/The_Cyber_News/status/2130641111312175538)
- [Microsoft IIS "NemesIIS" 패치 — CVE-2026-142748(CVSS 9.8): ASP.NET 런타임 컴파일 결함, 기본 설정에서 HTTP 요청 하나로 인증 없이 RCE, 12/8 패치](https://x.com/The_Cyber_News/status/2130499934243942500)

### 12/08

- [Microsoft Active Directory 권한 상승 취약점 PoC 공개 — CVE-2026-118148(CVSS 8.8, Critical): AD Domain Services의 권한 확인(authorization check) 결함으로 SYSTEM 권한 획득 가능, 11/10 11월 Patch Tuesday에서 수정](https://x.com/The_Cyber_News/status/2130049208325439780)
- [Telegram 음성 메시지 원클릭 해킹 결함 — 조작된 음성 메시지의 재생 버튼만 눌러도 공격자 코드 실행, 추가 다운로드·링크 불필요, 수정 전 iOS·Android·데스크톱 전 빌드 영향, macOS 데모에서 계산기 실행 시연, 채팅·파일·토큰 등 Telegram 프로세스가 접근 가능한 데이터 탈취 가능](https://x.com/The_Cyber_News/status/2129929810482966963)

### 12/07

- [Chrome, 2027년 3월부터 P-256 인증서 차단 — 특정 HTTPS 인증서를 쓰는 웹사이트를 2027년부터 신뢰하지 않을 예정](https://x.com/The_Cyber_News/status/2129558307862180311)

### 12/06

- [OpenAI·Anthropic, 인터넷 암호의 수학적 약점 발견 확인 — 미공개 AI 모델 테스트 중 연구진이 찾아냈고, 이 발견을 계기로 NSA가 경고 발표](https://x.com/TheHackersNews/status/2129278839159398760)

### 12/05

- [EAGERBEE 백도어, 러시아·벨라루스 기관 수십 곳 공격 — 그동안 알려지지 않았던 52개 명령 스파이 플러그인 HiveMind 발견, 은밀한 데이터 탈취·lateral movement·원격 제어 가능](https://x.com/TheHackersNews/status/2128886763209007398)

### 12/04

- [Linux 커널 Netfilter 결함 — CVE-2026-139281(CVSS 9.1): 21년 된 conntrack 결함으로 조작된 IPv6 패킷을 보내 원격에서 방화벽 우회, 인증·사용자 상호작용 불필요, Debian stable은 미패치](https://x.com/TheHackersNews/status/2128556910370771006)

### 12/03

- [이란 연계 해커, 미국·영국 수도·에너지 시스템 공격 확대 — 단순 defacement에서 산업제어시스템(ICS) 조작으로 수위를 높였고 공격에 AI도 활용](https://x.com/TheHackersNews/status/2128366679076057593)

### 12/02

- [Docker Sandboxes 결함 — 악성 AI agent kit 업데이트로 새 승인 프롬프트 없이 개발자의 OpenAI·Anthropic·GitHub API 키 탈취 가능, v0.55.0에서 수정](https://x.com/TheHackersNews/status/2127791937038242176)
- [Linux 커널 USB2Shell — CVE-2026-98232: 악성 USB 장치로 패치 안 된 Linux에서 root 획득, 화면 잠금 상태에서도 로그인·클릭·드라이브 마운트 불필요, 공개 USB 포트(결제 단말기·셀프 키오스크·EV 충전기)가 위험 시나리오로 지목됨(실제 침해 사례는 없음)](https://x.com/TheHackersNews/status/2127792523687137386)
- [Django4Shell — CVE-2026-124827(CVSS 9.0): GeoDjango 폼 입력으로 임의 파일 쓰기·RCE 가능, Django 보안 패치가 두 번 실패한 뒤 나온 신규 critical 결함](https://x.com/TheHackersNews/status/2128120317352563071)

### 12/01

- [OpenAI Codex용 Daybreak 플러그인 공개 — 코드 스캔·복잡한 취약점 조사·수정안 검토를 한곳에서, 기존 보안 도구 결과를 Codex로 가져와 영향도 순위화·근거 확인, 패치는 Daybreak가 준비하고 merge·배포는 엔지니어가 결정, Daybreak Defense Factory를 개발 워크플로에 통합](https://x.com/The_Cyber_News/status/2127402872883347637)

## 2026년 11월

### 11/30

- [New Balance Japan 데이터 유출 — PLAID의 KARTE 서비스 무단 접근으로 공식 온라인스토어 고객 레코드 최대 374만 건 노출, 고객번호·성별·생년월일·최근 구매 상품명 포함(이름·전화번호·카드정보·로그인 비밀번호는 제외), 11/26 유출 공지, 374만은 상한 추정치로 실제 피해 고객 수는 미확정](https://x.com/The_Cyber_News/status/2127083905857855862)

### 11/29

- [SAT 운영사 College Board 해킹 — 사용자 이름·이메일 주소 노출, 일부 계정 비밀번호 재설정 시도 가능, 공격자가 신규 계정 생성·CSS Profile 학자금 지원 신청 시스템에 접근, 추수감사절 주말 동안 두 서비스 일시 중단돼 마감 앞둔 일부 지원자 신청 불가](https://x.com/The_Cyber_News/status/2126999272612905234)

### 11/28

- [미 공군 클라우드 플랫폼 Cloud One 침해 — 군사·인사·물류 민감 데이터 노출 위험, Reuters 소식통 3명이 침입 사실 전달(그중 2명은 업그레이드 작업 중 발견됐다고 밝힘), Cloud One 전반 업무 차질·백오피스 애플리케이션 이전 계획 중단·기존 애플리케이션 업데이트 차단](https://x.com/The_Cyber_News/status/2126316366118748292)
- [Telegram, iPhone 대규모 해킹 경고 — 구버전 iOS 사용자에게 보안 알림 발송(11/27 CEO Pavel Durov 발표), 웹사이트 방문만으로 취약 기기 침해 가능, 설정에서 최신 iOS 업데이트 설치 권고, 피해 규모·대상 iOS 버전·특정 캠페인 연관성 미공개, 알림 수신이 해킹 증거는 아님](https://x.com/The_Cyber_News/status/2126540490485256537)

### 11/27

- [Node.js 27 알파 HTTP 보안 보호 추가·TLS 1.2 renegotiation deprecated — 27.0.0-alpha.0.2.0(11/26 릴리스): HTTP 클라이언트의 열린 연결 재사용 시 응답과 요청을 잘못 짝짓는 결함 CVE-2026-105481 수정 포함, TLS 1.2 renegotiation 비활성화 옵션 추가(TLS 1.2 제거나 기본 비활성화는 아님), HTTP/2 메모리 한도·HTTPS connection pooling 변경](https://x.com/The_Cyber_News/status/2126134380942995553)

### 11/26

- [미 재무부 FinCEN 사이버 공격 확인, 시스템 일부 오프라인 전환 — 네트워크 일부에 무단 접근 확인, 조사 기간 중 예방 차원에서 일부 시스템 중단, BSA E-Filing 웹사이트는 계속 운영되지만 일부 서비스 일시 이용 불가, 자금세탁·테러자금 조달 수사에 쓰이는 금융 보고서를 수집하는 기관](https://x.com/The_Cyber_News/status/2125783535164518454)

### 11/25

- [Microsoft 365 대규모 장애 후 내부 코드 레드 선언 — 11/12~13 약 24시간 장애로 Outlook·Teams·Copilot·Exchange Online 중단, 사이버 공격·AI 에이전트 원인 아님, CEO 사티아 나델라 공개 사과, M365 Core 사장 제이슨 헨더슨 "이전 Exchange Online 장애 중 이렇게 오래 이메일 없이 지낸 적 없다", 장애 예방·빠른 복구를 최우선 과제로 지정](https://x.com/The_Cyber_News/status/2125456301031592373)

### 11/24

- [EU 집행위원회, 사이버 공격으로 사용자 개인정보 유출 확인 후 EU Academy 접근 차단 — 11/23 EU 기관 강좌·워크숍 온라인 학습 플랫폼의 일반 이용자 접근 차단, 광범위한 사이버 공격 관련 사건 중 개인정보 유출을 공개 확인한 첫 서비스, 피해 사용자 수·서비스 재개 시점·비밀번호 유출 여부 미공개](https://x.com/The_Cyber_News/status/2124876659111444727)

### 11/23

- [VirusTotal 랜섬웨어 탐지 업데이트 — 실행 중 사용자 문서를 실제로 암호화하는지 확인하는 행위 기반 검사 도입, 75개 AV 엔진 탐지 0건이던 Python 랜섬웨어 샘플 탐지, VirusTotal·Google Threat Intelligence에 검증된 암호화 태그·강화된 랜섬웨어 행위 룰·실시간 헌팅 지원 추가](https://x.com/The_Cyber_News/status/2124555073246405114)

### 11/22

- [Upload2Shell — CVE-2026-125396: Ghostscript Type 1 폰트 로더 결함, 10.08.0 이전 버전 영향, WordPress·Roundcube 웹메일·Linux 프린트 서버가 미리보기·썸네일·인쇄 처리 중 업로드 파일을 Ghostscript에 넘기면서 명령 실행 가능(Ghostscript를 직접 노출하지 않아도 해당)](https://x.com/The_Cyber_News/status/2124386142728384993)

### 11/21

- [WhatsApp Android 취약점 3건(11월 보안 업데이트) — WhatsApp이 저장한 파일 삭제·사용자 IP 주소 노출·Meta AI Private Processing 보안 검사 우회, 이 중 IP 노출 취약점은 특정 스팸 메시지와 함께 악용됐을 가능성(피해 규모 미공개), CVE-2026-102769는 Android용 SQL 인젝션](https://x.com/The_Cyber_News/status/2124004881132331498)

### 11/20

- [phpAfterShell — CVE-2026-126714(CVSS v4.0 9.2): PHP 기본 파일 기반 세션 핸들러 결함, 10월 PHP2Shell 패치를 우회하고 별도 PHP 버그와 엮어 인증 없이 원격 코드 실행, 11/19 연구진 공개·시연](https://x.com/The_Cyber_News/status/2123600465673785672)
- [VMware vCenter 등 취약점 5건 패치(VMSA-2026-0009) — 최고 위험 CVE-2026-123890(CVSS 9.8): VMware Directory Service 인증 우회로 네트워크 접근만 있으면 로그인 없이 vCenter 장악, vCenter·SDDC Manager·VMware Tools 대상 CVSS 6.7~9.8, 우회책 없음, Broadcom 11/19 공개](https://x.com/The_Cyber_News/status/2123524464985964963)

### 11/19

- [PHP 보안 업데이트 사전 예고 — 11/19 14:00~14:30 UTC(한국 시간 23:00~23:30) 지원 중인 모든 PHP 브랜치에 패치 배포, 최고 심각도 Critical, 다만 Critical 이슈는 기본값이 아닌 설정이나 흔치 않은 구성에서만 악용 가능, 미리 준비해 두고 나오는 즉시 설치 권고(정기 4주 릴리스 주기)](https://x.com/The_Cyber_News/status/2123233606986551773)
- [NGINX HTTP/2 취약점 2건 — CVE-2026-123633·CVE-2026-123007(Critical): 메모리 손상으로 인증 없이 원격 코드 실행 가능, 둘 다 HTTP/2 클라이언트 연결 허용 시 해당, 하나는 일부 리버스 프록시 구성, 다른 하나는 정적 파일만 서빙하는 서버도 영향, 11/18 공개](https://x.com/The_Cyber_News/status/2123087843518296424)

### 11/18

- [Apache HTTP Server 취약점 악용 중 — CVE-2026-119618(CVSS 3.1 8.1): mod_http2 결함으로 인증 없이 원격 코드 실행, 11/11 2.4.71에서 수정, 싱가포르 CSA가 11/17 실제 악용·공개 PoC 존재 경고(피해 규모 미공개)](https://x.com/The_Cyber_News/status/2122929041464570334)
- [Perforce Puppet Enterprise 취약점 악용 중 — CVE-2026-115731(CVSS 4.0 9.4): 취약한 Puppet Server에서 Puppet 서비스 계정 권한으로 코드 실행, 11/3 공개, CISA가 11/17 KEV 등재, 미 연방 민간기관 12/1까지 조치](https://x.com/The_Cyber_News/status/2123024450417549750)

### 11/17

- [Google GTIG·Mandiant AI Threat Tracker — 공격자가 챗봇 활용을 넘어 AI 에이전트로 스캔·침투·내부 확산까지 사람 개입 거의 없이 자동화, 사이버범죄·스파이·영향력 공작 전반에서 AI 악용이 "임계 변곡점" 도달, 공격 시간 단축·규모 확대·다단계 침입을 기계 속도로 수행(11/16 발표)](https://x.com/The_Cyber_News/status/2122434785108771314)
- [Optimizely Web 공급망 공격 — 11/16 실험 플랫폼에 악성 JavaScript가 심겨 Zoom·BBC·CNN·Salesforce·GitLab·IKEA·HSBC·Equifax·Air France-KLM·Ledger·Peacock 등 178개 조직 사이트 방문자에게 유포, 암호화폐 지갑 주소 바꿔치기·결제 카드 정보 탈취·쿠키·스크린샷 수집, iPhone·iPad 사용자에게 Coruna·DarkSword 익스플로잇 킷 배포](https://x.com/The_Cyber_News/status/2122506787614245103)

### 11/16

- [Claude Code로 1994년식 Jeep Cherokee ECU 리버스 엔지니어링 — OBD2 포트가 없는 구형 ECU가 크라이슬러 구형 SCI 프로토콜을 쓴다는 걸 파악, $3 Arduino Nano로 내부 코드를 읽고 복사한 뒤 실행까지 성공(약 1주), NOx 과다로 떨어졌던 캘리포니아 배출가스 검사 통과](https://x.com/The_Cyber_News/status/2122152438815920160)

### 11/15

- [FBI FLASH 경보 — 공격자가 오픈소스 보안 테스트 프레임워크 ARTEX(Go, 외부 LLM을 연결해 지시를 명령으로 변환) AI 에이전트로 네트워크 공격 자동화, 탈취 계정·노출 앱·클라우드 권한을 엮어 일부는 3시간 안에 특권 접근 획득(11/13 발표)](https://x.com/The_Cyber_News/status/2121786067217183153)
- [M365 장애 악용 피싱 진행 중 — 11/12 Microsoft 365 장애를 미끼로 MS 서비스 상태 공지를 흉내 내고 실제 Exchange Online 장애 번호 EX1550543을 인용, "장애 중 보류된 메일을 복구하지 않으면 24시간 안에 삭제된다"며 가짜 복구 링크로 비밀번호 탈취, Microsoft Threat Intelligence가 11/13 탐지](https://x.com/The_Cyber_News/status/2121569566749044901)


### 11/14

- [Check Point Gaia OS 0-day 악용 중 — CVE-2026-123039(CVSS 7.8): DynamicCLI 서비스 결함으로 로컬 사용자가 root 권한 획득, 방화벽·관리 시스템 위험, 고객 수십 곳 대상 실제 악용 확인, CISA KEV 등재(11/13)](https://x.com/The_Cyber_News/status/2121502390960414879)

### 11/13

- [Europol Operation Endgame — Gootloader·CastleRAT·StealC 인프라 무력화, 서버 235대·도메인 257개 차단, 피해자 데이터셋 640만 건 회수(랜섬웨어 초기 침투·정보 탈취용 서비스형 사이버범죄 겨냥)](https://x.com/The_Cyber_News/status/2120925296681783789)
- [Microsoft 365 대규모 장애 — 11/12 미주 Exchange Online 메일함 접속 장애로 시작해 Outlook·Teams·SharePoint·Copilot·Defender XDR로 확산, 10시간 넘게 지속, 복구된 서버가 트래픽 재개 시 다시 먹통·완전 복구 시점 미정](https://x.com/The_Cyber_News/status/2121128140366098654)

### 11/12

- [Node.js 보안 결함 16건 패치 — CVE-2026-123864(High): 0-length TLS write가 유발한 UAF·OOB read로 인증 없이 타 연결 메모리(TLS 개인키 등) 유출, v22.23.5/v24.22.3/v26.13.1에서 수정](https://x.com/The_Cyber_News/status/2120723250011607191?s=46)
- [Ubuntu 26.10(Stonking Stingray), curl에 인증서 폐기(revocation) 검사 추가 — 폐기된 SSL 인증서 HTTPS 연결 차단, upki 지원 도입](https://x.com/The_Cyber_News/status/2120569228508254284)

### 11/11

- [Outlook 0-day 악용 중 — 특수 제작 메시지 파일을 열면 외부 콘텐츠 경고 없이 공격자 네트워크에 연결돼 Windows 인증 해시 유출, 계정·사전 접근 불필요](https://x.com/the_cyber_news/status/2120411774860378507?a=gn_AX65BRFOBiAwyr6Y&s=46)

### 11/10

- [Notepad++ 8.9.9 — 취약점 6건 패치(CVE 미할당), WM_COPYDATA 기반 조건부 플러그인 명령 실행·메모리 노출·버퍼 오버플로 등 수정](https://x.com/The_Cyber_News/status/2119841449709883738)

### 11/09

- [React Server Components 인증 불필요 RCE(GHSA-xqc2-xf4c-x3h3) — 로그인 없이 원격 코드 실행, CVSS v4 9.5(Critical), react-server-dom-webpack/parcel/turbopack 영향 (악용 조건은 까다로움)](https://x.com/The_Cyber_News/status/2119713352507335105?s=12)

### 11/08

- [ChatGPT Lockdown Mode 우회 취약점 — Check Point 발견, 숨은 팝업 트릭으로 사용자 모르게 전체 대화 기록 탈취·가짜 창·멀웨어 유포 가능 (ChatGPT Classic 데스크톱 앱)](https://x.com/the_cyber_news/status/2119247150672695322)

### 11/07

- [WordPress 코어 인증 불필요 RCE(CVE-2026-119977) — 로그인 없이 코드 실행 가능, 패치 당일부터 24만 건+ 공격 시도, CVSS 8.1(High), 미패치 4.7~7.1.3 영향](https://x.com/The_Cyber_News/status/2118970448402952590?s=46)

### 11/06

- [Microsoft Paint 0-click 취약점(CVE-2026-83844) — OOB read로 사용자 상호작용 없이 원격 코드 실행 가능, CVSS 8.1(High), Paint 11.2605.91.0에서 패치](https://x.com/the_cyber_news/status/2118513873972277757)
