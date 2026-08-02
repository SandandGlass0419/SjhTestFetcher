# SjhTestFetcher
서울세종고 정기고사문제은행 시험문제 다운로드 링크 생성

## 어떻게 사용?
* [`filedata.json`](/filedata.json)` 를 보거나,
1. 레포지토리 복제하기
2. `npm install`
3. `app.js` 원하는 대로 바꾸기
4. `.env` 파일 만들기:
> *// .env*\
> USER_ID = 'your_user_id'  (당연히 [세종고](https://seoulsejong.sen.hs.kr) 꺼)\
> PASSWORD = 'your_password'
5. `node app.js`