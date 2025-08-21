"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.myclass = exports.xp = void 0;
exports.myfun = myfun;
exports.xp = "Welcome";
function myfun() {
    console.log("this is my function");
}
//class
var myclass = /** @class */ (function () {
    function myclass(a, b) {
        var _this = this;
        this.add = function () {
            return (_this.a + _this.b);
        };
        this.a = a;
        this.b = b;
    }
    return myclass;
}());
exports.myclass = myclass;
