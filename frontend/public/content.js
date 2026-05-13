// let tooltip

// document.addEventListener("mouseup",(e)=>{
    
//     const selectedText = window.getSelection().toString().trim()

//     console.log(selectedText,selectedText.length,'selected text triggering')

//     // Dont create new tool tip if jd/selected string is less than 50 charecters
//     if (selectedText.length > 50) {

//         createTooltip(selectedText)

//     }
        
// })


// // Creates a tooltip after selecting text
// function createTooltip(selectedText){
//     // Remove if any previous tooltip  existing
//     if(tooltip){
//         tooltip.remove()
//     }

//     tooltip = document.createElement("div")

//     tooltip.innerText = "Check Score"
//     tooltip.style.height = '30px'
//     tooltip.style.width = "90px"

//     tooltip.style.borderRadius = "15px"

//     tooltip.style.cursor = "pointer"

//     tooltip.style.background = "black"
//     tooltip.style.color = "white"

//     tooltip.style.position = "absolute"
//     tooltip.style.zIndex = "999"

//     const selection = window.getSelection()
//     const range = selection.getRangeAt(0)
//     const rect = range.getBoundingClientRect()

//     tooltip.style.top = `${rect.bottom + window.scrollY}px`
//     tooltip.style.left =`${rect.left + window.scrollX}px`



//     tooltip.onclick = ()=>{
//       // Update tool tip inner text "loading ..."
//       tooltip.innerText = "Loading..."

//       // Call function in background.js 
//       chrome.runtime.sendMessage({
//         type : "CHECK_SCORE",
//         jobDescription : selectedText
//       },
//      (response)=>{
//         console.log(response,'response from background.js')
//         tooltip.innerText = response
//         setTimeout(()=>{
//           tooltip.remove(response)
//         },3000)
//       }
//     )
//     }


//     document.body.appendChild(tooltip)

//     // return div

// }



let tooltip;

document.addEventListener("mouseup",()=>{
    const selectedText = window.getSelection().toString().trim()
    if (selectedText.length > 50) {
        createTooltip(selectedText)
    }      
})

document.addEventListener("mousedown", (e) => {
    if (tooltip && !tooltip.contains(e.target)) {
        tooltip.remove();
    }
});

function createTooltip(selectedText){
    if(tooltip){
        tooltip.remove()
    }

    tooltip = document.createElement("div");
    tooltip.innerText = "Check Score";

    tooltip.style.position = "absolute"; 
    tooltip.style.background = "#1f1f1f";
    tooltip.style.color = "#ffffff";
    tooltip.style.padding = "10px 16px";
    tooltip.style.borderRadius = "8px";
    tooltip.style.fontSize = "14px";
    tooltip.style.fontWeight = "500";
    tooltip.style.fontFamily = "Segoe UI, sans-serif";
    tooltip.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
    tooltip.style.zIndex = "9999";
    tooltip.style.cursor = "pointer";

    const selection = window.getSelection();
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    tooltip.style.top = `${rect.bottom + window.scrollY}px`;
    tooltip.style.left = `${rect.left + window.scrollX}px`;

    document.body.appendChild(tooltip);

    tooltip.onclick = () => {
        tooltip.innerText = "Loading..."

        chrome.runtime.sendMessage({
            type : "CHECK_SCORE",
            discription : selectedText
        },
        (response) => {
            tooltip.innerText = response;
        })
    }
}