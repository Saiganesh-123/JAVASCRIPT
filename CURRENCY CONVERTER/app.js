
const dropdowns=document.querySelectorAll(".dropdown select");

for(let select of dropdowns){
    for (currCode in countryList) {
        let newOption=document.createElement("option");
        if(currCode==="USD" && select.id==="from"){
            newOption.selected=true;
        }
        else if(currCode==="INR" && select.id==="to"){
            newOption.selected=true;
        }
        newOption.innerText=currCode;
        newOption.value=currCode;
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    element.parentElement.querySelector("img").src=newSrc;
}

const btn=document.querySelector("button");
btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector("form input").value;
    if(amount==="" || amount<=0){
        amount=1;
        document.querySelector("form input").value="1";
    }
    const from=document.querySelector("#from").value.toLowerCase();
    const to=document.querySelector("#to").value.toLowerCase();

    getCurrency(from,to,amount);
})
const msg=document.querySelector(".msg");
const getCurrency =async (From,to,amount)=>{
    const url=`https://latest.currency-api.pages.dev/v1/currencies/${From}.json`;
    let response=await fetch(url);
    let data=await response.json();
    console.log(data[From][to]);
    let result=data[From][to]*amount;
    msg.innerText=`${amount} ${From.toUpperCase()} = ${result.toFixed(2)} ${to.toUpperCase()}`;
};

window.addEventListener("load",()=>{
    getCurrency("usd","inr",1);
    const inputVal=document.querySelector("form input");
    inputVal.value="1";
})