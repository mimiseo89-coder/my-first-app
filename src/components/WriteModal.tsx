import React, { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import './WriteModal.css';
import type { FeedPost } from './FeedCard';

interface WriteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (post: Omit<FeedPost, 'id' | 'likes' | 'comments' | 'time'>) => void;
}

const CATEGORIES = ['#전체보기', '#오늘의배움', '#프로젝트진행', '#고민상담', '#자유'];

const WriteModal: React.FC<WriteModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('#오늘의배움');
  const [author, setAuthor] = useState('익명_참가자');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    onSubmit({
      author,
      avatarUrl: 'https://i.pravatar.cc/150?img=33', // Default avatar
      imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=500&q=80', // Default post image
      content,
      category,
    });

    setContent('');
    setCategory('#오늘의배움');
    setAuthor('익명_참가자');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>새 글 작성</h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="write-form">
          <div className="form-group">
            <label>닉네임</label>
            <input 
              type="text" 
              value={author} 
              onChange={(e) => setAuthor(e.target.value)} 
              placeholder="예: 지민_프론트엔드"
            />
          </div>

          <div className="form-group">
            <label>카테고리</label>
            <div className="category-options">
              {CATEGORIES.filter(c => c !== '#전체보기').map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>내용</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="프로젝트 진행 상황이나 고민을 공유해주세요!"
              rows={5}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="image-btn">
              <ImageIcon size={20} />
              <span>사진 추가</span>
            </button>
          </div>

          <button type="submit" className="submit-btn" disabled={!content.trim()}>
            공유하기
          </button>
        </form>
      </div>
    </div>
  );
};

export default WriteModal;
