let btns = document.querySelectorAll(".btns button");

btns.forEach( function(btn){
        btn.onclick = function(e) {
                var text = document.getElementById("text");
                var color = e.target.dataset.color;
                var align = e.target.dataset.align
                text.style.color= color;
                text.style.textAlign = align;
        }
})
console.log(btns);