# API Server

NestJS + TypeORM + PostgreSQL 기반 API 서버

## 시스템 요구사항

### 필수 설치
- **Node.js**: 18.x 이상 (권장: 20.x LTS)
- **PostgreSQL**: 15.x
- **pnpm**: 최신 버전

### 설치 확인
```bash
node --version    # v18.0.0 이상
pnpm --version    # 최신 버전
psql --version    # PostgreSQL 15.x
```

## 프로젝트 설정

### 1. 의존성 설치
```bash
pnpm install
```

### 2. PostgreSQL 설정

#### PostgreSQL 서비스 시작 (macOS)
```bash
brew services start postgresql@15
```

#### 데이터베이스 및 사용자 생성
```bash
# 데이터베이스 생성
/opt/homebrew/opt/postgresql@15/bin/createdb hongik

# postgres 사용자 생성
/opt/homebrew/opt/postgresql@15/bin/createuser -s postgres

# postgres 비밀번호 설정
/opt/homebrew/opt/postgresql@15/bin/psql -d hongik -c "ALTER USER postgres WITH PASSWORD '1234';"
```

#### 데이터베이스 설정 정보
```
Host:     localhost
Port:     5432
Database: hongik
Username: postgres
Password: 1234
```

### 3. 애플리케이션 실행

```bash
# 개발 모드 서버 실행 명령어
pnpm run start:dev

서버는 기본적으로 `http://localhost:8082` 에서 실행
```

### 빌드
```bash
# TypeScript 컴파일
pnpm run build
```

### 데이터베이스 관리
```bash
# 서비스 시작/중지
brew services start postgresql@15
brew services stop postgresql@15

# 서비스 상태 확인
brew services list

# 데이터베이스 목록 확인
/opt/homebrew/opt/postgresql@15/bin/psql -l

# 데이터베이스 삭제 (주의!)
/opt/homebrew/opt/postgresql@15/bin/dropdb hongik
```

## 기술 스택

- **Framework**: NestJS 11.x
- **Language**: TypeScript 5.7.x
- **ORM**: TypeORM 0.3.x
- **Database**: PostgreSQL 15
- **Package Manager**: pnpm

## 프로젝트 구조

```
src/
├── app.module.ts       # 메인 애플리케이션 모듈
├── main.ts            # 애플리케이션 엔트리 포인트
├── students/          # 학생 관리 모듈
│   ├── students.entity.ts
│   ├── students.module.ts
│   ├── students.service.ts
│   └── students.controller.ts
└── scraper/           # 스크래퍼 모듈
    ├── scraper.module.ts
    └── scraper.service.ts
```

## 문제 해결

### PostgreSQL 연결 실패
1. PostgreSQL 서비스가 실행 중인지 확인: `brew services list`
2. 데이터베이스가 생성되었는지 확인: `/opt/homebrew/opt/postgresql@15/bin/psql -l`
3. 사용자 권한 확인

### 포트 충돌
기본 포트(8082)가 사용 중인 경우:
```bash
PORT=3000 pnpm run start:dev
```
---

### DB postgre
brew services start postgresql@15
brew services stop postgresql@15
brew services list

### hongik 데이터베이스 생성
/opt/homebrew/opt/postgresql@15/bin/createdb hongik

### postgres 사용자 생성
/opt/homebrew/opt/postgresql@15/bin/createuser -s postgres

### postgres 비밀번호 설정
/opt/homebrew/opt/postgresql@15/bin/psql -d hongik -c "ALTER USER postgres WITH PASSWORD '1234';"

### 모든 데이터베이스 목록 보기
  /opt/homebrew/opt/postgresql@15/bin/psql -l
### 디비 삭제
/opt/homebrew/opt/postgresql@15/bin/dropdb hongik

1. psql 접속

  psql -h localhost -p 5432 -U postgres -d hongik
  # 비밀번호: 1234

2. 테이블 목록 보기

  \dt

  SELECT sid, name, email, degree, graduation FROM students;
  DELETE FROM students WHERE name = 'B32';