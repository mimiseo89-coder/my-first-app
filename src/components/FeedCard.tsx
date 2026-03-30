import React, { useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import './FeedCard.css';

export interface FeedPost {
  id: string;
  author: string;
  time: string;
  avatarUrl: string;
  imageUrl: string;
  content: string;
  category: string;
  likes: number;
  comments: number;
}

interface FeedCardProps {
  post: FeedPost;
}

const FeedCard: React.FC<FeedCardProps> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);

  const toggleLike = () => {
    if (liked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setLiked(!liked);
  };

  return (
    <article className="feed-card">
      <div className="feed-header">
        <img src={post.avatarUrl} alt={post.author} className="author-avatar" />
        <div className="author-info">
          <div className="author-name-row">
            <span className="author-name">{post.author}</span>
            <span className="post-time">• {post.time}</span>
          </div>
          <span className="post-category">{post.category}</span>
        </div>
      </div>
      
      <div className="feed-image-container" onDoubleClick={toggleLike}>
        <img src={post.imageUrl} alt="Post content" className="feed-image" />
      </div>
      
      <div className="feed-actions">
        <button className={`action-btn heart-btn ${liked ? 'liked' : ''}`} onClick={toggleLike}>
          <Heart size={28} className={liked ? 'fill-current' : ''} strokeWidth={liked ? 0 : 2} />
        </button>
        <button className="action-btn comment-btn">
          <MessageCircle size={28} strokeWidth={2} />
        </button>
      </div>
      
      <div className="feed-content">
        <div className="likes-count">좋아요 {likesCount}개 • 댓글 {post.comments}개</div>
        <div className="post-text">
          <span className="author-name-inline">{post.author}</span> {post.content}
        </div>
      </div>
    </article>
  );
};

export default FeedCard;
