pins.analogWritePin(AnalogPin.P0, 0)
pins.analogWritePin(AnalogPin.P1, 0)
pins.analogWritePin(AnalogPin.P2, 0)
basic.forever(function () {
    pins.analogWritePin(AnalogPin.P0, 255)
    basic.pause(5000)
    pins.analogWritePin(AnalogPin.P0, 0)
    for (let index = 0; index < 6; index++) {
        pins.analogWritePin(AnalogPin.P1, 255)
        basic.pause(500)
        pins.analogWritePin(AnalogPin.P1, 0)
        basic.pause(500)
    }
    pins.analogWritePin(AnalogPin.P2, 255)
    basic.pause(5000)
    pins.analogWritePin(AnalogPin.P2, 0)
})
