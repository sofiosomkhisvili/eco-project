namespace SpriteKind {
    export const Trash = SpriteKind.create()
}
// ანალიზი: ყველაზე ხშირი შეცდომა
function showAnalysis () {
    for (let i = 1; i < 3; i++) {
        if (mistakes[i] > mistakes[worst]) {
            worst = i
        }
    }
if (mistakes[worst] > 0) {
        game.splash("Most mistakes with:", binNames[worst])
    }
    game.splash("Now try it at school!", "Count bottles for 1 week")
}
// A ღილაკი ცვლის ურნას
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    binType = (binType + 1) % 3
    bin.image.fill(binColors[binType])
})
// მოგება
info.onScore(15, function () {
    game.splash("You cleaned the city!")
    showAnalysis()
    game.over(true)
})
// დაჭერა (მხოლოდ ერთი overlap ბლოკი)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Trash, function (sprite, otherSprite) {
    trashType = otherSprite.data[0]
    if (trashType == binType) {
        info.changeScoreBy(1)
        music.baDing.play()
    } else {
        info.changeLifeBy(-1)
        mistakes[trashType] = mistakes[trashType] + 1
        music.buzzer.play()
        otherSprite.say("Wrong bin!", 500)
    }
    sprites.destroy(otherSprite)
})
// წაგება
info.onLifeZero(function () {
    showAnalysis()
    game.over(false)
})
// ქალაქი ნელ-ნელა იწმინდება
info.onScore(5, function () {
    scene.setBackgroundColor(9)
})
// ნაწილი 3: სირთულე იზრდება
info.onScore(8, function () {
    speed += 20
    scene.setBackgroundColor(7)
})
let k = 0
let trash: Sprite = null
let trashType = 0
let binType = 0
let bin: Sprite = null
let mistakes: number[] = []
let binNames: string[] = []
let binColors: number[] = []
let worst = 0
// ცვლადები
// 0 = პლასტმასი, 1 = ქაღალდი, 2 = ორგანული
binColors = [5, 8, 14]
binNames = ["Plastic", "Paper", "Organic"]
let facts = ["A plastic bottle takes 450 years to rot", "Recycling paper saves trees", "Food waste can become compost"]
let speed = 30
mistakes = [0, 0, 0]
// ნაწილი 1: ცნობიერების ამაღლება
game.splash("Did you know?", facts[randint(0, facts.length - 1)])
game.showLongText("Sort the trash before the city drowns in it!", DialogLayout.Bottom)
scene.setBackgroundColor(13)
info.setLife(3)
info.setScore(0)
// ნაწილი 2: ურნა (მოთამაშე)
bin = sprites.create(image.create(24, 8), SpriteKind.Player)
bin.image.fill(binColors[binType])
bin.setStayInScreen(true)
bin.bottom = 115
controller.moveSprite(bin, 100, 0)
// ნაგვის გაჩენა
game.onUpdateInterval(1200, function () {
    trash = sprites.create(image.create(8, 8), SpriteKind.Trash)
    k = randint(0, 2)
    trash.image.fill(binColors[k])
    trash.data[0] = k
    trash.x = randint(10, 150)
    trash.y = 0
    trash.vy = speed
    trash.setFlag(SpriteFlag.AutoDestroy, true)
})
