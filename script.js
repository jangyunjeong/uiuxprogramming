const serviceName = "나의 UI/UX 훈련"; 
let isSubscibed = false;
let isSubmitCount = 0;


function makeSubscibeMessage(email, isSubscibed){
    if(isSubscibed == true){
        return email + "로 신청이 완료되었습니다.";
        
    }
    return "이메일을 입력한뒤 신청해주세요";
}

const subscribeForm = document.querySelector("#subscribe-form");
const emailInput = document.querySelector("#email");

const subscribeButton = document.querySelector("#subscribeButton");
const subscribeMessage = document.querySelector("#subscribeMessage");

console.log(subscribeForm);
console.log(emailInput);
console.log(subscribeButton);
console.log(subscribeMessage);

function handlerSubscribe(event){
    event.preventDefault(); 

    const subscriberEmail = emailInput.value.trim();

    if(subscriberEmail == ""){
        subscribeMessage.textContent = "이메일 입력한 뒤 신청해주세요.";
        emailInput.focus();
        return;
    }

    isSubscibed = true;
    isSubmitCount += 1;

    subscribeMessage.textContent = makeSubscibeMessage(subscriberEmail,isSubscibed); 

    subscribeMessage.classList.add("is-success");
    subscribeButton.textContent = "신청완료";
    subscribeButton.disabled = true; 
}

subscribeForm.addEventListener("submit",handlerSubscribe)


const themeButton = document.querySelector("#themeButton");
const nicknameInput = document.querySelector("#nickName");
const nicknameCount = document.querySelector("#nicknameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const agreeMessage = document.querySelector("#agreeMessage");
const startButton = document.querySelector("#startButton");

function handlerThemeClick(){
    const isDark = document.body.classList.toggle("dark");

    themeButton.textContent = isDark ? "라이트모드" : "다크모드";
}

themeButton.addEventListener("click",handlerThemeClick);

function handlerNicknameInput(){
    const maxLength = nicknameInput.maxLength;
    const currentLength = Math.min(nicknameInput.value.length, maxLength);
    nicknameCount.textContent = currentLength + "/ " + maxLength;
}

nicknameInput.addEventListener("input",handlerNicknameInput);

function handlerAgreeChange(){
    const  agreed = agreeCheck.checked;

    startButton.disabled = !agreed;
    agreeMessage.textContent = agreed ? "문자 또는 이메일 설정 할수있습니다." : "동의 후 문자 또는 이메일 설정 할수있습니다.";

    if(agreed){
        agreeMessage.classList.add("is-ready");
    }else{
        agreeMessage.classList.remove("is-ready");
    }

    if(!agreed){
        emailArea.hidden = true;
        trainingFlow.hidden = true;
    }
}

agreeCheck.addEventListener("change",handlerAgreeChange); 

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTebsAndPanel(){
    tabs.forEach(function(tab){
        tab.classList.remove("is-active");
        tab.setAttribute("aria-selected","false");

    });

    panels.forEach(function(panel){
        panel.classList.remove("is-active");
        panel.hidden = true;

    });
}

function activeTab(clickTab){

    const targetSelector = clickTab.dataset.target;
    const targetPanel = document.querySelector("#"+targetSelector);

    clickTab.classList.add("is-active");
    clickTab.setAttribute("aria-selected","true");

    targetPanel.classList.add("is-active");
    targetPanel.hidden = false;
}

function handlerTabClick(event){
    resetTebsAndPanel();
    activeTab(event.currentTarget);
}

tabs.forEach(function (tab){
    tab.addEventListener("click",handlerTabClick);
});

const trainingFlow = document.querySelector("#training-flow");
const flowSteps = document.querySelectorAll(".step");
const applySteps = document.querySelectorAll(".apply-step");
const progressItems = document.querySelectorAll(".progress_item");
const progressApplyItems = document.querySelectorAll(".progress_apply_item");
const titleInput = document.querySelector("#presentation-title");
const titleError = document.querySelector("#title-error");
const titleNext = document.querySelector("#title-next");
const applyName = document.querySelector("#apply-name");
const applyPhone = document.querySelector("#apply-phone");
const applyDate = document.querySelector("#apply-date");
const applyError = document.querySelectorAll(".apply-error-message");
const applyNameError = document.querySelector("#applyName-error");
const applyPhoneError = document.querySelector("#applyPhone-error");
const applyDateError = document.querySelector("#applyDate-error");
const applyNext = document.querySelector("#apply-next");
const summaryName = document.querySelector("#summary-name");
const summaryPhone = document.querySelector("#summary-phone");
const summaryDate = document.querySelector("#summary-date");
const summaryHard = document.querySelector("#summary-hard");
//const durationRange = document.querySelector("#duration-range");
//const durationValue = document.querySelector("#duration-value");
//const qnaOption = document.querySelector("#qna-option");
//const qnsOptions = document.querySelector("#qna-options");
const optionPre = document.querySelector("#option-pre");
const optionNext = document.querySelector("#option-next");
const summaryPrev = document.querySelector("#summary-prev");
const finishButton = document.querySelector("#finish-button");
const restartButton = document.querySelector("#restart-button");
const summaryTitle = document.querySelector("#summary-title");
const summaryDuration = document.querySelector("#summary-duration");
const summaryQna = document.querySelector("#summary-qna");
//const durationValues = ["3","5","10"];
const sendEmailButton = document.querySelector("recording-confirm");
const emailArea = document.querySelector("#subscribe");

const navLinks = document.querySelectorAll(".main-nav a");

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav"); 

const formData = {
    title:"",duration:"5", qna:false, qnaCount:"2"
}

function showStep(index){
    flowSteps.forEach((step,i) => {step.hidden = i !== index;});
    progressItems.forEach((item,i) => {
        item.classList.toggle("is-active", i == index);
        console.log("i"+i+ "/"+index);

    });    
}

function updateCurrentNav(){
    const currentHash = window.location.hash;
    navLinks.forEach((link) => {
        const current = currentHash
        ? link.getAttribute("href") === currentHash
        :link === navLinks[0];

        link.classList.toggle("is-current" , current);

        if(current) {
            link.setAttribute("aria-current","page");

        }else{
            link.removeAttribute("aria-current");
        }

    });
}

window.addEventListener("hashchange", updateCurrentNav);
updateCurrentNav();

menuToggle.addEventListener("click",() => {
    const isOpen = mainNav.classList.toggle("is-open");

    menuToggle.textContent = isOpen ? "메뉴닫기" : "메뉴열기";
    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

function renderPlans() {
  planList.replaceChildren();
  emptyState.hidden = plans.length !== 0;
  planList.hidden = plans.length === 0;
  const activeCount = plans.filter((plan) => !plan.cancelled).length;
  planCount.textContent = String(activeCount);
  planCount.setAttribute("aria-label", `진행 중인 계획 ${activeCount}개`);

  plans.forEach((plan) => {
    const card = document.createElement("li");
    card.className = `plan-card${plan.cancelled ? " is-cancelled" : ""}`;
    const top = document.createElement("div");
    top.className = "plan-card-top";
    top.append(createText("span", "plan-state", plan.cancelled ? "취소됨" : "저장됨"));
    const date = new Date(plan.createdAt);
    if (!Number.isNaN(date.getTime())) {
      top.append(createText("time", "plan-date", new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" }).format(date)));
    }
    card.append(top);
    card.append(createText("h3", "plan-title", plan.title));
    card.append(createText("p", "plan-meta", `${plan.duration}분 연습 · ${qnaText(plan)}`));
    const actions = document.createElement("div");
    actions.className = "plan-actions";
    const openButton = createText("button", "button button-secondary", "내용 보기");
    openButton.type = "button";
    openButton.dataset.action = "open";
    openButton.dataset.id = plan.id;
    const toggleButton = createText("button", "button button-text", plan.cancelled ? "취소 되돌리기" : "계획 취소하기");
    toggleButton.type = "button";
    toggleButton.dataset.action = "toggle";
    toggleButton.dataset.id = plan.id;
    actions.append(openButton, toggleButton);
    card.append(actions);
    planList.append(card);
  });
}

const draftNotice = document.querySelector(".draft-notice");
function applyStep(index){
      currentStep = index;
    applySteps.forEach((step,i) => {step.hidden = i !== index;});
    progressApplyItems.forEach((item,i) => {
        item.classList.toggle("is-active", i == index);
        console.log("i"+i+ "/"+index);

    });
    if(index != 0){
        draftNotice.hidden = true;
    }else{
        draftNotice.hidden = false;
    }

    //if(index ==  0) saveDraft();
}
const recordingDialog = document.querySelector("#recording-dialog");
const recordingCancel = document.querySelector("#recording-cancel");/** 이메일로 받기 */
const recordingConfirm2 = document.querySelector("#recording-confirm2");/* 문자로 받기 */
const recordingConfirm = document.querySelector("#recording-confirm")/** 이메일로 받기 */

function revokeRecordingAgreement(){
    agreeCheck.checked=false;
    trainingFlow.hidden=true;
    handlerAgreeChange();
    agreeCheck.focus();
}

startButton.addEventListener("click", () => {
    if(!agreeCheck.checked) return;
    recordingDialog.showModal();
});

// recordingCancel.addEventListener("click", () => {
//     recordingDialog.close();
//     revokeRecordingAgreement();
// });

recordingDialog.addEventListener("cancel",revokeRecordingAgreement);
recordingConfirm2.addEventListener("click" ,() => {
    if(!agreeCheck.checked) return;
    recordingDialog.close();
    trainingFlow.hidden = false;
    emailArea.hidden = true;
    showStep(0);
    trainingFlow.scrollIntoView({behavior : "smooth"});
    titleInput.focus();
});

recordingConfirm.addEventListener("click" ,() => {
    if(!agreeCheck.checked) return;
    recordingDialog.close();
    emailArea.hidden = false;
    trainingFlow.hidden = true;
    emailArea.scrollIntoView({behavior : "smooth"});
    emailInput.focus();

});

function validateTitle(){
    const value = titleInput.value.trim();
    if(!value){
        titleError.textContent="발표제목을 입력햐주세요";
        titleInput.classList.add("has-error");
        titleInput.focus();
        return false;
    }
    titleError.textContent="";
    titleInput.classList.remove("has-error");
    console.log("value", value);
    formData.title = value;
    return true;
}

titleNext.addEventListener("click", () => {
    if(!validateTitle()) return;
    showStep(1);
    summaryTitle.textContent = formData.title;
});

// durationRange.addEventListener("input", () => {
//     durationValue.value = durationValues[durationRange.value] + "분";
// });

// qnaOption.addEventListener("change", () => {
//     qnsOptions.hidden = !qnaOption.checked;
// })

// optionPre.addEventListener("click" , () =>{showStep(0);});
// optionNext.addEventListener("click" , () => {
//     formData.durationValue = durationValues[durationRange.value];
//     formData.qna = qnaOption.checked;
//     const count = document.querySelector('input[name="qna-count"]:checked');
//     formData.qnaCount = count.value;
//     summaryTitle.textContent = formData.title;
//     summaryDuration.textContent = formData.duration + "분";
//     summaryQna.textContent = formData.qna ? formData.qnaCount  + "개 포함 " : "미포함";
//     showStep(2);
// })

summaryPrev.addEventListener("click", () => {showStep(0);});
finishButton.addEventListener("click", () => {
    showStep(2);
});


restartButton.addEventListener("click", () => {
    formData.title = "";
    formData.duration = "";
    formData.qna = false;
    formData.qnaCount = "2";
    titleInput.value = "";
    titleError.textContent = "";
    titleInput.classList.remove("has-error");
    //durationRange.value = "1";
    //durationValue.value = "5분";
    //qnaOption.checked = false;
    //qnaOption.hidden = true;
    //document.querySelector('input[name="qna-count"][value="2"]').checked = true;
    summaryTitle.textContent = "";
    //summaryDuration.textContent = "";
    //summaryQna.textContent = "";
    showStep(0);

});


/* 중간고사 시작 */
const feedBackButton = document.querySelector("#feedBackButton");
const feedBackDialog = document.querySelector("#feedBack-dialog");
const dialogNickName = document.querySelector("#dialog-nickName");
const dialogFunction = document.querySelector("#dialog-function");
const dialogfeedBack = document.querySelector("#dialog-feedBack");

/**입력폼 */
const feedBackNickName = document.querySelector("#feedBack-nickName");
const feedBackfunction = document.querySelector('input[name="feedBack-function"]:checked');
const feedBackTextarea = document.querySelector("#feedBack-area");

const emailSendPopup = document.querySelector("#emailSend");
const emailCancel = document.querySelector("#emailCancel");
const buttonClose = document.querySelector("#buttonClose");
const emailpopup = document.querySelector("#email-popup");
const feedBackError = document.querySelector("#feedBack-error");

function feedBackValidation(){
    const value = feedBackNickName.value.trim();
    if (value == ""){
        feedBackError.textContent = "닉네임을 입력하세요.";
        feedBackNickName.focus();
        return false;
    }

    const textareaValue = feedBackTextarea.value.trim();
    if(textareaValue == ""){
        feedBackError.textContent = "피드백을 입력하세요.";
        feedBackTextarea.focus();
        return false;
    }
    feedBackError.textContent = "";
    return true;
    
}
feedBackButton.addEventListener("click", () => {
    if(!feedBackValidation()) return false;
    feedBackDialog.showModal();
    dialogNickName.textContent = feedBackNickName.value;
    dialogFunction.textContent = document.querySelector('input[name="feedBack-function"]:checked').value+"점";
    dialogfeedBack.textContent = feedBackTextarea.value;
});

emailSendPopup.addEventListener("click", () => {
    feedBackDialog.close();
    emailpopup.showModal();
});

// emailCancel.addEventListener("click", () => {
//     feedBackDialog.close();
// });

buttonClose.addEventListener("click", () => {
    /**전부 초기화 */
    emailpopup.close();
    feedBackNickName.value = "";
    feedBackfunction.checked = "5";
    feedBackTextarea.value = "";
    dialogNickName.textContent = "";
    dialogFunction.textContent = "";
    dialogfeedBack.textContent = "";
    
});

const applyHard = document.querySelector("#apply-hard");
const hardOptions = document.querySelector("#hard-options");
const hardRadio = document.querySelectorAll('input[name="hard-radio"]');



const summaryApplyPrev = document.querySelector("#summary-apply-prev");
const submitButton = document.querySelector("#submit-button");
const form = document.querySelector("#apply-form");
const submitStatus = document.querySelector("#submit-status");
const restartApplyButton = document.querySelector("#restart-apply-button");
let currentStep = 1;
function syncHardOptions(){
    const open = applyHard.checked;
    applyHard.setAttribute("aria-expanded",String(open));
    hardOptions.hidden = !open;
    hardRadio.forEach((input) =>{
        input.disabled = !open;
    });
}
applyHard.addEventListener("change", syncHardOptions);
syncHardOptions();

applyNext.addEventListener("click", () => {
    if (!applyValidateTitle()) return false;
    summaryDate.textContent = applyDate.value;
    summaryName.textContent = applyName.value;
    summaryPhone.textContent = applyPhone.value;
    summaryHard.textContent = qnaText();
    applyStep(1);
});

summaryApplyPrev.addEventListener("click", () => {
    applyStep(0);
});
applyStep(0);
let isSubmitting = false;
function setSubmitStatus(state, message){
    isSubmitting = state  === "loading";
    form.setAttribute("aria-busy",String(isSubmitting));
    submitButton.disabled = isSubmitting;
    draftDiscard.disabled = isSubmitting;
    submitButton.textContent = isSubmitting ? "저장하는중" : "계획저장하기";
    submitStatus.textContent = message;
    submitStatus.classList.toggle("is-success", state === "success");
    submitStatus.classList.toggle("has-error", state === "error");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  setSubmitStatus("loading", "입력한 계획을 저장하고있습니다.");
  window.setTimeout(() => {
    setSubmitStatus("success","계획 저장이 완료 되었습니다.");
    applyStep(2)
  },800);
});


applyName.addEventListener("keydown",(event) => {
    const name = applyName.value.trim();
    applyName.removeAttribute("aria-invalid");
    if (name == ""){
        applyNameError.textContent = "이름을 입력해주세요";
        applyName.focus();
        applyName.setAttribute("aria-invalid", "true");
        return false;
    }
    if (name.length < 3){
        applyNameError.textContent = "이름을 3글자로 적어주세요";
        applyName.focus();
        applyName.setAttribute("aria-invalid", "true");
        return false;
    }
    applyNameError.textContent = "";
    applyName.setAttribute("aria-invalid", "false");
    
});

applyPhone.addEventListener("keyup",(event) => {
    const phone = applyPhone.value.trim();
    applyPhone.removeAttribute("aria-invalid");
    if(phone == ""){
        applyPhoneError.textContent = "핸드폰번호를 입력해주세요";
        applyPhone.focus();
        applyPhone.setAttribute("aria-invalid", "true");
        return false;
    }
    if(phone.length < 11){
        applyPhoneError.textContent = "핸드폰번호는 -을 제외한 숫자만 가능합니다. 11자로 입력해주세요.";
        applyPhone.focus();
        applyPhone.setAttribute("aria-invalid", "true");
        return false;
    }
    applyPhoneError.textContent = "";
    applyPhone.setAttribute("aria-invalid", "false");
    
});

applyDate.addEventListener("keyup", (event) => {
    const date = applyDate.value.trim();
    applyDate.removeAttribute("aria-invalid");
    if(date == ""){
        applyDateError.textContent = "훈련일자를 입력해주세요";
        applyDate.focus();
        applyDate.setAttribute("aria-invalid", "true");
        return false;
    }

    if(date.length < 8){
        applyDateError.textContent = "훈련일자 형식을 지켜주세요 -을 제외한 숫자만 적어주세요";
        applyDate.focus();
        applyDate.setAttribute("aria-invalid", "true");
        return false;
    }
    applyDateError.textContent = "";
    applyDate.setAttribute("aria-invalid", "false");
});

function applyValidateTitle() {
    const name = applyName.value.trim();
    const phone = applyPhone.value.trim();
    const date = applyDate.value.trim();

    applyError.textContent = "";

    applyName.removeAttribute("aria-invalid");
    applyPhone.removeAttribute("aria-invalid");
    applyDate.removeAttribute("aria-invalid");

    if (name == ""){
        applyNameError.textContent = "이름을 입력해주세요";
        applyName.focus();
        applyName.setAttribute("aria-invalid", "true");
        return false;
    }

    if(phone == ""){
        applyPhoneError.textContent = "핸드폰번호를 입력해주세요";
        applyPhone.focus();
        applyPhone.setAttribute("aria-invalid", "true");
        return false;
    }
    if(phone.length < 11){
        applyPhoneError.textContent = "핸드폰번호는 -을 제외한 숫자만 가능합니다.";
        applyPhone.focus();
        applyPhone.setAttribute("aria-invalid", "true");
        return false;
    }
    if(date == ""){
        applyDateError.textContent = "훈련일자를 입력해주세요";
        applyDate.focus();
        applyDate.setAttribute("aria-invalid", "true");
        return false;
    }

    if(date.length < 8){
        applyDateError.textContent = "훈련일자 형식을 지켜주세요 -을 제외한 숫자만 적어주세요.";
        applyDate.focus();
        applyDate.setAttribute("aria-invalid", "true");
        return false;
    }

    
  return true;
}


restartApplyButton.addEventListener("click", () => {
    clearDraft();
    syncHardOptions();  
    applyStep(0);
    form.reset();
    applyName.removeAttribute("aria-invalid");
    applyPhone.removeAttribute("aria-invalid");
    applyDate.removeAttribute("aria-invalid");
    submitStatus.textContent = "";
    
});

function qnaText() {
    const value = document.querySelector('input[name="hard-radio"]:checked').value;
    const open = applyHard.checked;
    if(open){
        return value;
    }else{
        return open ? value : "포함 안 함";
    }
    
}

document.querySelector("#dialog-close").addEventListener("click", () => recordingDialog.close());
document.querySelector("#dialog-close2").addEventListener("click", () => feedBackDialog.close());
document.addEventListener("keydown", (event) => {
    if(event.key !== 'Escape' || !mainNav.classList.contains("is-open")) return;

    mainNav.classList.remove("is-open");
    menuToggle.textContent="메누 열기";
    menuToggle.setAttribute("aria-explanded" ,"false");
    menuToggle.focus();

});


function getFormValues(){
    return {
        applyName : applyName.value.trim(),
        applyPhone : applyPhone.value.trim(),
        applyDate : applyDate.value.trim(),
        hardRadio : document.querySelector('input[name="hard-radio"]:checked').value,
        applyHard : applyHard.checked

    };
}
const draftKey = "apply-draft-v1";
const draftStatus = document.querySelector("#draft-status");
const draftDiscard = document.querySelector("#draft-discard");

function getDraftValues(){
    return {
        ...getFormValues(),
        step : currentStep
    };
}

function hasDraftInput(draft){
    return Boolean (draft.applyName || draft.applyPhone || draft.applyDate || draft.hardRadio);
}

function saveDraft(){
    const draft = getDraftValues();
    if (!hasDraftInput(draft)){
        clearDraft();
        return;
    }
    try{
        sessionStorage.setItem(draftKey,JSON.stringify(draft));
        const saveMessage = "작성 내용을 임시 보관했어요.";
        if(draftStatus.textContent !== saveMessage){
            draftStatus.textContent = saveMessage;

        }
    }catch{
        //draftStatus.textContent = "작성한 내용을 임시 보관 하지 못했어요. 브라우저 저장 공간을 사용할 수 없습니다.";

    }
}

form.addEventListener("input",saveDraft);
form.addEventListener("change",saveDraft);

function readDraft(){
    try{
        const draft = JSON.parse(sessionStorage.getItem(draftKey));
        if (!draft || typeof draft.applyName !== "string"){
            return null;
        }
        return draft;
    }catch{
        return null;
    }
}

function restoreDraft(){
    const draft = readDraft();
    if(!draft) return;

    applyName.value = draft.applyName;
    applyPhone.value = draft.applyPhone;
    applyDate.value = draft.applyDate;
    applyHard.checked = draft.applyHard === true;
    const hardRadio = ["상", "중", "하"]
        .includes(draft.hardRadio)
        ? draft.hardRadio : "하";
        form.elements.namedItem("hard-radio").value = hardRadio;
        syncHardOptions();

        const validStep = Number.isInteger(draft.step)
        let step = draft.step;
        // && draft.step >= 1 && draft.step <= 3
        // const step = validStep && titleInput.value.trim().length >=2 ? draft.step : 1;

        
        applyStep(draft.step);
        draftStatus.textContent=`작성 내용을 불러왔어요. 이어서 작성 가능 합니다.`;
        draftDiscard.hidden = false;

}
restoreDraft();

function clearDraft(){
    try{sessionStorage.removeItem("draftKey");}
    catch{ }
    draftDiscard.hidden = true;
    draftStatus.textContent = "";

    applyNameError.textContent = "";
    applyPhoneError.textContent = "";
    applyDateError.textContent = "";


}

draftDiscard.addEventListener("click", ()=>{
    if(isSubmitting) return;
    clearDraft();
    form.reset();
    syncHardOptions();
    applyError.textContent = "";
    applyName.removeAttribute("aria-invalid");
    applyPhone.removeAttribute("aria-invalid");
    applyDate.removeAttribute("aria-invalid");
    applyStep(0);
    draftStatus.textContent = "처음부터 입력할 수 있어요";
    applyName.focus();

});

