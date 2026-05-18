radio.set_group(7)

def on_forever():
    if input.button_is_pressed(Button.A):
        radio.send_string("GAUCHE")

    elif input.button_is_pressed(Button.B):
        radio.send_string("DROITE")

    elif input.logo_is_pressed():
        radio.send_string("AVANCE")

    elif input.pin_is_pressed(TouchPin.P1):
        radio.send_string("RECULE")

    else:
        radio.send_string("STOP")

basic.forever(on_forever)