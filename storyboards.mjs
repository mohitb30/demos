export const demos={
'hotel-pricing':{src:'/apps/hotel-pricing/',vw:1256,vh:548,title:'Pricing and staffing dashboard',badge:'Demo data. Fictional hotel.',ask:'Want me to show how this could look for one room type at your hotel?',foot:'Demo data. Fictional hotel. Revenue and staffing effects are illustrative.',cur:[760,420],
 async run(t){
  await t.say('We built this dashboard to help independent hotels decide when to adjust rates.');await t.snap('open');await t.hold(2.2);
  await t.cam(1.9,'#d1',.9);await t.hold(1.6);await t.snap('decision');
  await t.say('Saturday’s Superior Doubles are selling fast: 13 booked, where 8 is usual by now.');await t.cam(1.9,'#cPace',1);await t.hold(2.3);await t.snap('pace');
  await t.cam(1,null,.7);await t.click('#goRate',.6);await t.hold(.2);
  await t.say('So we test a higher rate for that one room type.');await t.cam(1.6,'#rCalc',.8,.5,.45);await t.drag('#sl',145,162,135,175,32,1.6);await t.hold(.9);await t.snap('rate');
  await t.say('At €162 the night earns up to €187 more. With one room empty, still €25 more. Illustrative.');await t.hold(1.7);await t.click('#seg [data-n="1"]',.7);await t.hold(2);await t.snap('unsold');
  await t.cam(1.6,'#ok',.5,.5,1);await t.click('#ok',.5);await t.hold(.9);await t.cam(1,null,.6);await t.click('#back',.6);await t.hold(.2);
  await t.say('Then Sunday: 38 rooms check out, and three housekeepers can’t cover it.');await t.cam(1.9,'#cDep',.8);await t.hold(1.8);await t.snap('dep');await t.cam(1,null,.6);await t.click('#goStaff',.5);await t.cam(1.6,'#sCalc',.8,.5,.5);await t.hold(.9);await t.snap('short');
  await t.say('One more person covers the 26.6 hours of cleaning.');await t.cam(1.6,'#ok',.5,.5,1);await t.click('#ok',.5);await t.hold(1.7);await t.snap('cover');
  await t.cam(1,null,.6);await t.click('#back',.5);await t.say('Two decisions made, with the assumptions on screen.');await t.hold(2);await t.snap('done');await t.end(5);
 }},
'restaurant-planning':{src:'/apps/restaurant-planning/',vw:1256,vh:548,title:'Weekend staffing and order planner',badge:'Demo data. Fictional restaurant.',ask:'Want me to map this out for one of your busiest services?',foot:'Demo data. Fictional restaurant. Costs and waste are illustrative.',cur:[720,400],
 async run(t){
  await t.say('We built this planner to show restaurants what to order and when to add staff.');await t.snap('open');await t.hold(2.7);
  await t.say('Say Saturday dinner jumps from 62 bookings to 84.');await t.cam(1.25,'.ctl',.5,.3,.5);await t.drag('#sl',62,84,50,100,36,1.8);await t.hold(1.3);await t.snap('drag');
  await t.say('From 81 bookings you need a fifth server. The rule is one for every 22 covers.');await t.cam(1.75,'#sum',.8,.2,.4);await t.hold(1.1);await t.snap('server');await t.scroll(130,.8);await t.cam(1.75,'#why',.8,.5,.2);await t.hold(2);await t.snap('why');
  await t.say('Two orders go up: one more box of sea bass and one more lamb joint.');await t.cam(1.65,'#ing',.9,.5,.38);await t.hold(3);await t.snap('ing');
  await t.say('The other five stay the same. Stock and pack sizes already cover them.');await t.hold(3.2);
  await t.cam(1,null,.6);await t.say('The order list is ready before Thursday’s 16:00 cutoff.');await t.click('#mk',.6);await t.hold(.3);await t.cam(1.3,'#dl',.8);await t.hold(3.3);await t.snap('list');
  await t.say('Estimated waste goes from €90 to €97, so you see the trade-off.');await t.cam(1,null,.6);await t.click('#dl .acts button:first-child',.5);await t.scroll(-130,.5);await t.cam(1.75,'#sum',.8,1,.4);await t.hold(2.4);await t.snap('waste');await t.end(5);
 }},
'direct-bookings':{src:'/apps/hotel-booking/',phone:true,vw:390,vh:600,s:1.122,ask:'Want a free homepage mockup for your hotel?',foot:'Demo booking page. Fictional hotel, stock photography.',cur:[1010,470],
 async run(t){
  await t.say('Here’s the booking page we built to help hotels win direct bookings.');await t.snap('open');await t.hold(3.4);
  await t.say('The reason to book direct sits right next to the button.');await t.ring('.dock',2.6);await t.snap('dock');
  await t.scroll(470,1.5);await t.hold(.9);await t.snap('perks');
  await t.say('Guests pick their dates.');await t.click('#cta',.6);await t.hold(.6);await t.click('[data-d="12"]',.6);await t.hold(.3);await t.click('[data-d="14"]',.6);await t.hold(1);await t.snap('dates');
  await t.say('They compare rooms side by side, with the full price for the stay.');await t.click('#cta',.6);await t.hold(.5);await t.hold(3);await t.snap('compare');
  await t.click('#cmp [data-r="2"]',.6);await t.hold(.4);await t.say('Then they see what’s left, night by night.');await t.hold(2.5);await t.snap('avail');
  await t.say('Breakfast and free cancellation show beside the final price.');await t.scroll(130,.7,'#avail');await t.hold(.2);await t.ring('.dir',2.6);await t.snap('benefit');
  await t.say('No redirect to a booking site. The guest stays on the hotel’s own page.');await t.click('#cta',.6);await t.hold(3);await t.snap('held');await t.end(4.6);
 }},
'pump-leads':{src:'/apps/lead-list/',vw:1256,vh:548,title:'European lead list, pump supplier sample',badge:'Sample list. No contact data.',ask:'Tell me one market or buyer segment and I’ll send a small sample.',foot:'Real companies from public sources. Not contacted, and not customers of ours.',cur:[760,440],
 async run(t){
  await t.say('We built this lead list to help a pump supplier decide which companies to call first.');await t.snap('open');await t.hold(3.4);
  await t.say('Each row shows who to approach, why they fit, and where we found it.');await t.cam(1.4,'#tb tr:nth-child(2)',.9,0,.4);await t.hold(1.9);await t.snap('row');await t.cam(1.4,'#tb tr:nth-child(2)',1.1,1,.4);await t.hold(1.6);await t.snap('src');await t.cam(1,null,.6);await t.scroll(360,1.2);await t.hold(.5);await t.scroll(-360,.8);
  await t.say('Say you want Germany first. One click leaves four companies.');await t.cam(1.35,'#fc',.6,0,.5);await t.click('[data-v="Germany"]',.6);await t.hold(1.9);await t.snap('de');await t.cam(1,null,.6);
  await t.say('Tick the ones that fit what you sell.');await t.click('#tb tr:nth-child(1) input',.6);await t.hold(.2);await t.click('#tb tr:nth-child(2) input',.4);await t.hold(.2);await t.click('#tb tr:nth-child(3) input',.4);await t.hold(.8);await t.snap('tick');
  await t.say('Export the shortlist for your sales team.');await t.click('#ex',.7);await t.hold(.5);await t.cam(1.4,'#done',.7);await t.hold(2.4);await t.snap('export');
  await t.say('This is a sample of 12. We can build you a list of 1,000+ accounts for your market.');await t.cam(1,null,.6);await t.hold(4);await t.snap('offer');await t.end(5);
 }}
};
