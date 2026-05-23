// app.js

document.addEventListener('DOMContentLoaded', () => {
    const widgetToggle = document.getElementById('widgetToggle');
    const widgetPanel = document.getElementById('widgetPanel');
    const closeWidget = document.getElementById('closeWidget');
    const widgetBody = document.getElementById('widgetBody');

    // Toggle widget visibility
    widgetToggle.addEventListener('click', () => {
        widgetPanel.classList.add('active');
        widgetToggle.style.transform = 'scale(0)';
        setTimeout(() => {
            widgetToggle.style.display = 'none';
        }, 300);
        
        if (currentStep === 0) {
            renderStep();
        }
    });

    closeWidget.addEventListener('click', () => {
        widgetPanel.classList.remove('active');
        widgetToggle.style.display = 'flex';
        setTimeout(() => {
            widgetToggle.style.transform = 'scale(1)';
        }, 10);
    });

    // Onboarding State Tracking
    const userNeeds = {
        primaryGoal: null,
        feeling: null,
        urgency: null,
        name: null,
        email: null
    };

    let currentStep = 0;

    // Questionnaire Steps
    const steps = [
        {
            question: "Hello there. What brings you here today?",
            options: [
                { text: "I'm looking for personal guidance", value: "counseling" },
                { text: "I need help with my career", value: "career" },
                { text: "My partner and I need support", value: "couples" },
                { text: "Just exploring right now", value: "explore" }
            ],
            field: 'primaryGoal'
        },
        {
            question: "How have you been feeling lately?",
            options: [
                { text: "Overwhelmed or stressed", value: "stressed" },
                { text: "Stuck or unmotivated", value: "stuck" },
                { text: "Ready for a change", value: "ready" },
                { text: "Pretty okay, just curious", value: "curious" }
            ],
            field: 'feeling'
        },
        {
            question: "When would you like to start?",
            options: [
                { text: "As soon as possible", value: "asap" },
                { text: "Within a few weeks", value: "soon" },
                { text: "No rush", value: "flexible" }
            ],
            field: 'urgency'
        },
        {
            question: "What is your name?",
            input: true,
            inputType: "text",
            placeholder: "Your first name",
            field: 'name'
        },
        {
            question: "And what's the best email to reach you?",
            input: true,
            inputType: "email",
            placeholder: "Your email address",
            field: 'email'
        }
    ];

    function calculateRecommendation() {
        if (userNeeds.primaryGoal === 'counseling' || userNeeds.feeling === 'stressed') {
            return "Individual Counseling";
        } else if (userNeeds.primaryGoal === 'career' || userNeeds.feeling === 'stuck') {
            return "Career Tutoring";
        } else if (userNeeds.primaryGoal === 'couples') {
            return "Couples Coaching";
        } else {
            return "a Discovery Call";
        }
    }

    function renderStep() {
        widgetBody.innerHTML = '';
        
        if (currentStep < steps.length) {
            const step = steps[currentStep];
            
            const questionEl = document.createElement('div');
            questionEl.className = 'question-text';
            questionEl.textContent = step.question;
            widgetBody.appendChild(questionEl);
            
            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'options-container';
            
            if (step.options) {
                step.options.forEach(opt => {
                    const btn = document.createElement('button');
                    btn.className = 'option-btn';
                    btn.textContent = opt.text;
                    btn.onclick = () => {
                        userNeeds[step.field] = opt.value;
                        nextStep();
                    };
                    optionsContainer.appendChild(btn);
                });
            } else if (step.input) {
                const input = document.createElement('input');
                input.className = 'input-field';
                input.type = step.inputType;
                input.placeholder = step.placeholder;
                
                const submitBtn = document.createElement('button');
                submitBtn.className = 'submit-btn';
                submitBtn.textContent = 'Next';
                submitBtn.onclick = () => {
                    if (input.value.trim() !== '') {
                        userNeeds[step.field] = input.value.trim();
                        nextStep();
                    } else {
                        input.style.borderColor = 'var(--terracotta)';
                        input.style.borderWidth = '2px';
                    }
                };
                
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') submitBtn.click();
                });
                
                optionsContainer.appendChild(input);
                optionsContainer.appendChild(submitBtn);
                
                // Focus input automatically after transition
                setTimeout(() => input.focus(), 300);
            }
            
            widgetBody.appendChild(optionsContainer);
        } else {
            // Final Step / Results
            const recommendation = calculateRecommendation();
            
            const resultEl = document.createElement('div');
            resultEl.style.textAlign = 'center';
            
            const thanksEl = document.createElement('div');
            thanksEl.className = 'question-text';
            thanksEl.textContent = `Thank you, ${userNeeds.name || 'friend'}.`;
            
            const p = document.createElement('p');
            p.style.marginBottom = '1.5rem';
            p.style.fontSize = '1rem';
            p.style.color = 'var(--text-dark)';
            p.innerHTML = `Based on what you've shared, I think <strong>${recommendation}</strong> would be a great fit to explore together.`;
            
            const confirmBtn = document.createElement('button');
            confirmBtn.className = 'submit-btn';
            confirmBtn.textContent = 'Request a Session';
            confirmBtn.style.width = '100%';
            confirmBtn.onclick = () => {
                confirmBtn.textContent = 'Request Sent! ✨';
                confirmBtn.style.backgroundColor = 'var(--sage-green)';
                
                // Native JS Object Tracking logged
                console.log("Human Warmth - Collected User Data:", userNeeds);
                
                setTimeout(() => {
                    closeWidget.click();
                    // Reset after closing
                    setTimeout(() => {
                        currentStep = 0;
                        Object.keys(userNeeds).forEach(k => userNeeds[k] = null);
                    }, 500);
                }, 2500);
            };
            
            resultEl.appendChild(thanksEl);
            resultEl.appendChild(p);
            resultEl.appendChild(confirmBtn);
            
            widgetBody.appendChild(resultEl);
        }
    }

    function nextStep() {
        currentStep++;
        
        // Add a subtle fade out/in transition effect
        widgetBody.style.opacity = '0';
        setTimeout(() => {
            renderStep();
            widgetBody.style.transition = 'opacity 0.3s ease';
            widgetBody.style.opacity = '1';
        }, 200);
    }
});
