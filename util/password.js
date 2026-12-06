import bcrypt from "bcrypt";
const saltRounds = 10;

export function hashPassword (password) {
	return bcrypt.hash(password, saltRounds);
};

export function comparePassword (plainPassword, encryptedPassword) {
	return bcrypt.compare(plainPassword, encryptedPassword);
};