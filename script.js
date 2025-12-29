
const la_switch = document.getElementById('language-switch')
const language_toggle = document.getElementById('choose-language')

///////////////////////////////////// FEATURES \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\


//// STATE MANAGEMENT ////////////////




//////////// FUNCTIONS \\\\\\\\\\\\\\\





la_switch.onmouseover = ()=>{
  language_toggle.style.display="block"
}
la_switch.onmouseleave = () => {
  language_toggle.style.display = "none"

}

let language = "english"


if(language==="english"){
  console.log('engish language')
}
else if (language==="arabic"){
  console.log('arabic language ')
}

let lan =['AR','ENG']
rightbtn.onclick=()=>{
  language="arabic"
}

console.log(lan.unshift('hi'))