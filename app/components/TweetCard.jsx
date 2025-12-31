export default function TweetCard({ name = "Alice", handle = "@alice", text = "This is a sample post", time = "2h" }) {
  return (
    <article className="post">
      <div className="post-header">
        <strong>{name}</strong>
        <span className="gray">{handle} · {time}</span>
      </div>
      <p>{text}</p>
      <div className="post-actions">
        <button>comment</button>
        <button>repost</button>
        <button>like</button>
        <button>share</button>
      </div>
    </article>
  );
}
