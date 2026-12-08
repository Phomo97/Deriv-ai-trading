const $=id=>document.getElementById(id);
let ws=null, prices=[], tickCount=0, activeSymbol=null;
const endpoint='wss://api.derivws.com/trading/v1/options/ws/public';
$('risk').addEventListener('input',()=> $('riskValue').textContent=$('risk').value+'%');
function status(text,ok=false){$('connectionStatus').textContent=text;$('statusDot').style.background=ok?'#4bd19a':'#e5ad54';}
function send(payload){if(ws&&ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(payload));}
function ema(values,period){if(values.length<period)return null;const k=2/(period+1);let v=values.slice(0,period).reduce((a,b)=>a+b,0)/period;for(let i=period;i<values.length;i++)v=values[i]*k+v*(1-k);return v;}
function rsi(values,period=14){if(values.length<=period)return null;let gains=0,losses=0;for(let i=values.length-period;i<values.length;i++){const d=values[i]-values[i-1];if(d>0)gains+=d;else losses-=d;}if(losses===0)return 100;const rs=(gains/period)/(losses/period);return 100-(100/(1+rs));}
function analyse(){const e9=ema(prices,9),e21=ema(prices,21),r=rsi(prices,14);if(e9===null||e21===null||r===null){$('signal').textContent='Collecting prices…';$('signal').className='signal';$('signalTag').textContent='WAIT';return;}
$('emaValues').textContent=e9.toFixed(3)+' / '+e21.toFixed(3);$('rsiValue').textContent=r.toFixed(1);
let sig='WAIT',desc='The EMA/RSI conditions do not currently align.';
if(e9>e21&&r>=50&&r<=70){sig='BUY SETUP';desc='Tick-based conditions: EMA 9 is above EMA 21 and RSI is between 50 and 70.';}
else if(e9<e21&&r>=30&&r<50){sig='SELL SETUP';desc='Tick-based conditions: EMA 9 is below EMA 21 and RSI is between 30 and 50.';}
$('signal').textContent=sig;$('signal').className='signal '+(sig==='BUY SETUP'?'buy':sig==='SELL SETUP'?'sell':'');$('signalTag').textContent=sig.startsWith('BUY')?'BUY':sig.startsWith('SELL')?'SELL':'WAIT';$('signalText').textContent=desc+' This is analysis only, not an order or a recommendation.';
$('algoCheck').className='done';}
function fail(msg){status('Connection error');$('signal').textContent='No live data';$('signalText').textContent=msg;}
$('connect').addEventListener('click',()=>{
 if(ws&&ws.readyState===WebSocket.OPEN)return;
 prices=[];tickCount=0;$('tickCount').textContent='0';$('lastPrice').textContent='Connecting…';status('Connecting…');$('connect').disabled=true;
 try{ws=new WebSocket(endpoint);}catch(e){fail('Could not start WebSocket: '+e.message);$('connect').disabled=false;return;}
 ws.onopen=()=>{status('Connected · finding symbol',true);send({active_symbols:'brief',req_id:1});};
 ws.onmessage=event=>{let d;try{d=JSON.parse(event.data)}catch{return;}
 if(d.error){fail(d.error.message||'Deriv returned an API error.');return;}
 if(d.msg_type==='active_symbols'){
   const list=d.active_symbols||[];const found=list.find(x=>(x.display_name||'').toLowerCase()==='volatility 10 index')||list.find(x=>(x.display_name||'').toLowerCase().includes('volatility 10 index'));
   if(!found){fail('Volatility 10 Index was not found in the active-symbol list.');return;}
   activeSymbol=found.symbol;$('marketLine').textContent='Volatility 10 Index · '+activeSymbol+' · Loading history';send({ticks_history:activeSymbol,count:200,end:'latest',style:'ticks',req_id:2});return;
 }
 if(d.msg_type==='history'){
   prices=(d.history?.prices||[]).map(Number).filter(Number.isFinite);tickCount=prices.length;$('tickCount').textContent=String(tickCount);
   if(prices.length){$('lastPrice').textContent=prices[prices.length-1].toFixed(3);analyse();}
   send({ticks:activeSymbol,subscribe:1,req_id:3});$('marketLine').textContent='Volatility 10 Index · '+activeSymbol+' · Live stream';status('Live market data',true);$('marketCheck').className='done';return;
 }
 if(d.msg_type==='tick'&&d.tick){const q=Number(d.tick.quote);if(!Number.isFinite(q))return;prices.push(q);if(prices.length>500)prices.shift();tickCount++;$('lastPrice').textContent=q.toFixed(3);$('tickCount').textContent=String(tickCount);$('lastUpdate').textContent=new Date().toLocaleTimeString();analyse();}
 };
 ws.onerror=()=>fail('WebSocket connection failed. Check your internet connection and try again.');
 ws.onclose=()=>{status('Disconnected');$('connect').disabled=false;};
});
$('disconnect').addEventListener('click',()=>{if(ws)ws.close();$('connect').disabled=false;});
