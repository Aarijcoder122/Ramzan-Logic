
var currentdate = new Date ()
var Ramzandate = new Date("Febuary 17, 2026")
var remainingdays = Ramzandate - currentdate
oneday = 1000 * 60 * 60 * 24
oneweek = 1000 * 60 * 60 * 24 * 7
onemonth = 1000 * 60 * 60 * 24 * 30
document.write("Remaining Days in Ramzan : ",Math.round(remainingdays / oneday),"<br>")
document.write("Remaining Weeks in Ramzan : ",Math.round(remainingdays / oneweek),"<br>")
document.write("Remaining Months in Ramzan : ",Math.round(remainingdays / onemonth),"<br>")