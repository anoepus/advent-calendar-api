import { Router } from 'express';
const router = Router();

import { generateToken } from '../util/generateJWTToken.js';
import { validateToken } from '../middleware/validateJWTToken.js';
import { hashPassword, comparePassword } from '../util/password.js';
import { hasPasswordBeenPwned } from '../util/pwned.js';

import { users } from '../db/users.js'

router.get("/auth", validateToken, (req, res) => {
	res.send({ data: "Success." });
});

router.post("/auth/login", (req, res) => {
	const username = req.body.username;
	const password = req.body.password;

	const testUser = users.find((u) => u.username === username);

	if (username !== testUser.username) {
		return res.status(401).send({ data: "Invalid credentials." });
	} else if (!password) {
		return res.status(401).send({ data: "Invalid credentials." });
	}

	const token = generateToken(testUser.id);
	return res.send({ token: token });
});

router.post("/auth/signup", async (req, res) => {
	const email = req.body.email;
	const username = req.body.username;
	const password = req.body.password;

	if (!username || username.length <= 1) {
		return res.status(400).send({ error: "Username too short, must be at least 1." });
	} else if (!email || email.indexOf("@") > 64 || email.length > 254) {
		return res.status(400).send({ error: "Email does not meet the requirments, please try again." });
	} else if (!password || password.length < 8) {
		return res.status(400).send({ error: "Password does not meet the requirments, please try again." });
	};

	const pwnedPassword = await hasPasswordBeenPwned(password);
	if (pwnedPassword) {
		return res.status(400).send({ 
			error: "Password has been leaked " + pwnedPassword[1] + " times! You are required to use another password." 
		});
	};

	let encryptedPassword;
	try {
		encryptedPassword = await hashPassword(password);
	} catch (error) {
		return res.status(500).send({ error: error.message });
	};

	const user = {
		email: email,
		username: username,
		password: encryptedPassword
	};

	return res.send({ data: user });
});

export default router;