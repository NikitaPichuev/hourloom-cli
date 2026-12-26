// Generates markup, without making a network request. No third-party dependencies.
const choices=new Set(`accra addis-ababa adelaide algiers almaty amman amsterdam anchorage apia
athens auckland baku bangkok beirut belgrade berlin bishkek bogota brisbane
brussels bucharest budapest buenos-aires cairo caracas casablanca chicago
chisinau colombo copenhagen dakar darwin denver detroit dhaka doha dubai
dublin edmonton guam guatemala halifax harare helsinki ho-chi-minh hobart
hong-kong honolulu indianapolis irkutsk istanbul jakarta jerusalem
johannesburg kampala karachi kathmandu kigali krasnoyarsk kuala-lumpur kuwait
kyiv lagos lima lisbon london los-angeles luanda macau madrid managua manila
maputo melbourne mexico-city minsk montevideo montreal moscow mumbai muscat
nairobi new-york noumea novosibirsk oslo panama paris perth phoenix prague
riga riyadh rome santiago sao-paulo seoul shanghai singapore sofia stockholm
sydney tahiti taipei tallinn tashkent tbilisi tehran tokyo tomsk toronto
tripoli tunis ulaanbaatar vancouver vienna vilnius vladivostok warsaw windhoek
winnipeg yangon yekaterinburg yerevan zurich`.split(/\s+/));

export function embed({a='london',b='new-york',lang='en',theme='light'}={}){
  if(!['en','ru','es','zh'].includes(lang)||!['light','dark'].includes(theme))
    throw new RangeError('Unsupported language or theme');
  if(!choices.has(a)||!choices.has(b)||a===b) throw new RangeError('Choose two different city slugs');
  const params=new URLSearchParams({lang,a,b,theme});
  const src='https://hourloom.top/widget.html?'+params.toString().replaceAll('&','&amp;');
  return '<iframe title="Hourloom" referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" src="'+src+'" loading="lazy" style="width:100%;max-width:520px;height:420px;border:0;border-radius:16px"></iframe>';
}
