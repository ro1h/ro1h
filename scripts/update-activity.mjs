// Fetches the public contribution calendar and stores the last year in activity.json.
// Only daily totals are stored, never repository names. Any error stops before writing.
import fs from 'node:fs';
const {GITHUB_TOKEN,GITHUB_REPOSITORY_OWNER:login,GITHUB_GRAPHQL_URL:url='https://api.github.com/graphql'}=process.env;
if(!GITHUB_TOKEN||!login)throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY_OWNER are required');
// Without dates GitHub returns the last year, the same range and total as on the profile page.
const query='query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}';
const res=await fetch(url,{method:'POST',headers:{authorization:`bearer ${GITHUB_TOKEN}`,'content-type':'application/json','user-agent':'profile-readme'},body:JSON.stringify({query,variables:{login}})});
if(!res.ok)throw new Error(`GitHub answered ${res.status}`);
const json=await res.json(),cal=json.data?.user?.contributionsCollection?.contributionCalendar;
if(json.errors||!cal?.weeks?.length)throw new Error(`Unexpected answer: ${JSON.stringify(json.errors)}`);
const all=cal.weeks.flatMap(w=>w.contributionDays);
const days=Object.fromEntries(all.filter(d=>d.contributionCount).map(d=>[d.date,d.contributionCount]));
fs.writeFileSync(new URL('activity.json',import.meta.url),JSON.stringify({total:cal.totalContributions,end:all.at(-1).date,days},null,1));
