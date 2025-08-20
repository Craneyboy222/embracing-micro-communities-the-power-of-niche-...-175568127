CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_communities_name ON communities(name);
CREATE INDEX idx_topics_title ON topics(title);
CREATE INDEX idx_posts_topic_id ON posts(topic_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);