import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../stores/authStore';

const NAV_LINKS = [
  { to: '/', label: '내 옷장' },
  { to: '/outfits', label: '착장' },
];

export default function Layout({ children }) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 상단 네비게이션 */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-xl font-bold text-indigo-600">
              👗 내 옷장
            </Link>
            <div className="flex items-center gap-1">
              {NAV_LINKS.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
                    location.pathname === to
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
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
