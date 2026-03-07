import { useDeleteItem } from '../hooks/useWardrobe';

const CATEGORY_COLORS = {
  상의: 'bg-blue-100 text-blue-700',
  하의: 'bg-green-100 text-green-700',
  아우터: 'bg-purple-100 text-purple-700',
  신발: 'bg-yellow-100 text-yellow-700',
  액세서리: 'bg-pink-100 text-pink-700',
};

export default function WardrobeItemCard({ item, onEdit }) {
  const deleteItem = useDeleteItem();

  const handleDelete = () => {
    if (window.confirm(`"${item.name}"을(를) 삭제할까요?`)) {
      deleteItem.mutate(item.id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col gap-2 hover:shadow-md transition-shadow">
      {/* 카테고리 뱃지 */}
      {item.category && (
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full w-fit ${
            CATEGORY_COLORS[item.category] ?? 'bg-gray-100 text-gray-600'
          }`}
        >
          {item.category}
        </span>
      )}

      {/* 이름 */}
      <h3 className="font-semibold text-gray-800 text-base leading-tight">{item.name}</h3>

      {/* 세부 정보 */}
      <div className="text-sm text-gray-500 space-y-0.5">
        {item.brand && <p>브랜드: {item.brand}</p>}
        {item.color && <p>색상: {item.color}</p>}
        {item.size && <p>사이즈: {item.size}</p>}
        {item.notes && <p className="italic text-gray-400 text-xs">{item.notes}</p>}
      </div>

      {/* 액션 버튼 */}
      <div className="flex gap-2 mt-auto pt-2">
        <button
          onClick={() => onEdit(item)}
          className="flex-1 text-sm text-indigo-600 border border-indigo-200 rounded-lg py-1.5 hover:bg-indigo-50 transition-colors"
        >
          수정
        </button>
        <button
          onClick={handleDelete}
          disabled={deleteItem.isPending}
          className="flex-1 text-sm text-red-500 border border-red-200 rounded-lg py-1.5 hover:bg-red-50 transition-colors disabled:opacity-50"
        >
          삭제
        </button>
      </div>
    </div>
  );
}
