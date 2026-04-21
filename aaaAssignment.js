function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = "";
// Act
const result = greet (name);
// Assert
expect(result).toBe("Guest");
});


function toggle(value) {
return !value;
}

test('toggles boolean value', () => {
// Arrange
const input = true;
// Act
const result = toggle(input);
// Assert
expect(result).toBe(false);
});


function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [2,4,6];
// Act
const result = addItem(arr, newItem);
// Assert
expect(result).toEqual([2,4,6,8]);
});


function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = [1,2,3];
// Act
const result = removeItem(arr, item);
// Assert
expect(result).toEqual([1,2]);
});


function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = "2006050812";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


  test('returns true for a password exactly 6 characters long', () => {
    // Arrange
    const password = "126200";
    // Act
    const result = isValidPassword(password);
    // Assert
    expect(result).toBe(true);
  });


  test('returns false for a password shorter than 6 characters', () => {
    // Arrange
    const password = "2006";
    // Act
    const result = isValidPassword(password);
    // Assert
    expect(result).toBe(false);
  });


  test('returns false for an empty string', () => {
    // Arrange
    const password = "";
    // Act
    const result = isValidPassword(password);
    // Assert
    expect(result).toBe(false);
  });


  test("returns true for password with space", () => {
    // Arrange
    const password = "206 1234";
    // Act
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
  })

describe("containsWord", () => {
  test("returns true when the word exists in the sentence", () => {
    // Arrange
    const sentence = "I want money"
    const word = "money";
    // Act
    const result = containsWord(sentence, word);
    // Assert
    expect(result).toBe(true);
  });

  test("returns false when the word is not in the sentence", () => {
    // Arrange
    const sentence = "I want chocolate";
    const word = "money";
    // Act
    const result = containsWord(sentence, word);
    // Assert
    expect(result).toBe(false);
  });

  test("returns true when the sentence is exactly the word", () => {
    // Arrange
    const sentence = "Money";
    const word = "Money";
    // Act
    const result = containsWord(sentence, word);
    // Assert
    expect(result).toBe(true);
  });

  test("returns false when casing does not match", () => {
    // Arrange
    const sentence = "Money";
    const word = "money";
    // Act
    const result = containsWord(sentence, word);
    // Assert
    expect(result).toBe(false);
  });

  test("returns true when searching for an empty string", () => {
    // Arrange
    const sentence = "Love you";
    const word = "";
    // Act
    const result = containsWord(sentence, word);
    // Assert
    expect(result).toBe(true);
  });
});

describe('addItem', () => {
  test("adds a number to an array of numbers", () => {
    // Arrange
    const arr = [5,10];
    const item = 15;
    // Act
    const result = addItem(arr, item);
    // Assert
    expect(result).toBe([5,10,15]);
  });

  test("adds an item to an empty array", () => {
    // Arrange
    const arr = [];
    const item = "Dior";
    // Act
    const result = addItem(arr, item);
    // Assert
    expect(result).toBe(["Dior"]);
  });

  test("does not match an array that is missing the item", () => {
    // Arrange
    const arr = [2];
    const item = 4;
    // Act
    const result = addItem(arr, item);
    // Assert
    expect(result).not.toBe([2]);
  });


  test("changes the original array", () => {
    // Arrange
    const arr = [15];
    const item = 320;
    // Act
    addItem(arr, item);
    // Assert
    expect(arr.length).toBe(320);
  });
});