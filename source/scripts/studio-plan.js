'use strict';
// 2 weeks per unit. The second week revisits early words via due review.
// Assign each cue and spelling item once as a minimum. Mastery is checked separately.
function studioPlan(u,d){
 const b=2*u+Number(d>4),list=StudioData.units[u],t=StudioData.books[b],j=d%5
 const start=Math.floor(t.lines.length*j/5),end=Math.floor(t.lines.length*(j+1)/5)
 const ids=list.slice(Math.floor(list.length*d/10),Math.floor(list.length*(d+1)/10))
 return {u,d,b,start,end,ids,quiz:j===4}
}
