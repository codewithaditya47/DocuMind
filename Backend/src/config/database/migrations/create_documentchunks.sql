create table document_chunks(
    id BIGINT NOT NULL GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    document_id BIGINT NOT NULL,
    chunk_index BIGINT NOT NULL,
    content TEXT NOT NULL,
    page_number INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_chunk_document 
    FOREIGN KEY (document_id)
    REFERENCES documents(id)
    ON DELETE CASCADE,
    CONSTRAINT unique_document_chunk
    UNIQUE (document_id, chunk_index)

);