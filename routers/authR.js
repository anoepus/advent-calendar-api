import { Router } from 'express';
const router = Router();

import { generateToken } from '../util/generateJWTToken.js';
import { validateToken } from '../middleware/validateJWTToken.js';

const user = {
	id: "5",
	username: "anoep",
	password: "1234"
}

router.get("/auth", validateToken, (req, res) => {
	res.send({ data: "Success" });
});

router.post("/auth/login", (req, res) => {
	const username = req.body.username;
	const password = req.body.password;

	const testUser = user;
	if (username !== testUser.username) {
		return res.status(401).send({ data: "Can't find user"});
	} else if (!password) {
		return res.status(401).send({ data: "Invalid pass"});
	}

	const token = generateToken(testUser.id);
	return res.send({ token: token });
});

router.post("/auth/signup", (req, res) => {
	const email = req.body.email;
	const username = req.body.username;
	const password = req.body.password;

	
});

export default router;