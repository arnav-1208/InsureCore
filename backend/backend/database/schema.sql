CREATE TABLE IF NOT EXISTS users(
 id BIGSERIAL PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(255) NOT NULL UNIQUE,
 password_hash TEXT NOT NULL,phone VARCHAR(30),role VARCHAR(30) NOT NULL DEFAULT 'policyholder'
 CHECK(role IN ('policyholder','agent','underwriter','claims_officer','finance_officer','admin')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS policies(
 id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),policy_number VARCHAR(50) UNIQUE NOT NULL,
 product_name VARCHAR(120) NOT NULL,annual_premium NUMERIC(12,2) NOT NULL,sum_insured NUMERIC(14,2) NOT NULL,
 status VARCHAR(30) NOT NULL,renewal_date DATE NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS quotes(
 id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),quote_number VARCHAR(50) UNIQUE NOT NULL,
 product_name VARCHAR(120) NOT NULL,sum_insured NUMERIC(14,2) NOT NULL,premium NUMERIC(12,2) NOT NULL,
 status VARCHAR(30) NOT NULL DEFAULT 'pending',created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS claims(
 id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),claim_number VARCHAR(50) UNIQUE NOT NULL,
 policy_number VARCHAR(50) NOT NULL,claim_type VARCHAR(80) NOT NULL,claimed_amount NUMERIC(14,2) NOT NULL,
 description TEXT NOT NULL,status VARCHAR(30) NOT NULL DEFAULT 'submitted',created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS payments(
 id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),reference VARCHAR(50) UNIQUE NOT NULL,
 type VARCHAR(50) NOT NULL,amount NUMERIC(14,2) NOT NULL,status VARCHAR(30) NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS support_tickets(
 id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),ticket_number VARCHAR(50) UNIQUE NOT NULL,
 subject VARCHAR(200) NOT NULL,priority VARCHAR(20) NOT NULL,status VARCHAR(30) NOT NULL,
 updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_policies_user ON policies(user_id);
CREATE INDEX IF NOT EXISTS idx_claims_user_status ON claims(user_id,status);
CREATE INDEX IF NOT EXISTS idx_quotes_user ON quotes(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_user ON payments(user_id);

CREATE TABLE IF NOT EXISTS audit_events(
 id BIGSERIAL PRIMARY KEY,actor_user_id BIGINT REFERENCES users(id),entity_type VARCHAR(40) NOT NULL,
 entity_id BIGINT NOT NULL,action VARCHAR(80) NOT NULL,details JSONB NOT NULL DEFAULT '{}'::jsonb,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_audit_entity ON audit_events(entity_type,entity_id,created_at DESC);
