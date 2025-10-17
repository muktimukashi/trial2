let h=[
"https://images.unsplash.com/photo-1558788353-f76d92427f16",
"https://images.unsplash.com/photo-1592194996308-7b43878e84a6",
"https://images.unsplash.com/photo-1574169208507-84376144848b",
"https://images.unsplash.com/photo-1474511320723-9a56873867b5"

];

function muncul(){
    hewan.innerHTML=`<img src="${h[Math.floor(Math.random()*h.length)]}?w=300" width=300>`;
}
