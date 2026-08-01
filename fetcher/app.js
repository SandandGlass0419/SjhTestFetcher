import { config } from 'dotenv';

// config .env
config({ quiet: true });
const userId = process.env.USER_ID;
const password = process.env.PASSWORD;

const mainPageURL = 'https://seoulsejong.sen.hs.kr';
const loginURL = 'https://seoulsejong.sen.hs.kr/dggb/cmm/actionLogin.do';
const testBankURL = 'https://seoulsejong.sen.hs.kr/41012/subMenu.do';
const boardListURL = 'https://seoulsejong.sen.hs.kr/dggb/module/board/selectBoardListAjax.do';


const mainPage = await fetch(mainPageURL);
const cookieStr = mainPage.headers.getSetCookie().map(e => e.split(';')[0]).join('; ');  // set cookie parser

const login = await fetch(loginURL, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Cookie': cookieStr,
  },
  body: new URLSearchParams({ afterUrl: "seoulsejong.sen.hs.kr", siteId: "SEI_00000739", act: "userLogin", userId: userId, password: password }).toString(), // match real field names from DevTools
  redirect: 'manual'
});

console.log(login.status);  //if 200: fail, if 302: success

const testBank = await fetch(testBankURL, {
    method: 'GET',
    headers: {
        'Cookie': cookieStr
    }
});

const boardListAjax = await fetch(boardListURL, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    'Cookie': cookieStr,
    'X-Requested-With': 'XMLHttpRequest',
    'Referer': 'https://seoulsejong.sen.hs.kr/41012/subMenu.do',
  },
  body: `bbsId=BBS_0000000000090317&bbsTyCode=base&customRecordCountPerPage=10&cmntSe=N`,
});

const body = await boardListAjax.text();
console.log();
