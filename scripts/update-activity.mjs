// Fetches the public contribution calendar and stores the last 120 days in activity.json.
// Only daily totals are stored, never repository names. Any error stops before writing.
import fs from 'node:fs';
const {GITHUB_TOKEN,GITHUB_REPOSITORY_OWNER:login,GITHUB_GRAPHQL_URL:url='https://api.github.com/graphql'}=process.env;
if(!GITHUB_TOKEN||!login)throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY_OWNER are required');
const to=new Date(),from=new Date(+to-119*864e5);from.setUTCHours(0,0,0,0);
const query='query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}';
const res=await fetch(url,{method:'POST',headers:{authorization:`bearer ${GITHUB_TOKEN}`,'content-type':'application/json','user-agent':'profile-readme'},body:JSON.stringify({query,variables:{login,from:from.toISOString(),to:to.toISOString()}})});
if(!res.ok)throw new Error(`GitHub answered ${res.status}`);
const json=await res.json(),weeks=json.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
if(json.errors||!weeks)throw new Error(`Unexpected answer: ${JSON.stringify(json.errors)}`);
const days=Object.fromEntries(weeks.flatMap(w=>w.contributionDays).filter(d=>d.contributionCount).map(d=>[d.date,d.contributionCount]));
fs.writeFileSync(new URL('activity.json',import.meta.url),JSON.stringify({noun:'contributions',end:to.toISOString().slice(0,10),days},null,1));
