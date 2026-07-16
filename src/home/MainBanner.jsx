/* rfce */
import slide1 from "./../assets/images/Banner/banner1x.png"
import slide2 from "./../assets/images/Banner/banner2x.png"
import slide3 from "./../assets/images/Banner/banner3x.png"
import './css/Banner.css'


function MainBanner() {
    return (
        <div id="carouselExampleInterval" className="carousel carousel-dark slide" data-bs-ride="carousel" >
            <div className="carousel-inner">
                <div className="carousel-item  active" data-bs-interval="4500">
                    <div className="opacity-75 eme"><img src={slide1} className="d-block w-100" alt="..." /></div>  
                    <div className="carousel-caption d-none d-md-block">
                        <h5>Bienvenido a FitLife Gym</h5>
                        <p>Transforma tu vida con nuestro equipo de entrenadores expertos y programas personalizados.</p>
                    </div>
                </div>
                <div className="carousel-item  " data-bs-interval="4500">
                    <div className="opacity-75"><img src={slide2} className="d-block w-100" alt="..." /></div>
                    <div className="carousel-caption d-none d-md-block">
                        <h5>Clases de Yoga y Meditación</h5>
                        <p>Encuentra equilibrio y tranquilidad con nuestras clases de yoga y meditación para todos los niveles.</p>
                    </div>
                </div>
                <div className="carousel-item " data-bs-interval="4500">
                    <div className="opacity-75"><img src={slide3} className="d-block w-100" alt="..." /></div>
                    <div className="carousel-caption d-none d-md-block">
                        <h5>Instalaciones de Última Generación</h5>
                        <p>Disfruta de nuestro gimnasio con equipos de última tecnología en un ambiente moderno y acogedor.</p>
                    </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    )
}

export default MainBanner