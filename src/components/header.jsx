export const Header = () => {
    return (
        <div className="nav">
            <div className="logo">
                <img src="brand_logo.png" alt="" />
            </div>
            <div className="menu">
                <ul>
                    <a href=""><li>MENU</li></a>
                    <a href=""><li>LOCATION</li></a>
                    <a href=""><li>ABOUT</li></a>
                    <a href=""> <li>CONTACT</li></a>
                </ul>
            </div>
            <div className="btn">
                <button type="button">Login</button>
            </div>
        </div>
    )
}