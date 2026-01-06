import mongoose from "mongoose";
import modelOptions from "./model.options.js";
import crypto from "crypto";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        unique: true
    },
    displayName: {
        type: String,
        require: true,
    },
    passsword: {
        type: String,
        require: true,
        select: false,
    },
    salt: {
        type: String,
        require: true,
    },

}, modelOptions)

userSchema.method.setPassword = function(passsword) {
    this.salt = crypto.randomBytes(16).toString("hex")

    this.passsword = crypto.pbkdf2Sync(
        passsword,
        this.salt,
        1000,
        64,
        "sha512"
    ).toString("hex");
}

userSchema.methods.validPassword = function(passsword) {
    const hash = crypto.pbkdf2Sync(
        passsword,
        this.salt,
        1000,
        64,
        "sha512"
    ).toString("hex");

    return this.passsword === hash;
};

const userModel = mongoose.model("user", userSchema);

export default userModel;