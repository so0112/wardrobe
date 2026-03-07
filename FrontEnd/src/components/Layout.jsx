import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/authStore';

export default function Layout({ children }) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 상단 네비게이션 */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-indigo-600">
            👗 내 옷장
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 hidden sm:block">
              {user?.username}님
            </span>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-red-500 transition-colors"
            >
              로그아웃
            </button>
          </div>
        </div>
      </nav>

      {/* 본문 */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
