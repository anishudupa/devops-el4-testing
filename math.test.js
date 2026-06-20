const {add} = require("./math.js")

test("add should provide sum of two values", () => {
  expect(add(1, 2)).toBe(3)
})