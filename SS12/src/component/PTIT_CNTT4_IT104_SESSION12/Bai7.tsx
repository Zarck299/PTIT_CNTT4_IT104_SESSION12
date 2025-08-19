import React from 'react'
const Header: React.FC = () =>{
    return <header className="header">Header</header>;
};
const Navbar: React.FC = () =>{
    return <header className="navbar">Navbar</header>
}
const Menu: React.FC = () =>{
    return <header className="menu">Menu</header>;
};
const Article: React.FC = () =>{
    return <header className="article">Article</header>;
};
const Cart: React.FC = () =>{
    return <header className="cart">Cart</header>;
};
const Main: React.FC = () =>{
    return(
        <main className="main">
      {Array.from({ length: 12 }).map((_, index) => (
        <Cart key={index} />
      ))}
    </main>
    );
};
export default function UserLayout() {
  return (
    <div>
      <style type="text/css">{`
        .user-layout {
          display: flex;
          flex-direction: column;
          height: 100vh;
        }
        .header {
          background-color: #d9d9d9;
          padding: 10px;
          text-align: center;
        }
        .navbar {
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
          background-color: #2ecc71;
          color: white;
          padding: 10px;
        }
        .main {
          flex: 1;
          background-color: #fdeaea;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          padding: 10px;

        }
        .cart {
          background-color: white;
          border: 1px solid #ddd;
          padding: 20px;
          text-align: center;
        }

        .article {
          width: 200px;
          background-color: #87cefa;
          padding: 10px;
          text-align: center;
        }
      `}</style>
      <div className="user-layout">
        <Header />
        <Navbar />
        <div className="content">
          <Menu />
          <Main />
          <Article />
        </div>
      </div>
    </div>
  )
}
