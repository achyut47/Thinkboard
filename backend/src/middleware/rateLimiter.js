import ratelimit from './../config/upstash.js';

const rateLimiter = async (req, res, next) => {
	// ratelimit can be soecific to user or ip address
	try {
		const { success } = await ratelimit.limit('my-rate-limit'); //generally user id or ip

		if (!success) {
			return res
				.status(429)
				.json({ message: 'too many requests, please try again later!' });
		}

		next();
	} catch (error) {
		console.log('rate limit error', error);
		next(error);
	}
};

export default rateLimiter;
