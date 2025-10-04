// State
let currentUnit = "metric"
let currentBMI = 0

// DOM Elements
const form = document.getElementById("bmiForm")
const weightInput = document.getElementById("weight")
const heightInput = document.getElementById("height")
const weightUnit = document.getElementById("weightUnit")
const heightUnit = document.getElementById("heightUnit")
const resetBtn = document.getElementById("resetBtn")
const toggleBtns = document.querySelectorAll(".toggle-btn")
const speedometerCard = document.getElementById("speedometerCard")
const resultsCard = document.getElementById("resultsCard")
const bmiNumber = document.getElementById("bmiNumber")
const displayCategory = document.getElementById("displayCategory")
const needle = document.getElementById("needle")
const needleGlow = document.getElementById("needleGlow")
const resultBadge = document.getElementById("resultBadge")
const badgeText = document.getElementById("badgeText")
const resultDescription = document.getElementById("resultDescription")
const recommendationsList = document.getElementById("recommendationsList")
const idealValue = document.getElementById("idealValue")

// BMI Categories Data
const bmiCategories = {
    underweight: {
        range: [0, 18.5],
        color: "#3b82f6",
        icon: "📉",
        name: "Underweight",
        description: "Your BMI indicates you may be underweight. Consider consulting with a healthcare provider.",
        recommendations: [
            "Increase caloric intake with nutrient-dense foods",
            "Include protein-rich foods in your diet",
            "Consider strength training exercises",
            "Consult with a nutritionist for a personalized plan",
        ],
    },
    normal: {
        range: [18.5, 25],
        color: "#10b981",
        icon: "✅",
        name: "Normal Weight",
        description: "Congratulations! Your BMI indicates a healthy weight range.",
        recommendations: [
            "Maintain a balanced diet with variety",
            "Exercise regularly (150 minutes per week)",
            "Stay hydrated throughout the day",
            "Get adequate sleep (7-9 hours)",
            "Monitor your weight periodically",
        ],
    },
    overweight: {
        range: [25, 30],
        color: "#f59e0b",
        icon: "⚠️",
        name: "Overweight",
        description: "Your BMI indicates you may be overweight. Consider lifestyle modifications.",
        recommendations: [
            "Reduce portion sizes and caloric intake",
            "Increase physical activity gradually",
            "Focus on whole foods and vegetables",
            "Limit processed foods and sugary drinks",
            "Consider consulting a healthcare provider",
        ],
    },
    obese: {
        range: [30, 100],
        color: "#ef4444",
        icon: "🚨",
        name: "Obese",
        description: "Your BMI indicates obesity. We recommend consulting with a healthcare provider.",
        recommendations: [
            "Consult with a healthcare provider immediately",
            "Create a structured weight loss plan",
            "Consider working with a dietitian",
            "Start with low-impact exercises",
            "Monitor your health markers regularly",
            "Seek support from family or support groups",
        ],
    },
}

// Unit Toggle
toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        toggleBtns.forEach((b) => b.classList.remove("active"))
        btn.classList.add("active")
        currentUnit = btn.dataset.unit

        if (currentUnit === "metric") {
            weightUnit.textContent = "(kg)"
            heightUnit.textContent = "(cm)"
            weightInput.placeholder = "Enter weight in kg"
            heightInput.placeholder = "Enter height in cm"
        } else {
            weightUnit.textContent = "(lbs)"
            heightUnit.textContent = "(inches)"
            weightInput.placeholder = "Enter weight in lbs"
            heightInput.placeholder = "Enter height in inches"
        }

        // Clear inputs when switching units
        weightInput.value = ""
        heightInput.value = ""
    })
})

// Calculate BMI
function calculateBMI(weight, height, unit) {
    if (unit === "metric") {
        // BMI = weight (kg) / (height (m))^2
        const heightInMeters = height / 100
        return weight / (heightInMeters * heightInMeters)
    } else {
        // BMI = (weight (lbs) / (height (inches))^2) * 703
        return (weight / (height * height)) * 703
    }
}

// Get BMI Category
function getBMICategory(bmi) {
    for (const [key, category] of Object.entries(bmiCategories)) {
        if (bmi >= category.range[0] && bmi < category.range[1]) {
            return { key, ...category }
        }
    }
    return { key: "obese", ...bmiCategories.obese }
}

// Calculate Ideal Weight Range
function calculateIdealWeight(height, unit) {
    if (unit === "metric") {
        const heightInMeters = height / 100
        const minWeight = 18.5 * heightInMeters * heightInMeters
        const maxWeight = 24.9 * heightInMeters * heightInMeters
        return `${minWeight.toFixed(1)} - ${maxWeight.toFixed(1)} kg`
    } else {
        const minBMI = 18.5
        const maxBMI = 24.9
        const minWeight = (minBMI * height * height) / 703
        const maxWeight = (maxBMI * height * height) / 703
        return `${minWeight.toFixed(1)} - ${maxWeight.toFixed(1)} lbs`
    }
}

// Animate Speedometer Needle
function animateNeedle(bmi) {
    // Map BMI (15-35) to angle (-90 to 90 degrees)
    const minBMI = 15
    const maxBMI = 35
    const clampedBMI = Math.max(minBMI, Math.min(maxBMI, bmi))
    const angle = ((clampedBMI - minBMI) / (maxBMI - minBMI)) * 180 - 90

    needle.style.transform = `rotate(${angle}deg)`
    needleGlow.style.transform = `rotate(${angle}deg)`
}

// Animate Number Counter
function animateNumber(element, target, duration = 1500) {
    const start = 0
    const startTime = performance.now()

    function update(currentTime) {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)

        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const current = start + (target - start) * easeOutQuart

        element.textContent = current.toFixed(1)

        if (progress < 1) {
            requestAnimationFrame(update)
        }
    }

    requestAnimationFrame(update)
}

// Display Results
function displayResults(bmi, category, height) {
    currentBMI = bmi

    // Show cards with animation
    speedometerCard.style.display = "block"
    resultsCard.style.display = "block"

    // Animate BMI number
    animateNumber(bmiNumber, bmi)

    // Update category display
    displayCategory.querySelector(".category-text").textContent = category.name
    displayCategory.querySelector(".category-text").style.color = category.color

    // Animate speedometer needle
    setTimeout(() => animateNeedle(bmi), 100)

    // Update result badge
    resultBadge.style.borderColor = category.color
    resultBadge.style.background = `linear-gradient(135deg, ${category.color}15, ${category.color}25)`
    resultBadge.querySelector(".badge-icon").textContent = category.icon
    badgeText.textContent = category.name
    badgeText.style.color = category.color

    // Update description
    resultDescription.textContent = category.description
    resultDescription.style.borderLeftColor = category.color

    // Update recommendations
    recommendationsList.innerHTML = ""
    category.recommendations.forEach((rec) => {
        const li = document.createElement("li")
        li.textContent = rec
        recommendationsList.appendChild(li)
    })

    // Update ideal weight
    idealValue.textContent = calculateIdealWeight(height, currentUnit)

    // Scroll to results
    setTimeout(() => {
        speedometerCard.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }, 300)
}

// Form Submit
form.addEventListener("submit", (e) => {
    e.preventDefault()

    const weight = Number.parseFloat(weightInput.value)
    const height = Number.parseFloat(heightInput.value)

    if (!weight || !height || weight <= 0 || height <= 0) {
        alert("Please enter valid weight and height values.")
        return
    }

    const bmi = calculateBMI(weight, height, currentUnit)
    const category = getBMICategory(bmi)

    displayResults(bmi, category, height)
})

// Reset Button
resetBtn.addEventListener("click", () => {
    form.reset()
    speedometerCard.style.display = "none"
    resultsCard.style.display = "none"
    currentBMI = 0

    // Reset needle
    needle.style.transform = "rotate(-90deg)"
    needleGlow.style.transform = "rotate(-90deg)"

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" })
})

// Add input validation
;
[weightInput, heightInput].forEach((input) => {
    input.addEventListener("input", (e) => {
        if (e.target.value < 0) {
            e.target.value = ""
        }
    })
})