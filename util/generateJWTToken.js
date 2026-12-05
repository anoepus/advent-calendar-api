import jwt from 'jsonwebtoken';

export function generateToken (user) {
	let secretToken = process.env.JWT_SECRET_KEY;
	let data = {
		time: Date(),
		userId: user.id
	};

	const token = jwt.sign(data, secretToken);

	console.log(token);

	return token;
};