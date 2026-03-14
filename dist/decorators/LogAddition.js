"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogAddition = LogAddition;
function LogAddition(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log("Új feladat hozzáadása...");
        return originalMethod.apply(this, args);
    };
}
