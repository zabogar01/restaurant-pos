/* Local drawings only. Report identity stays separate from the opening date. */
(() => {
  const $ = selector => document.querySelector(selector);
  const O = window.Office;
  const orders = [
    ['Table 2','Dining room','19:38','155.925'],
    ['Table 3','Terrace','20:02','80.000'],
    ['Table 6','Dining room','20:14','421.000']
  ];
  const recent = [
    ['2026-09-29','Tue 29 Sep',1480000n],
    ['2026-09-30','Wed 30 Sep',1852500n],
    ['2026-10-01','Thu 1 Oct',1638000n],
    ['2026-10-02','Fri 2 Oct',2643250n],
    ['2026-10-03','Sat 3 Oct',3187500n],
    ['2026-10-04','Sun 4 Oct',2017500n]
  ];
  const last = {id:'2026-10-05', opening:'2026-10-05', date:'Mon 5 Oct', net:2327575n, gross:2483500n,
    refunds:155925n, count:9n, discounts:247500n, voids:2n, value:342000n};
  const money = amount => amount.toLocaleString('id-ID');
  const amount = n => '<span class="amount">'+money(n)+'</span>';
  function historyFor(state){
    const day = {...last};
    const prior = recent.map(([opening,date,net])=>({id:opening,opening,date,net}));
    if(state==='one-day')return [day];
    if(state==='zero')Object.assign(day,{noOrders:true,net:0n,gross:0n,refunds:0n,count:0n,discounts:0n,voids:0n,value:0n});
    if(state==='prior-zero')Object.assign(prior.at(-1),{net:0n,count:1n,gross:80000n,refunds:80000n});
    if(state==='same-date'){
      prior.shift();
      prior.push({id:'close-41',opening:day.opening,date:day.date,closed:'14:00',net:2017500n});
      Object.assign(day,{id:'close-42',closed:'06:00',overnight:true});
    }
    if(state==='same')prior.at(-1).net=day.net;
    if(state==='overflow')Object.assign(day,{net:999999999999n,gross:999999999999n,
      refunds:0n,count:10000n,discounts:888888888888n,voids:650n,value:777777777777n});
    const days=[...prior,day];
    for(const report of days){
      report.sharedDate=days.some(other=>other!==report&&other.opening===report.opening);
    }
    return days;
  }
  function dayLabel(day,withYear=true){
    const date=day.date+(withYear?' 2026':'');
    return day.sharedDate?date+', closed '+day.closed+' WIB'+(day.overnight?' next day':''):date;
  }
  function comparison(day,previous){
    if(!previous)return 'First closed day. No earlier report to compare.';
    const difference=day.net-previous.net;
    const change=difference===0n?'Unchanged':difference>0n?'Up +'+amount(difference):'Down −'+amount(-difference);
    return change+' from '+dayLabel(previous)+(previous.net===0n?' (net sales 0)':'');
  }
  function figures(day,note){
    // Round the ratio once, half up, only for display. An empty denominator has no average.
    const average=day.count ? amount((2n*day.net+day.count)/(2n*day.count)) : '—';
    const tiles=[
      ['Gross sales',amount(day.gross),'Includes refunded orders'],
      ['Orders',amount(day.count),'Reached CLOSED'],
      ['Average sale',average,day.count?'Net sales ÷ orders':'No closed orders'],
      ['Net discounts',amount(day.discounts),'After refund reversals'],
      ['Refunds',amount(day.refunds),'Deducted from gross sales'],
      ['Whole-order voids',amount(day.voids),'Value before void '+amount(day.value)]
    ];
    return '<div class="net"><h3>Net sales</h3>'+amount(day.net)+
      '<p>'+note+'</p></div><dl class="figures">'+
      tiles.map(([label,value,help])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd><dd>'+help+'</dd></div>').join('')+'</dl>';
  }
  function trend(days){
    const peak=days.reduce((max,day)=>day.net>max?day.net:max,0n);
    return '<section class="trend" aria-labelledby="trend-title"><h3 id="trend-title">Net sales by closed business day</h3>'+
      '<p>Open a date to read its report.</p><ol>'+days.map(day=>{
        // Express the display length in thousandths of one percent, never a floating point amount.
        const width=peak?(day.net*100000n+peak/2n)/peak:0n;
        const href='report-detail.html?report='+day.id+(day.noOrders?'&amp;state=emptyday':'');
        return '<li><a href="'+href+'" aria-label="'+dayLabel(day)+', net sales '+money(day.net)+' IDR, open report">'+
          '<time datetime="'+day.opening+'">'+dayLabel(day,false)+'</time><span class="track" aria-hidden="true">'+
          '<span style="width:'+width/1000n+'.'+String(width%1000n).padStart(3,'0')+'%"></span></span>'+
          amount(day.net)+'</a></li>';
      }).join('')+'</ol></section>';
  }
  function showReports(state){
    const sales=$('#sales');
    if(state==='empty'){
      sales.innerHTML='<section class="office-empty"><h2>No closed business days yet</h2><p>Close the first business day at End of day to see its sales report here.</p></section>';
      return;
    }
    if(state==='partial'){
      sales.innerHTML='<section class="office-notice" role="alert"><strong>Day reports could not be loaded</strong><p>Sales figures and comparisons are unavailable. The open orders are up to date.</p></section>';
      retry(sales.firstElementChild,true);
      return;
    }
    const days=historyFor(state),day=days.at(-1);
    sales.innerHTML='<section class="snapshot" aria-labelledby="report-title">'+
      '<h2 id="report-title" tabindex="-1">Last closed day · '+dayLabel(day)+' · IDR</h2>'+
      figures(day,comparison(day,days.at(-2)))+trend(days)+'</section>';
  }
  // Part B is a separate drawing. It supplies no data to the stored reports.
  function showProposal(){
    const running={net:1355500n,gross:1435500n,refunds:80000n,count:7n,discounts:95500n,voids:1n,value:128000n};
    $('#sales').insertAdjacentHTML('afterbegin',
      '<section class="snapshot" id="proposal" aria-labelledby="proposal-title">'+
      '<h2 id="proposal-title">Today so far · Proposal pending owner approval</h2>'+
      '<p><strong>Not a report.</strong> The report is made at end of day.</p>'+
      '<p>Tue 6 Oct 2026 · As of 20:18 WIB · IDR</p>'+
      figures(running,'Last closed day, '+dayLabel(last)+' (full day): '+amount(last.net))+'</section>');
  }
  function showOrders(state){
    const rows=state==='ready'?[]:orders.slice();
    if(state==='overflow'){
      $('.office-actor').textContent='Ratna Ayu Kartikasari Prameswari · Manager';
      for(let i=0;i<33;i++)rows.push([
        i?'Table '+(i+7):'Garden pavilion — extended family celebration and adjoining terrace tables',
        i?'Dining room':'Upper terrace and covered garden pavilion',
        '20:'+String(15+i).padStart(2,'0'),i?String(100+i)+'.000':'999.999.999'
      ]);
    }
    $('#orders-summary').textContent=rows.length?rows.length+' orders remain open. Settle or void them at the POS before closing the day.':
      'No open orders. Review the day at End of day.';
    $('#orders-table').hidden=!rows.length;
    $('#orders-rows').replaceChildren(...rows.map(([order,area,time,total])=>{
      const tr=document.createElement('tr');
      tr.innerHTML='<td>'+order+'<span class="compact-area">'+area+'</span></td><td class="area">'+area+
        '</td><td class="time">'+time+'</td><td class="num">'+total+'</td>';
      return tr;
    }));
  }
  function retry(notice,reportsOnly){
    const button=document.createElement('button');
    button.className='office-button';
    button.textContent='Try again';
    notice.append(button);
    button.onclick=()=>{
      if(reportsOnly){
        notice.setAttribute('role','status');
        notice.textContent='Loading day reports…';
      }else render('loading');
      setTimeout(()=>{
        if(reportsOnly){O.setState('default');showReports('default');}
        else render('default');
        $(reportsOnly?'#report-title':'#orders-title').focus();
      },650);
    };
  }
  function render(state){
    O.setState(state);
    if(state==='phase0'){
      $('.office-title').textContent='Back office';
      $('#today-content').replaceChildren();
      return;
    }
    const reading=state==='loading'||state==='error', status=$('#today-status');
    status.hidden=!reading;
    $('.office-day').hidden=$('#opening').hidden=$('#today-data').hidden=reading;
    status.replaceChildren();
    if(reading){
      status.setAttribute('role',state==='error'?'alert':'status');
      if(state==='loading')status.textContent='Loading Today…';
      else{
        status.innerHTML='<strong>The system is unavailable</strong><p>Wait a moment, then try again.</p>';
        retry(status,false);
      }
      return;
    }
    showOrders(state);
    showReports(state);
    if(state==='today-proposal')showProposal();
  }
  render(document.documentElement.dataset.state);
})();
