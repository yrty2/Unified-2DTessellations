const geo=new geometry(0,2);
const canvas=document.querySelector(".canvas");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
let cam=[0,0,0];
let rot=[1,0,0,0];
let vert=[];
function segmentate(v,arr){
    const res=[];
    for(let k=0; k<arr.length; ++k){
        res.push(...geo.geodesic(v[arr[k][0]-1],v[arr[k][1]-1],1,true));
    }
    return res;
}
function instantiate(V){
    const res=[];
    for(const v of V){
        res.push(v[0],v[1],v[2]);
    }
    return res;
}
let obj=[];
const ev=new easyVisual(canvas,new geometry(0,2));
function honeycomb(p,q){
    ev.geo.curvature=geo.honeycombcurvature(p,q);
    obj=geo.honeycomb(p,q,5);
    ev.pastelpaint(obj);
    ev.clipRadius=1.5;
}
honeycomb(6,3);
function frame(){
    ev.clear();
    ev.fillStruct(obj,true);
    ev.strokeStruct(obj);
    requestAnimationFrame(frame);
}
frame();