import './Header.scss';
import logo from './logo.jfif';

function Header() {
  return (
    <div className="header">
      <img src={logo} className="logo" alt="logo" />
      <div className="pack1">
        <a>客戶管理</a>
        <a>報價管理</a>
        <a>訂單管理</a>
        <a>業務報告</a>
        <a>帳單管理</a>
        <a>產品管理</a>
        <a>員工管理</a>
        <a>報表管理</a>
        <a>管理</a>
        <a>BBC管理</a>
        <a>報修系統</a>
        <a>電子發票</a>
      </div>
      <div className="pack1">
        <a>回首頁</a>
        <a>登出</a>
      </div>
    </div>
  );
}

export default Header;
