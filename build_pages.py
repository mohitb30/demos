import json,os,html
B='https://mohitb30.github.io/demos'
O='site'; R='out'
P=[('hotel-pricing','Room rates and housekeeping for a busy weekend','A dashboard for an independent hotel decides one Saturday rate and one Sunday shift, and shows the assumptions behind both.','Want me to show how this could look for one room type at your hotel?','Fictional hotel and demo data. Revenue and staffing effects are illustrative.'),
('restaurant-planning','Staff and food orders when Saturday fills up','A weekend planner shows which two orders change and when a fifth server is needed as Saturday bookings go from 62 to 84.','Want me to map this out for one of your busiest services?','Fictional restaurant and demo data. Costs and waste are illustrative.'),
('direct-bookings','A hotel booking page built for direct bookings','A guest goes from the homepage to dates, rooms and availability on a phone, with the reason to book direct beside the button.','Want a free homepage mockup for your hotel?','Fictional hotel and demo data. Stock photography used under the Unsplash License.'),
('pump-leads','A European lead list for an industrial pump supplier','A filterable list of 12 real companies is narrowed to Germany and exported as a shortlist, with a public source for each one.','Tell me one market or buyer segment and I’ll send a small sample.','Company details come from public websites, opened on 23 December 2026. Suggested roles and fit are ours. The companies have not been contacted and have no connection with this demo.')]
css='''body{font-family:Inter,system-ui,sans-serif;background:#fff;color:#16181a;line-height:1.5;font-size:17px}
main{max-width:1040px;margin:0 auto;padding:14px 16px 48px}video{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#16181a;border-radius:8px}
h1{font-size:clamp(25px,4.2vw,38px);line-height:1.15;letter-spacing:-.025em;margin:20px 0 8px;font-weight:680;text-wrap:balance}p{margin:0 0 12px;max-width:68ch}.lead{font-size:clamp(17px,2vw,20px);color:#3f454b}
.ask{border-top:2px solid #16181a;margin-top:26px;padding-top:18px}.ask b{display:block;font-size:clamp(21px,3vw,27px);line-height:1.25;letter-spacing:-.015em;font-weight:650;text-wrap:balance}.ask span{color:#3f454b}
details{margin-top:24px;border-top:1px solid #d9dcdf;padding-top:12px}summary{cursor:pointer;font-weight:600;padding:6px 0}ol{margin:8px 0 0;padding:0;list-style:none}ol li{display:grid;grid-template-columns:52px 1fr;padding:5px 0;font-variant-numeric:tabular-nums}ol time{color:#6b7278}.note{color:#5d646b;font-size:15px;margin-top:20px}
@media(max-width:640px){main{padding:0 0 40px}video{border-radius:0}h1,.lead,.ask,details,.note{margin-left:16px;margin-right:16px}}
.g{display:grid;grid-template-columns:repeat(2,1fr);gap:34px 28px;margin-top:26px}.g a{color:inherit;text-decoration:none;display:block}.g img{width:100%;height:auto;display:block;border-radius:8px;border:1px solid #d9dcdf}.g h2{font-size:21px;line-height:1.25;letter-spacing:-.015em;margin:12px 0 4px;font-weight:650}.g a:hover h2{text-decoration:underline;text-underline-offset:3px}.g p{font-size:16px;color:#3f454b;margin:0}.g .d{color:#6b7278;font-size:15px;margin-top:4px}
@media(max-width:640px){.gal{padding:8px 16px 40px}.gal h1,.gal .lead{margin-left:0;margin-right:0}.g{grid-template-columns:1fr}}'''
open(O+'/assets/site.css','w').write(css)
e=html.escape
def head(t,d,url,img,up):return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{e(t)}</title><meta name="description" content="{e(d)}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(d)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{img}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:,"><link rel="stylesheet" href="{up}assets/base.css"><link rel="stylesheet" href="{up}assets/site.css"></head><body>
'''
cards=''
for s,t,d,a,n in P:
    j=json.load(open(f'{R}/{s}.json')); sec=round(j['duration'])
    li=''.join(f'<li><time>{int(c["start"])//60}:{int(c["start"])%60:02d}</time><span>{e(c["t"])}</span></li>' for c in j['cues'])
    h=head(t,d,f'{B}/{s}/',f'{B}/{s}/thumb.jpg','../')+f'''<main><video controls playsinline preload="metadata" poster="poster.jpg" width="1920" height="1080" aria-describedby="about"><source src="{s}.mp4" type="video/mp4"><a href="{s}.mp4">Open the video</a></video>
<h1>{e(t)}</h1><p class="lead" id="about">{e(d)}</p>
<div class="ask"><b>{e(a)}</b><span>Just reply to my email.</span></div>
<details><summary>Read the captions ({sec} seconds, no sound needed)</summary><ol>{li}</ol></details><p class="note">{e(n)}</p></main></body></html>
'''
    open(f'{O}/{s}/index.html','w').write(h)
    cards+=f'<a href="{s}/"><img src="{s}/thumb.jpg" width="1280" height="720" alt="Still from the video: {e(t)}"><h2>{e(t)}</h2><p>{e(d)}</p><p class="d">{sec} seconds</p></a>'
open(O+'/index.html','w').write(head('Four short product demos','Working demos for independent hotels, restaurants and industrial suppliers.',B+'/',f'{B}/hotel-pricing/thumb.jpg','')+f'<main class="gal"><h1>Four working demos, about 35 seconds each</h1><p class="lead">For independent hotels, restaurants and industrial suppliers. All four use demo or sample data.</p><div class="g">{cards}</div></main></body></html>\n')
