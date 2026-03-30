import React, { useState } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import FeedCard from './components/FeedCard';
import type { FeedPost } from './components/FeedCard';
import WriteModal from './components/WriteModal';

// Dummy avatars using UI faces
const AVATAR_1 = 'https://i.pravatar.cc/150?img=1';
const AVATAR_2 = 'https://i.pravatar.cc/150?img=5';
const AVATAR_3 = 'https://i.pravatar.cc/150?img=9';
const AVATAR_4 = 'https://i.pravatar.cc/150?img=12';
const AVATAR_5 = 'https://i.pravatar.cc/150?img=16';

const MOCK_POSTS: FeedPost[] = [
  {
    id: '1',
    author: '지민_프론트엔드',
    time: '2시간 전',
    avatarUrl: AVATAR_1,
    imageUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=500&q=80',
    content: '오늘은 VibeFeed 메인 피드 UI를 완성했어요! ✨ 코랄 핑크 포인트가 들어가니까 훨씬 화사하네요. 다들 이번 해커톤 파이팅 합시다!!',
    category: '#프로젝트진행',
    likes: 24,
    comments: 5
  },
  {
    id: '2',
    author: '수아_기획자',
    time: '4시간 전',
    avatarUrl: AVATAR_2,
    imageUrl: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=500&q=80',
    content: 'WIV 빌더톤 참가자 분들 모두 어떤 주제로 진행 중이신가요? 저희 팀은 커뮤니티 서비스를 기획 중인데 아이데이션이 쉽지 않네요 ㅠㅠ 조언 부탁드려요!',
    category: '#고민상담',
    likes: 18,
    comments: 12
  },
  {
    id: '3',
    author: '현지_백엔드',
    time: '6시간 전',
    avatarUrl: AVATAR_3,
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
    content: '드디어 API 서버 배포 성공!! 🔥 처음 써보는 클라우드라서 밤을 꼴딱 샜지만 너무 뿌듯합니다. API 명세서 작성해서 프론트 팀에게 넘길 예정입니다~',
    category: '#오늘의배움',
    likes: 42,
    comments: 8
  },
  {
    id: '4',
    author: '은영_디자이너',
    time: '12시간 전',
    avatarUrl: AVATAR_4,
    imageUrl: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=500&q=80',
    content: '로고 디자인 시안이 나왔는데 팀원들 반응이 좋아서 기뻐요. Figma 컴포넌트 정리도 거의 끝나갑니다. 🎨 밤샘 작업할 때 다들 간식 뭐 드시나요?',
    category: '#자유',
    likes: 31,
    comments: 15
  },
  {
    id: '5',
    author: '다솜_풀스택',
    time: '1일 전',
    avatarUrl: AVATAR_5,
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80',
    content: '우리 팀은 어제 새벽 3시까지 기획 회의하고 이제야 본격적으로 개발 시작해요. 다들 이번 주말에 완성할 수 있겠죠? 화이팅!! 💻',
    category: '#프로젝트진행',
    likes: 56,
    comments: 20
  }
];

const CATEGORIES = ['전체', '#오늘의배움', '#프로젝트진행', '#고민상담', '#자유'];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [posts, setPosts] = useState<FeedPost[]>(MOCK_POSTS);

  const filteredPosts = selectedCategory === '전체' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const handleAddPost = (newPostData: Omit<FeedPost, 'id' | 'likes' | 'comments' | 'time'>) => {
    const newPost: FeedPost = {
      ...newPostData,
      id: Date.now().toString(),
      likes: 0,
      comments: 0,
      time: '방금 전',
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <>
      <Header onWriteClick={() => setIsWriteModalOpen(true)} />
      <main>
        <CategoryFilter 
          categories={CATEGORIES} 
          selectedCategory={selectedCategory} 
          onSelect={setSelectedCategory} 
        />
        <div style={{ paddingBottom: '20px' }}>
          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => (
              <FeedCard key={post.id} post={post} />
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
              아직 이 카테고리에 글이 없어요! 첫 글을 작성해보세요 ✨
            </div>
          )}
        </div>
      </main>

      <WriteModal 
        isOpen={isWriteModalOpen} 
        onClose={() => setIsWriteModalOpen(false)} 
        onSubmit={handleAddPost} 
      />
    </>
  );
}

export default App;
