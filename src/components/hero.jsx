export const Hero = () => {
    return (
        <div className="hero">
            <div className="right">
                <h2 className="heading">YOUR FEET DESERVE THE BEST</h2>
                <p className="text">YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
                <div className="link">
                    <button className="shop-now">Shop Now</button>
                    <button className="category">Category</button>
                </div>
                <div className="logos">
                    <div><p>Also Available On</p></div>
                    <div className="logo-name">
                        <img src="flipkart.png" alt="" />
                        <img src="amazon.png" alt="" />
                    </div>
                </div>
            </div>
            <div className="left">
                <img src="shoe_image.png" alt="" />
            </div>
        </div>
    )
}