module.exports = ({ env }) => ({
	connection: {
		client: 'postgres',
		connection: {
			host: env('PGHOST', 'containers-us-west-7.railway.app'),
			port: env.int('PGPORT', 7278),
			database: env('PGDATABASE', 'railway'),
			user: env('PGUSER', 'postgres'),
			password: env('PGPASSWORD'),
			// was env.bool(true), which reads an env var named "true" → undefined → SSL off
			ssl: env.bool('DATABASE_SSL', false),
		},
		// min 0 + idle timeout: idle connections close, so Strapi/Postgres can sleep on Railway (HO-001)
		pool: {
			min: env.int('DATABASE_POOL_MIN', 0),
			max: env.int('DATABASE_POOL_MAX', 10),
			idleTimeoutMillis: env.int('DATABASE_POOL_IDLE_TIMEOUT', 30000),
		},
	},
});
