import { useState, useEffect } from 'react';
import { useAddItem, useUpdateItem } from '../hooks/useWardrobe';

const CATEGORIES = ['상의', '하의', '아우터', '신발', '액세서리'];

const EMPTY_FORM = {
  name: '',
  category: '',
  color: '',
  brand: '',
  size: '',
  imageUrl: '',
  notes: '',
};

export default function ItemForm({ editItem, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const addItem = useAddItem();
  const updateItem = useUpdateItem();

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name ?? '',
        category: editItem.category ?? '',
        color: editItem.color ?? '',
        brand: editItem.brand ?? '',
        size: editItem.size ?? '',
        imageUrl: editItem.imageUrl ?? '',
        notes: editItem.notes ?? '',
      });
    }
  }, [editItem]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editItem) {
      await updateItem.mutateAsync({ id: editItem.id, data: form });
    } else {
      await addItem.mutateAsync(form);
    }
    onClose();
  };

  const isPending = addItem.isPending || updateItem.isPending;

  return (
    /* 모달 오버레이 */
    <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 shadow-xl">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          {editItem ? '옷 수정' : '옷 추가'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="이름 *"
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 text-gray-600"
          >
            <option value="">카테고리 선택</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-3">
            <input
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="브랜드"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <input
              name="color"
              value={form.color}
              onChange={handleChange}
              placeholder="색상"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          <input
            name="size"
            value={form.size}
            onChange={handleChange}
            placeholder="사이즈 (예: M, 105, 270)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />

          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="이미지 URL (선택)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="메모 (선택)"
            rows={2}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
          />

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {isPending ? '저장 중...' : editItem ? '수정 완료' : '추가하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
