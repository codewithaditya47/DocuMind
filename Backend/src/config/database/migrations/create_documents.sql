CREATE type document_status AS ENUM (
    'pending',
    'processing',
    'completed',
    'failed'
);


create table documents(
    id BIGINT NOT NULL GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL,
    filename VARCHAR(30) NOT NULL,
    filepath VARCHAR(100) NOT NULL,
    status document_status NOT NULL  DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_document_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);