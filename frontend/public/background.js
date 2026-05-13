// chrome.runtime.onMessage.addListener((message,sender,sendResponse)=>{
//      if(message.type === "CHECK_SCORE"){
//         apiCallTriggering(message,sendResponse)
//          return true;
//      }
// })

// async function apiCallTriggering(message, sendResponse) {
//     const url = chrome.runtime.getURL("resume.pdf");
//     const response = await fetch(url);
//     const blobdata = await response.blob();
//     console.log(blobdata, "data after blob");
//     const formData = new FormData();
//     formData.append("resume", blobdata, "resume.pdf");
//     formData.append("jd", message.jobDescription);
//       console.log(formData,"data sendin to api")
//     const data = await fetch("http://localhost:5000/send", {
//         method: "POST",
//         body: formData
//     });

//     const dataInObj = await data.json();
//     console.log(dataInObj,"final data")
//     sendResponse(dataInObj.score);
// }




let storedResume = null;
let storedFileName = null;

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.type === "CHECK_SCORE") {
        callApi(message, sendResponse);

        return true;
    }

    if (message.type === "RESUME") {
        storedResume = message.base64;
        storedFileName = message.fileName;
        storedResult = null;
        return;
    }

    if (message.type === "GET_RESULT") {
        sendResponse({
            result: storedResult,
            fileName: storedFileName
        });
    }

    if (message.type === "CLEAR_RESULT") {
        storedResult = null;
        storedResume = null;
    }
})


let storedResult = null;


async function callApi(message, sendResponse) {

    if (!storedResume) {
        sendResponse("Upload the resume");
        return;
    }

    try {
        const apiData = await fetch("http://localhost:5000/send", {
            method: "POST",
            body: JSON.stringify({ jd: message.discription, base64: storedResume }),
            headers: {
                "Content-Type": "application/json"
            }
        })

        const data = await apiData.json()

        storedResult = data.response;

        sendResponse(data.response.score)
    } catch (err) {
        console.log(err)
    }
}