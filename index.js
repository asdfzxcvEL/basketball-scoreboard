let homeBtn1 = document.getElementById("home-btn-1")
let homeBtn2 = document.getElementById("home-btn-2")
let homeBtn3 = document.getElementById("home-btn-3")
let guestBtn1 = document.getElementById("guest-btn-1")
let guestBtn2 = document.getElementById("guest-btn-2")
let guestBtn3 = document.getElementById("guest-btn-3")

let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let homeCount = 0
let guestCount = 0

function homeCountAdd1() {
    homeCount += 1
    homeScore.textContent = homeCount
}
function homeCountAdd2() {
    homeCount += 2
    homeScore.textContent = homeCount
}
function homeCountAdd3() {
    homeCount += 3
    homeScore.textContent = homeCount
}

function guestCountAdd1() {
    guestCount += 1
    guestScore.textContent = guestCount
}
function guestCountAdd2() {
    guestCount += 2
    guestScore.textContent = guestCount
}
function guestCountAdd3() {
    guestCount += 3
    guestScore.textContent = guestCount
}