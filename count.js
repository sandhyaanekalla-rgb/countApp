let countel=document.getElementById("count-el")
let saveel=document.getElementById("save_el")
let count=0
let printtheprevious=document.getElementById("saved")
function increment(){
    count+=1
    countel.textContent=count
}
function save()
{
    saveel=count
    printtheprevious.textContent  += "-"+ saveel
    count=0
    countel.textContent=0
    saveel=count
}