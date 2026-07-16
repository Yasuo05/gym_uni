import gal1 from "./../assets/images/Galeria/gal1.png"
import gal2 from "./../assets/images/Galeria/gal2.png"
import gal3 from "./../assets/images/Galeria/gal3.png"
import gal4 from "./../assets/images/Galeria/gal4.png"
import gal5 from "./../assets/images/Galeria/gal5.png"
import gal6 from "./../assets/images/Galeria/gal6.png"
import './css/Galeria.css'

function Galeria() {
    return (
        <section id='galeria' className='padded'>
            <div className='container'>
                <h2>Galería</h2>
                <div className='row'>
                    <div className='col-md-4'>
                        <div className='gallery-item '>
                            <img src={gal1} className="img-fluid" alt="Área de pesas" />
                            <div className='gallery-caption parr'>
                                <p>Área de pesas con equipos de última generación.</p>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='gallery-item'>
                            <img src={gal2} className="img-fluid" alt="Clases grupales" />
                            <div className='gallery-caption parr'>
                                <p>Clases grupales que motivan y desafían.</p>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='gallery-item'>
                            <img src={gal3} className="img-fluid" alt="Entrenamiento personalizado" />
                            <div className='gallery-caption parr'>
                                <p>Entrenamiento personalizado para alcanzar tus metas.</p>
                            </div>
                        </div>
                    </div>

                    <div className='col-md-4'>
                        <div className='gallery-item'>
                            <img src={gal4} className="img-fluid" alt="Área de cardio" />
                            <div className='gallery-caption parr'>
                                <p>Área de cardio con las mejores máquinas.</p>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='gallery-item'>
                            <img src={gal5} className="img-fluid" alt="Zona de relajación" />
                            <div className='gallery-caption parr'>
                                <p>Zona de relajación para después del entrenamiento.</p>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='gallery-item '>
                            <img src={gal6} className="img-fluid" alt="Piscina interior" />
                            <div className='gallery-caption parr'>
                                <p>Piscina interior para entrenamiento y relajación.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>

    )
}

export default Galeria