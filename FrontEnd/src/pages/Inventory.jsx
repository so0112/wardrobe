import { useState } from 'react';
import {
  useCreateItem,
  useDeleteItem,
  useInventoryItems,
  useUpdateQuantity,
  useUpdateStatus,
} from '../hooks/useInventory';

const STATUS_LABELS = {
  NORMAL: '정상',
  LOW: '부족',
  OUT_OF_STOCK: '품절',
};

const STATUS_COLORS = {
  NORMAL: 'bg-green-100 text-green-800',
  LOW: 'bg-yellow-100 text-yellow-800',
  OUT_OF_STOCK: 'bg-red-100 text-red-800',
};

const EMPTY_FORM = { name: '', code: '', category: '', quantity: 0, description: '' };

export default function Inventory() {
  const { data: items = [], isLoading, error } = useInventoryItems();
  const createItem = useCreateItem();
  const updateQuantity = useUpdateQuantity();
  const updateStatus = useUpdateStatus();
  const deleteItem = useDeleteItem();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'quantity' ? Number(value) : value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await createItem.mutateAsync({ ...form, status: 'NORMAL' });
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      setFormError(err?.response?.data?.message || '등록에 실패했습니다.');
    }
  };

  const handleQuantityChange = (id, delta) => {
    updateQuantity.mutate({ id, delta });
  };

  const handleStatusChange = (id, status) => {
    updateStatus.mutate({ id, status });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`"${name}"을(를) 삭제하시겠습니까?`)) {
      deleteItem.mutate(id);
    }
  };

  if (isLoading) return <div className="p-8 text-center text-gray-500">불러오는 중...</div>;
  if (error) return <div className="p-8 text-center text-red-500">오류: {error.message}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">재고 관리</h1>
          <p className="text-sm text-gray-500 mt-1">총 {items.length}개 품목</p>
        </div>
        <button
          onClick={() => { setShowForm((v) => !v); setFormError(''); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium"
        >
          {showForm ? '취소' : '+ 품목 추가'}
        </button>
      </div>

      {/* 추가 폼 */}
      {showForm && (
        <form onSubmit={handleCreate} className="bg-white border rounded-lg p-4 mb-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          <div className="col-span-2 md:col-span-3 font-semibold text-gray-700 text-sm">새 품목 등록</div>
          {formError && (
            <div className="col-span-2 md:col-span-3 text-red-500 text-sm">{formError}</div>
          )}
          <input
            name="name" value={form.name} onChange={handleFormChange}
            placeholder="품명 *" required
            className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <input
            name="code" value={form.code} onChange={handleFormChange}
            placeholder="품목코드 *" required
            className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <input
            name="category" value={form.category} onChange={handleFormChange}
            placeholder="카테고리"
            className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <input
            name="quantity" type="number" min="0" value={form.quantity} onChange={handleFormChange}
            placeholder="초기 수량"
            className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <input
            name="description" value={form.description} onChange={handleFormChange}
            placeholder="설명"
            className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 col-span-2 md:col-span-2"
          />
          <button
            type="submit" disabled={createItem.isPending}
            className="col-span-2 md:col-span-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 text-sm font-medium disabled:opacity-50"
          >
            {createItem.isPending ? '등록 중...' : '등록'}
          </button>
        </form>
      )}

      {/* 테이블 */}
      {items.length === 0 ? (
        <div className="text-center text-gray-400 py-20">
          <div className="text-4xl mb-3">📦</div>
          <p>등록된 품목이 없습니다.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">품목코드</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">품명</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">카테고리</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">수량</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">상태</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">삭제</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-gray-500">{item.code}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {item.name}
                    {item.description && (
                      <span className="ml-2 text-xs text-gray-400">{item.description}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-500">{item.category || '-'}</td>

                  {/* 수량 변경 */}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleQuantityChange(item.id, -1)}
                        disabled={item.quantity <= 0}
                        className="w-7 h-7 rounded border text-gray-600 hover:bg-gray-100 disabled:opacity-30 font-bold"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-semibold text-gray-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, 1)}
                        className="w-7 h-7 rounded border text-gray-600 hover:bg-gray-100 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </td>

                  {/* 상태 변경 */}
                  <td className="px-4 py-3 text-center">
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      className={`text-xs font-medium px-2 py-1 rounded-full border-0 cursor-pointer ${STATUS_COLORS[item.status]}`}
                    >
                      {Object.entries(STATUS_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDelete(item.id, item.name)}
                      className="text-red-400 hover:text-red-600 text-xs"
                    >
                      삭제
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
