
// Total number of students

let totalStudents = 5;

// Arrays to store attendance status

let attendance = ["", "", "", "", ""];


// Function to mark attendance

function markAttendance(roll, status) {

    // Store attendance status

    attendance[roll - 1] = status;

    // Update student status on webpage

    document.getElementById("status" + roll).innerHTML = status;

    // Change status color

    if (status === "Present") {

        document.getElementById("status" + roll).style.color = "green";

    } else {

        document.getElementById("status" + roll).style.color = "red";

    }

    // Update attendance summary

    updateSummary();

    // Display feedback message

    document.getElementById("message").innerHTML =
    "Attendance marked as " + status + " for Roll No. " + roll;

}


// Function to calculate attendance summary

function updateSummary() {

    let presentCount = 0;

    let absentCount = 0;

    // Count present and absent students

    for (let i = 0; i < totalStudents; i++) {

        if (attendance[i] === "Present") {

            presentCount++;

        } else if (attendance[i] === "Absent") {

            absentCount++;

        }

    }

    // Calculate attendance percentage

    let percentage = (presentCount / totalStudents) * 100;

    // Update summary on webpage

    document.getElementById("present").innerHTML = presentCount;

    document.getElementById("absent").innerHTML = absentCount;

    document.getElementById("percentage").innerHTML =
    percentage.toFixed(2) + "%";

}


// Reset attendance using click event

document.getElementById("resetBtn").addEventListener("click", function() {

    // Reset attendance array

    attendance = ["", "", "", "", ""];

    // Reset all student statuses

    for (let i = 1; i <= totalStudents; i++) {

        document.getElementById("status" + i).innerHTML = "Not Marked";

        document.getElementById("status" + i).style.color = "black";

    }

    // Reset summary

    document.getElementById("present").innerHTML = 0;

    document.getElementById("absent").innerHTML = 0;

    document.getElementById("percentage").innerHTML = "0%";

    // Display message

    document.getElementById("message").innerHTML =
    "All attendance records have been reset!";

});
