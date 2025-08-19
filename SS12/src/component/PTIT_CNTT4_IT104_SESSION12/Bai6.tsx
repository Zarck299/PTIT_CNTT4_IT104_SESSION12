import React from "react";
const Header: React.FC = () =>{
    return <header className="header">Header</header>;
};
const Menu: React.FC = () =>{
    return <header className="menu">Menu</header>;
};
const Main: React.FC = () =>{
    return <header className="main">Main</header>;
};
const Footer: React.FC = () =>{
    return <header className="footer">Footer</header>;
};
export default function AdminIndex() {
  return (
    <>
    <style type="text/css">{`
        .admin-layout {
          display: flex;
          flex-direction: column;
          height: 100vh;
        }
        .header {
          background-color: #d9d9d9;
          padding: 10px;
          text-align: center;
        }
        .content {
          flex: 1;
          display: flex;
        }
        .menu {
          width: 200px;
          background-color: #1a3d8f;
          color: white;
          padding: 10px;
        }
        .main {
          flex: 1;
          background-color: #f5f5f5;
          padding: 10px;
        }
        .footer {
          background-color: #d9d9d9;
          padding: 10px;
          text-align: center;
        }
      `}</style>
    <div className="admin-layout">
        <Header />
        <div className="content">
          <Menu />
          <Main />
        </div>
        <Footer />
      </div>
    </>
  )
}
