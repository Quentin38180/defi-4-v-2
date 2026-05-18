radio.setGroup(7)
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        radio.sendString("GAUCHE")
    } else if (input.buttonIsPressed(Button.B)) {
        radio.sendString("DROITE")
    } else if (input.logoIsPressed()) {
        radio.sendString("AVANCE")
    } else if (input.pinIsPressed(TouchPin.P1)) {
        radio.sendString("RECULE")
    } else {
        radio.sendString("STOP")
    }
})
