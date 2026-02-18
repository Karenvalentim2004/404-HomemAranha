import "./Navbar.css";

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="logo">Homem Aranha</div>

            <nav className="menu">
                <a href="#">Home</a>
                <a href="#">Sobre nós</a>
                <a href="#">Contato</a>
            </nav>
        </header>

    );
};

export default Navbar;
