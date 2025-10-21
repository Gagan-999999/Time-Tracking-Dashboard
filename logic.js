const data = [
  {
    title: "Work",
    timeframes: {
      daily: {
        current: 5,
        previous: 7,
      },
      weekly: {
        current: 32,
        previous: 36,
      },
      monthly: {
        current: 103,
        previous: 128,
      },
    },
  },
  {
    title: "Play",
    timeframes: {
      daily: {
        current: 1,
        previous: 2,
      },
      weekly: {
        current: 10,
        previous: 8,
      },
      monthly: {
        current: 23,
        previous: 29,
      },
    },
  },
  {
    title: "Study",
    timeframes: {
      daily: {
        current: 0,
        previous: 1,
      },
      weekly: {
        current: 4,
        previous: 7,
      },
      monthly: {
        current: 13,
        previous: 19,
      },
    },
  },
  {
    title: "Exercise",
    timeframes: {
      daily: {
        current: 1,
        previous: 1,
      },
      weekly: {
        current: 4,
        previous: 5,
      },
      monthly: {
        current: 11,
        previous: 18,
      },
    },
  },
  {
    title: "Social",
    timeframes: {
      daily: {
        current: 1,
        previous: 3,
      },
      weekly: {
        current: 5,
        previous: 10,
      },
      monthly: {
        current: 21,
        previous: 23,
      },
    },
  },
  {
    title: "Self Care",
    timeframes: {
      daily: {
        current: 0,
        previous: 1,
      },
      weekly: {
        current: 2,
        previous: 2,
      },
      monthly: {
        current: 7,
        previous: 11,
      },
    },
  },
];
const activities = document.querySelectorAll(".activity");
const reportBtn = document.querySelectorAll(".report-btn");
const actCurrent = document.querySelectorAll(".act-current");
const actPrevious = document.querySelectorAll(".act-previous");

// BACKGROUND COLOR FOR ACTIVITY CARDS
for (let i = 0; i < activities.length; i++) {
  activities[i].style.background = `linear-gradient(var(--${activities[
    i
  ].getAttribute("aria-labelledby")}) 50%, var(--Navy_900) 51%)`;
}

for (let i = 0; i < reportBtn.length; i++) {
  reportBtn[i].addEventListener("click", function () {
    const period = reportBtn[i].getAttribute("data-period");
    reportBtn[i].classList.add("pressed");
    reportBtn[i].setAttribute("aria-pressed", "true");
    for (let k = 0; k < reportBtn.length; k++) {
      if (i !== k) {
        reportBtn[k].classList.remove("pressed");
        reportBtn[k].setAttribute("aria-pressed", "false");
      }
      for (let j = 0; j < data.length; j++) {
        actCurrent[j].textContent = data[j].timeframes[period].current;
        actPrevious[j].textContent = data[j].timeframes[period].previous;
      }
    }
  });
}
