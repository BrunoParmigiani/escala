const morningWorkSchedule = document.getElementById("morning-schedule");
const afternoonWorkSchedule = document.getElementById("afternoon-schedule");

const workSchedule = {
    "morning": [
        ["Quarta", 16, "8h30 - 18h30", 1],
        ["Quinta", 17, "8h30 - 18h30", 1],
        ["Sexta", 18, "8h30 - 19h30", 2],
        ["Sábado", 19, "8h30 - 20h30", 3],
        ["Domingo", 20, "8h30 - 17h30", 0],
        ["Segunda", 21, "8h30 - 20h30", 3],
        ["Terça", 22, "8h30 - 20h30", 3],
        ["Quarta", 23, "8h30 - 20h30", 3],
        ["Quinta", 24, "8h30 - 20h30", 3],
        ["Sexta", 25, "-", 0],
        ["Sábado", 26, "8h30 - 18h30", 1],
        ["Domingo", 27, "9h00 - 18h00", 0],
        ["Segunda", 28, "9h00 - 19h00", 1],
        ["Terça", 29, "9h00 - 19h00", 1],
        ["Quarta", 30, "9h00 - 19h00", 1],
        ["Quinta", 31, "8h30 - 18h30", 1],
    ],
    
    "afternoon": [
        
    ]
};

createTableBody(morningWorkSchedule, "morning");
//createTableBody(afternoonWorkSchedule, "afternoon");

function createTableBody(tableElement, period) {
    let tableBody = document.createElement("tbody");

    workSchedule[period].forEach(schedule => {
        insertSchedule(tableBody, schedule)
    });

    tableElement.appendChild(tableBody);
}

function insertSchedule(body, scheduleData) {
    let row = document.createElement("tr");

    let today = new Date();

    let weekDay = scheduleData[0];
    let day = scheduleData[1];
    let schedule = scheduleData[2];
    let ex = scheduleData[3];

    if (today.getDate() == day)
    {
        row.style.backgroundColor = "#afa9ff";
    }

    let weekDayData = document.createElement("td");
    weekDayData.innerText = weekDay;

    let dayData = document.createElement("td");
    dayData.innerText = day;

    let workScheduleData = document.createElement("td");
    workScheduleData.innerText = schedule;

    let exData = document.createElement("td");
    if (ex) {
        exData.innerText = ex;
    }

    row.appendChild(weekDayData);
    row.appendChild(dayData);
    row.appendChild(workScheduleData);
    row.appendChild(exData);

    body.appendChild(row);
}