import { useState } from 'react';
import Layout from '../components/Layout';
import WardrobeItemCard from '../components/WardrobeItemCard';
import ItemForm from '../components/ItemForm';
import { useWardrobeItems } from '../hooks/useWardrobe';

const CATEGORIES = ['전체', '상의', '하의', '아우터', '신발', '액세서리'];

export default function Wardrobe() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const { data: items = [], isLoading, isError } = useWardrobeItems(selectedCategory);

  const handleEdit = (item) => {
    setEditItem(item);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditItem(null);
  };

  return (
    <Layout>
      {/* 헤더 영역 */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">
          내 옷장 <span className="text-base font-normal text-gray-400">({items.length}개)</span>
        </h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors"
        >
          + 추가
        </button>
      </div>

      {/* 카테고리 필터 */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide">
        {CATEGORIES.map((cat) => {
          const isActive = (cat === '전체' && !selectedCategory) || cat === selectedCategory;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat === '전체' ? null : cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-indigo-300'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 아이템 그리드 */}
      {isLoading && (
        <div className="text-center py-20 text-gray-400">불러오는 중...</div>
      )}

      {isError && (
        <div className="text-center py-20 text-red-400">
          데이터를 불러오지 못했습니다.
        </div>
      )}

      {!isLoading && !isError && items.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">👗</p>
          <p className="text-sm">아직 등록된 옷이 없어요.</p>
          <p className="text-sm">오른쪽 상단 + 버튼으로 추가해보세요!</p>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((item) => (
          <WardrobeItemCard key={item.id} item={item} onEdit={handleEdit} />
        ))}
      </div>

      {/* 추가/수정 모달 */}
      {showForm && (
        <ItemForm editItem={editItem} onClose={handleCloseForm} />
      )}
    </Layout>
  );
}
