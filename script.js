let reminders = JSON.parse(localStorage.getItem("reminders")) || []

displayReminders()

function addReminder(){

let task = document.getElementById("taskInput").value
let date = document.getElementById("dateInput").value
let time = document.getElementById("timeInput").value

if(task === "" || date === "" || time === ""){
alert("Enter task, date and time")
return
}

let reminder = {
task: task,
date: date,
time: time
}

reminders.push(reminder)

localStorage.setItem("reminders", JSON.stringify(reminders))

displayReminders()

setReminder(task, date, time)

}

function displayReminders(){

let list = document.getElementById("reminderList")

list.innerHTML=""

reminders.forEach((r,index)=>{

let li=document.createElement("li")

li.innerHTML = r.task+" "+r.date+" "+r.time+
` <button onclick="deleteReminder(${index})">Delete</button>`

list.appendChild(li)

})

}

function deleteReminder(index){

reminders.splice(index,1)

localStorage.setItem("reminders", JSON.stringify(reminders))

displayReminders()

}

function setReminder(task,date,time){

let reminderTime=new Date(date+" "+time).getTime()

let now=new Date().getTime()

let diff=reminderTime-now

if(diff>0){

setTimeout(()=>{

showNotification(task)

},diff)

}

}

let audioCtx

function playNotificationSound(){
  if(!audioCtx){
    audioCtx = new (window.AudioContext||window.webkitAudioContext)()
  }

  const oscillator = audioCtx.createOscillator()
  const gain = audioCtx.createGain()

  oscillator.connect(gain)
  gain.connect(audioCtx.destination)

  oscillator.type = "sine"
  oscillator.frequency.value = 440

  // Simple short beep
  gain.gain.setValueAtTime(0.0001, audioCtx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.1, audioCtx.currentTime + 0.01)
  oscillator.start()
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.2)
  oscillator.stop(audioCtx.currentTime + 0.2)
}

function showNotification(task){

  playNotificationSound()

  if(Notification.permission==="granted"){

    new Notification("Reminder: "+task)

  }

  else if(Notification.permission!=="denied"){

    Notification.requestPermission().then(permission=>{

      if(permission==="granted"){

        new Notification("Reminder: "+task)

      }

    })

  }

}