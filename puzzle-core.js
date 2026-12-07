/* Door 7: shared, deterministic jigsaw geometry. */
(() => {
  'use strict';
  const grids=[[4,4],[5,5],[5,7],[5,10],[5,11]];
  function config(index){const [cols,rows]=grids[index];return {cols,rows,count:cols*rows,w:100,h:100*cols*16/(rows*9),width:cols*100,height:cols*100*16/9};}
  function edgeSign(a,b){return ((a*17+b*31)%3===0)?-1:1;}
  function path(index,id){
    const c=config(index),x=id%c.cols*c.w,y=Math.floor(id/c.cols)*c.h,r=Math.floor(id/c.cols),col=id%c.cols;
    let d=`M ${x} ${y}`;
    function side(sx,sy,dx,dy,sign){
      const len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len,depth=Math.min(c.w,c.h)*.22*sign;
      const p=(t,n=0)=>`${sx+dx*t+nx*n} ${sy+dy*t+ny*n}`;
      if(!sign){d+=` L ${p(1)}`;return;}
      d+=` L ${p(.35)} C ${p(.46)} ${p(.32,depth)} ${p(.5,depth)} C ${p(.68,depth)} ${p(.54)} ${p(.65)} L ${p(1)}`;
    }
    side(x,y,c.w,0,r===0?0:edgeSign(col,r));
    side(x+c.w,y,0,c.h,col===c.cols-1?0:edgeSign(col+1,r));
    side(x+c.w,y+c.h,-c.w,0,r===c.rows-1?0:-edgeSign(col,r+1));
    side(x,y+c.h,0,-c.h,col===0?0:-edgeSign(col,r));
    return d+' Z';
  }
  function shuffle(n){const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function target(index,id,x,y){const c=config(index);return Math.abs(x-(id%c.cols+.5)/c.cols)<=.46/c.cols&&Math.abs(y-(Math.floor(id/c.cols)+.5)/c.rows)<=.46/c.rows;}
  window.LovePuzzleCore={config,path,shuffle,target};
})();
