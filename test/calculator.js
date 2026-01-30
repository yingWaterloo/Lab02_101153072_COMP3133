// test/calculator.js
const { expect } = require("chai");


const calc = require("../app/calculator");

describe("Calculator Tests (Mocha + Chai)", function () {
 
  function logResult(testTitle, passed) {
    if (passed) {
      console.log(`PASS: ${testTitle}`);
    } else {
      console.log(`FAIL: ${testTitle}`);
    }
  }

  describe("add()", function () {
    it("PASS: add(5,2) should equal 7", function () {
      const title = "add(5,2) expected 7";
      try {
        expect(calc.add(5, 2)).to.equal(7);
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err;
      }
    });

    it("FAIL: add(5,2) should equal 8", function () {
      const title = "add(5,2) expected 8";
      try {
        expect(calc.add(5, 2)).to.equal(8); // intentionally wrong
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err; // keep failing so Mocha shows it as FAIL
      }
    });
  });

  describe("sub()", function () {
    it("PASS: sub(5,2) should equal 3", function () {
      const title = "sub(5,2) expected 3";
      try {
        expect(calc.sub(5, 2)).to.equal(3);
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err;
      }
    });

    it("FAIL: sub(5,2) should equal 5", function () {
      const title = "sub(5,2) expected 5";
      try {
        expect(calc.sub(5, 2)).to.equal(5); // intentionally wrong
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err;
      }
    });
  });

  describe("mul()", function () {
    it("PASS: mul(5,2) should equal 10", function () {
      const title = "mul(5,2) expected 10";
      try {
        expect(calc.mul(5, 2)).to.equal(10);
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err;
      }
    });

    it("FAIL: mul(5,2) should equal 12", function () {
      const title = "mul(5,2) expected 12";
      try {
        expect(calc.mul(5, 2)).to.equal(12); // intentionally wrong
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err;
      }
    });
  });

  describe("div()", function () {
    it("PASS: div(10,2) should equal 5", function () {
      const title = "div(10,2) expected 5";
      try {
        expect(calc.div(10, 2)).to.equal(5);
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err;
      }
    });

    it("FAIL: div(10,2) should equal 2", function () {
      const title = "div(10,2) expected 2";
      try {
        expect(calc.div(10, 2)).to.equal(2); // intentionally wrong
        logResult(title, true);
      } catch (err) {
        logResult(title, false);
        throw err;
      }
    });
  });
});
