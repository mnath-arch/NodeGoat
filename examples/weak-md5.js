"use strict";

const crypto = require("crypto");

function hashFixedString() {
    return crypto.createHash("md5").update("example-input").digest("hex");
}

module.exports = {
    hashFixedString
};
