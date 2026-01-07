const state = {
    step: 0,
    destination: null,
    start: "",
    end: "",
    budget: "",
    confidence: 0.2
};

const steps = [
    { id: "destination", icon: "🌍" },
    { id: "dates", icon: "📅" },
    { id: "budget", icon: "💰" },
    { id: "review", icon: "✅" }
];

function confidenceUpdate(){
    let score = 0.2;
    if(state.destination) score+=0.2;
    if(state.start && state.end) score+=0.2;
    if(state.budget) score+=0.2;
    score+= state.step*0.1;
    state.confidence = Math.min(score,0.95);
}

function agent(text){
    return `
    <div class="agent">
        <div class="agent-header">🤖 AI Assistant</div>
        <div>${text.slice(0,120)}</div>
        <div class="confidence">
            <div class="confidence-fill" style="width:${state.confidence*100}%"></div>
        </div>
    </div>`;
}

function progress(){
    const pct=(state.step/(steps.length-1))*100;
    document.getElementById("progressBar").innerHTML=`
        <div class="progress-line">
            <div class="progress-line-fill" style="width:${pct}%"></div>
        </div>
        ${steps.map((s,i)=>`
            <div class="progress-step ${i<state.step?'completed':i===state.step?'active':''}">
                <div class="progress-icon">${s.icon}</div>
            </div>
        `).join("")}
    `;
}

function render(){
    confidenceUpdate();
    progress();

    let html="";

    if(state.step===0){
        html=`
        ${agent("Choose a destination. You can change this anytime.")}
        <div class="grid">
            ${["Paris","Tokyo","Dubai","New York"].map(d=>`
                <div class="option ${state.destination===d?'selected':''}"
                onclick="state.destination='${d}';render()">${d}</div>
            `).join("")}
        </div>
        <div class="actions">
            <span></span>
            <button class="primary" ${!state.destination?'disabled':''}
                onclick="state.step++;render()">Continue →</button>
        </div>`;
    }

    else if(state.step===1){
        html=`
        ${agent("Select travel dates. You can cancel or go back.")}
        <input type="date" value="${state.start}" onchange="state.start=this.value">
        <input type="date" value="${state.end}" onchange="state.end=this.value">
        <div class="actions">
            <button class="secondary" onclick="state.step--;render()">← Back</button>
            <button class="primary" ${!state.start||!state.end?'disabled':''}
                onclick="state.step++;render()">Continue →</button>
        </div>`;
    }

    else if(state.step===2){
        html=`
        ${agent("Enter a budget estimate.")}
        <input placeholder="e.g. $3000" value="${state.budget}"
            onchange="state.budget=this.value">
        <div class="actions">
            <button class="secondary" onclick="state.step--;render()">← Back</button>
            <button class="primary" ${!state.budget?'disabled':''}
                onclick="state.step++;render()">Review →</button>
        </div>`;
    }

    else{
        html=`
        ${agent("Review your plan. You may edit any step.")}
        <div class="grid">
            <div class="option" onclick="state.step=0;render()">🌍 ${state.destination}</div>
            <div class="option" onclick="state.step=1;render()">📅 ${state.start} → ${state.end}</div>
            <div class="option" onclick="state.step=2;render()">💰 ${state.budget}</div>
        </div>
        <div class="actions">
            <button class="secondary" onclick="state.step--;render()">← Back</button>
            <button class="primary" onclick="alert('Submission Complete')">Confirm ✓</button>
        </div>`;
    }

    document.getElementById("mainContent").innerHTML=html;
}

document.addEventListener("DOMContentLoaded",render);
