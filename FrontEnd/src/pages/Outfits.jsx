import { useState } from 'react';
import Layout from '../components/Layout';
import { useWardrobeItems } from '../hooks/useWardrobe';
import { useOutfits, useCreateOutfit, useDeleteOutfit } from '../hooks/useOutfit';

const CATEGORY_COLORS = {
  상의: 'bg-blue-100 text-blue-700',
  하의: 'bg-green-100 text-green-700',
  아우터: 'bg-purple-100 text-purple-700',
  신발: 'bg-yellow-100 text-yellow-700',
  액세서리: 'bg-pink-100 text-pink-700',
};

export default function Outfits() {
  const [selectedIds, setSelectedIds] = useState([]);
  const [isSelecting, setIsSelecting] = useState(false);

  const { data: wardrobeItems = [] } = useWardrobeItems(null);
  const { data: outfits = [], isLoading } = useOutfits();
  const createOutfit = useCreateOutfit();
  const deleteOutfit = useDeleteOutfit();

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleCreate = () => {
    if (selectedIds.length === 0) return;
    createOutfit.mutate(selectedIds, {
      onSuccess: () => {
        setSelectedIds([]);
        setIsSelecting(false);
      },
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('이 착장을 삭제할까요?')) {
      deleteOutfit.mutate(id);
    }
  };

  return (
    <Layout>
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          착장 관리{' '}
          <span className="text-base font-normal text-gray-400">({outfits.length}개)</span>
        </h2>
        <button
          onClick={() => {
            setIsSelecting(!isSelecting);
            setSelectedIds([]);
          }}
          className={`text-sm font-semibold px-4 py-2 rounded-xl transition-colors ${
            isSelecting
              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {isSelecting ? '취소' : '+ 착장 만들기'}
        </button>
      </div>

      {/* 의류 선택 모드 */}
      {isSelecting && (
        <div className="mb-6 bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
          <p className="text-sm font-semibold text-indigo-700 mb-3">
            묶을 의류를 선택하세요 ({selectedIds.length}개 선택됨)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            {wardrobeItems.map((item) => {
              const selected = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleSelect(item.id)}
                  className={`text-left p-3 rounded-xl border-2 transition-all ${
                    selected
                      ? 'border-indigo-500 bg-white shadow-sm'
                      : 'border-gray-200 bg-white hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div
                      className={`mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                        selected ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                      }`}
                    >
                      {selected && (
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 12 12">
                          <path d="M10 3L5 8.5 2 5.5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
                        </svg>
                      )}
                    </div>
                    <div className="min-w-0">
                      {item.category && (
                        <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${CATEGORY_COLORS[item.category] ?? 'bg-gray-100 text-gray-600'}`}>
                          {item.category}
                        </span>
                      )}
                      <p className="text-sm font-medium text-gray-800 mt-1 truncate">{item.name}</p>
                      {item.brand && <p className="text-xs text-gray-400 truncate">{item.brand}</p>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <button
            onClick={handleCreate}
            disabled={selectedIds.length === 0 || createOutfit.isPending}
            className="w-full py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {createOutfit.isPending ? '저장 중...' : `착장으로 묶기 (${selectedIds.length}개)`}
          </button>
        </div>
      )}

      {/* 착장 목록 */}
      {isLoading && (
        <div className="text-center py-20 text-gray-400">불러오는 중...</div>
      )}

      {!isLoading && outfits.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">👔</p>
          <p className="text-sm">아직 만든 착장이 없어요.</p>
          <p className="text-sm">상단 버튼으로 의류를 묶어보세요!</p>
        </div>
      )}

      <div className="space-y-4">
        {outfits.map((outfit) => (
          <div key={outfit.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-800 text-base">{outfit.name}</h3>
              <button
                onClick={() => handleDelete(outfit.id)}
                disabled={deleteOutfit.isPending}
                className="text-xs text-red-400 hover:text-red-600 transition-colors"
              >
                삭제
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {outfit.clothingItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5"
                >
                  {item.category && (
                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${CATEGORY_COLORS[item.category] ?? 'bg-gray-100 text-gray-600'}`}>
                      {item.category}
                    </span>
                  )}
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
